---
name: pdf-export
description: >-
  Produces investor-grade PDF output via the browser print pipeline (print-scoped
  styles + window.print) — selectable text, zero runtime dependencies, SSR-safe.
  Excel workbooks remain on the xlsx path.
version: "1.1.0"
last_reviewed: "2026-08-25"
status: active
scope: co-price
owner: core-engine-dev
prerequisites: statement data rendered; human approval for client-facing artifacts
metadata:
  type: process
  triggers:
    - "Export to PDF"
    - "Generate PDF report"
    - "Create printable financial report"
---

# PDF Export Skill (v1.1 — print-pipeline approach)

## What changed in v1.1
The former guidance recommended `jspdf`/`pdfmake`. **Superseded**: v10.1 H-3 adopted
the **browser print pipeline** as the single PDF path —

- `SimulationDashboard` header exposes a Print action (`window.print()`).
- Chrome (header/sidebar) is removed via Tailwind `print:hidden` utilities.
- `src/app/globals.css` carries an `@media print` block forcing a white background
  and visible overflow so multi-page financial tables paginate cleanly.

## Rationale (recorded per ADR culture)
| Criterion | jsPDF/pdfmake | Browser print pipeline |
|---|---|---|
| Runtime dependencies | +1 heavy lib | **0** |
| Text selectability | manual | inherent |
| Table pagination | manual | native |
| Maintenance | custom layout code | CSS only |

## Procedure
1. Verify the target view renders complete data (no virtualized truncation).
2. Trigger print (button or Ctrl/Cmd+P) → destination "Save as PDF".
3. For client-facing deliverables, run through the engagement-director approval
   gate BEFORE sending out (disclaimers + ledger-cited figures check).

## Boundaries
- Do not reintroduce canvas-raster or heavyweight PDF libs without PM approval.
- Programmatic server-side PDF generation (headless) remains OUT of scope; if a
  future requirement demands it, open an ADR first.
