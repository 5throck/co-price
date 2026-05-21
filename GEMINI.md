# Gemini AI Context

This document defines specific execution paths when using Gemini Agent (`.gemini/`) to interact with this repository.

## 📌 Single Source of Truth
- **Core Rules & Persona**: Do NOT look for complex agent rules here. All operational rules, technology stack definitions, and multi-agent directives are centralized in `docs/context.md`. YOU MUST read `docs/context.md` upon initialization.
- **Agent Definitions**: See `AGENTS.md` and the `agents/` folder.
- **Skills**: Verification and audit procedures are in `skills/`.

## 🤖 Gemini Specific Workflow
- **Planning Mode**: Use the `implementation_plan.md` artifact to present major changes before proceeding.
- **Subagent Instantiation**: Use `define_subagent` and `invoke_subagent` tools to dynamically spawn the personas listed in `agents/` for concurrent background processing.
- **Artifacts**: Leverage `task.md` for check-lists and `walkthrough.md` for final summaries.

## 🛠️ CLI Execution
- **Dev Server**: `npm run dev`
- **Testing**: `npm run test` (Vitest test harnesses)
- **Git Sync**: `node scripts/git-auto-sync.mjs "commit message"`
