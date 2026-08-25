# feat: Phase 3-C (part 2) — Scenario Snapshots Tri-View + Market Data Tab

## Summary
Completes the user-facing half of Phase 3-C: scenario snapshot freeze/compare with a yearly **revenue · OP-margin · units** tri-view, and dashboard tabs for market research data entry.

> Stacked on #44 (Phase 3-C part 1, merged).

## Changes

### Spec-first aggregation (`biz_logic.md` §6.5)
- Additive yearly cells `(Revenue, OP, Qty, Marginᴼᴾ)`; Δ% against baseline A with
  `null` when the baseline cell is zero — documented before implementation.

### Snapshot engine + actions
- `src/lib/engine/snapshot-compare.ts` — pure `buildYearlyTriView()` (+4 tests)
- `actions/snapshots.ts`: ownership-guarded `createSnapshotAction` (freezes current
  `stateData`), `listSnapshotsAction`, `deleteSnapshotAction`,
  `compareSnapshotsAction` — **both frozen states are re-simulated through the live
  engine**, so comparisons remain valid as the engine evolves.

### New dashboard tabs
- `Scenario Compare` — freeze current state (label input), select exactly two
  snapshots, tri-view table with colored Δ% columns
- `Market Data` — VW / Gabor-Granger CSV imports + competitor manual entry +
  CSV import, per-section row counts and line-level error feedback; both wired to
  the Phase 3-C part 1 actions

### i18n (16 locales)
- 30 new keys (`nav_scenario`, `nav_market`, `snap_*`, `mk_*`) appended to every
  locale via a JSON batch payload + bun processor with pre-write parse validation;
  comma-aware insertion handled the `ru.json` empty-stub lineage

## Verification
| Gate | Result |
|---|---|
| `bun run test` | ✅ **73/73** (13 files; +4 snapshot-compare) |
| `bunx tsc --noEmit` | ✅ 0 errors |
| `bun run build` | ✅ exit 0 |
| Locale sweep | ✅ 16/16 parse clean incl. new nav/snap/mk keys |
| audit + pre-push hook | ✅ PASS |

## Remaining in v10.1
- Executive PDF report enhancement (3-C tail)
- 3-D VW/GG engines → 3-E Cost Shock → 3-F trade-line management
