---
name: scenario-comparison
description: >-
  Packages the snapshot A/B tri-view comparison (revenue / OP margin / units by year)
  into a decision-ready validation artifact for cycle stage 6 — including delta
  reading rules and the user-approval checklist.
version: "1.0.0"
last_reviewed: "2026-08-25"
status: active
scope: co-price
owner: engagement-director
prerequisites: two approved ScenarioSnapshots; engine re-simulation via compareSnapshotsAction
metadata:
  type: quality
  triggers:
    - "compare snapshots"
    - "tri-view"
    - "validate scenario"
---

# Scenario Comparison Validation Skill

## Purpose
Turn `compareSnapshotsAction` output into the stage-6 validation artifact of the
Commercial Operating Cycle: what changed, why it changed, and whether it is safe to
execute.

## Procedure
1. **Run comparison** — `compareSnapshotsAction(aId, bId)` (both states re-simulated
   through the live engine; spec §6.5).
2. **Read the tri-view** — for each year:
   - ΔRevenue% sign & magnitude vs plan expectation
   - OP-margin direction (erosion vs improvement) with promo-month attribution
   - Volume shift consistency (units up while revenue down ⇒ deep discount effect)
3. **Sanity gates** —
   - deltas within policy-implied bounds (e.g., High-Low depth × window share)
   - no negative-revenue or impossible-magnitude rows
   - realization (§6.2) consistent with channel mix assumptions
4. **Package** — summary table + top-3 drivers + reversal conditions +
   open questions; attach ledger ids for every cited figure.
5. **User gate** — present the package; record approval entry (who/when/decision)
   before stage 7 execution.

## Boundaries
- The comparison proves *difference*, not correctness — correctness comes from the
  Harness Pass Certificate on the underlying engine.
- Never average or stitch results across different engine versions.
