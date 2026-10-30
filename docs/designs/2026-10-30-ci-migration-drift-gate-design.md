# Design: CI Migration-Drift Gate

- **Status**: Accepted — implemented in this change (DEC-20261030-02). Verification evidence in §8.
- **Author**: DevOps & CI/CD Admin (dispatched via PM Gateway)
- **Date**: 2026-10-30
- **Scope**: `.github/workflows/ci.yml` only. No `prisma/schema.prisma`, no migration files, no `package.json`, no source files.
- **Provenance**: This is the **Q3 deferral from DEC-20261030-01**, executing §8.1 of [docs/designs/2026-10-30-migration-backfill-design.md](2026-10-30-migration-backfill-design.md).

---

## 1. Problem (why this gate exists)

Earlier today (2026-10-30) a production outage was caused by **schema/migration drift**: `prisma/schema.prisma` had evolved (10 missing tables, a reshaped `FinancialStatement`, 11 missing indexes) while `prisma/migrations/` still described an 8-table database, because schema changes had been applied with `prisma db push`, which writes no migration history. `prisma migrate status` could not see the drift (it compares migration *records* to the *directory*, not physical schema to datamodel). A fresh environment running `migrate deploy` produced a database missing 10 tables and the app failed at first query. The backfill migration `prisma/migrations/20261030121707_add_finance_trade_tables/` (DEC-20261030-01) repaired the **history**; nothing yet prevents the **next** drift.

Backfill design §2.1 states it plainly: this single check would have caught every drift event in that incident at PR time. Without it, the next `db push` against a shared database silently reintroduces the same outage class.

## 2. The check

One command, run from the repo root after dependency install:

```bash
bunx prisma migrate diff \
  --from-migrations prisma/migrations \
  --to-schema prisma/schema.prisma \
  --script --exit-code
```

Semantics (Prisma 7.10.0, validated 2026-10-30 — backfill design §1, §4, Appendix A):

| Exit code | Meaning | Gate behavior |
|---|---|---|
| `0` | Replaying `prisma/migrations` reproduces `schema.prisma` exactly (no drift) | pass |
| `2` | Drift detected — diff SQL printed to stdout | **fail the job** |
| other | Infra failure (bad flags, unreadable schema, CLI resolution failure) | **fail the job** |

Prisma 7.10 gotchas baked into this choice of command:

