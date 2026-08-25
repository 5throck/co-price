/**
 * On-rails copilot transport harness — ADR-0003.
 * Fallback drills, circuit breaker semantics, computation ledger, critic gate,
 * and SSE parsing over mock fetchers.
 */
import { describe, it, expect, beforeEach } from 'vitest';
import { CircuitBreaker } from '../../lib/ai/circuit';
import { createLedger, resetLedgerSequenceForTests } from '../../lib/ai/ledger';
import { buildCopilotSystemPrompt, criticReview, wrapDataBlock } from '../../lib/ai/critic';
import { parseSSE } from '../../lib/ai/stream';
import {
  chatWithFallback,
  resolveChain,
  setFetcherForTests,
} from '../../lib/ai/providers';
import type { PriceAiEnv } from '../../lib/ai/types';

// ── Helpers ─────────────────────────────────────────────────────────────────
function sseBody(events: string[]): ReadableStream<Uint8Array> {
  const payload = events.map((e) => `data: ${e}\n\n`).join('') + 'data: [DONE]\n\n';
  return new ReadableStream({
    start(c) {
      c.enqueue(new TextEncoder().encode(payload));
      c.close();
    },
  });
}

const okOpenAI = (texts: string[]) =>
  new Response(sseBody(texts.map((t) => JSON.stringify({ choices: [{ delta: { content: t } }] }))), {
    status: 200,
    headers: { 'content-type': 'text/event-stream' },
  });

const httpError = (status: number, body = '{"error":"boom"}') =>
  new Response(body, { status });

const ENV: PriceAiEnv = {
  provider: 'claude',
  fallbacks: ['deepseek'],
  credentials: {
    claude: { apiKey: 'k-claude' },
    deepseek: { apiKey: 'k-ds', baseUrl: 'https://mock.deepseek/v1' },
    gemini: {},
    codex: {},
    zai: {},
  },
};

beforeEach(() => resetLedgerSequenceForTests());

// ── Chain resolution ────────────────────────────────────────────────────────
describe('[ADR-0003] provider chain resolution', () => {
  it('orders primary then unique fallbacks', () => {
    expect(resolveChain({ ...ENV, fallbacks: ['deepseek', 'zai', 'deepseek'] })).toEqual([
      'claude',
      'deepseek',
      'zai',
    ]);
  });
});

// ── Fallback drill ──────────────────────────────────────────────────────────
describe('[ADR-0003] ordered failover', () => {
  it('fails over to the fallback when the primary 500s before first byte', async () => {
    const calls: string[] = [];
    setFetcherForTests(async (url) => {
      calls.push(String(url));
      if (String(url).includes('anthropic')) return httpError(500);
      return okOpenAI(['Hello ', 'from fallback']);
    });

    const { meta, deltas } = await chatWithFallback(
      ENV,
      [
        { role: 'system', content: 'sys' },
        { role: 'user', content: 'hi' },
      ],
      { deadlineMs: 30_000 },
    );
    const text = [];
    for await (const d of deltas) text.push(d);

    expect(meta.servedBy).toBe('deepseek');
    expect(text.join('')).toBe('Hello from fallback');
    expect(calls.some((u) => u.includes('anthropic'))).toBe(true);
    expect(calls.some((u) => u.includes('mock.deepseek'))).toBe(true);
    expect(meta.attempts.some((a) => a.provider === 'claude' && a.outcome === 'transient_failure')).toBe(true);
    setFetcherForTests(fetch);
  });

  it('aggregates a ConfigError when no referenced provider has a key', async () => {
    const empty: PriceAiEnv = {
      provider: 'gemini',
      fallbacks: [],
      credentials: { claude: {}, gemini: {}, codex: {}, zai: {}, deepseek: {} },
    };
    setFetcherForTests(async () => okOpenAI(['x']));
    await expect(chatWithFallback(empty, [{ role: 'user', content: 'q' }])).rejects.toThrow(
      /all providers unavailable.*gemini:skipped_config/,
    );
    setFetcherForTests(fetch);
  });
});

