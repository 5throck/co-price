# Design: Prisma Migration Backfill — `add_finance_trade_tables`

- **Status**: Proposed — Design Gate Row 0 only. This document authorizes no implementation. No file outside `docs/designs/` was created or modified while producing it.
- **Author**: Lead Architect & Data Guard (dispatched via PM Gateway)
- **Date**: 2026-10-30
- **Scope**: Projects/co-price only. `prisma/schema.prisma`, `prisma/dev.db`, and all source files are untouched in this phase.
- **Environment (verified today)**: Prisma `7.10.0`, provider `sqlite`, driver adapter `@prisma/adapter-better-sqlite3`, client generated to `src/generated/prisma`, runtime bun. The `datasource db` block has **no `url`**; `prisma.config.ts` (repo root) supplies it from `DATABASE_URL` env or falls back to `file:<cwd>/prisma/dev.db`.

---

## 1. Conclusion (read this first)

Backfill **one** new migration, generated mechanically by `prisma migrate diff` from the migration history to the current datamodel, and record it on the live database with `prisma migrate resolve --applied` — never executing its SQL there. Fresh environments then get a complete schema from `prisma migrate deploy`; the live DB (already aligned today via `prisma db push`) simply gains the missing history row.

**Recommendation in one line**: commit `prisma/migrations/<timestamp>_add_finance_trade_tables/migration.sql` produced by the validated command below, prove it on a throwaway DB (replay → diff must be byte-empty), then `resolve --applied` on the live DB, then enforce a CI drift gate so this class of drift cannot recur.

**The exact generation command (validated today against Prisma 7.10.0, exit 0, 239-line SQL script):**

```bash
bunx prisma migrate diff \
  --from-migrations prisma/migrations \
  --to-schema prisma/schema.prisma \
  --script
```

Note the Prisma 7 flag name `--to-schema` — the `--to-schema-datamodel` spelling from older Prisma versions **does not exist in 7.10**. No `--shadow-database-url` flag exists in 7.10 either; `--from-migrations` manages its own ephemeral shadow database for SQLite.

---

## 2. Problem statement (measured 2026-10-30, this repo)

### 2.1 The drift

`prisma/schema.prisma` declares **18 models**. The 4 migrations in `prisma/migrations/` (`20260405012652_init`, `20260407165047_init_multi_tenant`, `20260407171547_add_must_change_password`, `20260830120000_add_master_config`) create only **8 tables**: `User`, `Company`, `Project`, `Product`, `FinancialStatement` (legacy blob form), `LaborItem`, `CostItem`, `MasterConfig` — confirmed by replaying all 4 migrations to a throwaway DB today (`sqlite3 .tables`).

The live DB's `_prisma_migrations` records all 4 as applied, so **Prisma Migrate believes the schema is complete while it is not**. `bunx prisma migrate status` reports *"Database schema is up to date!"* on the live DB — `migrate status` compares migration *records* to the *directory*, not physical schema to datamodel; it cannot see this drift.

The drift has three components (all captured in the diff output generated today):

| Component | Items | Detail |
|---|---|---|
| Missing tables | 10 | `IncomeStatement`, `BalanceSheet`, `CashFlowStatement`, `ExchangeRate`, `ScenarioSnapshot`, `SurveyResponse`, `CompetitorPrice`, `TradeLine`, `ConsumerPricePlan`, `TradeTerm` |
| Reshaped table | 1 | `FinancialStatement`: migration-era shape is a JSON blob (`type TEXT`, `data TEXT`); datamodel shape is normalized (`year`/`month`, FK to `Project`, relations to the three statement tables, `@@unique([projectId, year, month])`, `@@index([projectId, year])`). The normalization was never migrated. |
| Missing indexes | 3 + 8 | `Product_projectId_idx`, `CostItem_projectId_idx`, `LaborItem_projectId_idx` exist in the datamodel but in **no** migration (`CREATE INDEX` count in both early migrations: 0); the other 8 indexes belong to the missing tables. |

