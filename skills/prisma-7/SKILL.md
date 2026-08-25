---
name: prisma-7
description: >-
  Governs Prisma 7 schema changes and migrations for SQLite: format-validate, generate,
  db push discipline with data-loss guardrails and Zod sync handoff.
version: "2.0.0"
last_reviewed: "2026-08-25"
status: active
scope: co-price
owner: lead-architect
prerequisites: user approval for schema changes (AGENTS.md §4.2)
metadata:
  type: lifecycle
  triggers:
    - "modify schema.prisma"
    - "run migration"
    - "prisma db push"
---

# Prisma 7 Specialized Skill (`prisma-7`)

## 1. Description
Database schema design, migration management, and persistence layer optimization using Prisma.

## 2. Trigger Criteria
- "Modify DB schema"
- "Update Prisma model"
- "Create migration"

## 3. Allowed Tools
- `write_to_file`
- `run_command` (for `bunx prisma db push` or `bunx prisma generate`)

## 4. Behavior Rules
- Always prioritize relational normalization.
- Ensure `.prisma` files are syntactically correct for Prisma v7+.
- Do not bypass Zod schema synchronizations when updating models.

## 5. Expected Output
Updated `schema.prisma` file and successful DB synchronization.
