# Project-Wide Rules & Context

This file serves as the centralized rulebook and **Single Source of Truth** for all AIG Agents working on the `co-price` project. All AI tools (Gemini, Claude, Codex) must read this file upon initialization.

---

## Project Overview

A **Next.js 16 (App Router)** financial simulation platform for multi-product, multi-channel pricing management. It generates time-series P&L, Balance Sheet, and Cash Flow projections using double-entry bookkeeping principles, supporting strategic scenario analysis for C-level executives.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 16 (App Router, React 19) |
| **Output Mode** | Standalone (Optimized for Docker / Node.js) |
| **Database** | SQLite 3 + Prisma 7 ORM (Relational + JSON Hybrid) |
| **Math Engine** | `mathjs` (high-precision, no IEEE 754 drift) |
| **Validation** | Zod runtime schema guards |
| **Testing** | Vitest |
| **Styling** | Tailwind CSS 4 (Onyx 2.0 design system) |
| **Auth** | NextAuth v4 (Dynamic Cookie Prefixing) |
| **i18n** | 16 locales: `en`, `ko`, `ja`, `zh-CN`, `zh-TW`, `de`, `es`, `fr`, `pt`, `vi`, `ms`, `id`, `th`, `ru`, `it`, `ar` |

---

## Environment Setup

```bash
# Bun 1.1+ required (workspace standard package manager)
bun install

# Activate git hooks
git config core.hooksPath .githooks

# Development server
bun run dev       # http://localhost:9981

# Run tests
bun run test      # Vitest harness (40 tests)
```

Required env keys (see `.env.sample`):
- N/A —no external API keys required for local development
- `DATABASE_URL` —SQLite path (default: `file:./prisma/dev.db`)

---

## Architecture

```
co-price/
????? src/
??  ????? app/               # Next.js App Router pages & API routes
??  ????? components/        # React UI components (dashboard, charts)
??  ????? lib/
??  ??  ????? engine/        # Math primitives (formulas.ts, labor.ts, tax.ts)
??  ??  ????? simulation.ts  # Main orchestrator ??simulate() entry point
??  ??  ????? schemas.ts     # Zod runtime validators
??  ??  ????? types.ts       # TypeScript type definitions
??  ??  ?遺??? sampleData.ts  # ACME Baseline Seed (Harness reference)
??  ?遺??? __tests__/         # Vitest harness test suite
????? docs/
??  ????? context.md         # ??This file (SSOT)
??  ????? biz_logic.md       # LaTeX formula spec (immutable reference)
??  ????? architecture.md    # System design (Section 1-3 only)
??  ????? erd.md             # DB schema & JSON structure
??  ????? prd.md             # Product vision & roadmap
??  ????? design.md          # Onyx 2.0 design tokens
??  ?遺??? glossary.md        # Business terminology
????? agents/                # Role-based agent definitions (AIG)
????? skills/                # Reusable workflow skill definitions
????? scripts/               # dev-sync.ps1/.sh, audit.ps1/.sh
????? memory/                # Session development logs
????? locales/               # i18n translation files
?遺??? prisma/schema.prisma   # Database schema
```

---

## Agents

| Agent | Color | Role |
|---|---|---|
| `pm` | magenta | Global orchestrator —triage, dispatch, quality gates, finalization; runs build + consulting engagement lifecycles |
| `lead-architect` | cyan | DB schema (Prisma), API design, system architecture |
| `core-engine-dev` | blue | Math engine implementation (simulation.ts, engine/) + on-rails AI transport (`src/lib/ai/`) |
| `cpa-auditor` | green | Double-entry audit, Vitest harness, A=L+E verification |
| `security-auditor` | red | Zod schema guards, API boundary safety |
| `finance-strategy-lead` | yellow | Multi-industry P&L strategy, channel logic, pricing business rules (BIZ_LOGIC authorship) |
| `cost-asset-mgmt` | yellow | Depreciation schedules, asset lifecycle, fixed cost rules |
| `pricing-strategist` | yellow | Diagnostics → price recommendations (F/T/S), discount ladders, price corridors |
| `market-intelligence-analyst` | yellow | Benchmarks curation, competitor prices, VW/GG survey analytics |
| `engagement-director` | yellow | Client engagement lifecycle, deliverable register, approval gates |
| `ux-specialist` | blue | Onyx 2.0 UI components, dashboard design, charts, user guides |
| `l10n-auditor` | cyan | Translation key parity, i18n harness, glossary sync |
| `qa-tester` | green | E2E tests, React component mounting, browser assertions |
| `devops-admin` | red | GitHub Actions, Docker, Cloudflare Tunnels, CI/CD |

