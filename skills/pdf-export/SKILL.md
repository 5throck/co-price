---
name: pdf-export
description: >-
  Generates investor-grade PDF documents with vector text, real tables, and font
  embedding for financial statements and consulting deliverables.
version: "2.0.0"
last_reviewed: "2026-08-25"
status: active
scope: co-price
owner: core-engine-dev
prerequisites: statement data available; human approval for client-facing artifacts
metadata:
  type: process
  triggers:
    - "Export to PDF"
    - "Generate PDF report"
    - "Create printable financial report"
---

# Professional PDF Export Skill (`anthropic-skills:pdf`)

## 1. Description
Programmatic generation of high-quality PDF documents including vector text, real tables, and font embedding.

## 2. Trigger Criteria
- "Export to PDF"
- "Generate PDF report"
- "Create printable financial report"

## 3. Allowed Tools
- `write_to_file`
- `replace_file_content`

## 4. Behavior Rules
- Do NOT use `html2canvas` raster image methods.
- Use actual PDF libraries (e.g., `jspdf`, `pdfmake`) to ensure selectable text and print quality.
- Include proper headers, footers, and table rendering for IS/BS/CFS.

## 5. Expected Output
A high-quality `.pdf` document with vector graphics and selectable text.