### 2.2 Why it happened (KNOWN from migration files, not inferred)

`20260407165047_init_multi_tenant` created `FinancialStatement` with `type`/`data` blob columns. Subsequent schema evolution (normalization, v10.1 consulting layer, PRICE/PRICING track tables) was applied to databases via `prisma db push`, which changes physical schema **without writing migration history**. Every `db push` on a shared/live database traded short-term convenience for a silently incomplete migration lineage.

### 2.3 Consequence — today's outage

A fresh environment running `prisma migrate deploy` today produces a database missing 10 tables; application code referencing them fails at first query. This caused a production outage earlier today (2026-10-30). The live DB `prisma/dev.db` was repaired the same day via `prisma db push` (the 10 tables physically exist there; 1 user row preserved). **Repairing the DB did not repair the history** — the next fresh deploy would fail identically. That residual gap is what this design closes.

---

## 3. Strategy options evaluated

| Option | Verdict | Reasoning |
|---|---|---|
| **A. `prisma migrate diff --from-migrations ... --to-schema ... --script`** (chosen) | **Select** | Generates canonical, Prisma-formatted SQL mechanically — no transcription risk. Empirically captured **all three drift components** (10 tables + `FinancialStatement` rebuild + 11 indexes) on first run today; a hand-written script almost certainly would have covered only the first. `migrate diff` is documented read-only and validated: it did not write to any datasource. Output checksum/format matches what `migrate dev` would produce. |
| B. Hand-written SQL | Reject | Error-prone (§2.1 proves the drift is subtler than "10 missing tables": FK constraint on the reshaped table and 3 indexes on *existing* tables are easy to miss). No format guarantee, diverges from Prisma's SQL style, and any hand edit must stay byte-stable forever because the recorded checksum is derived from the file. Zero upside over option A. |
| C. `prisma migrate dev` against the live DB | **Forbidden** | `migrate dev` is a development-workflow command: it detects drift between history and datamodel and, finding the live DB diverged, prompts to **reset the database** (drop + full replay). On the live DB that means destroying the 1 user row and any data accumulated since — exactly the destructive path. It also requires an interactive prompt (not automatable) and would physically execute DDL on the serving database. `migrate dev` may only ever run against a disposable dev DB (see §8 process recommendation). |
| D. Continue with `db push` per environment | Reject | No history, no ordering, no review artifact — this is the root cause (§2.2), not a fix. |

---

## 4. Known unknowns — resolved by investigation (2026-10-30)

Each item below was resolved by running the actual CLI (help + validated execution) against the repo config, never against the live DB.

1. **Exact flags when the schema datasource has no `url` and config lives in `prisma.config.ts`.**
   Resolved: not a problem. In Prisma 7.10 the flag pair is `--from-schema` / `--to-schema` and `--from-config-datasource` / `--to-config-datasource` (per `bunx prisma migrate diff --help`, run today). `migrate diff`, `migrate deploy`, `migrate status`, and `migrate resolve` all loaded `prisma.config.ts` and resolved the datasource URL from it — the `url`-less schema block did not block any of them. `DATABASE_URL` overrides the config fallback per-process (validated: every simulation ran against `/tmp` DBs via `DATABASE_URL=file:...` with zero repo changes), which is also how the deployment passes `DATABASE_URL` via compose `env_file` (per the comment in `prisma.config.ts`).

2. **Does `--from-migrations` require `--shadow-database-url`?**
   Resolved: **No.** That flag does not exist in the 7.10 help output at all; replaying the migrations directory for the diff worked with no shadow configuration — the CLI manages an ephemeral shadow database for SQLite. Validated twice (repo root and isolated copy).