---

## Skills

| Skill | Trigger Condition |
|---|---|
| `harness-verification` | After any write to `simulation.ts` or `engine/*` —runs 5-gate PASS/FAIL |
| `double-entry-reconciliation` | After BS/IS/CF changes —verifies A=L+E per month |
| `i18n-audit` | After locale key changes —verifies 16-language parity |
| `excel-export` | When user requests `.xlsx` financial export |
| `pdf-export` | When user requests PDF report or investor document |
| `financial-statement-prep` | When preparing IS, BS, or CF statements |
| `math-function-plotter` | When visualizing LaTeX formulas from biz_logic.md |
| `sheet-model` | When cross-validating spreadsheet vs engine outputs |
| `prisma-7` | When modifying `prisma/schema.prisma` or running migrations |
| `ui-component-design` | When creating React components with Onyx 2.0 tokens |

**Planned skills (v10.1 — created alongside their feature phases):**
`pricing-diagnostic`, `scenario-comparison`, `competitive-intelligence`,
`insight-synthesis`, `executive-presentation`, `van-westendorp-psm`,
`gabor-granger`, `cost-shock-analysis`, `copilot-onrails-audit`.

---

## Development Workflow

### Multi-Agent Consultation Protocols
1. **Strategic Council:** Upon receiving a user request, the Lead Agent MUST convene relevant business and technical agents.
2. **Document First:** Creates or updates `implementation_plan.md` based on consultations.
3. **Schema & Guidelines:** For DB changes, Prisma models are finalized first.
4. **Harness Engineering Workflow:** Enforce the strict sequence: **Spec (`biz_logic.md`) —쏀닔 Test (Harness) —쏀닔 Engine Implementation**.
5. **Integrity Audit & Harness Verification:** Implementations must provide a "Harness Pass Certificate".
6. **Deployment & Proxy Standard**: Enforce Cloudflare Tunnel rules and Standalone Next.js builds as global contexts. All proxies require `NEXTAUTH_URL` validation (NextAuth v4 derives trusted hosts from it).
7. **Git Auto-Sync (MANDATORY):** Upon successful Security Audit Pass, all changes MUST be synced via `scripts/dev-sync.ps1` (or `.sh`).
8. **Knowledge Distillation:** Summarize changes in `walkthrough.md`. Any critical business decisions MUST be logged in `memory/YYYY-MM-DD.md`.

### Git / PR Workflow

```
/sync "feat: description"
  ??
  1. memory/YYYY-MM-DD.md append (memlog)
  2. memory/MEMORY.md index update (sync-md)
  3. CHANGELOG.md [Unreleased] auto-add
  4. audit.sh                    ??must exit 0
  5. git checkout -b pr/<date>-<slug>
  6. git commit + push
  7. gh pr create ??GitHub PR
```

> Run `/changelog "description"` before `/sync` to pre-populate the changelog entry.
> **Rule: All changes reach `main` via PR only —never direct push.**

---

## Global Financial Input Rules

- **Capital Stock (Equity Base)**: $1 to $10,000,000 USD.
- **Financial Seeds**: Must be positive values (> 0).
- **Quantity & Time**: Must be **Integers** (Whole Numbers) and positive (> 0).
- **Percentage Inputs**: Must be between 0% and 100%.
- **Exceptions**: Growth rates and inflation rates are NOT strictly capped at 0-100%.

