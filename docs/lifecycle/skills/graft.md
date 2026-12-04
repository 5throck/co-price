# graft Skill Lifecycle

## Registration Summary

- **Skill**: graft
- **Registered**: 2026-10-01 (workspace `skills/graft/SKILL.md`; registry row
  added in the 2026-10-01 template sync wave, commit 3e9bcca lineage)
- **Type**: process (workspace `skills/` SSOT)
- **Owner**: pm
- **Purpose at registration**: repo-context-graph retrieval discipline —
  `graft ask` / `grep` / `skeleton` / `callers` / `map` / `build` / `check`
  over the `graft/` index before grepping or reading source files

## Created

2026-12-04 (record backfill — the skill predates this record; active since at
least 2026-10-01 per the original registry row and frontmatter `last_reviewed`)

## Phase History

| Date | From | To | Reason | Approver |
|------|------|-----|---------|----------|
| 2026-12-04 | production | deprecated | User-ordered deprecation — superseded by Trail repo-context tooling (DEC-20261204-02) | pm |

## Current Phase

**deprecated** (2026-12-04) — removal review scheduled by **2027-01-03**.

## Changelog

### 1.0.1 — 2026-12-04 (deprecation)

- Frontmatter: `status: active` → `deprecated`; `superseded_by: none` added
  (the successor is Trail tooling, not a skill — it is named in the
  description instead); `metadata.triggers` stripped so the skill stops
  auto-activating (`verify-skills.ts` accepts an empty trigger list for
  deprecated skills — no placeholder trigger needed); `version` 1.0.0 → 1.0.1;
  `last_reviewed: 2026-12-04`; `owner: pm` retained; deprecation banner
  prepended to the body, remainder kept as historical reference.
- Evidence: user directive 2026-12-04; the `graft` binary is absent from PATH
  (the `prerequisites: graft CLI` is unsatisfiable); the registry row had
  already been dropped from `skills/SKILLS.md` in the 0.27.0 → 0.29.0
  template delivery (commit 9ca9f12); residuals remained in
  `docs/VERSION_MANIFEST.md` (~line 68, still `active 1.0.0`),
  `.agents/mcp.json` (dead `graft` MCP server), and `CODEX.md`
  (~lines 76–81, graft MCP registration prose).
- Successor: Trail repo-context tooling — `trail ask` / `grep` / `skeleton` /
  `callers` / `map` and the `trail` MCP server; migration design
  `2026-10-31-graft-trail-migration` (workspace root `docs/designs/`).
- Ruling: `docs/decisions/DEC-20261204-02.md` (agent: pm, status: accepted).
- Planned removal review: **2027-01-03** — must run before the removal date
  passes (an expired removal date on a still-present skill fails
  `scripts/skill-lifecycle-audit.ts`).

## Acceptance Criteria

### Deprecated Phase

- [x] Frontmatter: `status: deprecated`, `superseded_by` present, version
      bumped 1.0.0 → 1.0.1, `last_reviewed` 2026-12-04, `owner: pm` retained
- [x] `skills/SKILLS.md` registry row re-added as deprecated with
      removal-date 2027-01-03
- [x] Dead `graft` MCP server removed from `.agents/mcp.json` (`trail` retained)
- [x] `CODEX.md` graft MCP section rewritten truthfully (workspace
      context-graph server is Trail, registered in `.agents/mcp.json` as
      `{command: "trail", args: ["mcp"]}`; `.codex/config.toml` registers
      `[mcp_servers.trail]`)
- [x] Platform mirrors re-distributed via `bun scripts/sync-skills.ts`
- [x] Derived artifacts regenerated: `docs/VERSION_MANIFEST.md`,
      `docs/skill-graph.json` / `docs/skill-graph.md`
- [ ] Removal review by 2027-01-03 confirms no live references, then removal
      follows the skill-lifecycle-manager Remove procedure

## Metadata
- **Version**: 1.0.1

- **Current Phase**: deprecated
- **Owner**: pm
- **Version at record creation**: 1.0.1
- **Last Updated**: 2026-12-04
