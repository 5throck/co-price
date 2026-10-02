# Design: Dependency-audit override for prisma-pinned mysql2 / deepmerge-ts (FW-1)

- **Spec ID**: 2026-10-02-dep-audit-override-fw1
- **Date**: 2026-10-02
- **Status**: implemented
- **Source**: manual (ci-triage; fleet assessment FW-1 dependency-vulnerability gate)

## Problem

The new fleet dependency-vulnerability gate (`.github/workflows/ci.yml`,
2026-10-01 fleet assessment FW-1) fails with 2 high / 1 moderate findings, all
transitive through `prisma@7.10.0`:

- `deepmerge-ts@7.1.5` — GHSA-ggr8-5vv4-36mx (high, stack exhaustion, fixed
  in 8.0.0), pinned exactly by `@prisma/config@7.10.0`.
- `mysql2@3.15.3` — GHSA-3f6p-5ww8-9rcr (high, auth plugin downgrade, fixed
  in 3.22.0) and GHSA-rgwj-5xj2-c3m3 (moderate, decompression-bomb DoS,
  fixed in 3.23.1), pinned exactly by `prisma@7.10.0`.

No prisma 7.x release ships fixed pins (latest `@prisma/config` is still
7.10.0), and the next prisma line is an 8.0.0 release candidate — not
acceptable for the fleet.

## Decision

Force patched transitive versions via the existing `overrides` block in
`package.json` (same mechanism as the `sharp` override):

- `"mysql2": "^3.24.5"` — same major (3.x), semver-compatible; both
  advisories cleared.
- `"deepmerge-ts": "^8.0.2"` — major bump, but the consumer surface is
  prisma's own config merging, verified empirically below.

Risk context: this project's runtime database is SQLite via
`better-sqlite3`; `mysql2` is only exercised by prisma CLI tooling, never by
application code.

## Verification

- `bun install` resolves `mysql2@3.24.5` + `deepmerge-ts@8.0.2`;
  `bun audit` reports `No vulnerabilities found (checked 682 packages)`,
  exit 0.
- `bunx prisma -v` and `bunx prisma validate` pass with deepmerge-ts 8
  (config load + merge path exercised).
- `bun run test`: 26 files / 151 tests pass.

Removal condition: when prisma ships a 7.x (or stable 8.x) release whose own
pins are >= these versions, drop the two overrides.

## Accessibility

Non-UI dependency change — no accessibility impact (per ADR-0065).

## Preview Verification

Non-UI change — no rendered-preview verification required (per ADR-0070).
