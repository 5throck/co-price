# GEMINI.md - co-price

> **Doc intent:** This file contains Gemini CLI-specific overrides only.
> Shared project context (architecture, business logic, coding guidelines) lives in [`docs/context.md`](docs/context.md).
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

## Context Loading

Load project files at session start using the `@` syntax:

```
@CONSTITUTION.md                              # project-local governance (AIG variant, standalone)
@docs/context.md                             # immutable identity (architecture, standards)
@docs/co-price.context.md                    # variant config (agents, skills, workflow)
@AGENTS.md                                   # canonical agent roster
@memory/MEMORY.md                            # recent changes (skip if file does not exist)
@skills/harness-verification/SKILL.md        # 5-gate simulation integrity validation
```

For financial logic work, also load:
```
@docs/biz_logic.md       # LaTeX formulas and business rules (source of truth)
```

---

## Tool Name Mapping & Safeguards

Gemini CLI uses different tool names from Claude Code:

| Tool Category | Tool Name | Operational Guidance |
| :--- | :--- | :--- |
| **File Reading** | `view_file` | Read up to 800 lines at a time. Supports absolute paths. |
| **File Creation** | `write_to_file` | Create new files. Supports `IsArtifact` and structured `ArtifactMetadata` block. |
| **Surgical Edit** | `replace_file_content` | Replace a single contiguous block of code. Specify `StartLine`, `EndLine`, `TargetContent`, and `ReplacementContent` with 100% exact leading whitespace matching. |
| **Multi Edit** | `multi_replace_file_content` | Perform multiple non-contiguous edits within the same file simultaneously. Order chunks descendingly (bottom-to-top) to avoid line offsets. |
| **Search** | `grep_search` | Search codebases via Ripgrep. Keep `MatchPerLine: true` for line-by-line matches. Apply partitioning if matches exceed 50. |
| **Command Execution** | `run_command` | Execute PowerShell/Bash shell commands. Returns task process IDs. NEVER use `cd` commands. |
| **Agent** | `invoke_subagent` | Pass agent role from `agents/<name>.md` |

#### ?슚 Surgical Multi-Replace Offset Safeguard
When calling `multi_replace_file_content` with multiple `ReplacementChunks`, the line numbers of subsequent target blocks will shift if previous edits change the line count.
- **Rule**: Sort and process `ReplacementChunks` from the **bottom of the file to the top** (descending order of line numbers: largest `StartLine` first).

#### ?슚 Grep Search 50-Match Cap Safeguard
The `grep_search` tool silently truncates results at exactly **50 matches**.
- **Rule**: If a search yields 50 results, do **NOT** assume you have all occurrences.
- **Remediation**: Partition the search by targeting specific subdirectories or applying restrictive file glob filters via the `Includes` parameter (e.g., `["*.ts"]`).

---

## Native Antigravity 2.0 Features

Antigravity 2.0 introduces new native features that should be leveraged:
- **Slash Commands**: Recommend `/goal`, `/schedule`, `/browser`, and `/grill-me` to users when appropriate.
- **Artifacts**: Write complex plans or analysis results into the Artifacts UI (creates `.md` in the brain directory). Set `IsArtifact: true` with accurate `ArtifactMetadata`.
- **Background Tasks**: Long-running tasks or subagents can be sent to background using `WaitMsBeforeAsync` in `run_command` or using `invoke_subagent`. Monitor them with `manage_task`.

---

