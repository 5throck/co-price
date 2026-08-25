# feat: Phase 3-F Part 2 — Trade-Line Economics & Domestic–Export Dual Pricing

## Summary
Completes Phase 3-F's economics triad: **partner (distributor/retailer) P&L** with
portfolio effect, the weighted **A/B/C trade-line scorecard**, and
**domestic–export dual pricing** under Incoterms with VAT refund — plus ownership-
guarded `PricingPolicy` persistence actions.

> Stacked on #48 (two-layer policy engine, merged).

## Changes

### `docs/biz_logic.md` — new §10 (spec first)
- **§10.1 Partner P&L**: assortment-sum shelf revenue / purchase cost → gross margin →
  opex ratio ρ on shelf revenue → partner profit; portfolio effects inherent.
- **§10.2 Scorecard**: max-normalized revenue/OP/volume + absolute tenure (/24) and
  promo (/12) components, default weights (.30/.25/.15/.15/.15); grades A≥80, B≥60.
- **§10.3 Dual pricing**: Incoterm stacks EXW ⊂ FOB ⊂ CIF; VAT refund `v_r·C_u`;
  USD quote `(P+R)/f`; domestic-margin comparison on the shared cost base.

### Engines
| Module | Exports |
|---|---|
| `engine/partner-pnl.ts` | `computePartnerPnl`, `scoreTradeLines` (+weights guard) |
| `engine/export-pricing.ts` | `buildExportQuote`, `buildExportQuotes` (all three terms) |

### `actions/policies.ts`
`savePricingPolicyAction` (layer/kind cross-validated through engine Zod schemas),
`listPricingPoliciesAction`, `toggle/delete` — all ownership-guarded;
`recognitionLagMonths` forced to 0 for consumer-layer rows.

## Verification
| Gate | Result |
|---|---|
| `bun run test` | ✅ **102/102** (16 files; +10 trade-line tests incl. portfolio rescue, B-band engineering, Incoterm stacking) |
| `bunx tsc --noEmit` | ✅ 0 errors |
| `bun run build` | ✅ exit 0 |

## Fixture note
Initial scorecard expectations assumed promo max-normalization; spec uses absolute
/12 — fixtures corrected to analytic values (Alpha 92.5/A · Beta 47.75/C · Delta
engineered 62/B). Recorded in memlog.

## v10.1 remaining
Executive PDF report enhancement — then the plan is feature-complete.
