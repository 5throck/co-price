# Design: Enforce the ADR-0003 critic gate at the copilot route (2026-12-09)

- **Spec ID**: `2026-12-09-copilot-critic-gate-closure-design`
- **Date**: 2026-12-09
- **Status**: implemented
- **Type**: security / AI integrity
- **Related**: ADR-0003 (on-rails copilot), ADR-0001 (bun single package manager), ADR-0002 (Scenario B markers)

## 1. Problem

The ADR audit found four execution-code gaps between the accepted decisions and the
running code.

| # | Severity | Gap |
|---|----------|-----|
| 1 | HIGH | `criticReview` (`src/lib/ai/critic.ts`) is imported nowhere outside tests. `src/app/api/copilot/chat/route.ts` forwarded provider deltas straight to the client, so an untraceable/fabricated figure reached the user as a normal answer. ADR-0003 Decision "Critic gate: one regeneration, then fail" was never executed. |
| 2 | S | ADR-0003 Consequences name a verification skill `copilot-onrails-audit` that does not exist. `GEMINI.md`, `CLAUDE.md`, `agents/cpa-auditor.md`, and `variant.json` all point at it. |
| 3 | XS | `scripts/setup.ts` was deleted by a template upgrade, but `package.json` (`setup`) and `docs/co-price.context.md` still reference it, leaving ADR-0001 D4 bootstrap broken. |
| 4 | doc | ADR-0002 D1 records the template-version marker at `.claude/template-version.txt`; tooling now writes the root `template-version.txt`. |

## 2. Solution

### 2.1 Critic gate at the route (gap 1)

The route buffers the provider stream instead of forwarding deltas:

1. `chatWithFallback` opens the stream; `meta` (`servedBy`, `model`) is emitted first.
2. All deltas are accumulated into one string. Nothing is sent to the client.
3. `criticReview({ text, ledger, allowedNumbers })` runs against the same ledger the
   prompt was built from.
4. On `!ok`, exactly **one** regeneration is requested with a corrective system
   message (`buildCriticCorrection`) appended to the conversation; the critic re-runs
   on the regenerated text.
5. If the second verdict still fails, the route emits an `error` frame with a refusal
   message and **no** `delta`/`done` — the unverified answer is never delivered.
6. On success the verified text is emitted as one `delta` frame, then `done`.

`servedBy` is preserved: the first `meta` carries the first attempt's provider, and a
regeneration that fails over to a different provider emits an updated `meta`.

Rationale for buffering over late refusal: streaming deltas and refusing at `done`
would still have delivered the fabricated number to the client's message buffer. The
gate must sit before the first answer byte.

### 2.2 Governed skill (gap 2)

Create `skills/copilot-onrails-audit/SKILL.md`, encoding the drills already present in
`src/__tests__/ai/copilot_transport.test.ts` (ledger trace-rate, prompt-injection
fencing, ordered failover, circuit breaker, critic gate) plus the new route-level gate
drill. Register it in `skills/SKILLS.md`, `docs/VERSION_MANIFEST.md`,
`docs/lifecycle/skills/copilot-onrails-audit.md`, and move it from
`variant.json → skill_manifest.planned_v10_1` to `variant_specific`.

### 2.3 Restore bootstrap (gap 3)

Re-create `scripts/setup.ts` implementing ADR-0001 D4 exactly: `bun install` →
`bunx prisma generate` → `bunx prisma db push` → `git config core.hooksPath .githooks`.
Add `--dry-run` (print the plan, execute nothing) and `--skip-db` (skip the two
schema-mutating steps). `bun run setup` therefore resolves again.

### 2.4 ADR path amendment (gap 4)

Append a dated amendment to ADR-0002 D1 recording the as-built root
`template-version.txt` path; the marker mechanism is unchanged.

## 3. Non-goals

- No change to the provider transport, failover, or circuit breaker.
- No change to the ledger construction or prompt assembly.
- No template (`templates/co-price`) edits — backport is the PM's call.
- No LLM token streaming UX work; verified delivery is buffered by design.

## 4. Verification

- New `src/__tests__/ai/copilot_critic_gate.test.ts`: a mock provider returns an
  untraceable number twice; the client receives no `delta`, no `done`, and one `error`.
  A positive case asserts a traced answer is delivered with `meta.servedBy`.
- Existing `copilot_transport.test.ts` and `copilot_env.test.ts` stay green.
- `bun scripts/setup.ts --dry-run` prints the ADR-0001 D4 sequence.
- `bun scripts/typecheck.ts`, full `vitest run`, `bun scripts/audit.ts`.