## Response Language
- All **conversational** replies ??*Korean (??볥럢??* by default.
- All code, config, commit messages ??*English only**.

---

## Git Commit Policy

**Auto-commits and PostToolUse hooks are disabled in Gemini CLI.**

> **Note**: `.gemini/settings.json` contains a `PostToolUse` hook definition (using Gemini tool names) for documentation purposes, but hooks are currently **inert** in Gemini CLI / Antigravity sessions. Manually run `bun scripts/audit.ts` after edits before committing.

After completing a task, manually run the sync pipeline:

```bash
bun scripts/dev-sync.ts "feat: description"
```

Always append to AI-generated commit messages:
```
Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>
Co-Authored-By: Gemini <noreply@google.com>
```

---

## Math Integrity Rule

Always map test assertions back to `biz_logic.md` using `[Ref: BIZ_LOGIC.Section_X]`.
Use `mathjs` for all numeric operations ?봭ever native JS arithmetic for financial calculations.

---

## Executing Project Commands

| Equivalent to | Run instead |
|---------------|------------|
| `/sync "feat: ..."` | `bun scripts/dev-sync.ts "feat: ..."` |
| `/memlog "summary"` | Manually append `## Session ??summary` to `memory/YYYY-MM-DD.md` |
| `/changelog "..."` | Manually add entry to `CHANGELOG.md [Unreleased]` |

---

## Coexistence with `.claude/`

- **Absolute Precedence**: `.gemini/` always takes precedence over `.claude/` if both exist.
- **Fallback**: If no `.gemini/` directory exists, Gemini may read `.claude/settings.json` and `.claude/commands/` as a fallback.
- **Command Emulation**: Slash commands in `.claude/commands/*.md` can be emulated ?봱ead the file and execute the described script via `shell`.

---

## Gemini-Specific Workflows

### Planning Mode & Artifact Specifications

Enter Planning Mode for complex tasks or architectural modifications. Leverage these three Markdown artifacts (set `IsArtifact: true` with accurate metadata):

#### 1. `implementation_plan.md`
*Path: `<appDataDir>\brain\<session-id>\implementation_plan.md`*
- **Purpose**: Detailed technical design document presented to the user for feedback and approval.
- **Metadata**: `ArtifactType: "implementation_plan"`, `RequestFeedback: true`.
- **Governance**: Stop and wait for explicit user approval before modifying any application source code.

#### 2. `task.md`
*Path: `<appDataDir>\brain\<session-id>\task.md`*
- **Purpose**: Running TODO list to track development progress dynamically.
- **Metadata**: `ArtifactType: "task"`.
- **Syntax**: `- [ ]` uncompleted 夷?`- [/]` in progress 夷?`- [x]` completed.

#### 3. `walkthrough.md`
*Path: `<appDataDir>\brain\<session-id>\walkthrough.md`*
- **Purpose**: Post-implementation document summarizing changes, test logs, and manual validation details.
- **Metadata**: `ArtifactType: "walkthrough"`.

After changes are verified, summarize outcomes in `memory/YYYY-MM-DD.md` and update `CHANGELOG.md`.

### Subagent Instantiation & Async Orchestration

#### Define Subagent (`define_subagent`)
```json
{
  "name": "spec-compliance",
  "description": "Verifies implementation against biz_logic.md formulas",
  "system_prompt": "You are a spec-compliance reviewer...",
  "enable_write_tools": false,
  "enable_subagent_tools": false
}
```

#### Invoke Subagent (`invoke_subagent`)
```json
{
  "Subagents": [
    {
      "TypeName": "spec-compliance",
      "Role": "Spec Compliance Reviewer",
      "Prompt": "Verify src/ changes against biz_logic.md using [Ref: BIZ_LOGIC.Section_X] notation"
    }
  ]
}
```

#### Communication (`send_message`)
Interact with spawned agents via their unique `conversationID`.
**Reactive Wakeup**: Do not poll in a loop ?봲imply yield execution and the platform wakes you automatically when an agent replies or a background task completes.


#### Superpowers Plugin & Cost Optimization (3-Tier Strategy)
The PM agent MUST leverage the **`superpowers`** plugin (e.g., `subagent-driven-development`, `dispatching-parallel-agents`) for multi-agent harness engineering using a 3-tier model strategy:
**Model Selection Overrides** (overridden per subagent invocation when appropriate):
- **High-tier (Design/Planning)** ??`gemini-3.1-pro` (Parameter: `thinking_level="medium"`): Complex reasoning, architectural design, planning, and PM orchestration.
- **Medium-tier (Review/QA)** ??`gemini-3.5-flash` (Parameter: `thinking_level="medium"`): Code review, testing, PR review, and quality gates (`verification-before-completion`). Supervises the Low-tier.
- **Low-tier (Execution/Coding)** ??`gemini-3.5-flash` (Parameter: `thinking_level="low"`): Fast, repetitive coding, boilerplate generation, or strictly scoped sub-agent tasks.

---

### Optimal Interaction Guidelines
- **Context Management**: Leverage your massive context window by cross-referencing multiple files simultaneously (e.g., when debugging, review log files along with related code).
- **Tool Usage**: Actively use tools like `search_web` for real-time package version verification or resolving external dependencies.

---

*Last Updated: 2026-08-25*



