# Claude Operational Guide

This document defines specific execution paths when using Claude Code (`.claude/`) to interact with this repository.

## 📌 Single Source of Truth
- **Core Rules & Persona**: Do NOT look for complex agent rules here. All operational rules, technology stack definitions, and multi-agent directives are centralized in `docs/context.md`. YOU MUST read `docs/context.md` upon initialization.
- **Agent Definitions**: See `AGENTS.md` and the `agents/` folder.
- **Skills**: Verification and audit procedures are in `skills/`.

## 🛠️ CLI Execution
- **Dev Server**: `npm run dev`
- **Testing**: `npm run test` (Vitest test harnesses)
- **Git Sync**: `node scripts/git-auto-sync.mjs "commit message"`

## ⚠️ Claude Specific Behavior
- Always map test assertions back to BIZ_LOGIC.md using `[Ref: BIZ_LOGIC.Section_X]`.
- Respect `.gemini` overrides if operating in a dual-LLM environment.
