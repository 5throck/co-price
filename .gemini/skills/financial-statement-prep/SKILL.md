---
name: financial-statement-prep
description: >-
  Structures audit-ready Income Statement, Balance Sheet, and Cash Flow models per
  GAAP/IFRS with period-over-period comparison guidance.
version: "2.0.0"
last_reviewed: "2026-08-25"
status: active
scope: co-price
owner: finance-strategy-lead
prerequisites: statement schema defined in docs/biz_logic.md and docs/erd.md
metadata:
  type: process
  triggers:
    - "prepare statements"
    - "three-statement model"
    - "audit-ready financials"
---

# Financial Statement Preparation Skill (`finance:financial-statements`)

## 1. Description
Guidance on IS (Income Statement), BS (Balance Sheet), and CFS (Cash Flow Statement) structures based on GAAP/IFRS, and Period-over-Period (PoP) comparison.

## 2. Trigger Criteria
- "Format Balance Sheet"
- "Review Income Statement structure"
- "Build Cash Flow Statement"

## 3. Allowed Tools
- `view_file` (to read `src/components/dashboard/FinancialReportTab.tsx`)
- `replace_file_content`

## 4. Behavior Rules
- Validate calculation results according to international accounting standards (ASC 220/210/230).
- Standardize the item structure and display order (e.g., Current Assets before Non-Current Assets).

## 5. Expected Output
Correctly structured financial reporting components and strict TS typings.
