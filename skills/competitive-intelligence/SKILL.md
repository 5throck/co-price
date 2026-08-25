---
name: competitive-intelligence
description: >-
  Quantifies segment structure, competitive intensity and market situation for the
  Commercial Operating Cycle's Diagnose stage — competitor price index, GTN band,
  and segment attractiveness inputs feeding trade-line selection.
version: "1.0.0"
last_reviewed: "2026-08-25"
status: active
scope: co-price
owner: market-intelligence-analyst
prerequisites: CompetitorPrice observations ingested; diagnostics GTN band available
metadata:
  type: process
  triggers:
    - "competitive intelligence"
    - "segment analysis"
    - "competitive intensity"
---

# Competitive Intelligence Skill

## Purpose
Produce the Diagnose-stage evidence pack (cycle stage 1): which segments exist, how
hard they are to compete in, and where our pricing posture stands versus the market.

## Procedure
1. **Segment framing** — group `CompetitorPrice` observations by product × channel ×
   region; compute volume-weighted **Competitive Price Index**
   (`own avg price / competitor avg price × 100`) per segment.
2. **Intensity read** — flag segments where:
   - CPI < 95 (we price below market) or > 110 (above), AND
   - observation coverage is stale (>90 days) or thin (<5 sources).
3. **GTN band check** — pull `grossToNetRate` per trade line; classify
   LEAN(<15%) / HEALTHY(15–30%) / CONCERN(30–40%) / CRITICAL(>40%).
4. **WTP overlay** — hand off to `van-westendorp-psm` / `gabor-granger` for
   willingness-to-pay corridors when survey data exists.
5. **Output pack** — ledger-registered table: segment · CPI · GTN band · WTP corridor ·
   data-vintage warnings. This pack seeds cycle stage 2 (trade-line selection).

## Boundaries
- Every market claim carries source + retrieval date (provenance rule).
- No strategy conclusions here — evidence only; selection belongs to
  `pricing-strategist` at stage 2.
