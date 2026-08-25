# feat: Phase 3-D — Van Westendorp PSM + Gabor-Granger Pricing Research Engines

## Summary
Deterministic pricing-research analytics per ADR-0004, built spec-first in harness order: Van Westendorp PSM intersections (§7) and Gabor-Granger demand/elasticity (§8) as closed-form engine modules, plus their two skills.

> Stacked on #45 (Phase 3-C part 2, merged).

## Changes

### `docs/biz_logic.md` — new §7–§8 (spec first)
- **§7 VW-PSM**: cumulative acceptance curves on the candidate grid; four
  interpolated intersection points (PMC / OPP / IDP / PME); canonical ordering
  guard `PMC ≤ OPP ≤ PME ∧ OPP ≤ IDP` (IDP ≤ PME explicitly *not* enforced);
  plateau rule — crossings count only where the rising cumulative share is positive.
- **§8 Gabor-Granger**: demand `Q(p)` and revenue `R(p)=p·Q(p)`; optimum
  `p* = argmax R`; midpoint arc elasticity vs nearest lower tested price;
  zero-response points excluded with warn.

### `src/lib/engine/vw-gg.ts`
- `analyzeVanWestendorp(responses)` → points + ordered + findings
- `analyzeGaborGranger(responses)` → curve + optimalPrice + maxRevenue +
  elasticityAtOptimum + findings
- All math through mathjs precision wrappers

### Tests — `[Ref: biz_logic.Section_7/8]` (+7)
- Analytically clean two-respondent VW fixture → PMC=20 · OPP=25 · IDP=30 · PME=25
- Insufficient-sample & ordering guards; well-formed 6-row sample stays ordered
- GG fixture (rates .9/.7/.4/.1 @ 10/20/30/40) → optimum **20**, revenue **14**,
  arc elasticity **−0.375**; lowest-price-optimum ⇒ undefined elasticity; empty input

### Skills (+2, registry now 12 active)
- `van-westendorp-psm`, `gabor-granger` — owner `market-intelligence-analyst`,
  full schema frontmatter; registered in `skills/README.md` and variant manifest

### Plan amendment (product decision this session)
**Pricing Strategy Playbook** (EDLP / High-Low cycles / lifecycle Markdown /
rule-based Dynamic pricing, each with `scope: all | channelIds[]`) integrated into
**Phase 3-F-4** scope — recorded in execution plan, PRD roadmap, and variant manifest
(skill `pricing-playbook` added to planned list).

## Verification
| Gate | Result |
|---|---|
| `bun run test` | ✅ **80/80** (14 files; +7) |
| `bunx tsc --noEmit` | ✅ 0 errors |
| `validate-skills.ts` | ✅ 22 files · 0 errors / 0 warnings |
