---
spec-id: 2026-09-12-flat-ai-env-contract-design
status: implemented
created: 2026-09-12
last_updated: 2026-09-12
---

# Design: Flat PRICE_AI_* env contract for the on-rails copilot

## 1. Problem

The copilot env surface required 13 variables with per-provider namespaces
(`PRICE_PROVIDER`, `PRICE_FALLBACK_PROVIDERS`, `PRICE_{P}_API_KEY|MODEL|BASE_URL`
for five providers). Operators had to know each provider's env names, official
base URLs, and model IDs — nearly all of which duplicated the
`PROVIDER_REGISTRY` defaults in `src/lib/ai/providers.ts`. The conventional
provider / url / key / model quadruple used by every mainstream AI client was
impossible to express, and `parsePriceAiEnv` had zero test coverage (only the
failover transport was tested), while invalid `PRICE_FALLBACK_PROVIDERS`
entries were silently dropped instead of failing validation.

## 2. Decision

Collapse the env surface to one flat quadruple and keep the runtime contract
untouched:

1. **Env**: `PRICE_AI_PROVIDER` (required, one of the five registry IDs),
   `PRICE_AI_API_KEY` (required for the copilot to serve), and optional
   `PRICE_AI_BASE_URL` / `PRICE_AI_MODEL` overrides. The `PRICE_` prefix is
   retained — the workspace governance docs bind the "PRICE_* keys never
   committed" rule and the security-auditor's `priceAiEnvSchema` ownership to
   that prefix.
2. **Parser**: `parsePriceAiEnv` maps the quadruple onto the unchanged
   `PriceAiEnv` shape (`credentials[provider]`, `fallbacks: []`). Empty-string
   values normalize to unset, so blank optional lines do not trip
   `z.string().url()`.
3. **Runtime**: failover, circuit breakers, and `PROVIDER_REGISTRY` defaults
   are unchanged; the env exposes a chain of length 1. The ADR-0003 amendment
   records the re-expansion path (per-provider fallback keys) should
   multi-provider resilience be needed again.
4. **Diagnostics**: the missing-key `ConfigError` now names
   `PRICE_AI_API_KEY` instead of the removed per-provider name.

## 3. Alternatives considered

- **Keep the per-provider scheme with a leaner `.env.sample`** (keys only,
  registry-default URLs/models): rejected — still requires provider-specific
  env-name knowledge; the sample file was already documenting defaults that
  live in code.
- **Rename the prefix to `AI_*`**: rejected — invalidates the "PRICE_*"
  wording across AGENTS.md / CLAUDE.md / GEMINI.md / agent charters for no
  functional gain.
- **Retain `PRICE_FALLBACK_PROVIDERS` plus flat primary keys**: rejected for
  now — fallback keys would reintroduce the per-provider surface the change
  removes; the transport already supports chain re-expansion without code
  changes if needed.

## 4. Consequences

- Deployed `.env` files must migrate to the quadruple; a missing
  `PRICE_AI_PROVIDER` yields the existing `503 Copilot is not configured`.
- Provider switching becomes a 1–2 line edit; relay/proxy endpoints still work
  via `PRICE_AI_BASE_URL`.
- `parsePriceAiEnv` is now regression-protected; unknown providers fail
  validation loudly at startup instead of at first request.

## 5. Testing

- New `src/__tests__/ai/copilot_env.test.ts` (authored red first): flat
  parsing, empty-optional normalization, provider-only config,
  missing/unknown provider throws, non-URL base URL throws.
- Full suite green: 26 files / 151 tests (incl. the 10 pre-existing transport
  drills, untouched).
- Grep sweep: no stale references to the removed variable names outside the
  ADR-0003 amendment note.
