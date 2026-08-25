/**
 * Multi-provider transport registry + ordered-failover chat (ADR-0003).
 * Pure fetch — no LLM SDKs. Failover only BEFORE the first streamed byte;
 * mid-stream failures surface as StreamError.
 */
import { CircuitBreaker } from './circuit';
import { parseSSE } from './stream';
import {
  ConfigError,
  ContractError,
  PROVIDER_IDS,
  StreamError,
  TransientError,
  type AiMessage,
  type AttemptRecord,
  type ChatMeta,
  type ChatOptions,
  type PriceAiEnv,
  type ProviderId,
} from './types';

// ── Registry ────────────────────────────────────────────────────────────────
type AdapterKind = 'anthropic' | 'openai_compatible' | 'gemini';

export interface ProviderSpec {
  id: ProviderId;
  kind: AdapterKind;
  defaultBaseUrl: string;
  defaultModel: string;
  structuredOutput: boolean;
  contextWindow: number;
}

export const PROVIDER_REGISTRY: Record<ProviderId, ProviderSpec> = {
  claude: {
    id: 'claude', kind: 'anthropic',
    defaultBaseUrl: 'https://api.anthropic.com',
    defaultModel: 'claude-sonnet-4-5',
    structuredOutput: true, contextWindow: 200_000,
  },
  gemini: {
    id: 'gemini', kind: 'gemini',
    defaultBaseUrl: 'https://generativelanguage.googleapis.com/v1beta',
    defaultModel: 'gemini-2.5-flash',
    structuredOutput: true, contextWindow: 1_000_000,
  },
  codex: {
    id: 'codex', kind: 'openai_compatible',
    defaultBaseUrl: 'https://api.openai.com/v1',
    defaultModel: 'gpt-5-codex',
    structuredOutput: true, contextWindow: 128_000,
  },
  zai: {
    id: 'zai', kind: 'openai_compatible',
    defaultBaseUrl: 'https://api.z.ai/api/paas/v4',
    defaultModel: 'glm-4.6',
    structuredOutput: true, contextWindow: 128_000,
  },
  deepseek: {
    id: 'deepseek', kind: 'openai_compatible',
    defaultBaseUrl: 'https://api.deepseek.com/v1',
    defaultModel: 'deepseek-chat',
    structuredOutput: true, contextWindow: 64_000,
  },
};

// ── Chain resolution ────────────────────────────────────────────────────────
export function resolveChain(env: PriceAiEnv): ProviderId[] {
  return [env.provider, ...env.fallbacks].filter(
    (p, i, arr) => PROVIDER_IDS.includes(p) && arr.indexOf(p) === i,
  );
}

function credentialFor(env: PriceAiEnv, p: ProviderId) {
  const spec = PROVIDER_REGISTRY[p];
  const cred = env.credentials[p] ?? {};
  const apiKey = cred.apiKey;
  const model = cred.model ?? spec.defaultModel;
  const baseUrl = (cred.baseUrl ?? spec.defaultBaseUrl).replace(/\/$/, '');
  return { apiKey, model, baseUrl };
}

// ── Request building ────────────────────────────────────────────────────────
interface WireRequest {
  url: string;
  headers: Record<string, string>;
  body: string;
}

export function buildWireRequest(
  env: PriceAiEnv,
  provider: ProviderId,
  messages: AiMessage[],
  opts: ChatOptions,
): WireRequest {
  const spec = PROVIDER_REGISTRY[provider];
  const { apiKey, model, baseUrl } = credentialFor(env, provider);
  if (!apiKey) throw new ConfigError(`${provider}: PRICE_${provider.toUpperCase()}_API_KEY missing`);

  const temperature = opts.temperature ?? 0.3;
  const maxTokens = opts.maxOutputTokens ?? 1024;

  if (spec.kind === 'anthropic') {
    const system = messages.filter((m) => m.role === 'system').map((m) => m.content).join('\n\n');
    const rest = messages.filter((m) => m.role !== 'system');
    return {
      url: `${baseUrl}/v1/messages`,
      headers: { 'content-type': 'application/json', 'x-api-key': apiKey, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model, max_tokens: maxTokens, temperature, stream: true, ...(system ? { system } : {}), messages: rest }),
    };
  }

  if (spec.kind === 'gemini') {
    const system = messages.filter((m) => m.role === 'system').map((m) => m.content).join('\n\n');
    const contents = messages
      .filter((m) => m.role !== 'system')
      .map((m) => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] }));
    return {
      url: `${baseUrl}/models/${encodeURIComponent(model)}:streamGenerateContent?alt=sse&key=${encodeURIComponent(apiKey)}`,
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        ...(system ? { systemInstruction: { parts: [{ text: system }] } } : {}),
        contents,
        generationConfig: { temperature, maxOutputTokens: maxTokens },
      }),
    };
  }

  // openai_compatible (codex / zai / deepseek)
  return {
    url: `${baseUrl}/chat/completions`,
    headers: { 'content-type': 'application/json', authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model,
      messages,
      stream: true,
      temperature,
      max_tokens: maxTokens,
    }),
  };
}

/** Unified text-delta extraction across wire formats. */
export function extractDelta(provider: ProviderId, payload: string): string {
  let obj: unknown;
  try {
    obj = JSON.parse(payload);
  } catch {
    return '';
  }
  const spec = PROVIDER_REGISTRY[provider];
  const o = obj as Record<string, any>;
  if (spec.kind === 'anthropic') {
    return o?.type === 'content_block_delta' ? (o.delta?.text ?? '') : '';
  }
  if (spec.kind === 'gemini') {
    const parts = o?.candidates?.[0]?.content?.parts;
    return Array.isArray(parts) ? parts.map((p: any) => p?.text ?? '').join('') : '';
  }
  return o?.choices?.[0]?.delta?.content ?? '';
}

