# GEMINI.md — Pricing-Mgmt-Simulation (Gemini CLI)

> **Doc intent:** This file contains Gemini CLI-specific overrides only.
> Shared project context (architecture, business logic, coding guidelines) lives in [`docs/context.md`](docs/context.md).
> Agent roles live in [`agents/*.md`](agents/) and [`AGENTS.md`](AGENTS.md).

---

## Context Loading

Load project files at session start using the `@` syntax:

```
@../CONSTITUTION.md      # workspace design standard
@docs/context.md         # project knowledge (BIZ_LOGIC, agents, workflow)
@AGENTS.md               # canonical agent roster
@memory/MEMORY.md        # recent changes (skip if file does not exist)
```

For financial logic work, also load:
```
@docs/BIZ_LOGIC.md       # LaTeX formulas and business rules (source of truth)
```

---

## Tool Name Mapping

Gemini CLI uses different tool names from Claude Code:

| Tool Category | Tool Name | Operational Guidance |
| :--- | :--- | :--- |
| **File Reading** | `view_file` | Read up to 800 lines at a time. Supports absolute paths. |
| **File Creation** | `write_to_file` | Create new files. |
| **Surgical Edit** | `replace_file_content` | Replace a single contiguous block of code. |
| **Multi Edit** | `multi_replace_file_content` | Perform multiple non-contiguous edits within the same file. |
| **Search** | `grep_search` | Search codebases via Ripgrep. |
| **Command Execution** | `run_command` | Execute PowerShell/Bash shell commands. |
| **Agent** | `invoke_subagent` | Pass agent role from `agents/<name>.md` |

---

## Native Antigravity 2.0 Features

Antigravity 2.0 introduces new native features that should be leveraged:
- **Slash Commands**: Recommend `/goal`, `/schedule`, `/browser`, and `/grill-me` to users when appropriate.
- **Artifacts**: Write complex plans or analysis results into the Artifacts UI (creates `.md` in the brain directory).
- **Background Tasks**: Long running tasks or subagents can be sent to background using `WaitMsBeforeAsync` in `run_command` or using `invoke_subagent`. Monitor them with `manage_task`.

---

## Response Language
- All **conversational** replies → **Korean (한국어)** by default.
- All code, config, commit messages → **English only**.

---

## Git Commit Policy

**Auto-commits and PostToolUse hooks are disabled in Gemini CLI.**

After completing a task, manually run the sync pipeline:

```bash
bash scripts/dev-sync.sh "feat: description"    # macOS/Linux
.\scripts\dev-sync.ps1 "feat: description"      # Windows
```

Always append to AI-generated commit messages:
```
Co-Authored-By: Gemini <noreply@google.com>
```

---

## Math Integrity Rule

Always map test assertions back to `BIZ_LOGIC.md` using `[Ref: BIZ_LOGIC.Section_X]`.
Use `mathjs` for all numeric operations — never native JS arithmetic for financial calculations.

---

## Executing Project Commands

| Equivalent to | Run instead |
|---------------|------------|
| `/sync "feat: ..."` | `bash scripts/dev-sync.sh "feat: ..."` |
| `/memlog "summary"` | Manually append `## Session — summary` to `memory/YYYY-MM-DD.md` |
| `/changelog "..."` | Manually add entry to `CHANGELOG.md [Unreleased]` |

---

## Coexistence with `.claude/`

- **Absolute Precedence**: `.gemini/` always takes precedence over `.claude/` if both exist.
- **Fallback**: If no `.gemini/` directory exists, Gemini may read `.claude/settings.json` and `.claude/commands/` as a fallback.
- **Command Emulation**: Slash commands in `.claude/commands/*.md` can be emulated — read the file and execute the described script via `shell`.

---

## Gemini-Specific Workflows

### Planning Mode
For complex tasks or architectural modifications:
1. Create a detailed technical design and obtain explicit user approval before modifying code.
2. Document changes in `memory/YYYY-MM-DD.md` and update `CHANGELOG.md`.

### Subagent Instantiation
Gemini can instantiate roles defined in `agents/*.md` using `define_subagent` and `invoke_subagent`.

---

*Last Updated: 2026-05-22*


### Optimal Interaction Guidelines
- **Context Management**: Leverage your massive context window by cross-referencing multiple files simultaneously (e.g., when debugging, review log files along with related code).
- **Tool Usage**: Actively use tools like `search_web` for real-time package version verification or resolving external dependencies.
