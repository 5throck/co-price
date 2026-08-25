# feat: H-2 Test Deepening + Commercial Operating Cycle + PRICE/PRICING Domain Split

## Summary
Three approved workstreams in one coherent PR:

1. **H-2 Test Deepening** — engine test suite rebuilt around external best practice
   (independent oracles, structural invariants, property-based testing with pinned
   seed, adversarial ingestion).
2. **Commercial Operating Cycle** — the user-directed 8-step closed loop
   (0 목표·제약 → … → 8 평가·귀환) formalized into every workflow surface.
3. **PRICE vs PRICING domain separation** — consumer shelf paths and trade terms
   split into distinct engines, Prisma models, actions and tests.

> Stacked on #50 (H-1, merged).

## 1. Test deepening (+19 tests → **121/121 across 22 files**)

| Suite | Practice applied |
|---|---|
| `oracle/baseline.oracle.test.ts` | Independent hand-calc worksheet on a zero-labor minimal state: qty 1,200 · revenue $33,600 · msrpRevenue $48,000. "The app is never its own oracle" — expected values derived outside the engine. |
| `invariants/ledgerInvariants.test.ts` | Determinism (byte-identical reruns), non-negativity, EBITDA ≥ OP floor, GP articulation, margin-field contract |
| `pbt.engine.test.ts` | fast-check @4.9 (devDep, approved): precision commutativity/associativity via exact decimal strings, GUA-03 normalization for arbitrary positive weight vectors, wholesale stack ≤ 40% cap invariant, formatNumber idempotence. Seed pinned (`FC_SEED`, default 20260825) for deterministic CI |
| `market-data.adversarial.test.ts` | BOM tolerance, NUL/control-byte rejection, 5,000-column junk rows, quoted-newline malformed rows, formula-injection cells (`=1+2`) |

Hardening included: `market-data.ts` rejects ASCII control characters at the schema
boundary; BOM tolerated at parse entry.

**Contract fix discovered by invariants**: `MonthlyData.margin` stores a decimal
RATIO while the types comment claimed '%' — comment corrected to match runtime.

## 2. Commercial Operating Cycle (8-step closed loop)

| Stage | Gate owner | Artifact |
|---|---|---|
| 0 목표·제약 | pm | goal declaration + budget cap |
| 1 진단 | market-intelligence-analyst | ledger-registered diagnostic report |
| 2 선정 | pricing-strategist (review) | portfolio decision (scorecard re-score) |
| 3 배분 | core-engine-dev (verify) | allocation table |
| 4 Terms 설계 [PRICING] | finance-strategy-lead | TradeTerm draft |
| 5 Price 경로 설계 [PRICE] | pricing-strategist | ConsumerPricePlan draft |
| 6 검증 (**user gate**) | cpa-auditor | approved snapshot tri-view |
| 7 집행 | engagement-director | active policies |
| 8 평가 | engagement-director | netROI memo → feeds stages 0–2 next cycle |

Wired into five surfaces:
- `docs/co-price.context.md` → SSOT section + entity mapping
- `AGENTS.md` §3 → second workflow + cycle gate table inside VARIANT-PHASE-GATE markers
- `agents/pm.md` → dual-lifecycle dispatch sequence detail
- `.claude/commands/cycle.md` + `.gemini/commands/cycle.md` → `/cycle "<objective>"` entry point

## 3. PRICE / PRICING separation

| Track | Engine | Model | Kinds |
|---|---|---|---|
| **PRICE (가격 수준)** | `engine/price-path.ts` | `ConsumerPricePlan` | edlp · high_low · markdown · dynamic |
| **PRICING (조건·운영)** | `engine/trade-terms.ts` | `TradeTerm`(+settlement mode) | quantity_tier · revenue_rebate · promotion_allowance |

Shared selectors in `engine/policy-scope.ts`; `actions/policies.ts` exposes
two-track CRUD; old `pricing-policy.ts` removed; tests split accordingly.
Agent coverage audit conclusion recorded in variant.json lifecycle notes:
**no new agents required** (15-agent roster covers all nine nodes).

## New skills (+2 — registry now 15 active)
- `competitive-intelligence` — cycle stage 1 evidence pack (CPI, GTN band, WTP overlay)
- `scenario-comparison` — stage 6 validation artifact packaging & user-gate checklist

## Verification
| Gate | Result |
|---|---|
| `bun run test` | ✅ **121/121** (22 files) |
| `bunx tsc --noEmit` | ✅ 0 errors |
| `bun run build` | ✅ exit 0 |
| `validate-skills.ts` | ✅ 25 files · 0 errors / 0 warnings |