---

## Language Policy

- **User Interaction**: Korean (—볥럢—
- **Code/Docs**: English (Master)
- **README Sync**: Whenever `README.md` is modified, `README.ko.md` MUST be updated simultaneously.

---

## Key Files

| File | Purpose |
|---|---|
| `docs/biz_logic.md` | **Constitution** —LaTeX formulas, GUA guards, Baseline Seed P&L |
| `docs/erd.md` | DB schema (Prisma) + SimulationState JSON structure |
| `docs/design.md` | Onyx 2.0 color tokens, typography, component specs |
| `src/lib/simulation.ts` | Main simulation orchestrator (`simulate()` function) |
| `src/lib/schemas.ts` | Zod runtime validators for all inputs |
| `src/lib/sampleData.ts` | ACME Baseline Seed —Harness reference state |
| `src/__tests__/` | Vitest harness suite (40 tests) |
| `skills/harness-verification/SKILL.md` | 5-gate validation protocol |
| `scripts/dev-sync.ps1` | Full git sync pipeline (Windows) |
| `scripts/dev-sync.sh` | Full git sync pipeline (bash) |
| `memory/MEMORY.md` | Development session log index |
| `AGENTS.md` | Master agent roster & orchestration matrix |

---

## Session Start Skills
<!-- Skills listed here are loaded at the start of EVERY session by ALL AI tools. -->
<!-- NOTE: This list may be dynamically expanded by the PM during the Kickoff Phase.-->
<!-- Format: `skills/<name>/SKILL.md` —reason / trigger                          -->
- `skills/harness-verification/SKILL.md` —always load for simulation integrity tasks
- `skills/prisma-7/SKILL.md` —load when the session touches `prisma/schema.prisma` or migrations

---

## Coding Guidelines

> These rules apply to every AI tool working in this project.
> Full rationale: [CONSTITUTION.md §8](../CONSTITUTION.md#8-coding-behavior-guidelines) (project-local variant, standalone)

### 1. Think Before Coding
- State assumptions explicitly before implementing. If uncertain, ask —don't guess silently.
- **Secrets**: Never hardcode passwords, API tokens, or keys. Always use env vars / `.env.sample`.

### 2. Simplicity First
- Write the minimum code that solves the problem. Nothing speculative.

### 3. Surgical Changes
- Touch only what is necessary. Don't "improve" adjacent code.

### 4. Goal-Driven Execution
- Convert every task into a verifiable goal before starting.

### 5. Response Language
- All **conversational** replies —**Korean (—볥럢—** by default.
- All code, config, commit messages, PR titles, branch names, **CHANGELOG.md**, and **memory/ logs** —**English only**.


<!-- AUTO-APPENDED FOR DEPLOYMENT -->
### Tracking Management: CHANGELOG vs. Memory
- **`CHANGELOG.md`**: For end-users and release notes. Record *what* changed (features, fixes) using structured categories.
- **`memory/` logs**: For developers and AI agents. Record *how* and *why* changes were made, including architectural decisions and debugging context.

### Auto-Updating & Context Maintenance
- **Trigger**: Agents MUST automatically append a summary to the `memory/MEMORY.md` or update architecture sections in `docs/context.md` whenever a significant architectural decision or multi-file feature is completed.
- **Archiving**: If `docs/context.md` or logs become too unwieldy, older decisions should be archived to `docs/history.md`.


## Dynamic Roster & Skills Note
**Note:** The agent and skills lists in this project may be dynamically expanded by the PM orchestrator during the Kickoff Phase based on emerging requirements.


### 8. File Encoding Rule (Markdown & Scripts)
- All text files, including Markdown (.md) and scripts (.ps1, .sh, .py, .js, etc.), must be saved as **UTF-8 (without BOM)**.
- Script outputs (Add-Content, Set-Content) must explicitly specify -Encoding UTF8.