3. **How `resolve --applied` interacts with migration ordering on the live DB.**
   Resolved, fully simulated on a throwaway copy (`live_sim.db` in an isolated `/tmp` project):
   - `resolve --applied <name>` **upserts a row** in `_prisma_migrations` with `finished_at` set, `applied_steps_count = 0`, no `rolled_back_at` — the SQL is **not executed** (validated: tables unchanged, row shows `applied_steps_count=0`).
   - Subsequent `migrate deploy` on that DB is a **no-op** ("No pending migrations to apply.").
   - Ordering: Prisma orders by lexicographic folder name. `20261030HHMMSS_...` sorts after `20260830120000_add_master_config`, so fresh environments replay it last, after the 4 existing migrations — the only correct position, since it transforms the migration-era `FinancialStatement` blob shape into the normalized one.
   - Undo exists and cycles cleanly: `resolve --rolled-back <name>` sets `rolled_back_at` (status reports the migration pending again); `resolve --applied` re-records it. Validated full cycle.

4. **Version pinning hazard (discovered during simulation).**
   Running `bunx prisma` **outside** the repo resolved a newer CLI whose `migrate deploy` is deprecated ("Use the replacement: prisma db migrate" — Prisma 8-era behavior). All commands must run from the repo root, where `node_modules` pins `prisma@7.10.0`; CI must invoke `bunx prisma@7.10.0` (or repo-local) explicitly.

5. **Generation-order hazard (validated).**
   `--from-migrations prisma/migrations` reads whatever is in the directory at invocation time. The SQL must therefore be generated **before** the new migration folder is created (generate to a temp path, then `mkdir` + move). Creating an empty folder first would make the directory malformed for the diff.

---

## 5. Implementation runbook (Row 1 — requires approval; none of this has run against the live DB)

Naming convention: `prisma/migrations/20261030HHMMSS_add_finance_trade_tables/` — timestamp `date -u +%Y%m%d%H%M%S` taken at implementation; `add_finance_trade_tables` covers the batch (finance statements + trade/consumer pricing tables). Every command below was validated today in an isolated simulation that reproduced both target states.

```bash
# 0. From repo root (pins prisma 7.10.0 via node_modules). Confirm clean baseline:
bunx prisma migrate status                 # expect: "4 migrations found … Database schema is up to date!"

# 1. GENERATE (before creating the folder — see §4.5):
bunx prisma migrate diff \
  --from-migrations prisma/migrations \
  --to-schema prisma/schema.prisma \
  --script > /tmp/backfill_add_finance_trade_tables.sql

# Review the SQL: expect 11 CREATE TABLE statements (the 10 new tables plus
# "new_FinancialStatement" inside the RedefineTables block), 1 RedefineTables block
# (FinancialStatement rebuild with data-preserving INSERT…SELECT — the single
# DROP TABLE there is the drop-old/rename-new dance), 16 CREATE INDEX (14
# "-- CreateIndex" entries + 2 inside the redefine). No DROP COLUMN except the
# legacy "type"/"data" columns inside the redefine.
# (Counts corrected against the actual generated artifact 20261030121707 — Row 1.)

# 2. COMMIT the migration folder (git-tracked artifact, reviewed in the PR):
mkdir -p prisma/migrations/<YYYYMMDDHHMMSS>_add_finance_trade_tables
mv /tmp/backfill_add_finance_trade_tables.sql \
   prisma/migrations/<YYYYMMDDHHMMSS>_add_finance_trade_tables/migration.sql

# 3. THROWAWAY REPLAY (never the live DB):
rm -f /tmp/cp_fresh.db
DATABASE_URL=file:/tmp/cp_fresh.db bunx prisma migrate deploy
DATABASE_URL=file:/tmp/cp_fresh.db bunx prisma migrate diff \
  --from-config-datasource --to-schema prisma/schema.prisma --script --exit-code
#   → exit code 0 (identical). Any other code = STOP, do not proceed to step 4.

# 4. RECORD ON LIVE WITHOUT EXECUTING (live physical schema is already correct via db push):
bunx prisma migrate resolve --applied <YYYYMMDDHHMMSS>_add_finance_trade_tables

# 5. CONFIRM:
bunx prisma migrate status                 # expect: "Database schema is up to date!"
DATABASE_URL=file:/tmp/cp_fresh.db bunx prisma migrate deploy   # already replayed; re-run harmless

# 6. Register the design per ADR-0074 (part of the /sync step, not Row 0):
bun scripts/spec-register.ts --file docs/designs/2026-10-30-migration-backfill-design.md \
  --source manual --status implemented
```

