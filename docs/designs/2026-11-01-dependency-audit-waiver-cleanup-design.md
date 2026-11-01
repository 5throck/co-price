# Design: Dependency-audit waiver cleanup + advisory refresh (2026-11-01)

- **Spec ID**: `2026-11-01-dependency-audit-waiver-cleanup`
- **Date**: 2026-11-01
- **Status**: implemented
- **Decided by**: DEC-20261101-02
- **Type**: security / dependency

## 1. Problem

`bun scripts/dependency-audit.ts` fails on a stale waiver: the advisory
`GHSA-vfj7-8cjw-p6xm` (braces 3.0.3) no longer appears in `bun audit` output
(withdrawn from the advisory database; the lockfile still carries braces 3.0.3).
The fail-closed stale-waiver guard (T-20261003-011) correctly demands removal.

The stale-waiver check exits before the severity gate, masking 9 unwaived
critical/high advisories that would otherwise fail the run:

| Package | Installed | Findings | Fixed in | Path |
|---|---|---|---|---|
| next | 16.3.8 | 2 critical RCE (GHSA-2464-fhr4-w9xw, GHSA-673q-mjm6-r5xr) + 1 high DoS (GHSA-p3m5-59mp-jv5r) | 16.4.0+ | direct |
| undici | 8.11.0 | 5 high (DoS, cache poisoning, TLS bypass) | 8.12.2 | jsdom → transitive |
| vite | 8.3.0 | 1 high (GHSA-587h-7wmj-h5pm, launch-editor escape) | 8.3.3 | vitest → transitive |
| zod | 4.6.5 | 1 high (GHSA-mrhx-c7xc-m3w5, memory exhaustion) | 4.6.6 | direct |

## 2. Solution

All fixes are in-range semver updates — no overrides needed:

1. Remove the stale braces waiver from `.github/dependency-waivers.toml`
   (review basis: advisory absent from current DB output, lockfile unchanged,
   removal is the security-conservative direction).
2. `bun update next zod undici vite` — each target is inside its declared
   range (next ^16.3.6 → 16.4.3, zod ^4.6.5 → 4.6.7, undici ^8.10.2 → 8.12.2,
   vite → 8.3.3+).
3. Verify: `bun scripts/dependency-audit.ts` exits 0; full test suite green
   (next minor bump is the only app-runtime change; vitest/vite/dev chain
   covered by the suite).

## 3. Non-goals

- No prisma/better-sqlite3 major bumps (out of scope; unrelated to the gate).
- No CI workflow changes — the existing fail-closed waiver channel stays.

## 4. Risks

- next 16.3 → 16.4 minor bump: covered by the 151-test suite + build; App Router
  server-action behavior (advisory area) is exercised indirectly via tests and
  manual smoke via `next build` in CI.
- Removing the waiver cannot re-introduce risk: braces stays at 3.0.3 with no
  finding; if the advisory is reinstated, the gate re-flags it without a waiver.
