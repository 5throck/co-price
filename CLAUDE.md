# CLAUDE.md - co-price

**Claude Code (CLI & Desktop App)** configuration for the co-price project.

> **Doc intent:** This file is Claude Code-specific behavioral configuration.
> Shared project context (architecture, tech stack, business logic, coding guidelines) lives in [`docs/context.md`](docs/context.md).
> Agent roles live in [`agents/*.md`](agents/) and [`AGENTS.md`](AGENTS.md).

---

## Co Price Context

### Role Override
The workspace PM role is specialized here as **Pricing Consulting Orchestrator**:
it runs the AIG 5-phase build lifecycle and a consulting engagement lifecycle
(Diagnose → Design → Validate → Deliver). The flat PM Gateway is preserved — PM
remains the only dispatcher; specialists accept work exclusively via PM.

### Domain
Financial simulation and pricing consulting for multi-product, multi-channel
businesses: double-entry P&L projection, benchmark diagnostics, market research
(Van Westendorp / Gabor-Granger), cost-shock sensitivity, distribution trade-line
management, and an on-rails AI copilot (the LLM cites engine-computed figures only,
never computes its own).

### Non-Negotiable Boundaries
1. Harness order is immutable: BIZ_LOGIC LaTeX → `[Ref:]` tests → engine code.
2. Currency math via mathjs wrappers only (`fAdd/fSub/fMul/fDiv`); quantities are integers.
3. All changes reach `main` via PR only; the audit gate must exit 0.
4. `PRICE_*` keys and all secrets never leave env files.
5. Client-facing deliverables require human approval before export.
6. Every user-facing string exists in all 16 locales within the same PR.

### Review Model
Three-stage review everywhere: AI 1st (formal) → AI 2nd (cross-domain AI) →
human final. A same-domain second review is void. Silence is never approval.
Per-PR verification chain: `cpa-auditor` · `security-auditor` · `security-monitor` ·
`l10n-auditor` (+ `qa-tester` after UI; `copilot-onrails-audit` after AI-layer writes).

### Lifecycle Rules

| Modified file | Required follow-up |
|---|---|
| `docs/biz_logic.md` | new/updated `[Ref:]` tests before implementation |
| `prisma/schema.prisma` | Zod sync via `security-auditor`; user approval pre-required |
| `src/lib/simulation.ts`, `engine/*` | run `harness-verification` skill |
| `src/lib/ai/**` | run `copilot-onrails-audit` skill |
| `locales/*.json` | run `i18n-audit` skill |
| UI components | `qa-tester` mounting checks; update user guides if flows changed |

---

## Session Start

At the start of every Claude Code session, run this checklist:

```
0. git config core.hooksPath .githooks   # activate hooks (run once per clone)
1. Read CONSTITUTION.md                   # project-local governance (AIG variant, standalone)
2. Read docs/context.md                  # immutable identity (architecture, standards) ??BIZ_LOGIC, agents, workflow
3. Read docs/co-price.context.md         # variant config (agents, skills, workflow)
   Read AGENTS.md                        # canonical roster & dispatch
4. Read memory/MEMORY.md                 # recent changes and session history (skip if absent)
5. Load skills listed in docs/context.md ## Session Start Skills
```

---

## CLI vs Desktop App

| Environment | PostToolUse hook fires? | Action if not |
|-------------|:-----------------------:|---------------|
| Claude Code CLI | ?볾utomatic | ??
| Claude Code Desktop App | ?봏ever | Run `bun scripts/audit.ts` manually before committing |

> **Recommended split:**
> - **CLI** ?봞utomated workflows, hook-driven audit, multi-agent orchestration.
> - **Desktop App** ?봒R monitoring, visual diff review, parallel sessions.

---

## Claude Code Settings

- `.claude/settings.json` ?봲hared team config (committed to repo)
- `.claude/settings.local.json` ?봯ersonal git/gh write permissions (gitignored)
- `.claude/commands/` ?봲lash commands auto-registered as Skills

---

## Slash Commands

| Command | Purpose |
|---------|---------|
| `/changelog "description"` | Add entry to `CHANGELOG.md [Unreleased]` |
| `/sync "feat: ..."` | Full pipeline ?봫emlog ?봠hangelog ?봞udit ?봠ommit ?봒R |
| `/memlog "summary"` | Append session entry to `memory/YYYY-MM-DD.md` only |
| `/new-task "task name"` | Create task tracking block in today's memory log |

---

## Hooks

A `PostToolUse` hook fires after every `Write` or `Edit` call and runs `scripts/audit.ts`.

`audit.ts` checks: CHANGELOG.md existence 夷?biz_logic.md integrity 夷?absolute path detection 夷?broken markdown links 夷?`.sh`/`.ps1` script pairing.

---

## Git Hooks

Install project hooks once per clone:

```bash
git config core.hooksPath .githooks
```

| Hook | Trigger | Action |
|------|---------|--------|
| `.githooks/pre-commit` | Every commit | Blocks commit if `CHANGELOG.md` not staged (skips `memory/`-only commits) |

---

## Behavioral Rules

### Response Language
- All **conversational** replies ??*Korean (??볥럢??* by default.
- All code, config, commit messages, PR titles, branch names ??*English only**.

### Plan Mode
Enter plan mode (`EnterPlanMode`) when:
- User requests a new feature or significant refactor
- The change touches more than 2 files
- DB schema (Prisma) or core simulation logic changes

### Task Tracking
- Call `TaskCreate` before starting any multi-step work
- Set status `in_progress` before beginning each atomic step
- Set status `completed` immediately after verification
- Never leave tasks `in_progress` at end of session

### Subagent Pattern
Each implementation task follows a 3-role review cycle:
1. **Implementation subagent** executes the task
2. **Spec-compliance subagent** verifies against `docs/biz_logic.md` (`[Ref: BIZ_LOGIC.Section_X]`)
3. **Code-quality subagent** checks for bugs and style issues

### Math Integrity Rule
- Always map test assertions back to `biz_logic.md` using `[Ref: BIZ_LOGIC.Section_X]`
- Use `mathjs` for all numeric operations ?봭ever native JS arithmetic for financial calculations

---

## Git

Follow conventions in [`docs/context.md`](docs/context.md).
Always append to AI-generated commit messages:

```
Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>
Co-Authored-By: Gemini <noreply@google.com>
```

---

## CLI Commands

```bash
bun run dev       # Development server at http://localhost:9981
bun run test      # Vitest harness (40 tests)
bun scripts/dev-sync.ts "feat: description"    # Full sync pipeline
bun scripts/audit.ts                            # Documentation audit only

```

---

*Last Updated: 2026-08-25*


### Optimal Interaction Guidelines
- **XML Tagging**: Utilize XML tags like `<thought>`, `<plan>`, and `<execution>` to structure complex reasoning and plans before generating final responses.
- **Tone**: Maintain an objective, highly analytical tone. Focus on systematic execution.


