---
name: PDF Export Workflow
description: >
  Use when: user requests PDF report, printable financial statement, or investor-ready document export.
version: 1.0.0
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
