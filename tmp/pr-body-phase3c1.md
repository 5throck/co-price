# feat: Phase 3-C (part 1) — Market Data Layer + Copilot Panel UI

## Summary
First half of Phase 3-C: consulting data ingestion (VW/GG surveys + competitor prices), real project-state wiring for the copilot ledger, and the user-facing copilot panel across all 16 locales.

> Stacked on #43 (Phase 3-B, merged).

## Changes

### Market data ingestion
- `src/lib/market-data.ts` — pure, unit-tested parsers: RFC-4180-subset CSV (quoted commas/doubled quotes), Zod row schemas
  - VW: strictly increasing thresholds (`too_cheap < bargain < expensive < too_expensive`)
  - GG: boolean-normalized purchase intent; CompetitorPrice: region/currency/date defaults
- `actions/market.ts`: ownership-guarded server actions (`saveVwResponses`, `importVwCsv`, `saveGgResponses`, `importGgCsv`, `saveCompetitorPrice`, `importCompetitorCsv`, `listMarketData`) — line-level import error reporting; canonical JSON payloads per approved batch schema

### Copilot: real data + UI
- `/api/copilot/chat` now loads the project's persisted state (`Project.stateData`, ownership-checked via `company.userId`) and runs diagnostics through `migrateStateFromDb` — the ledger reflects actual portfolio figures instead of a stub
- `CopilotPanel.tsx`: floating Onyx-toned panel — streaming deltas, **servedBy fallback badge**, suggestion chips, thinking state, advisory disclaimer footer; manual SSE client parsing (EventSource cannot POST)
- Mounted globally on `SimulationDashboard` with derived `activeProjectId`

### i18n (16 locales)
- 13 `copilot_*` keys translated and appended to every locale file; JSON.parse-verified via bun sweep
- `ru.json` rebuilt from its pre-existing empty stub (full Russian translation remains backlog)

## Verification
| Gate | Result |
|---|---|
| `bun run test` | ✅ **69/69** (12 files; +9 parser tests) |
| `bunx tsc --noEmit` | ✅ 0 errors |
| `bun run build` | ✅ exit 0 |
| Locale JSON sweep | ✅ 16/16 parse clean, `copilot_*` present |
| audit + pre-push hook | ✅ PASS |

## Remaining in 3-C (next increment)
- Snapshot comparison tri-view UI + snapshot actions
- CSV import / manual-entry forms wired to the new actions
- Executive PDF report enhancement