// ── Circuit breaker ─────────────────────────────────────────────────────────
describe('[ADR-0003] circuit breaker state machine', () => {
  it('opens after threshold, probes at half-open after cooldown, closes on success', () => {
    let now = 1_000;
    const cb = new CircuitBreaker({ failureThreshold: 2, cooldownMs: 100, now: () => now });

    expect(cb.canAttempt('p')).toBe(true);
    cb.onFailure('p');
    expect(cb.getState('p')).toBe('closed');
    cb.onFailure('p');
    expect(cb.getState('p')).toBe('open');
    expect(cb.canAttempt('p')).toBe(false);

    now += 150; // cooldown elapsed
    expect(cb.getState('p')).toBe('half_open');
    expect(cb.canAttempt('p')).toBe(true); // single probe
    expect(cb.canAttempt('p')).toBe(false); // second concurrent probe denied

    cb.onSuccess('p');
    expect(cb.getState('p')).toBe('closed');
    expect(cb.canAttempt('p')).toBe(true);
  });

  it('honors Retry-After by extending the cooldown', () => {
    let now = 5_000;
    const cb = new CircuitBreaker({ failureThreshold: 1, cooldownMs: 100, now: () => now });
    cb.onFailure('p', 500);
    now += 200; // past default cooldown but within Retry-After window
    expect(cb.getState('p')).toBe('open');
    now += 400; // beyond Retry-After
    expect(cb.getState('p')).toBe('half_open');
  });
});

// ── Computation ledger + critic ─────────────────────────────────────────────
describe('[ADR-0003] computation ledger & critic gate', () => {
  it('assigns sequential calc ids and renders a citable menu', () => {
    const led = createLedger([
      { label: 'Gross Margin Y1', value: 1234.5, unit: 'USD' },
      { label: 'Realization', value: 0.7 },
    ]);
    expect(led.entries.map((e) => e.id)).toEqual(['calc_0001', 'calc_0002']);
    expect(led.menuText()).toContain('calc_0001: Gross Margin Y1 = 1234.5 USD');
    expect(led.resolve('calc_0002')?.value).toBeCloseTo(0.7, 6);
  });

  it('blocks numbers outside the ledger menu and accepts cited ones', () => {
    const led = createLedger([{ label: 'Gap %', value: -11.11 }, { label: 'Revenue Y1', value: 480_000 }]);
    const bad = criticReview({
      text: 'The gap is -11.11 percent on revenue of 999999. That is large.',
      ledger: led,
      allowedNumbers: [],
    });
    expect(bad.ok).toBe(false);
    expect(bad.untraceableNumbers).toContain('999999');

    const good = criticReview({
      text: 'Per calc_0001, gap is -11.11 percent; revenue 480000 per calc_0002.',
      ledger: led,
      allowedNumbers: [],
    });
    expect(good.ok).toBe(true);
  });

  it('flags certainty-overstatement phrasing', () => {
    const led = createLedger([{ label: 'x', value: 1 }]);
    const r = criticReview({ text: 'You must raise prices now.', ledger: led });
    expect(r.ok).toBe(false);
    expect(r.bannedPhrases.length).toBeGreaterThan(0);
  });

  it('builds an on-rails system prompt with data-only fencing', () => {
    const led = createLedger([{ label: 'y', value: 2 }]);
    const sys = buildCopilotSystemPrompt(led.menuText());
    expect(sys).toContain('COMPUTATION LEDGER');
    expect(sys).toContain('NEVER compute');
    expect(wrapDataBlock('{}')).toContain('<simulation-data>');
    expect(wrapDataBlock('{}')).toContain('DATA ONLY');
  });
});

// ── SSE parsing ─────────────────────────────────────────────────────────────
describe('SSE parser', () => {
  it('handles chunk boundaries, multiple events, and [DONE]', async () => {
    const enc = new TextEncoder();
    const body = new ReadableStream<Uint8Array>({
      start(c) {
        c.enqueue(enc.encode('data: {"a":1}\ndata: {"b"'));
        c.enqueue(enc.encode(':2}\n\ndata: [DONE]\n\n'));
        c.close();
      },
    });
    const out: string[] = [];
    for await (const p of parseSSE(body)) out.push(p);
    expect(out).toEqual(['{"a":1}', '{"b":2}']);
  });
});
