# CLAUDE.md - co-price

**Claude Code (CLI & Desktop App)** configuration for the co-price project.

> **Doc intent:** This file is Claude Code-specific behavioral configuration.
> Shared project context (architecture, tech stack, business logic, coding guidelines) lives in [`docs/context.md`](docs/context.md).
> Agent roles live in [`agents/*.md`](agents/) and [`AGENTS.md`](AGENTS.md).

---

## Session Start

At the start of every Claude Code session, run this checklist:

```
0. git config core.hooksPath .githooks   # activate hooks (run once per clone)
1. Read CONSTITUTION.md                   # project-local governance (AIG variant, standalone)
2. Read docs/context.md                  # immutable identity (architecture, standards)
3. Read docs/co-price.context.md         # variant config — tech stack, agents, skills, workflow,
                                          # Role Override, Review Model, Lifecycle Rules, Guidelines
   Read AGENTS.md                        # canonical roster & dispatch
4. Read memory/MEMORY.md                 # recent changes and session history (skip if absent)
5. Load skills listed in docs/co-price.context.md ## Session Start Skills
```

---

## Subagent Pattern

Each implementation task follows a 3-role review cycle:
1. **Implementation subagent** executes the task
2. **Spec-compliance subagent** verifies against `docs/biz_logic.md` (`[Ref: BIZ_LOGIC.Section_X]`)
3. **Code-quality subagent** checks for bugs and style issues

---

## Git

Follow conventions in [`docs/context.md`](docs/context.md).
Always append to AI-generated commit messages:

```
Co-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>
Co-Authored-By: Gemini <noreply@google.com>
```

---

## CLI Commands

```bash
bun run dev       # Development server at http://localhost:9981
bun run test      # Vitest harness
bun scripts/dev-sync.ts "feat: description"    # Full sync pipeline
bun scripts/audit.ts                            # Documentation audit only
```

---

*Last Updated: 2026-08-28 — moved Co Price Context (Role Override, Domain, Non-Negotiable Boundaries,
Review Model, Lifecycle Rules) and duplicated common-CLAUDE.md content into docs/co-price.context.md;
see [docs/co-price.context.md](docs/co-price.context.md) for the customization layer.*

