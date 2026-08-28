---
name: gabor-granger
description: >-
  Runs Gabor-Granger purchase-intent analysis: builds the demand curve per tested
  price point, finds the revenue-maximizing price, and reports midpoint arc
  elasticity at the optimum.
version: "1.0.0"
last_reviewed: "2026-08-25"
status: active
scope: co-price
owner: market-intelligence-analyst
prerequisites: SurveyResponse rows (method='gg') ingested via actions/market; at least two tested price points with responses
metadata:
  type: process
  triggers:
    - "run gabor granger"
    - "demand curve analysis"
    - "revenue-maximizing price"
---

# Gabor-Granger Demand Analysis Skill

## Purpose
Turn purchase-intent answers across predefined price points into a demand curve,
the revenue-maximizing price $p^{*}$, and arc elasticity at that optimum.

## Procedure
1. **Load data** — `SurveyResponse` rows where `method='gg'`; each `payload`
   carries `{pricePoint, wouldBuy}`.
2. **Run engine** — call `analyzeGaborGranger(responses)` from
   `src/lib/engine/vw-gg.ts` (see `biz_logic.md` §8):
   - `curve[]`: ascending price → asked/buyers/qRate/revenue
   - `optimalPrice` = argmax revenue; `maxRevenue` index
   - `elasticityAtOptimum`: midpoint arc elasticity vs nearest lower tested price
     (`null` when optimum is the lowest tested point — flagged
     `GG-ELASTICITY-UNDEFINED`)
3. **Interpret** — check demand monotonicity; non-monotonic curves signal sample
   noise or anchoring. Elasticity |ε|<1 at optimum ⇒ room to test upward;
   |ε|>1 ⇒ volume-sensitive.
4. **Register** — push curve summary and $p^{*}$ into the computation ledger.

## Output Contract
Ledger-registered demand table + memo: $p^{*}$, revenue index, elasticity reading,
tested-price coverage caveats.

## Boundaries
- Results are relative to the TESTED price set — out-of-range optima are invisible.
- Hand elasticity to `pricing-strategist`; do not issue price recommendations here.
