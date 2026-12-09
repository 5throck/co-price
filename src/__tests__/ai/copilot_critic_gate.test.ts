/**
 * Route-level proof of the ADR-0003 critic gate (2026-12-09 closure).
 *
 * The provider is mocked through the transport test seam. The assertions are
 * about what the CLIENT sees: an answer that cites an untraceable number must
 * never arrive as a normal completion, even after the single regeneration.
 */
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { setFetcherForTests } from '../../lib/ai/providers';

// The route's dependency surface is mocked so the test exercises the streaming
// gate, not auth/DB/engine internals.
const h = vi.hoisted(() => ({
  report: {
    gaps: [] as Array<{ productName: string; effectiveMultiplier: number; gapPct: number; status: string }>,
    waterfall: [] as Array<{ productId: string; year: number; realization: number }>,
    corridors: [] as Array<{ productName: string; floor: number; target: number; stretch: number }>,
    gbbViolations: [] as Array<{ productId: string; channelId: string }>,
  },
}));

vi.mock('next-auth/next', () => ({
  getServerSession: async () => ({ user: { id: 'u-critic-gate', email: 'u@test' } }),
}));
vi.mock('@/lib/auth', () => ({ authOptions: {} }));
vi.mock('@/lib/prisma', () => ({
  prisma: { project: { findFirst: async () => null } },
}));
vi.mock('@/lib/security/origin', () => ({ isAllowedOrigin: () => true }));
vi.mock('@/lib/utils/stateMigration', () => ({ migrateStateFromDb: (s: unknown) => s }));
vi.mock('@/lib/engine/diagnostics', () => ({
  runBenchmarkDiagnostics: () => h.report,
  computeFTSCorridor: () => ({ floor: 0, target: 0, stretch: 0 }),
}));

import { POST } from '@/app/api/copilot/chat/route';

// ── SSE plumbing ────────────────────────────────────────────────────────────
interface Frame {
  event: string;
  data: any;
}

function parseFrames(body: string): Frame[] {
  return body
    .split('\n\n')
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      const lines = block.split('\n');
      const event = lines.find((l) => l.startsWith('event:'))?.slice(6).trim() ?? '';
      const dataRaw = lines.find((l) => l.startsWith('data:'))?.slice(5).trim() ?? '';
      let data: any = dataRaw;
      try {
        data = JSON.parse(dataRaw);
      } catch {
        /* keep raw */
      }
      return { event, data };
    });
}

function mockProvider(text: string, calls: Array<{ body: any }>) {
  return async (_url: string | URL | Request, init?: RequestInit) => {
    calls.push({ body: JSON.parse(String(init?.body ?? '{}')) });
    const payload =
      `data: ${JSON.stringify({ choices: [{ delta: { content: text } }] })}\n\n` +
      'data: [DONE]\n\n';
    return new Response(
      new ReadableStream<Uint8Array>({
        start(c) {
          c.enqueue(new TextEncoder().encode(payload));
          c.close();
        },
      }),
      { status: 200, headers: { 'content-type': 'text/event-stream' } },
    );
  };
}

async function callRoute(): Promise<{ status: number; frames: Frame[]; body: string }> {
  const req = new Request('http://localhost/api/copilot/chat', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ messages: [{ role: 'user', content: 'How is my gap?' }] }),
  });
  const res = await POST(req);
  const body = res.status === 200 ? await res.text() : '';
  return { status: res.status, frames: body ? parseFrames(body) : [], body };
}

beforeEach(() => {
  h.report = { gaps: [], waterfall: [], corridors: [], gbbViolations: [] };
  process.env.CO_PRICE_LLM_PROVIDER = 'deepseek';
  process.env.CO_PRICE_LLM_API_KEY = 'k-test';
  process.env.CO_PRICE_LLM_BASE_URL = 'https://mock.critic/v1';
});

afterEach(() => {
  setFetcherForTests(fetch);
  delete process.env.CO_PRICE_LLM_PROVIDER;
  delete process.env.CO_PRICE_LLM_API_KEY;
  delete process.env.CO_PRICE_LLM_BASE_URL;
});

// ── Drills ──────────────────────────────────────────────────────────────────
describe('[ADR-0003] route critic gate', () => {
  it('regenerates once, then refuses — the fabricated number never reaches the client', async () => {
    const calls: Array<{ body: any }> = [];
    // Both attempts cite 999999, which is absent from the (empty) ledger.
    setFetcherForTests(mockProvider('Revenue is 999999 per calc_0001.', calls) as typeof fetch);

    const { status, frames, body } = await callRoute();

    expect(status).toBe(200);
    // Exactly one regeneration: first attempt + one corrected retry.
    expect(calls).toHaveLength(2);
    // The retry carried the corrective system message.
    const retryMessages = calls[1].body.messages as Array<{ role: string; content: string }>;
    expect(retryMessages.some((m) => m.role === 'system' && /CRITIC GATE FAILED/.test(m.content))).toBe(true);

    // No answer was delivered: no delta, no done.
    expect(frames.filter((f) => f.event === 'delta')).toHaveLength(0);
    expect(frames.filter((f) => f.event === 'done')).toHaveLength(0);
    // A refusal error frame was delivered instead.
    const errors = frames.filter((f) => f.event === 'error');
    expect(errors).toHaveLength(1);
    expect(String(errors[0].data.message)).toMatch(/withheld/i);
    // The untraceable figure appears nowhere in the stream.
    expect(body).not.toContain('999999');
  });

  it('delivers a ledger-traced answer with servedBy metadata', async () => {
    h.report = {
      gaps: [{ productName: 'Widget', effectiveMultiplier: 0.95, gapPct: -5, status: 'below' }],
      waterfall: [],
      corridors: [],
      gbbViolations: [],
    };
    const calls: Array<{ body: any }> = [];
    // 0.95 is a ledger value (Widget effective multiplier) — traceable.
    setFetcherForTests(mockProvider('The effective multiplier is 0.95 per calc_0001.', calls) as typeof fetch);

    const { frames } = await callRoute();

    expect(calls).toHaveLength(1); // no regeneration needed
    const meta = frames.find((f) => f.event === 'meta');
    expect(meta?.data.servedBy).toBe('deepseek');
    const deltas = frames.filter((f) => f.event === 'delta');
    expect(deltas).toHaveLength(1);
    expect(String(deltas[0].data.t)).toContain('0.95');
    expect(frames.filter((f) => f.event === 'done')).toHaveLength(1);
    expect(frames.filter((f) => f.event === 'error')).toHaveLength(0);
  });
});
