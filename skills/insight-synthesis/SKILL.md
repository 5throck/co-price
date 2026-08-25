---
name: insight-synthesis
description: >-
  Synthesizes Commercial Operating Cycle stage-8 outputs — netROI review, outcome
  classifications, scorecard re-grades, market re-diagnostics — into the prioritized
  direction memo that seeds the next cycle's stages 0–2.
version: "1.0.0"
last_reviewed: "2026-08-25"
status: active
scope: co-price
owner: engagement-director
prerequisites: cycle stage-8 artifacts present (netROI memo, outcome classifications, re-scored trade lines)
metadata:
  type: process
  triggers:
    - "synthesize insights"
    - "next cycle direction"
    - "review to plan"
---

# Insight Synthesis Skill (cycle 8 → next 0–2)

## Purpose
Close the TPM/TPO loop: convert measured results into a defensible **next-direction
memo** so the following cycle's objectives and selections are data-seeded rather
than habitual.

## Procedure
1. **Collect** — gather stage-8 artifacts: netROI (gross vs net), outcome
   classifications per event/policy (True Incremental / Forward Buying /
   Cannibalization), scorecard deltas, market re-diagnosis.
2. **Cluster** — group findings into keep / adjust / kill candidates:
   - True Incremental + ROI ≥ hurdle ⇒ repeat (same or scaled depth)
   - Forward-Buying pattern ⇒ shorten window, deepen scan-based mechanics
   - Cannibalization ⇒ portfolio-level calendar re-plan, SKU swap
   - CRITICAL GTN band ⇒ structural terms renegotiation before more spend
3. **Prioritize** — rank candidates by ledger-cited incremental contribution per
   trade dollar; cap the list at the budget envelope from stage 0.
4. **Emit memo** — next-cycle objective proposal, top-3 moves, reversal conditions,
   open questions. Every figure cites `calc_*` ids.

## Boundaries
- Diagnostic register only; imperative recommendations are banned (critic gate).
- The memo is INPUT to cycle 0–2 decisions; selection authority stays with the user.
