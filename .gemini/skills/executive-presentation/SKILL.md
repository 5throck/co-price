---
name: executive-presentation
description: >-
  Packages approved engagement deliverables into an executive-ready narrative —
  print-pipeline PDF report structure, KPI hierarchy, disclaimer placement, and
  bilingual (en/ko) title conventions.
version: "1.0.0"
last_reviewed: "2026-08-25"
status: active
scope: co-price
owner: ux-specialist
prerequisites: engagement-director approval entry; all figures ledger-cited
metadata:
  type: process
  triggers:
    - "executive report"
    - "board deck content"
    - "client-ready summary"
---

# Executive Presentation Skill

## Purpose
Shape approved analysis into the C-level artifact: one page of decisions, not a
data dump. Pairs with the H-3 print pipeline (`window.print()` → PDF).

## Report Skeleton (A4 portrait)
1. **Decision header** — objective restated from cycle stage 0 + the ask.
2. **KPI strip** — revenue / OP margin / units / realization (ledger-cited).
3. **Tri-view table** — baseline vs policy by year with Δ% (from scenario-comparison).
4. **Diagnosis highlights** — segment CPI extremes, GTN band, WTP corridor.
5. **Recommendations** — diagnostic register only; reversal conditions attached.
6. **Disclaimers** — mandatory block (advisory nature, assumptions, data vintage).

## Rules
- Figures ONLY from computation-ledger ids; unverifiable numbers block delivery.
- Bilingual titles/labels from locale keys — never hardcode strings.
- Print pipeline output must pass the `@media print` white-background rules;
  dark-theme screenshots are NOT acceptable deliverables.

## Boundaries
- No new analysis in this layer — packaging of approved artifacts only.
- Client-facing copy requires engagement-director approval entry (who/when).
