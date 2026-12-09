/**
 * On-rails copilot endpoint (ADR-0003).
 * POST /api/copilot/chat — auth-gated, rate-limited, Zod-guarded SSE stream.
 * Figures come ONLY from the computation ledger built off engine/diagnostics.
 */
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { z } from 'zod';
import { authOptions } from '@/lib/auth';
import { isAllowedOrigin } from '@/lib/security/origin';
import { prisma } from '@/lib/prisma';
import { migrateStateFromDb } from '@/lib/utils/stateMigration';
import { parseCoPriceLlmEnv, type AiMessage, type LedgerItem } from '@/lib/ai/types';
import { createLedger } from '@/lib/ai/ledger';
import { buildCopilotSystemPrompt, buildCriticCorrection, criticReview, wrapDataBlock } from '@/lib/ai/critic';
import { chatWithFallback } from '@/lib/ai/providers';
import {
  runBenchmarkDiagnostics,
  computeFTSCorridor,
} from '@/lib/engine/diagnostics';
import { INDUSTRY_BENCHMARKS } from '@/lib/constants/benchmarks';

// ── Request contract ────────────────────────────────────────────────────────
const bodySchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().min(1).max(8_000),
      }),
    )
    .min(1)
    .max(24),
  industryId: z.enum(Object.keys(INDUSTRY_BENCHMARKS) as [string, ...string[]]).default('mfg'),
  year: z.number().int().min(1).max(10).default(1),
  projectId: z.string().min(1).max(64).optional(),
});

// ── Rate limit (sliding window, in-memory) ──────────────────────────────────
const WINDOW_MS = 60_000;
const MAX_REQ = 20;
const hits = new Map<string, number[]>();

// Periodic sweep so long-running processes don't grow the map unbounded.
const SWEEP_MS = 5 * 60_000;
const sweep = setInterval(() => {
  const now = Date.now();
  for (const [k, list] of hits) {
    const alive = list.filter((t) => now - t < WINDOW_MS);
    if (alive.length === 0) hits.delete(k);
    else hits.set(k, alive);
  }
}, SWEEP_MS);
sweep.unref?.();

function rateLimited(key: string): boolean {
  const now = Date.now();
  const list = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= MAX_REQ) {
    hits.set(key, list);
    return true;
  }
  list.push(now);
  hits.set(key, list);
  return false;
}

// ── Ledger construction (engine figures only) ───────────────────────────────
function buildLedgerFromDiagnostics(state: any, industryId: string, year: number) {
  const report = runBenchmarkDiagnostics(state, industryId, year);
  const items: LedgerItem[] = [];

  for (const g of report.gaps) {
    items.push({ label: `${g.productName} effective multiplier`, value: g.effectiveMultiplier });
    items.push({ label: `${g.productName} benchmark gap %`, value: g.gapPct });
  }
  for (const w of report.waterfall) {
    items.push({ label: `${w.productId} Y${w.year} price realization`, value: w.realization });
  }
  for (const c of report.corridors) {
    items.push(
      { label: `${c.productName} floor price`, value: c.floor },
      { label: `${c.productName} target price`, value: c.target },
      { label: `${c.productName} stretch price`, value: c.stretch },
    );
  }
  return { ledger: createLedger(items.slice(0, 40)), report };
}

