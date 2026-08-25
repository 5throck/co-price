# feat: Phase 3-B — On-Rails Multi-Provider Copilot Transport (Backend)

## Summary
Implements ADR-0003: a zero-SDK, fetch-based multi-provider LLM transport with ordered failover, per-provider circuit breaking, and the on-rails integrity layer (computation ledger + critic gate) exposed through an auth-gated SSE endpoint.

> Stacked on #42 (Phase 3-A, merged).

## Changes

### `src/lib/ai/` — transport modules
| Module | Responsibility |
|---|---|
| `types.ts` | Error taxonomy (`ConfigError`/`TransientError`/`ContractError`/`StreamError`), message/meta contracts, `PRICE_*` Zod env schema |
| `providers.ts` | Registry for **claude · gemini · codex · zai · deepseek** (native Anthropic/Gemini wire formats; OpenAI-compatible class shared by codex/zai/deepseek), `resolveChain()`, capability contracts, `chatWithFallback()` orchestrator |
| `circuit.ts` | closed→open→half-open state machine per provider; `Retry-After` extends cooldown |
| `ledger.ts` | Computation ledger: sequential `calc_id`s, prompt-facing citable menu |
| `critic.ts` | Post-generation gate: signed-number traceability vs ledger, certainty-language ban, injection-fenced data blocks + system prompt builder |
| `stream.ts` | Minimal SSE reader (chunk-boundary safe, `[DONE]` aware) |

### Failover semantics
- Config-missing → skip; circuit-open → skip; transient (timeout/network/429/5xx) → one jittered retry then next in chain; contract errors → prefer larger-context fallbacks.
- Failover is legal **only before first streamed byte**; mid-stream failures surface as `StreamError` (no cross-model stitching).
- End-to-end deadline budgeting (60 s default); `AbortSignal` propagated.

### `/api/copilot/chat`
- Auth (`APPROVED` session) + sliding-window rate limit + Zod body guard
- Ledger built exclusively from `engine/diagnostics` output — the model's only citable numbers
- SSE out: `meta(servedBy/model)` → `delta(t)*` → `done`; generic error events (no provider internals)
- Provider misconfiguration → generic 503

### `.env.sample`
`PRICE_PROVIDER`, `PRICE_FALLBACK_PROVIDERS`, per-provider `PRICE_{P}_API_KEY|MODEL|BASE_URL` placeholders.

## Verification
| Gate | Result |
|---|---|
| `bunx tsc --noEmit` | ✅ 0 errors |
| `bun run test` | ✅ **60/60** (+10 new: fallback drill, empty-first-byte failover, circuit open/probe/close, Retry-After extension, ledger ids/menu, critic block/pass/language-guard, SSE boundaries) |
| `bun run build` | ✅ exit 0 |
| audit + pre-push hook | ✅ PASS |

## Deferred to 3-C
- `Project.stateData` wiring into the route ledger (noted in code)
- Copilot panel UI + servedBy badge + 16-locale strings
