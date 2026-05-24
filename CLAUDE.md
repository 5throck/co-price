# CLAUDE.md —Pricing-Mgmt-Simulation

**Claude Code (CLI & Desktop App)** configuration for the Pricing Management Simulation project.

> **Doc intent:** This file is Claude Code-specific behavioral configuration.
> Shared project context (architecture, tech stack, business logic, coding guidelines) lives in [`docs/context.md`](docs/context.md).
> Agent roles live in [`agents/*.md`](agents/) and [`AGENTS.md`](AGENTS.md).

---

## Session Start

At the start of every Claude Code session, run this checklist:

```
0. git config core.hooksPath .githooks   # activate hooks (run once per clone)
1. Read https://raw.githubusercontent.com/5throck/ai-workspace-standards/main/CONSTITUTION.md               # workspace design standard
2. Read docs/context.md                  # project knowledge ??BIZ_LOGIC, agents, workflow
3. Read AGENTS.md                        # agent roster
4. Read memory/MEMORY.md                 # recent changes and session history (skip if absent)
5. Load skills listed in docs/context.md ## Session Start Skills
```

---

## CLI vs Desktop App

| Environment | PostToolUse hook fires? | Action if not |
|-------------|:-----------------------:|---------------|
| Claude Code CLI | —Automatic | —|
| Claude Code Desktop App | —Never | Run `bash scripts/audit.sh` manually before committing |

> **Recommended split:**
> - **CLI** —automated workflows, hook-driven audit, multi-agent orchestration.
> - **Desktop App** —PR monitoring, visual diff review, parallel sessions.

---

## Claude Code Settings

- `.claude/settings.json` —shared team config (committed to repo)
- `.claude/settings.local.json` —personal git/gh write permissions (gitignored)
- `.claude/commands/` —slash commands auto-registered as Skills

---

## Slash Commands

| Command | Purpose |
|---------|---------|
| `/changelog "description"` | Add entry to `CHANGELOG.md [Unreleased]` |
| `/sync "feat: ..."` | Full pipeline —memlog —changelog —audit —commit —PR |
| `/memlog "summary"` | Append session entry to `memory/YYYY-MM-DD.md` only |
| `/new-task "task name"` | Create task tracking block in today's memory log |

---

## Hooks

A `PostToolUse` hook fires after every `Write` or `Edit` call and runs `scripts/audit.sh`.

`audit.sh` checks: CHANGELOG.md existence 쨌 BIZ_LOGIC.md integrity 쨌 absolute path detection 쨌 broken markdown links 쨌 `.sh`/`.ps1` script pairing.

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
- All **conversational** replies —**Korean (?쒓뎅—** by default.
- All code, config, commit messages, PR titles, branch names —**English only**.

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
2. **Spec-compliance subagent** verifies against `docs/BIZ_LOGIC.md` (`[Ref: BIZ_LOGIC.Section_X]`)
3. **Code-quality subagent** checks for bugs and style issues

### Math Integrity Rule
- Always map test assertions back to `BIZ_LOGIC.md` using `[Ref: BIZ_LOGIC.Section_X]`
- Use `mathjs` for all numeric operations —never native JS arithmetic for financial calculations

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
npm run dev       # Development server at http://localhost:3000
npm run test      # Vitest harness (36 tests)
bash scripts/dev-sync.sh "feat: description"   # Full sync pipeline
.\scripts\dev-sync.ps1 "feat: description"     # Windows
bash scripts/audit.sh                          # Documentation audit only
```

---

*Last Updated: 2026-05-24*


### Optimal Interaction Guidelines
- **XML Tagging**: Utilize XML tags like `<thought>`, `<plan>`, and `<execution>` to structure complex reasoning and plans before generating final responses.
- **Tone**: Maintain an objective, highly analytical tone. Focus on systematic execution.

