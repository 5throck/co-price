/**
 * On-rails AI copilot — shared types, error taxonomy, and PRICE_* env contract.
 * ADR-0003: deterministic figures only; the LLM cites ledger IDs, never computes.
 */
import { z } from 'zod';

export const PROVIDER_IDS = ['claude', 'gemini', 'codex', 'zai', 'deepseek'] as const;
export type ProviderId = (typeof PROVIDER_IDS)[number];

// ── Error taxonomy (failover decisions key off these classes) ───────────────
/** Referenced provider has no API key / bad config → skip to next in chain. */
export class ConfigError extends Error {}

/** Timeout, network failure, 429/5xx before first byte → retry/failover candidate. */
export class TransientError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
    public readonly retryAfterMs?: number,
  ) {
    super(message);
  }
}

/** Request exceeds model capability (context window, unsupported param). Prefer a larger-context fallback. */
export class ContractError extends Error {}

/** Failure after streaming began — never transparently fail over; surface to client. */
export class StreamError extends Error {}

// ── Messages & chat ─────────────────────────────────────────────────────────
export type AiRole = 'system' | 'user' | 'assistant';
export interface AiMessage {
  role: AiRole;
  content: string;
}

export interface ChatOptions {
  temperature?: number;
  maxOutputTokens?: number;
  signal?: AbortSignal;
  /** End-to-end deadline for the whole chain; fallbacks reserve a share of it. */
  deadlineMs?: number;
}

export interface AttemptRecord {
  provider: ProviderId;
  outcome: 'skipped_config' | 'skipped_circuit_open' | 'transient_failure' | 'success' | 'stream_started';
  detail?: string;
  ms: number;
}

export interface ChatMeta {
  servedBy: ProviderId | null;
  model: string | null;
  attempts: AttemptRecord[];
}

// ── Computation ledger ──────────────────────────────────────────────────────
export interface LedgerItem {
  label: string;
  value: number;
  unit?: string;
}
export interface LedgerEntry extends LedgerItem {
  id: string;
}

// ── PRICE_* environment contract ────────────────────────────────────────────
const providerSchema = z.object({
  apiKey: z.string().min(1).optional(),
  model: z.string().min(1).optional(),
  baseUrl: z.string().url().optional(),
});

const emptyCredentials = Object.fromEntries(
  PROVIDER_IDS.map((p) => [p, {}]),
) as PriceAiEnvDraft['credentials'];

type PriceAiEnvDraft = {
  provider: ProviderId;
  fallbacks: ProviderId[];
  credentials: Record<ProviderId, { apiKey?: string; model?: string; baseUrl?: string }>;
};

export const priceAiEnvSchema = z.object({
  provider: z.enum(PROVIDER_IDS),
  fallbacks: z.array(z.enum(PROVIDER_IDS)).default([]),
  credentials: z.record(z.enum(PROVIDER_IDS), providerSchema).default(emptyCredentials),
});

export type PriceAiEnv = z.infer<typeof priceAiEnvSchema>;

function readProviderCred(env: Record<string, string | undefined>, p: ProviderId) {
  const up = p.toUpperCase();
  return {
    apiKey: env[`PRICE_${up}_API_KEY`],
    model: env[`PRICE_${up}_MODEL`],
    baseUrl: env[`PRICE_${up}_BASE_URL`],
  };
}

/**
 * Parses PRICE_* variables into the validated contract shape.
 * Missing/invalid values throw Zod errors — callers treat them as ConfigError.
 */
export function parsePriceAiEnv(env: Record<string, string | undefined>): PriceAiEnv {
  const raw = {
    provider: env.PRICE_PROVIDER ?? '',
    fallbacks: (env.PRICE_FALLBACK_PROVIDERS ?? '')
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter((s): s is ProviderId => (PROVIDER_IDS as readonly string[]).includes(s)),
    credentials: Object.fromEntries(
      PROVIDER_IDS.map((p) => [p, readProviderCred(env, p)]),
    ),
  };
  return priceAiEnvSchema.parse(raw);
}
