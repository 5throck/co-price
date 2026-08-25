# feat: Variant Conversion Phase 2 — Governance Normalization, Docs Consolidation, ADRs

## Summary
Phase 2 of the v10.1 plan ([execution plan](memory/co-price-plan.md)): normalize all agents and skills to workspace schemas, restructure governance registries, consolidate `docs/`, and author foundational ADRs.

> Stacked on #40 (Phase 1, merged).

## Changes

### Agent governance (15 agents)
- All 12 existing agents normalized to `agent.schema.json` frontmatter (`status`, 4-platform `tier`, `version`, `lifecycle`) and migrated to the golden seven-section structure
- `pm.md` adopts the workspace `extends:` + `variant_overrides` pattern (dual lifecycle: build 5-phase + consulting engagement Diagnose→Design→Validate→Deliver)
- **New agents**: `pricing-strategist`, `market-intelligence-analyst`, `engagement-director`
- v10.1 amendments embedded: core-engine-dev AI-infrastructure scope, finance-strategy-lead multi-industry persona, ux-specialist user-guide ownership

### Skill registry (10 skills)
- Schema-compliant frontmatter (`owner`, `metadata.type`, `metadata.triggers`) on all skills; versions bumped to 2.x
- Catalog relocated `docs/SKILLS.md` → `skills/SKILLS.md`; new bilingual `skills/README.md`

### Registries & context
- `AGENTS.md`: rebuilt as a variant registry — roster tables, dispatch protocol, trigger matrix, role boundaries, dual-lifecycle phase gates, all wrapped in the six `VARIANT-*-START/END` marker pairs required by the promotion pipeline
- `CLAUDE.md` / `GEMINI.md`: identical-heading `## Co Price Context` sections (heading parity)
- `docs/lifecycle/{agents,skills}/`: 25 governance records (workspace convention)

### Docs consolidation
- Lowercase filenames across `docs/` (`BIZ_LOGIC.md`→`biz_logic.md`, …); 29 referencing files updated including `[Ref:]` Vitest tags
- `deployment.md` merged into `architecture.md` §5–§6 (stale npm commands → bun); `harness_protocol.md` absorbed into `skills/harness-verification/SKILL.md` v2.1.0 — `docs/` reduced 13→11 files
- `prd.md` roadmap synced with v10.1

### ADRs (`docs/adr/`)
| ADR | Decision |
|---|---|
| 0001 | Bun as single package manager |
| 0002 | Scenario B conversion via governance markers (no template inheritance) |
| 0003 | On-rails multi-provider copilot without LLM SDKs |
| 0004 | Consulting analytics as deterministic engine modules |
| 0005 | Docs consolidation & lowercase naming standard |

## Verification
| Gate | Result |
|---|---|
| `validate-agents.ts` | ✅ 15 files · 0 errors / 0 warnings |
| `validate-skills.ts` | ✅ 10 files · 0 errors / 0 warnings |
| `bun run test` | ✅ 40/40 (9 files) |
| Stale reference greps (old filenames) | ✅ 0 remaining |

## Notes
- PowerShell `-ne` is case-insensitive — reference rewriting initially no-op'd until switched to `[StringComparison]::Ordinal`; recorded in memlog.
