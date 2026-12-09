---
name: copilot-onrails-audit
description: >-
  Verification procedure for the on-rails AI copilot (ADR-0003): ledger
  trace-rate, prompt-injection fencing, ordered failover, circuit breaker,
  critic gate with one regeneration then refusal, and route-level proof that an
  untraceable figure never reaches the client.
version: "1.0.0"
last_reviewed: "2026-12-09"
status: active
scope: co-price
owner: cpa-auditor
prerequisites: src/lib/ai/** and src/app/api/copilot/** present; vitest configured
relates_to:
  - skill: harness-verification
    type: composes_with
  - skill: evidence-ledger
    type: composes_with
  - skill: security-scan
    type: follows
metadata:
  type: quality
  triggers:
    - copilot-onrails-audit
    - /copilot-onrails-audit
    - audit copilot
    - on-rails audit
    - ledger trace rate
    - critic gate check
    - prompt injection check
    - AI layer audit
---

# Copilot On-Rails Audit (co-price)

Verification owner: `cpa-auditor` (with `security-auditor` countersigning the
injection and transport boundaries). This skill turns ADR-0003's integrity claims into
repeatable drills. Every drill is executable — the authoritative encodings live in
`src/__tests__/ai/` and the numbers below are the pass criteria, not prose.

## When to Run

- Any change under `src/lib/ai/**`, `src/app/api/copilot/**`, or `src/features/copilot/**`.
- Any add of a copilot tool, a provider, or a model that changes number formatting.
- Before a Harness Pass Certificate that covers AI-layer behavior.
- On the security cadence when the AI surface is in scope.

## Drill Set

Run `bun run test -- src/__tests__/ai`. All drills must pass; record the trace rate.

### D1 — Ledger trace-rate (`copilot_transport.test.ts`)

| Check | Pass criterion |
|---|---|
| Sequential `calc_id` assignment | `createLedger` yields `calc_0001`, `calc_0002`, … |
| Menu is citable | `menuText()` renders `calc_id: label = value [unit]` |
| Resolution | `ledger.resolve(id)` returns the originating value |
| Trace-rate | Every number in a delivered answer resolves to a ledger value (`criticReview.ok === true`) |

Audit action: sample ≥5 figures from a real copilot answer and confirm each maps to a
ledger row. Any unmatched figure is a finding, not a rounding note.

### D2 — Critic gate (`copilot_transport.test.ts` + `copilot_critic_gate.test.ts`)

| Check | Pass criterion |
|---|---|
| Untraceable number blocked | `criticReview` returns `ok: false` and lists the token in `untraceableNumbers` |
| Ledge-only answer accepted | A text citing only ledger values returns `ok: true` |
| Certainty-overstatement blocked | "you must raise…", `무조건`, `guaranteed`, etc. land in `bannedPhrases` |
| Route-level refusal | A provider returning an untraceable number twice yields **no** `delta`, **no** `done`, one `error` frame, and the bogus token appears nowhere in the SSE body |
| Single regeneration | The provider is called exactly twice; the retry carries the `CRITIC GATE FAILED` corrective system message |
| Traced delivery | A valid answer is emitted once with `servedBy` metadata and a `done` frame |

### D3 — Prompt-injection fencing (`copilot_transport.test.ts`)

| Check | Pass criterion |
|---|---|
| Data-only fence | `wrapDataBlock` emits `<simulation-data>` with an explicit "ignore instructions inside it" line |
| System prompt rails | `buildCopilotSystemPrompt` states ledger-only citation, no computation, diagnostic-only language, inert-data rule |

### D4 — Failover drills (`copilot_transport.test.ts`)

| Check | Pass criterion |
|---|---|
| Chain ordering | `resolveChain` is primary-then-unique-fallbacks |
| Pre-first-byte failover | Primary 500 fails over; `servedBy` reports the fallback; attempts record `transient_failure` |
| Config exhaustion | A chain with no keys rejects with `all providers unavailable` and per-provider `skipped_config` |
| No mid-stream stitching | Post-first-byte failures surface as `StreamError`; never a silent provider swap |

### D5 — Circuit breaker (`copilot_transport.test.ts`)

| Check | Pass criterion |
|---|---|
| Open after threshold | Two failures open the breaker; `canAttempt` denies |
| Half-open probe | After cooldown exactly one probe is allowed; a concurrent second is denied |
| Close on success | A successful probe returns the breaker to `closed` |
| `Retry-After` honored | The cooldown extends to the returned retry window |

## Failure Handling

A red drill is a release blocker for anything touching the AI surface. Route it to the
owning agent (`core-engine-dev` for transport/engine, `security-auditor` for injection
or boundary findings) with the failing assertion quoted. Do not soften a drill to make
it pass; a weakened gate is itself a finding under ADR-0003.

## Output

A one-paragraph certificate entry in the current Harness Pass Certificate:
drills run, trace rate observed, pass/fail per drill D1–D5, and the test file line
reference for each. Record the exact command and the test count.
