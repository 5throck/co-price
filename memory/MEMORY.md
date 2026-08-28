# Memory Index

## Sessions

| Date | Summary |
|------|---------|

This directory stores date-stamped development logs for the **Pricing Mgmt Simulation** project.

---

## When to Read

Do **not** open memory files at session start. Consult the relevant date file only when:
- A recurring or hard-to-diagnose bug occurs
- You need to verify a past design decision
- You are investigating why something was implemented a certain way

## When to Write

After every session in which a feature, fix, or significant change is made,
append to `memory/YYYY-MM-DD.md` (create the file if it does not exist).

Required fields per entry:
- Feature/module name and file paths
- Purpose summary
- Key technical decisions
- Issue history (symptom —root cause —resolution)
- Formula/math changes (must reference prd.md)

---

## Log Files

| Date | Summary |
|------|---------|
| [2026-05-23](2026-05-23.md) | consolidate documentation into docs folder and fix structural path references |
| [2026-05-23](2026-05-23.md) | feat: backport security governance and auto-dating hooks |
| [2026-05-24](2026-05-24.md) | revert: restore codegraph MCP config to global .mcp.json |
| [2026-05-25](2026-05-25.md) | refactor: sync hybrid scripting settings and remove cmd files |
| [2026-08-25](2026-08-25.md) | fix: docs-vs-code audit remediation (GUA-01/03, BEP, precision, financials persistence, currency.ts encoding) |
| [2026-08-27](2026-08-27.md) | chore: template-readiness fixes for co-price variant |
| [2026-08-28](2026-08-28.md) | feat: hiring lag engine (PRD v4.1) + governance P2 variant.json normalization |

## Meetings

| Date | Topic | File |
|------|-------|------|

## ADRs

| ID | Title | Status | File |
|----|-------|--------|------|
