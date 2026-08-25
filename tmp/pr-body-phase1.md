# feat: Variant Conversion Phase 1 — Governance Markers + npm→Bun Migration

## Summary
Phase 1 of the approved v10.1 variant plan ([plan](memory/co-price-plan.md)): convert the standalone repo into a workspace-compliant **Scenario B** variant and standardize on **bun**.

## Changes

### Variant governance (Scenario B)
- `variant.json` — `variant_type: consulting`, manifests for agents/skills incl. planned v10.1 items
- `_ORIGIN.md` — provenance + reconcile-survival notes (standalone origin, common-synced assets table)
- `_COMMON_VERSION.md` — snapshot vs `templates/common@0.5.3` (`ai_workspace@145adb4d`)
- `.claude/template-version.txt` — enables future upgrade tooling
- `memory/co-price-plan.md` — registered execution plan
- `docs/user-guide.md` + `docs/user-guide_ko.md` — WS-11 user-guide pair

### Naming unification → `co-price`
- package.json name (`temp-app`), titles in CLAUDE/GEMINI/CONSTITUTION/CONTRIBUTING/CHANGELOG, `docs/context.md`, stale `.gemini/settings.local.json` paths

### Package manager: npm → bun
- `package-lock.json` removed; `bun.lock` is the single lock source
- `setup` script → `bun install && prisma generate && prisma db push`
- Dockerfile deps stage: node:22-alpine + oven/bun binary, `bun install --frozen-lockfile`; builder/runner stay Node 22 (Next standalone)
- Docs env sections updated (README ×2, context.md, CLAUDE.md, CONTRIBUTING.md)

### Build fixes surfaced by the migration gate
- `next.config.ts`: pin `outputFileTracingRoot` (parent workspace bun.lock caused wrong root inference)
- `locales/ru.json`: strip stray UTF-8 BOM that blocked Turbopack JSON parsing (content was an empty `{}` stub since inception; en fallback unchanged; ru translation logged as backlog)

### Tooling fix
- `scripts/dev-sync.ps1`: move `param()` to first statement — it previously sat after executable code so the `$Msg` argument was silently ignored (this PR itself was created via the default message; branch name reflects that)

## Verification
| Gate | Result |
|---|---|
| `bun install` | ✅ lockfile saved |
| `bunx prisma generate` | ✅ client v7.8.0 |
| `bun run test` | ✅ 40/40 (9 files) |
| `bun run build` | ✅ exit 0 |
| Smoke `node .next/standalone/server.js` → GET /login | ✅ HTTP 200 |
| `scripts/audit.ps1` (+ pre-push hook) | ✅ all PASS |

## Notes / Deferred
- `upgrade-project.ts --variant co-price` not executed: tool requires a registered template in workspace `templates/`; pointing at another template would overwrite the AIG roster. Template promotion (Phase C pipeline) deferred per plan.
- Russian locale translation content — backlog.