export async function POST(req: Request) {
  // CSRF defense-in-depth (OWASP): SameSite=Lax alone does not cover all
  // cross-site POST paths — verify the Origin against the allowlist.
  if (!isAllowedOrigin(req)) {
    return NextResponse.json({ error: 'Forbidden origin' }, { status: 403 });
  }
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const userId = String((session.user as { id?: string }).id ?? session.user.email ?? 'anon');
    if (rateLimited(userId)) {
      return NextResponse.json(
        { error: 'Rate limit exceeded' },
        {
          status: 429,
          headers: {
            'retry-after': String(Math.ceil(WINDOW_MS / 1000)),
            'x-ratelimit-limit': String(MAX_REQ),
            'x-ratelimit-remaining': '0',
          },
        },
      );
    }

    const parsed = bodySchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid request', details: parsed.error.flatten().fieldErrors },
        { status: 400 },
      );
    }
    const { messages, industryId, year } = parsed.data;

    // Env gate — misconfiguration is a 503, never a provider leak.
    let env;
    try {
      env = parseCoPriceLlmEnv(process.env as Record<string, string | undefined>);
    } catch {
      return NextResponse.json({ error: 'Copilot is not configured' }, { status: 503 });
    }

    // Ledger from deterministic diagnostics — the model's only source of numbers.
    // With projectId, the ledger reflects the project's real persisted state.
    let stateLike: object = {
      config: { channels: [], targetMultiplier: undefined },
      products: [],
      labor: [],
      expenses: [],
      region: 'US',
    };
    if (parsed.data.projectId) {
      const project = await prisma.project.findFirst({
        where: {
          id: parsed.data.projectId,
          company: { userId: String((session.user as { id?: string }).id ?? '') },
        },
        select: { stateData: true, industry: true },
      });
      if (project?.stateData) {
        try {
          stateLike = migrateStateFromDb(JSON.parse(project.stateData));
        } catch {
          /* keep stub state on parse failure — generic downstream behavior */
        }
      }
    }
    const { ledger, report } = buildLedgerFromDiagnostics(stateLike, industryId, year);

    const system = [
      buildCopilotSystemPrompt(ledger.menuText()),
      wrapDataBlock(
        JSON.stringify({
          industryId,
          gaps: report.gaps.map((g) => ({ product: g.productName, status: g.status })),
          violations: report.gbbViolations,
        }),
      ),
    ].join('\n\n');

    const aiMessages: AiMessage[] = [{ role: 'system', content: system }, ...messages];

    // Context numbers the model may use freely without a ledger citation
    // (horizon year, month indexes, small counts). Anything else must trace.
    const allowedNumbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, year];

    const encoder = new TextEncoder();
    const stream = new ReadableStream<Uint8Array>({
      async start(controller) {
        const send = (event: string, data: unknown) =>
          controller.enqueue(encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`));
        try {
          const result = await chatWithFallback(env, aiMessages, {
            signal: req.signal,
            deadlineMs: 60_000,
          });
          // servedBy is emitted up-front so the client badge reflects the
          // provider that actually served the answer (failover visibility).
          send('meta', { servedBy: result.meta.servedBy, model: result.meta.model });

          // Buffer — the critic gate must run BEFORE the first answer byte.
          // Forwarding deltas here would hand a fabricated figure to the client.
          let text = '';
          for await (const d of result.deltas) text += d;

          const verdict = criticReview({ text, ledger, allowedNumbers });

          if (!verdict.ok) {
            // ADR-0003: exactly one regeneration with a corrective system message.
            const retryMessages: AiMessage[] = [
              ...aiMessages,
              { role: 'assistant', content: text },
              { role: 'system', content: buildCriticCorrection(verdict) },
            ];
            const retry = await chatWithFallback(env, retryMessages, {
              signal: req.signal,
              deadlineMs: 45_000,
            });
            if (retry.meta.servedBy !== result.meta.servedBy) {
              send('meta', { servedBy: retry.meta.servedBy, model: retry.meta.model });
            }
            let retryText = '';
            for await (const d of retry.deltas) retryText += d;
            const retryVerdict = criticReview({ text: retryText, ledger, allowedNumbers });
            if (!retryVerdict.ok) {
              // Never deliver an unverified answer as a normal completion.
              send('error', {
                message: 'Copilot withheld this answer: it cited figures outside the computation ledger.',
              });
              return;
            }
            text = retryText;
          }

          send('delta', { t: text });
          send('done', {});
        } catch (err) {
          send('error', { message: 'Copilot stream failed' }); // generic — no internals leaked
        } finally {
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: {
        'content-type': 'text/event-stream; charset=utf-8',
        'cache-control': 'no-cache, no-transform',
        connection: 'keep-alive',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  }
}
