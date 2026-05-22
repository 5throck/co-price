---
name: Excel Export Workflow
description: >
  Use when: user requests spreadsheet download, financial data export to .xlsx, or Excel report generation.
version: 1.0.0
---

# Advanced Excel Export Skill (`anthropic-skills:xlsx`)

## 1. Description
Generates professional investor-grade Excel workbooks including cell styling, numeric formats (currency/%), column widths, and header highlighting.

## 2. Trigger Criteria
- "Export to Excel"
- "Create xlsx file"
- "Format workbook cells"

## 3. Allowed Tools
- `write_to_file`
- `replace_file_content`
- `run_command` (for npm install if sheetjs/xlsx missing)

## 4. Behavior Rules
- Use `xlsx-js-style` or standard `xlsx` library with style support.
- Apply industry-standard color conventions: Blue for Hardcoded inputs, Black for Formulas, Green for Links.
- Unify decimal points and use proper Accounting formats.

## 5. Expected Output
A fully formatted `.xlsx` file generated via TypeScript logic in `src/lib/export.ts`.
