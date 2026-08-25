# Project-Wide Rules & Context

This file is the **immutable project identity** for all AIG Agents working on
`co-price`: architecture, standards, and coding rules. Project-specific
configuration (tech stack detail, agents, skills, scripts, workflow) lives in the
customization layer — [`co-price.context.md`](co-price.context.md).

> Read order for all AI tools:
>   1. docs/context.md                — THIS FILE (architecture, standards)
>   2. docs/co-price.context.md       — variant configuration (agents, skills, workflow)

---

## Project Overview

A **Next.js 16 (App Router)** financial simulation and pricing consulting platform
for multi-product, multi-channel businesses. It generates time-series P&L, Balance
Sheet, and Cash Flow projections using double-entry bookkeeping principles, and —
under the v10.1 evolution — benchmark diagnostics, pricing research analytics, an
on-rails multi-provider AI copilot, and trade-line management.

Detailed module map & data flow: [`architecture.md`](architecture.md).
Mathematical SSOT: [`biz_logic.md`](biz_logic.md). Data schema: [`erd.md`](erd.md).

---

## Environment Setup

```bash
# Bun 1.1+ required (workspace standard package manager)
bun run setup     # bun install + prisma generate + prisma db push + hooks

# Development server / tests / production build
bun run dev       # http://localhost:9981
bun run test      # Vitest harness
bun run build     # standalone output → node .next/standalone/server.js

# Activate git hooks (run once per clone)
git config core.hooksPath .githooks
```

Required env keys: see [`.env.sample`](../.env.sample)
(`DATABASE_URL`, `NEXTAUTH_URL`, `NEXTAUTH_SECRET`, optional `PRICE_*` AI keys).
Secrets never leave env files.

---

## Coding Guidelines

> These rules apply to every AI tool working in this project.
> Full rationale: [CONSTITUTION.md §8](../CONSTITUTION.md)

### 1. Think Before Coding
- State assumptions explicitly before implementing. If uncertain, ask — don't guess silently.
- **Secrets**: never hardcode passwords, API tokens, or keys. Always use env vars / `.env.sample`.

### 2. Simplicity First
- Write the minimum code that solves the problem. Nothing speculative.

### 3. Surgical Changes
- Touch only what is necessary. Don't "improve" adjacent code.

### 4. Goal-Driven Execution
- Convert every task into a verifiable goal before starting.

### 5. Response Language
- All **conversational** replies —**Korean** by default.
- All code, config, commit messages, PR titles, branch names, **CHANGELOG.md**, and **memory/ logs** —**English only**.

### 6. File Encoding Rule (Markdown & Scripts)
- All text files must be saved as **UTF-8 (without BOM)**.

---

## Language Policy

- **User Interaction**: Korean
- **Code/Docs**: English (Master)
- **README Sync**: whenever `README.md` is modified, `README_ko.md` MUST be updated simultaneously.

---

## Tracking Management: CHANGELOG vs Memory

- **`CHANGELOG.md`**: end-user facing release notes — record *what* changed using structured categories.
- **`memory/` logs**: developer/agent facing — record *how* and *why*, including architectural decisions.

Agents MUST append a summary to `memory/YYYY-MM-DD.md` (indexed in
`memory/MEMORY.md`) whenever a significant architectural decision or multi-file
feature completes.

<!-- Dynamic roster/skills expansion authority lives with the PM during Kickoff;
     registrations belong to AGENTS.md / co-price.context.md respectively. -->