**Hard rule for step 4**: the backfill SQL must **never** be executed against the live DB — not via `migrate deploy`, not via `prisma db execute`. The live schema already contains every object the script would create; executing it fails on the first `CREATE TABLE` and (worse) the `RedefineTables` block would drop-and-rebuild a table serving traffic. Live gets the history **record** only.

Sequencing guard: between steps 2 and 4, nobody may run `migrate deploy` against the live DB — it would attempt real execution and fail (§7 R1). The window is closed by doing step 4 in the same session as the deploy rollout of this change.

---

## 6. Verification plan

| # | Check | Command (all validated today in simulation) | Pass criterion |
|---|---|---|---|
| a | Fresh-environment completeness | throwaway replay per runbook step 3 | `migrate deploy` applies 5/5; diff `--from-config-datasource --to-schema --script --exit-code` exits **0**; throwaway DB has 18 tables (validated equivalent in the `/tmp` simulation: exit 0, 18 tables) |
| b | Live history consistency | `bunx prisma migrate status` | "Database schema is up to date!" with 5 migrations found; `_prisma_migrations` shows the new row with `finished_at` set, `rolled_back_at` NULL |
| c | Live no-op safety | `bunx prisma migrate deploy` against live after step 4 | "No pending migrations to apply." — proves the record, not the SQL, satisfied deploy |
| d | Regression | `bun run test` | all suites green (harness tags intact; no engine code changed) |

Additional integrity cross-checks (cheap, include in the PR):
- `bunx prisma validate` and `bunx prisma format` clean (Lead Architect output-format requirement).
- Detection diff against the live DB itself (`--from-config-datasource --to-schema … --exit-code`) exits 0 both before and after step 4 — before, because `db push` already aligned the physical schema; after, to prove nothing regressed.

---

## 7. Risks & rollback

| # | Risk | Mitigation / recovery (validated where noted) |
|---|---|---|
| R1 | Someone runs `migrate deploy` against the live DB **before** step 4 | First `CREATE TABLE` fails (object exists); deploy marks the migration failed in `_prisma_migrations`. Recovery: `bunx prisma migrate resolve --rolled-back <name>` (clears it to pending — validated), confirm DB untouched, then `resolve --applied` (validated). No data loss in any branch: the script never partially applies DDL before failing on the first statement. |
| R2 | Backfill SQL executed against live (deploy-before-resolve or `db execute`) | Prohibited by §5 hard rule; the resolve step exists precisely to prevent it. If it happens anyway: R1 recovery + incident note. The `RedefineTables` block rebuilds `FinancialStatement` — the data-preserving INSERT preserves `id/projectId/year/createdAt/updatedAt` but drops legacy `type`/`data`; live already has the normalized shape, so nothing is lost there — but the rule stands regardless. |
| R3 | Legacy `type`/`data` blob data exists in some *other* environment (staging, another dev machine) and is lost on replay | Fresh environments have no data — unaffected. Live is already reshaped. For other environments: replay drops the columns by design. Action at approval gate: confirm no environment still relies on blob rows (open question Q2). |
| R4 | Recurrence — next model added via `db push` reintroduces the same outage | Two-layer fix (§8): CI drift gate (mandatory, enforceable) + `migrate dev` discipline (developer workflow). |
| R5 | Checksum drift if the SQL is hand-edited after commit | No edits after step 2 review. The recorded checksum derives from file content; regenerate the whole migration instead of patching. |
| R6 | bunx resolves a foreign Prisma version (observed today, §4.4) | Run from repo root; CI pins `bunx prisma@7.10.0`. |

