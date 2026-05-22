---
name: Prisma 7 Migration Workflow
description: >
  Use when: modifying prisma/schema.prisma, running DB migrations, or upgrading Prisma version.
version: 1.0.0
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
- `run_command` (for `npx prisma db push` or `npx prisma generate`)

## 4. Behavior Rules
- Always prioritize relational normalization.
- Ensure `.prisma` files are syntactically correct for Prisma v7+.
- Do not bypass Zod schema synchronizations when updating models.

## 5. Expected Output
Updated `schema.prisma` file and successful DB synchronization.