- Flag spelling is `--to-schema` — the older `--to-schema-datamodel` does not exist in 7.10.
- No `--shadow-database-url` flag exists in 7.10; `--from-migrations` manages its own ephemeral shadow SQLite.
- The schema's `datasource` block has no `url`; the CLI loads `prisma.config.ts` from the repo root, and `DATABASE_URL` overrides per-process. None of that matters for `migrate diff` (read-only, no datasource touched).
- **Version pinning**: `bunx prisma` must run from the repo root **after** `bun install`, so the repo-pinned `prisma@7.10.0` in `node_modules` wins. Outside the repo, `bunx` resolved a newer CLI with changed flag behavior (backfill design §4.4, risk R6). The job therefore installs dependencies before the check and always runs at the workspace root (GitHub Actions' default `working-directory`).

## 3. Job design

New job `migration-drift` (human name `Migration Drift Gate`) in `.github/workflows/ci.yml`, placed inside the `PROJECT-JOBS-BEGIN` / `PROJECT-JOBS-END` region.

### 3.1 Trigger matrix

Top-level triggers are unchanged except for one addition: `workflow_dispatch:` is appended to the existing `on:` block (no filters), enabling manual runs on any ref.

| Event | Runs the drift check when… |
|---|---|
| `pull_request` → main/master | changed files (PR base SHA → merge commit) touch `prisma/**` **or** `.github/workflows/ci.yml` |
| `push` → main/master | changed files (`github.event.before` → HEAD) touch `prisma/**` or `.github/workflows/ci.yml` |
| `workflow_dispatch` | **always** |
| no comparable base SHA (e.g. first push of a branch, force-push orphaning `before`) | **always** (fail-safe direction) |

Path detection is a self-contained `git diff --name-only <base> HEAD -- prisma/ .github/workflows/ci.yml` detect step — no third-party paths-filter action (supply-chain surface stays at the two digest-pinned actions the file already trusts). A base SHA that cannot be fetched (force-push orphan) degrades to *run the check*, never to *skip*.

### 3.2 Steps

1. `actions/checkout` (same digest as the file's other jobs, `persist-credentials: false`).
2. `Detect prisma-relevant changes` — sets `relevant=true/false`; uncertainty ⇒ `true`.
3. `oven-sh/setup-bun` `1.4.x` (same digest, same pin rationale comment) — skipped when not relevant.
4. `Install dependencies` — `bun install --frozen-lockfile`; **must precede the drift check** so the repo-pinned Prisma CLI resolves (§2). Skipped when not relevant.
5. `Fail on schema/migration drift` — the §2 command, inlined in the `run:` block. No `scripts/` wrapper: a one-liner does not justify script-fleet registry overhead (DEC-20261030-02).

### 3.3 Conventions alignment with the existing ci.yml

- **`PROJECT-JOB` markers**: the job is project-local (co-price-specific Prisma setup), so it lives inside the `PROJECT-JOBS-BEGIN/END` region that `upgrade-project` preserves — exactly what the region's comment says project-owned jobs are for.
- **Action pinning**: same `actions/checkout` and `oven-sh/setup-bun` digests with the same trailing `# vX` comments as every existing job.
- **Job shape**: `name:` human-readable, `runs-on: ubuntu-latest`, `timeout-minutes: 15` — identical to all five existing jobs.
- **Comment style**: explanatory block comments above non-obvious steps, citing the design/decision docs, matching the file's existing comment density.

## 4. Why fail-closed (no warn-only mode)

1. **The failure mode is binary and catastrophic.** Drift means fresh deploys crash at first query — the 2026-10-30 outage. A warning that "reports" this state is a ticket nobody reads; the migration would still ship broken.
2. **Warn-only gates decay.** A yellow check becomes routine noise within weeks; the repo's own gates treat warning states as unacceptable — the dependency-audit job documents this exact philosophy ("a waiver can never decay into a silent ignore-all").
3. **The check is free to fail hard.** `--exit-code` already encodes the verdict in the process exit code; making it a hard gate costs nothing and produces the diff SQL as the failure log — the developer sees the exact missing DDL at PR time.
4. **Silent-skip is also closed off.** The only skip path is the detector returning `relevant=false`; every uncertain path in the detector resolves to running the check (§3.1), and `workflow_dispatch` gives anyone a one-click full run on any ref.

## 5. Local reproduction (developer workflow)

From the repo root, after `bun install`:

```bash
bunx prisma migrate diff \
  --from-migrations prisma/migrations \
  --to-schema prisma/schema.prisma \
  --script --exit-code
# exit 0        → CI gate will pass
# exit 2 + SQL  → you have drift; generate a migration
#                 (see backfill design §5 runbook — never db push a shared DB)
```

Exit `2` locally predicts exit `2` in CI byte-for-byte (same CLI version, same inputs); the SQL printed is exactly what the failing CI job logs.

## 6. Risks & mitigations

| # | Risk | Mitigation |
|---|---|---|
| R1 | `bunx prisma` resolves a foreign (newer) CLI with changed flags — observed 2026-10-30, backfill design §4.4 | Install step runs **before** the check; job runs at workspace root, so `node_modules` pins `prisma@7.10.0`. Frozen-lockfile keeps the pin stable. |
| R2 | Path-filter bypass: schema changed via a path that does not match `prisma/**` (e.g. generated schema written outside `prisma/`) | Three layers: (a) the detector also matches edits to `.github/workflows/ci.yml` itself, so gate-weakening edits trigger the gate; (b) `workflow_dispatch` allows an always-run manual check on any ref; (c) pushes to main/master run the same detector, so a bypassed PR is still caught on merge. |
| R3 | Unfetchable comparison base (force-push orphaning `github.event.before`; new branch tip) | Detector fails **safe**: unfetchable base ⇒ run the check. |
| R4 | Diff cost on large migration dirs | `--from-migrations` replays into an ephemeral shadow SQLite; measured at seconds for 5 migrations during the backfill validation. `timeout-minutes: 15` bounds it. |
| R5 | `pull_request` diff is merge-commit-vs-base and could include merge-resolution artifacts | Acceptable over-detection (may run the check when not strictly needed); never under-detection. |
| R6 | Fleet template drift: `upgrade-project` copies this workflow to other projects lacking `prisma/` | The job is inside `PROJECT-JOBS` markers — copied only at project owner's discretion; if copied to a Prisma-less project it fails loudly on the missing directory (fail-closed), it cannot silently pass. |

## 7. Out of scope

- Governance-doc note (backfill design §8.3) — separate PM call.
- The stronger throwaway-replay variant (`migrate deploy` to a temp DB + `--from-config-datasource` diff) — cheaper direct check is sufficient (backfill design §8.1).
- Any change to existing jobs, top-level path filters (would have restricted all jobs), or runner versions.

## 8. Verification

Executed 2026-10-30, this branch (`pr/20261030-214803-ci-migration-drift-gate`); verbatim outputs in the dispatch report:

1. YAML structure parse of ci.yml — pass.
2. Local drift check on this branch (exact §2 command) — exit 0.
3. Negative test in a throwaway `/tmp` copy (backfill migration removed) — check exits non-zero (fail-closed proven); copy cleaned up.
4. `git diff --stat` scoped to the touched file.