**Rollback of the whole change**: pre-merge — delete the migration folder (nothing else was touched). Post-merge, live-DB record — `resolve --rolled-back <name>` reverts the history row to pending (validated cycle); the physical schema needs no rollback since step 4 never executed SQL. Fresh environments that already replayed it are self-consistent; a true schema rollback there is a full DB rebuild, which is out of scope (SQLite, disposable).

---

## 8. Process recommendation (prevent recurrence)

1. **CI drift gate (recommended mandatory)** — a CI job (owner: `devops-admin`) that runs, on every PR touching `prisma/` or `src/lib/db*`:
   ```bash
   bunx prisma@7.10.0 migrate diff \
     --from-migrations prisma/migrations \
     --to-schema prisma/schema.prisma \
     --script --exit-code     # must exit 0; exit 2 = unbackfilled schema drift
   ```
   This single check would have caught every drift event in §2.1 at PR time. (Equivalent stronger variant: throwaway-replay diff per runbook step 3; the direct check is cheaper and sufficient.)
2. **Developer discipline** — schema changes are made with `bunx prisma migrate dev` against a **disposable** dev DB via `DATABASE_URL=file:/tmp/...` override (validated mechanism), producing reviewable migrations in the same PR. `prisma db push` is reserved for throwaway experiments and must never touch `prisma/dev.db` now that it serves production.
3. Record both in `docs/pricing-governance-rules.md` / CONTRIBUTING at implementation time if approved (Q3).

---

## 9. Open questions for the approval gate

- **Q1 — production serving path**: the established context says `prisma/dev.db` serves https://price.bizknights.org. Confirm the production container's `DATABASE_URL` (compose `env_file`) indeed resolves to this same file (mounted volume), i.e. that runbook step 4 covers production and no second DB file needs its own `resolve --applied`.
- **Q2 — legacy blob data**: does any environment other than live still hold rows in the migration-era `FinancialStatement` (`type`/`data`) form whose loss on replay would matter? (Live is already normalized; fresh envs are empty.)
- **Q3 — CI drift gate**: approve adding the §8.1 check as a new CI workflow item (owner `devops-admin`), and whether the governance-doc note (§8.3) should ship in the same PR.
- **Q4 — timestamp**: folder timestamp is taken at implementation time (`date -u +%Y%m%d%H%M%S`); confirm UTC is acceptable (existing folders appear local-time generated; either sorts correctly after `20260830120000`).

---

## Appendix A — Validated evidence (2026-10-30)

All in isolated `/tmp` copies with the repo's `node_modules` symlinked; the live DB was only ever read by `migrate status` (read-only).

| Step | Result |
|---|---|
| `migrate diff --from-migrations prisma/migrations --to-schema prisma/schema.prisma --script` | exit 0, 239-line SQL: 10 CREATE TABLE + RedefineTables(FinancialStatement) + 11 CREATE INDEX |
| Detection diff pre-backfill (throwaway after 4 migrations) | exit **2** (drift detected), SQL matches generation output |
| Throwaway replay of 5 migrations (`live_sim` fresh path) | "All migrations have been successfully applied."; diff exit **0**; 18 tables |
| Live-path simulation (4 applied → `db push` → `resolve --applied`) | record row: `finished_at` set, `applied_steps_count=0`; `migrate status` up to date; re-deploy "No pending migrations to apply."; diff exit **0** |
| Undo cycle | `resolve --rolled-back` → `rolled_back_at` set; `resolve --applied` → restored (`finished=1, rolled_back=0`) |
| Version hazard | `bunx prisma` outside repo resolved a newer CLI; `migrate deploy` rejected ("Use the replacement: prisma db migrate") — repo-local `prisma@7.10.0` required |
