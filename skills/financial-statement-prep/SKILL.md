---
name: Financial Statement Preparation
description: >
  Use when: preparing IS, BS, or CF statements, generating 3-statement model, or formatting audit-ready financials.
version: 1.0.0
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
