# feat: Phase 3-A Diagnostics Engine + Consulting DB Schema

## Summary
First deliverable of v10.1 Phase 3: the deterministic advisory foundation, built in strict harness order (spec → red tests → implementation), plus the approved 5-model consulting persistence batch.

> Stacked on #41 (Phase 2, merged).

## Changes

### `docs/biz_logic.md` — new §6 Benchmark Diagnostics Engine (spec first)
- §6.1 Multiplier gap score (`below | in_range | above` vs industry `[Lo, D, Hi]`)
- §6.2 Mix-weighted price-waterfall realization reusing §2.2 supply-price precedence; GUA-04 extension returns neutral 1.0 when nothing is priced
- §6.3 Good/Better/Best inversion rule: `Cost_i > Cost_j ∧ MSRP_i ≤ MSRP_j`
- §6.4 Floor/Target/Stretch corridor derived directly from industry multiplier bounds

### `src/lib/engine/diagnostics.ts` (+ types exported)
- `scoreMultiplierGap` · `computeWaterfall` · `findGBBInversions` · `computeFTSCorridor` · `runBenchmarkDiagnostics`
- All math through mathjs precision wrappers (`fAdd/fSub/fMul/fDiv`)
- Effective-multiplier extraction mirrors `getChannelMSRP` precedence

### Tests — `[Ref: biz_logic.Section_6.x]`
- 10 new tests on deterministic synthetic states + ACME smoke aggregation
- Red-first authored (module missing), then green: **suite now 50/50 across 10 files**

### `prisma/schema.prisma` — consulting persistence batch (user-approved design)
| Model | Purpose |
|---|---|
| `ScenarioSnapshot` | frozen state JSON + shock params (comparison / cost-shock) |
| `SurveyResponse` | VW/GG respondent payloads (`method`, JSON `payload`, source) |
| `CompetitorPrice` | product × channel × region × date × source observations |
| `TradeLine` | individual trade partners (`market: domestic\|export`, tier, terms) |
| `DiscountPolicy` | quantity/rebate/promotion with deferred timing (`effectiveFrom`, `recognitionLagMonths`) |

Purely additive `db push`; zero data loss.

## Verification
| Gate | Result |
|---|---|
| `prisma format / validate / generate / db push` | ✅ all green |
| `bun run test` | ✅ **50/50** (10 files) |
| `audit.ps1` + pre-push hook + gitleaks | ✅ PASS |

## Scope note
Original plan bundled 3-A+3-B+3-C into one PR; split per quality gate — AI copilot transport (3-B) follows as its own PR.