function classifyHttpError(provider: ProviderId, status: number, bodySnippet: string): Error {
  const retryAfterHeaderMs = undefined; // handled by caller from headers
  void retryAfterHeaderMs;
  if (status === 401 || status === 403 || status === 404) {
    return new ConfigError(`${provider}: auth/not-found (${status}) ${bodySnippet}`);
  }
  if (status === 400 && /(context|length|token)/i.test(bodySnippet)) {
    return new ContractError(`${provider}: contract violation (${status}) ${bodySnippet}`);
  }
  return new TransientError(`${provider}: http ${status} ${bodySnippet}`, status);
}

// ── Test seam ───────────────────────────────────────────────────────────────
type Fetcher = typeof fetch;
let fetcher: Fetcher = fetch;
/** Test-only injection point for a mock fetcher. */
export function setFetcherForTests(f: Fetcher): void {
  fetcher = f;
}

// ── Orchestrator ────────────────────────────────────────────────────────────
const breaker = new CircuitBreaker();
const DEFAULT_DEADLINE_MS = 60_000;
const MIN_ATTEMPT_BUDGET_MS = 3_000;

export interface FallbackChatResult {
  meta: ChatMeta;
  /** Text deltas AFTER the first byte has arrived. */
  deltas: AsyncGenerator<string>;
}

/**
 * Ordered-failover streaming chat. Config-missing and circuit-open providers are
 * skipped; transient failures consume the chain; mid-stream errors throw
 * StreamError (no cross-model stitching, ever).
 */
export async function chatWithFallback(
  env: PriceAiEnv,
  messages: AiMessage[],
  opts: ChatOptions = {},
): Promise<FallbackChatResult> {
  const startedAt = Date.now();
  const deadline = startedAt + (opts.deadlineMs ?? DEFAULT_DEADLINE_MS);
  const attempts: AttemptRecord[] = [];
  const meta: ChatMeta = { servedBy: null, model: null, attempts };

  for (const provider of resolveChain(env)) {
    if (meta.servedBy) break;
    const t0 = Date.now();
    const note = (detail?: string) => ({ provider, detail, ms: Date.now() - t0 });

    // 1) Config gate
    let wire: ReturnType<typeof buildWireRequest>;
    try {
      wire = buildWireRequest(env, provider, messages, opts);
    } catch (err) {
      attempts.push({ ...note(), outcome: 'skipped_config', detail: (err as Error).message });
      continue;
    }

    // 2) Circuit gate
    if (!breaker.canAttempt(provider)) {
      attempts.push({ ...note(), outcome: 'skipped_circuit_open' });
      continue;
    }

    // 3) Attempt (single jittered retry on transient, within deadline)
    const { model } = credentialFor(env, provider);
    let res: Response | null = null;
    let lastErr: Error | null = null;

    for (let attemptNo = 0; attemptNo < 2; attemptNo++) {
      if (Date.now() > deadline - MIN_ATTEMPT_BUDGET_MS) {
        lastErr = new TransientError('deadline exhausted');
        break;
      }
      try {
        res = await fetcher(wire.url, {
          method: 'POST',
          headers: wire.headers,
          body: wire.body,
          signal: opts.signal,
        });
        if (res.ok) break;

        const snippet = (await res.text()).slice(0, 200);
        const err = classifyHttpError(provider, res.status, snippet);
        const retryAfterMs = Number(res.headers.get('retry-after')) * 1000 || undefined;
        if (!(err instanceof ConfigError)) breaker.onFailure(provider, retryAfterMs);
        lastErr = err;
        if (err instanceof ConfigError || err instanceof ContractError) break;
        if (attemptNo === 0) {
          const waitMs = Math.min(retryAfterMs ?? 750, 2_000) + Math.floor(Math.random() * 250);
          await new Promise((r) => setTimeout(r, waitMs));
        }
      } catch (err) {
        if ((err as Error).name === 'AbortError') throw err;
        breaker.onFailure(provider);
        lastErr = err instanceof Error ? err : new TransientError(String(err));
        if (attemptNo === 0) await new Promise((r) => setTimeout(r, 500));
      }
    }

    if (!res || !res.ok || !res.body) {
      attempts.push({
        ...note(lastErr?.message),
        outcome: lastErr instanceof ConfigError ? 'skipped_config' : 'transient_failure',
      });
      continue;
    }

    // 4) First byte gate — failover is only legal up to this point.
    const inner = parseSSE(res.body);
    let first = await inner.next();
    if (first.done) {
      breaker.onFailure(provider);
      attempts.push({ ...note('empty stream'), outcome: 'transient_failure' });
      continue;
    }

    breaker.onSuccess(provider);
    meta.servedBy = provider;
    meta.model = model;
    attempts.push({ ...note(), outcome: 'success' });

    async function* deltas(): AsyncGenerator<string> {
      try {
        let cur = first;
        while (!cur.done) {
          const d = extractDelta(provider, String(cur.value));
          if (d) yield d;
          cur = await inner.next();
        }
      } catch (err) {
        throw new StreamError(`mid-stream failure on ${provider}: ${(err as Error).message}`);
      }
    }

    return { meta, deltas: deltas() };
  }

  // Chain exhausted
  const summary = attempts.map((a) => `${a.provider}:${a.outcome}`).join(' | ');
  throw new ConfigError(`all providers unavailable — ${summary}`);
}
