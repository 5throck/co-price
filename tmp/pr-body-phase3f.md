# feat: Phase 3-F — Two-Layer Pricing Policy Engine (Wholesale × Consumer)

## Summary
Implements the approved two-layer pricing policy architecture (`biz_logic.md` §9):
**Layer 1 Wholesale (B2B)** trade terms against the supply-price path, and
**Layer 2 Consumer (B2C)** shelf strategies per channel scope — with the combined
double-waterfall analysis contract and the `pricing-playbook` skill.

> Stacked on #46/#47 lineage (all merged). Includes the user-directed design
> amendments: wholesale-vs-consumer layer split, per-channel strategy scopes,
> Playbook integration into 3-F-4.

## Changes

### `docs/biz_logic.md` — new §9 (spec first)
- **§9.1 Wholesale**: discount stack hard-capped at 40% (**GUA-PW2**) and net-supply
  floor at unit cost (**GUA-PW1**); kinds = quantity_tier / revenue_rebate /
  promotion_allowance; IS-recognition vs CF-settlement timing split.
- **§9.2 Consumer**: monthly shelf-multiplier paths — EDLP flat; High-Low deepest-
  window-wins; Markdown cumulative step product; Dynamic recursive with clamp band
  `[floorPct·M0, ceilPct·M0]` on snake_case triggers (`demand_index`,
  `inventory_weeks`, `competitor_gap`).
- **§9.3 Combined double waterfall**: list → consumer promo → shelf → supply rate →
  trade discount → net supply; analyzed via snapshot tri-view + KPIs.

### `prisma/schema.prisma`
`DiscountPolicy` generalized to **`PricingPolicy { layer, kind, scope, params,
effectiveFrom, recognitionLagMonths }`** — additive push; TradeLine/Project
relations renamed `pricingPolicies`.

### `src/lib/engine/pricing-policy.ts` (+12 tests)
- Scope selectors: `{ all } | { channelIds[] } | { tradeLineIds[] }`
- Layer 1: `wholesaleRate`, `stackWholesale` (cap), `netSupplyPrice` (clamp)
- Layer 2: `consumerMultiplierPath` for all four kinds (+`avgPath` KPI helper)
- Zod contracts: `wholesaleParamsSchema`, `consumerParamsSchema`, `scopeSchema`

### Skill (+1 — registry now 13 active)
`pricing-playbook` (owner `pricing-strategist`): two-layer authoring procedure,
simulation via snapshot freeze/compare, GUA guard awareness, ledger-only figures.

### Plan records
Two-layer split + per-channel scopes recorded in execution plan, PRD roadmap,
variant manifest (skill counts updated).

## Verification
| Gate | Result |
|---|---|
| prisma format/validate/db push/generate | ✅ green |
| `bun run test` | ✅ **92/92** (15 files; +12) |
| `bunx tsc --noEmit` | ✅ 0 errors |
| `bun run build` | ✅ exit 0 |
| `validate-skills.ts` | ✅ 23 files · 0 errors |

## Session defect log (memlog)
Trigger-key snake/camel mismatch silently neutralized dynamic paths; z.infer vs
z.input default-field typing broke fixtures; PowerShell regex left a trailing comma
in variant.json — all caught by harness/tsc/parse gates and fixed.
