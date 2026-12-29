# Changelog

All notable changes to **co-price** are documented here.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).
Versions follow [Semantic Versioning](https://semver.org/).

---

## [Unreleased]
- **[2026-12-29]**: chore(deps): apply the owner-approved safe in-range dependency refresh — js-yaml 5.6.1 → 5.6.2 (direct patch) plus 22 transitive minor/patch lockfile updates (`bun update`, no `--latest`; prisma stays 7.10.1), and align the Dockerfile global prisma pin 7.10.0 → 7.10.1 with the repo's 7.10.1 line. No major updates; prisma 8.0.1 remains deferred. Audit report: 2026-12-29 dependency audit.
- **[2026-12-26]**: chore(upgrade): template sync v0.37.0 (19 file(s) delivered; engine-scaffolded — edit or merge before commit; see templates/CHANGELOG.md v0.37.0)

- **[2026-12-18]**: chore(upgrade): template sync v0.35.1 (23 file(s) delivered; engine-scaffolded — edit or merge before commit; see templates/CHANGELOG.md v0.35.1)

- **[2026-12-17]**: fix(hooks): dedupe Claude/Gemini hook registrations and resolve every hook script command through `${CLAUDE_PROJECT_DIR:-.}` (T-20261215-002).
- **[2026-12-16]**: chore(upgrade): template sync v0.34.0 (23 file(s) delivered; engine-scaffolded — edit or merge before commit; see templates/CHANGELOG.md v0.34.0)

- **[2026-12-14]**: chore(ci): **pointed CI gating at the real failure.** Every one of the 79 December Actions failures was an account-level GitHub Actions billing block — the failing jobs executed zero steps and ended in 2-7s, with no log to read — so no test, build, or security failure existed; making the repository public cleared it, and the 23 failed `main` runs were re-run green. `main` now requires six checks (Documentation Audit, Dependency Audit, Secret Scan, Unit Tests, App Build, Migration Drift Gate) via `scripts/setup-github-branch-protection.ts`; `auto-merge.yml` had assumed that gate all along, and without it 19 December pull requests merged with red checks. `Unit Tests (os)` is deliberately not required (conditional job — requiring it would leave every PR waiting). Merge policy stays CI-gated with no human approval step (single collaborator: a required review would block every agent PR). Diagnosis: `.trail/learnings/2026-12-14-december-ci-was-red-from-github-sunghyuk.md` (learning `l-6b03dd60`, delivered by PR #243).
- **[2026-12-09]**: fix(ai): **enforce the ADR-0003 critic gate at the copilot route.** `POST /api/copilot/chat` forwarded provider deltas straight to the client while `criticReview` had no production caller, so an untraceable/fabricated figure could reach the user as a normal answer. The route now buffers the stream, runs `criticReview` against the same computation ledger before emitting any answer byte, performs exactly one regeneration with a `buildCriticCorrection` system message on failure, and on a second failure sends an `error` refusal frame instead — never `delta`/`done`. `servedBy` is preserved (and re-emitted if the regeneration fails over). New route-level proof `src/__tests__/ai/copilot_critic_gate.test.ts`: a mock provider returning `999999` twice yields no `delta`, no `done`, one `error`, and the token appears nowhere in the SSE body; a traced answer is delivered with `servedBy`. Also closes the three remaining audit gaps: creates the governed `copilot-onrails-audit` skill (registered in `skills/SKILLS.md`, `docs/VERSION_MANIFEST.md`, `docs/lifecycle/skills/`, `variant.json`), restores `scripts/setup.ts` per ADR-0001 D4 with `--dry-run`/`--skip-db`, and appends the ADR-0002 D1 root `template-version.txt` amendment. Design: `docs/designs/2026-12-09-copilot-critic-gate-closure-design.md`. Spec: `2026-12-09-copilot-critic-gate-closure-design`.
- **[2026-12-06]**: chore(upgrade): template sync v0.33.0 (45 file(s) delivered; engine-scaffolded — edit or merge before commit; see templates/CHANGELOG.md v0.33.0)

- **[2026-12-06]**: chore(trail): adopt the trail Learnings workflow — `AGENTS.md` gains the Learnings section, `.trail/hook.cjs` handles `cursor-session-start`, and `.claude/settings.json` drops the stale `Bash(trail:*)` / `Bash(node dist/cli.js:*)` allow entries.
- **[2026-12-02]**: chore(ci): enable Dependabot version updates via `.github/dependabot.yml` (weekly; one entry per real ecosystem/directory, mirroring the co-export/co-security fleet convention).
- **[2026-12-02]**: **Fixed**: pruned five dead Sessions rows from `memory/MEMORY.md` so `verify-memory` passes (T-20261202-005); filled the `docs/project.md` Description/Type placeholders (T-20261202-006).
- **[2026-12-02]**: **Fixed**: `validate-decisions` now passes on a standalone checkout — dropped two knowledge_refs to workspace-root (L0) ADRs not delivered to this repo (DEC-20261030-02; ADR-0074/0078 stay cited in prose) and reworded one changelog citation of a root-only decision record so it no longer reads as a missing local DEC.
- **[2026-12-01]**: **Added**: `test-suites.json` — ADR-0106 project-owned test manifest (T-20261129-007 fleet adoption sweep; PM ruling: declared = discovered today, no behavior change). Declares `src-vitest` (command suite wrapping the project's `vitest run` over `src/**` — 151 jsdom tests), complementing the auto-run fleet baseline (`scripts/tests`).

- **[2026-11-30]**: chore(repo): lockfile settle + env sample completeness (fleet hygiene) — bun.lock/package.json settle to in-range minors (@prisma 7.10.1, @tailwindcss/postcss 4.3.5, js-yaml 5.5.0, lucide-react 1.84.0, mathjs 15.3.0, next 16.4.6, postcss 8.5.34, prisma 7.10.1, recharts 3.11.3, tailwindcss 4.3.5 + dev-deps); .env.sample documents NODE_ENV/PORT/NEXT_TELEMETRY_DISABLED and drops a duplicated project-specific header.
- **[2026-11-27]**: chore(upgrade): template sync v0.31.0 (34 file(s) delivered; engine-scaffolded — edit or merge before commit; see templates/CHANGELOG.md v0.31.0)

- **[2026-11-18]**: chore(upgrade): template sync v0.30.0 (281 file(s) delivered; engine-scaffolded — edit or merge before commit; see templates/CHANGELOG.md v0.30.0)

- **[2026-11-01]**: chore(upgrade): template sync v0.27.0 (30 file(s) delivered; engine-scaffolded — edit or merge before commit; see templates/CHANGELOG.md v0.27.0)

- **[2026-11-01]**: fix(deps): **dependency-audit waiver cleanup + advisory refresh — 9 unwaived critical/high findings cleared, all via in-range updates.** The stale-waiver guard fail-closed on the braces waiver (GHSA-vfj7-8cjw-p6xm): the lockfile still carries braces 3.0.3 but the advisory no longer appears in `bun audit` output (withdrawn in the advisory DB), so the waiver was removed after review with a dated note in `.github/dependency-waivers.toml`. With the early exit gone the severity gate then exposed 9 unwaived critical/high advisories, cleared without overrides or new waivers: next 16.3.8 → 16.4.3 (2 critical RCE — GHSA-2464-fhr4-w9xw, GHSA-673q-mjm6-r5xr — + 1 high DoS, GHSA-p3m5-59mp-jv5r), undici 8.11.0 → 8.12.3 via jsdom's `^8.10.2` range (5 high: DoS, cache poisoning, TLS bypass), vite 8.3.0 → 8.3.5 via vitest (GHSA-587h-7wmj-h5pm launch-editor escape), zod 4.6.5 → 4.6.7 (GHSA-mrhx-c7xc-m3w5 memory exhaustion). `bun scripts/dependency-audit.ts` exits 0 (3 remaining moderate/dev-only informational findings); full suite 151/151 green after the next minor bump. Decision: docs/decisions/DEC-20261101-02.md. Design: docs/designs/2026-11-01-dependency-audit-waiver-cleanup-design.md. Spec: `2026-11-01-dependency-audit-waiver-cleanup-design`.
- **[2026-11-01]**: chore(docker): **disable automatic container start for pricing-app.** `docker-compose.yml` flips the service restart policy `always` → `"no"`, so the container no longer comes up with the Docker daemon (previously every Docker Desktop launch auto-started it) and no longer restarts on crash — start manually with `docker compose up -d`; the healthcheck is unchanged. The untracked `docker-compose.override.yml` keeps a defensive `restart: "no"` alongside the LAN port override. Spec-exempt E3 (single-line config change). Decision: docs/decisions/DEC-20261101-01.md.
- **[2026-10-31]**: fix(security): **backport the pre-push gitleaks explicit-config guard (RT-05) + in-range fast-uri bump (SC-03).** Template-managed `scripts/hooks/pre-push.ts` (v1.6.0, template 0.22.1 — the fleet's oldest) invoked `gitleaks detect --redact` without `--config`, so push-time scans ran under implicit config discovery and could silently deviate from the reviewed `.gitleaks.toml` allowlist, while commit-time scanning (`pre-commit.ts`) already passes `--config` explicitly. Backports the minimal v1.7.0 hunk from upstream ticket U-20261028-018: the gitleaks args array is built as `['detect', '--redact']`, `['--config', '.gitleaks.toml']` is appended only when the file exists at the repo root (existsSync guard), and the allowlist-validated `--log-opts` token is preserved; the hunk carries `LOCAL-PATCH(upstream-request: U-20261028-018)` so template reconciliation retires it at the next template upgrade (file header bumps to local-patch v1.6.1 — strictly below upstream v1.7.0 — with the `scripts/SCRIPTS.md` registry row kept in lockstep per lifecycle Check A / pre-commit check 6). Opportunistic in-range bump (SC-03): `bun update fast-uri` 3.1.8 → 3.1.9 (transitive via ajv/prisma) clears 2 moderate + 2 low advisories; `@vitest/*` moderates deliberately untouched (dev-only, major-version risk not warranted). Design: docs/designs/2026-10-31-prepush-gitleaks-backport-design.md. Spec: `2026-10-31-prepush-gitleaks-backport-design`.
- **[2026-10-30]**: build(ci): **migration drift gate — execute the DEC-20261030-01 Q3 deferral.** New fail-closed `migration-drift` job in `ci.yml` (inside the ADR-0094 PROJECT-JOB markers): on `prisma/**` or workflow-path changes it installs pinned deps and runs `bunx prisma migrate diff --from-migrations prisma/migrations --to-schema prisma/schema.prisma --script --exit-code`, so schema-without-migration drift (today's outage class) can no longer merge. Path detection fail-safes to running the check; negative tests confirmed non-zero exit on both missing-file (P3015, exit 1) and true-drift (exit 2) paths; local green run verified with repo-local prisma@7.10.0. Decision: docs/decisions/DEC-20261030-02.md. Design: docs/designs/2026-10-30-ci-migration-drift-gate-design.md. Spec: `2026-10-30-ci-migration-drift-gate-design`.
- **[2026-10-30]**: fix(db): **backfill the missing finance/trade migrations (production outage follow-up).** `prisma/schema.prisma` had drifted 10 models past the migration history (last entry `20260830120000_add_master_config`), so a fresh `prisma migrate deploy` shipped an incomplete schema — the production instance failed at runtime with Prisma `P2021 "table ExchangeRate does not exist"` until an emergency `db push` restored service. New migration `20261030121707_add_finance_trade_tables` is the mechanical `migrate diff --from-migrations --to-schema` output (11 CREATE TABLE including the `FinancialStatement` drop/rename redefine + 16 CREATE INDEX); on the live DB it is recorded via `migrate resolve --applied` WITHOUT execution (data preserved — replay had been proven on a throwaway DB first, diff exit 0, live `migrate status` clean, 151 tests green). Recurrence guard (CI drift gate on `prisma/` changes) deferred to a follow-up devops task; `db push` on `prisma/dev.db` is banned henceforth. Decision: docs/decisions/DEC-20261030-01.md. Design: docs/designs/2026-10-30-migration-backfill-design.md. Spec: `2026-10-30-migration-backfill-design`.
- **[2026-10-28]**: chore(upgrade): **retire the L0-only governance doc mirror + template delivery wave (workspace-root decision record 20261028-05, phase 2).** Deleted `docs/governance/agents/pm-gateway-workflow.md` (retired from L1 delivery by root PR #1696; pointer links retargeted to `agents/pm.md` anchors). Same wave: `execution-plan-templates.md` fork header refresh, HERMES.md pointer retarget, i18n-specialist stub delivery, workspace-schema rootAllowlist cleanup + designLint allowlist re-applied (project token-debt mitigation), engine script updates, template-version bump, regenerated derived artifacts.
- **[2026-10-07]**: chore(governance): normalize script-registry provenance — 2 rows in `scripts/SCRIPTS.md` still carrying stale `L0 | common` stamps from the 2026-07-02 L1 sync era relabeled to factual provenance via the workspace L0 tool `normalize-registry-provenance.ts` (0 variant-delivered rows → `L2 | L2-only`, 2 project-local rows → `L3 | L3`; fleet conventions per co-architect/co-abap). Versions/statuses untouched; verify-scripts green; recurrence prevented by upgrade-project v1.66.0's post-upgrade provenance pass. Spec: `2026-10-07-registry-provenance-normalization`.
- **[2026-10-03]**: build(ci): advisory-waiver channel for the dependency audit gate (T-20261003-011) — the ci.yml inline bun-audit severity grep is rewired to the waiver-aware `scripts/dependency-audit.ts` mirror, and `.github/dependency-waivers.toml` adds the first reviewed waiver (braces@3.0.3 / GHSA-vfj7-8cjw-p6xm, high, no upstream fix exists, dev-only chain via eslint-config-next; revisit-by 2027-01-03) with fail-closed guards (expired revisit-by, stale advisory, version drift, and malformed TOML all fail the run); unblocks upgrade PR #138.
- **[2026-10-02]**: fix(deps): override prisma-pinned mysql2 and deepmerge-ts to patched versions (fleet assessment FW-1) — the new Dependency Audit gate flagged 2 high / 1 moderate findings, all transitive through `prisma@7.10.0` (GHSA-3f6p-5ww8-9rcr high + GHSA-rgwj-5xj2-c3m3 moderate via exact-pinned `mysql2@3.15.3`; GHSA-ggr8-5vv4-36mx high via `@prisma/config`'s exact-pinned `deepmerge-ts@7.1.5`). No prisma 7.x release ships fixed pins and the next line is an 8.0.0 RC, so `package.json` overrides force `mysql2@^3.24.5` and `deepmerge-ts@^8.0.2`; `bun audit` is clean (682 packages), `prisma validate` and all 151 tests pass. Design: docs/designs/2026-10-02-dep-audit-override-fw1-design.md.
- **[2026-10-02]**: chore(upgrade): template sync v0.9.0 fleet rollout (T-20261001-021) — agents/pm.md 1.3.0 gains the Upstream Reporting Duty (LOCAL-PATCH marker, pending fallback), docs/context.md 2.14 delivers the Supported Surfaces — Mandatory Coverage section (the section had been added to the template at 2.13 without a footer bump, so same-version project copies never received it), dev-sync 1.23.0 brings the scoped-staging exclusion default (T-20261001-015 soak exit), and the §11.0 surface-registry validator ships L0+L1 (self-skips in projects without CONSTITUTION.md).
- **[2026-10-01]**: chore(governance): require AGENTS.md read-first in platform instruction files — a compact `> **Mandatory**: Read AGENTS.md first and follow its content in every task` callout was added inside the first managed block of templates/common `CLAUDE.md`/`GEMINI.md`/`CODEX.md` and delivered to existing projects via the upgrade positional block merge; `HERMES.md` already carries the directive at its header (ADR-0093) and is unchanged.
- **[2026-10-01]**: chore(upgrade): template sync v0.8.3 delivery (2026-10-01) — workspace `upgrade-project.ts` fleet resync delivering the current template tree: template-version stamp migrated from `.claude/` to the project root, graft skill surfaces delivered to all five platform mirrors, `ci.yml` PROJECT-JOB markers + opt-in `unit-tests` job (ADR-0094), script fleet refresh (`upgrade-policy`, `sync-skills`, `generate-version-manifest`, `verify-platform-lifecycle`), governance doc merges (`agents/pm.md` tier-semantics link, `pm-gateway-workflow`, `workflows`), and registry/schema regeneration (VERSION_MANIFEST, skill-graph, workspace-schema).

- **[2026-09-29]**: chore(upgrade): **template upgrade to v0.8.1 — Claude 5.5 models.** Registry High/Medium tiers move to `claude-opus-5-5` / `claude-sonnet-5-5`; AGENTS.md `tier-model-mapping` blocks refreshed (now delivered by the fixed upstream managed-block merge); agent tier lines carry the tier word only (stale `# <model-id>` comments removed — the registry resolves models).
- **[2026-09-28]**: chore(upgrade): **template upgrade — `Hermes.md` renamed to `HERMES.md` (upstream ADR-0093 Amendment 2).** Hermes Agent discovers its instruction file only as `.hermes.md`/`HERMES.md`, so the mixed-case file was skipped on case-sensitive Linux/Docker hosts. Also delivers the current template scripts, skills, and `.gitignore` (generated `.cursorrules`/`.clauderules` now ignored).

- **[2026-09-25]**: docs(agents): add the missing `## §6: Skills` section (shared variant edition, byte-identical to the 5-variant standard) and align `## §7: Universal Baseline Behaviors` numbering. The template `templates/co-price/AGENTS.md` lacked §6 entirely — the only variant template without it — so this project inherited the absence and the skill-table integrity check (audit #29) silently skipped. Both gaps closed at source (template) and in this project copy.

- **[2026-09-24]**: fix(tooling): make graft helper path resolution machine-agnostic — `.claude/helpers/graft-{hooks,statusline}.cjs` drop the hardcoded local absolute `BAKED` path (now a `GRAFT_DIST_CLAUDE` env override, empty by default) and add the bun global install dir as a resolution candidate; verified hooks + statusline resolve and render with bun-installed graft. Companion to the graft MCP config normalization that landed in the prior commit (`graft mcp` bare-command form, verified live).

- **[2026-09-24]**: chore(repo): prune stale build artifacts and fix gitignore drift — deleted the stale `.next/dev` cache (219M, 2026-09-06) and `tsconfig.tsbuildinfo` from disk (both regenerable and ignored), and untracked `.openchrome/`, `scratch/` (one-off Prisma debug scripts), and `.gemini/settings.local.json` (permission allowlist only, no secrets; file kept on disk). These three paths were tracked despite existing ignore rules — tracked before the rules were added.

- **[2026-09-21]**: chore(upgrade): fleet resync via upgrade-project 1.37.1 (workspace lifecycle-modernization wave, upstream #1003/#1004) — delivers the 19-skill patch-bump batch withheld by equal-version drift, whole-directory sub-file deliveries healing missing-reference gaps, the upstream stale-reference fixes, and the upgraded lifecycle gates (skill-lifecycle-audit 1.5.0; agent-lifecycle-audit 1.3.1).
- **[2026-09-16]**: chore(upgrade): synced template infrastructure via `upgrade-project.ts` (workspace common v0.6.0 content sync, 2026-09-16 fleet resync) — delivered the managed-block merge fix (AGENTS.md graft block and .gitignore secret patterns verified intact), platform skill mirror catch-up (`upgrade-project` 1.5.0 + 4 uniform skills), validator fleet refresh (`audit.ts` 2.39.0 with the VERSION_MANIFEST gate, `validate-templates.ts` 1.33.0, `lifecycle-sync-audit.ts` 1.14.0), full manifest regeneration, and retirement of the inert `sync-agent-status.ts` copy + its ghost SCRIPTS.md rows.

- **[2026-09-15]**: chore(upgrade): synced template infrastructure via `upgrade-project.ts` (workspace common v0.6.0) — refreshed scripts, agent/skill mirrors (`.claude/`, `.gemini/`, `.codex/`, `.agents/`), `docs/context.md`, `AGENTS.md`, `.githooks/`, and `docs/workspace-schema.json` to pick up governance and lifecycle fixes landed upstream since the last upgrade at the same recorded template version.

### Changed

- **[2026-09-12]**: refactor(ai): **Simplify the copilot env contract to a flat single-provider quadruple.** `PRICE_PROVIDER`/`PRICE_FALLBACK_PROVIDERS` + per-provider `PRICE_{P}_API_KEY|MODEL|BASE_URL` (13 vars) collapse to `PRICE_AI_PROVIDER|API_KEY|BASE_URL|MODEL` (4 vars; base URL/model default from `PROVIDER_REGISTRY`). Failover + circuit-breaker runtime unchanged (env exposes chain length 1); `parsePriceAiEnv` gains its first Vitest coverage (`copilot_env.test.ts`); ADR-0003 amendment, operations checklist, and security-auditor charter updated in lockstep.
- **[2026-08-28]**: docs: move co-price CLAUDE.md customization into co-price.context.md; sync harness-verification SKILL.md
- **[2026-08-28]**: chore: governance P2 — variant.json roster normalization (15-agent `agents` array, 22-skill `skills` registry incl. cost-shock-analysis, lifecycle timestamps); Variant Readiness Gate passes with zero warnings.
- **[2026-08-27]**: align promotion analytics (§11) to TPM best practice — post-promo observation window 8 months → 8 weeks (≈2 months); ROI hurdle 1.2–1.5 → 2.0; PROMO-TOO-GOOD re-audit threshold 1.5 → 2.5 (code now matches spec).
- **[2026-08-25]**: chore: eliminate residual npm usage - bun everywhere
- **[2026-08-25]**: chore: typescript script migration + context pair restructure
- **[2026-05-23]**: Fix CLAUDE.md Session Start: add missing `https://raw.githubusercontent.com/5throck/ai-workspace-standards/main/CONSTITUTION.md` step, renumber steps 1-5, add "(skip if absent)" to memory step
- **[2026-05-23]**: Expand GEMINI.md with full Antigravity 2.0 configuration: tool operational guidance, multi-replace offset safeguard, grep 50-match cap safeguard, Planning Mode artifact specifications, Subagent orchestration with Reactive Wakeup, and harness-verification skill in Context Loading
- **[2026-05-23]**: Update `GEMINI.md` with Antigravity 2.0 native tool mappings and slash command / artifact features.
- **[2026-05-23]**: Consolidate documentation into `docs/` (removed duplicated `src/docs/`) and resolve path links. Update metrics (16 locales, 5 AIG groups). Fix legacy git sync script paths.
- **[2026-05-23]**: Add ## Environment Setup, rewrite CLAUDE.md and GEMINI.md, fix Git workflow order in docs/context.md
- **[2026-05-23]**: Fix AGENTS.md absolute paths and broken agent file links
- **[2026-05-23]**: Add standard slash commands (changelog/sync/memlog/new-task), smart pre-commit hook (memory/ exclusion), and Coding Guidelines section to docs/context.md
- **[2026-05-23]**: Fix AGENTS.md absolute paths and broken agent file links
- **[2026-05-23]**: `AGENTS.md` —Slimmed down to a directory map with Harness Engineering Workflow.
- **[2026-05-23]**: `CLAUDE.md` / `GEMINI.md` —Updated to point to `docs/context.md` as Single Source of Truth.
- **[2026-05-23]**: `docs/context.md` —Added Knowledge Distillation rules.
- **[2026-05-23]**: Test imports updated to support root locales path.

---

### Fixed

- **[2026-09-12]**: fix(docs): **Restore the v10.1 execution plan (`memory/co-price-plan.md`) — accidentally deleted in PR #80 ("untrack build artifacts", 2026-09-06).** Recovered verbatim (66 lines, Approved 2026-08-25) from git history at `00b4119`. This also re-validates the `../memory/co-price-plan.md` link in `docs/prd.md` and the `designDoc` pointer in `variant.json`, which had been ghost references since the deletion.
- **[2026-08-28]**: fix: resync GEMINI.md and restore COMMON-CLAUDE markers in CLAUDE.md (companion fix for upgrade-project.ts drift)
- **[2026-08-28]**: fix: restore Co Price Context tail in CLAUDE.md and resync common sections (correction to PR #66)
- **[2026-08-28]**: fix: use mathjs fDiv for hiring-lag headcount precision

### Added

- **[2026-09-12]**: feat(country): **Adopt the KR country profile — flip from region-neutral (`country=none`) to KR.** `variant.json` registers the `k-*` country-scoped skill family in `skill_manifest.allowlist` (the documented adoption path for brand-new common assets); `docs/countries/KR.md` (draft — pricing-domain adaptation of the fleet country-profile skeleton: KFTC / Monopoly Regulation and Fair Trade Act pricing-conduct cautions incl. RPM and reference-price substantiation, VAT display conventions, KOSIS/ECOS data mapping) + `ACTIVE.md` jurisdiction pointer added; `.env.sample` gains the KR country block (6 registry keys) via the upgrader's country-aware MERGE delivery with all 16 project-only keys preserved verbatim.
- **[2026-08-28]**: feat: hiring lag engine — labor scaling now derives headcount from the 2-month-lagged trigger metric (`hiringLag`, PRD v4.1); warm-up keeps base staff during the first L months. Baseline Seed spot-check values regenerated accordingly.
- **[2026-08-25]**: feat: pricing policies UI + simulate path injection
- **[2026-08-25]**: feat: phase 3-E cost shock sensitivity engine
- **[2026-08-25]**: feat: phase 3-G promotion analytics engine + trade-promotion-roi skill
- **[2026-08-25]**: feat: H-3 feature structure, chart consolidation, print-pipeline PDF
- **[2026-08-25]**: feat: H-2 test deepening + operating cycle formalization + pricing domain split
- **[2026-08-25]**: feat: H-1 reliability and security hardening (CI, xlsx pin, origin guard)
- **[2026-08-25]**: feat: phase 3-F part 2 - partner pnl, scorecard, dual pricing
- **[2026-08-25]**: feat: phase 3-F two-layer pricing policy engine
- **[2026-05-23]**: `.githooks/pre-commit`: Add Markdown date auto-bumper and CHANGELOG auto-dating logic. Automatically updates `Last Updated:` date in staged `.md` files upon commit, and injects date into undated `CHANGELOG.md` entries.
- **[2026-05-23]**: `docs/context.md`: Add `security-monitor` (Security group) to Agents table.
- **[2026-05-23]**: `AGENTS.md`: Register `security-monitor` agent formally in the global Agent Roster.
- **[2026-05-23]**: **Phase 10**: Added `qa-tester.md` and `devops-admin.md` to AIG.
- **[2026-05-23]**: **Phase 10**: Overhauled 9 core `agents/*.md` files with unified templates.
- **[2026-05-23]**: **Phase 10**: Built `BalanceSheetChart.tsx` (Stacked Bar) and `CashFlowWaterfall.tsx` (Waterfall Chart) UI dashboards.
- **[2026-05-23]**: **Phase 9**: Refactored `src/lib/simulation.ts` with `mathjs` for strict double-entry balance roll-forward and automated revolver logic.
- **[2026-05-23]**: `LICENSE` —GNU AGPL v3.0 license with custom commercial clauses.
- **[2026-05-23]**: `.githooks/pre-commit` —Enforces CHANGELOG.md updates.
- **[2026-05-23]**: `.githooks/pre-push` —Enforces PRs by preventing direct pushes to `main`.
- **[2026-05-23]**: `.mcp.json.sample` —MCP server template for local DB and KB.
- **[2026-05-23]**: `memory/decision_log.md` —Long-term AIG decision tracking.
- **[2026-05-23]**: `CONTRIBUTING.md` —Guide for Human-AI Vibe Coding collaboration.
- **[2026-05-23]**: `@locales/*` alias in `tsconfig.json` and moved locales to project root.
- **[2026-08-29]**: feat(skills): **Skill relationship graph adoption (reledgev wave, upstream ADR-0060 Amendments 3–6).** Graph pipeline scripts refreshed (generate-skill-graph 1.7.0, verify-skill-graph 1.5.0, validate-skills 1.3.0, validate-decisions 1.0.0); typed `relates_to` relations adopted for skills whose upstream definitions gained them (procedure-derived follows/composes_with); `docs/skill-graph.overrides.json` seeded with the fail-closed reason/since/90-day policy; `docs/context.md` gains the Skill Relationship Graph section; adoption recorded in docs/adr/ (per-project ADR). Project graph regenerated and determinism-verified.
- **[2026-08-29]**: feat(procedures): **Procedure corpus adoption (ADR-0063).** Variant workflow procedures copied into `procedures/` (add-if-missing); project skill graph regenerated — procedure/output_type nodes and step_uses_skill/produces edges now present; determinism-verified. Adoption ADR addendum records the wave.

### Added (2026-08-25 Governance Variant)

- **[2026-08-25]**: `CONSTITUTION.md`: Project-local standalone governance document (AIG workspace-independent variant). Replaces all external `ai-workspace-standards` references in `CLAUDE.md`, `GEMINI.md`, and `docs/context.md`; also satisfies the audit script CONSTITUTION gate without external dependency

### Changed (2026-08-25 TS Script Migration + Context Pair)

- **[2026-08-25]**: `scripts/`: all automation ported to TypeScript (`audit.ts`, `dev-sync.ts`, `sync-md.ts`, `gen-pr-body.ts`, `setup.ts`, `hooks/{pre-commit,pre-push,commit-msg}.ts` + `lib/repo.ts`) — ps1/sh pairs retired; git hooks are 2-line bash shims executing the TS hooks via bun
- **[2026-08-25]**: Docker entrypoint ported to `scripts/docker-entrypoint.ts` (runner stage gains the oven/bun binary); `package.json` `setup`/`git-sync` now call the TS scripts
- **[2026-08-25]**: Residual npm/npx eliminated everywhere — Dockerfile builder/runner fully bun (\unx prisma\, \un run build\, \un add -g prisma\), seed runner \un prisma/seed.ts\, CONSTITUTION/skills/docs command references
- **[2026-08-25]**: Docs restructure to the workspace convention — immutable `docs/context.md` + customization layer `docs/co-price.context.md` (variant tech stack/agents/skills/scripts/workflow); read-order wired into CLAUDE/GEMINI and `_ORIGIN.md`

### Added (2026-08-25 Phase 3-F Two-Layer Pricing Policy Engine)

- **[2026-08-25]**: `src/lib/engine/pricing-policy.ts`: Two-layer policy engine (`biz_logic.md` §9) — Layer 1 Wholesale stack (quantity tiers/revenue rebates/promo allowances, 40% cap GUA-PW2, unit-cost floor GUA-PW1) and Layer 2 Consumer shelf paths (EDLP/High-Low deepest-window/lifecycle Markdown/rule-based Dynamic with clamp band); channel & trade-line scope selectors (+12 tests, suite now 92/92)
- **[2026-08-25]**: `prisma/schema.prisma`: `DiscountPolicy` generalized to `PricingPolicy(layer)` with scope JSON and recognition-lag timing
- **[2026-08-25]**: New skill `pricing-playbook` (owner: pricing-strategist) — registry now 13 active; plan amendment recorded (per-channel strategy scopes, two-layer split)

### Added (2026-08-25 H-2 Test Deepening + Commercial Operating Cycle + Domain Split)

- **[2026-08-25]**: Test deepening per external best practice — independent hand-calc ORACLE on a zero-labor minimal state; structural ledger INVARIANTS (determinism/non-negativity/EBITDA floor/GP articulation); fast-check PROPERTY tests with pinned CI seed (precision arithmetic, GUA-03 normalization, wholesale cap, formatNumber idempotence); ADVERSARIAL CSV suite (BOM/NUL/5k-column/newline-injection/formula cells). Suite now **121/121 across 22 files**
- **[2026-08-25]**: **Commercial Operating Cycle** formalized into all workflow surfaces — `docs/co-price.context.md` SSOT section (9-node loop + entity mapping), `AGENTS.md` second workflow + cycle gate table inside VARIANT-PHASE-GATE, `agents/pm.md` dispatch sequence, `/cycle` slash commands for Claude & Gemini
- **[2026-08-25]**: PRICE vs PRICING domain separation completed — engines split (`price-path.ts`, `trade-terms.ts`, shared `policy-scope.ts`); Prisma models `ConsumerPricePlan` + `TradeTerm` replace `PricingPolicy`; `actions/policies.ts` two-track CRUD
- **[2026-08-25]**: New skills `competitive-intelligence` (cycle stage 1) and `scenario-comparison` (stage 6) — registry now **15 active**; market-intelligence-analyst responsibilities extended (segment structure & competitive intensity)
- **[2026-08-25]**: Contract fix — `MonthlyData.margin` stores a decimal RATIO (types comment previously said '%')

### Added (2026-08-25 Phase 3-E Cost Shock Sensitivity)

- **[2026-08-25]**: `src/lib/engine/sensitivity.ts`: raw-material shock engine (`biz_logic.md` §12) — COGS-share-weighted shocked unit cost, Year-1 profit-erosion tornado ranking, margin-neutral repricing under two policies (absolute_profit / ratio_preserving), FX-band overlay on export quotes via Incoterm re-quoting (+10 tests, suite now **139/139**)
- **[2026-08-25]**: New skill `cost-shock-analysis` (owner cost-asset-mgmt) — registry now **19 active**

### Added (2026-08-25 Pricing Policies UI + Path Injection)

- **[2026-08-25]**: `features/pricing` + new **Pricing Policies** dashboard tab — two-track authoring (ConsumerPricePlan / TradeTerm) with toggle & delete over ownership-guarded actions
- **[2026-08-25]**: PRICE track injection into the engine — active plans fold into per-product yearly shelf factors (`config.shelfPathByProduct`) applied after reference-price override; unbound products byte-identical (+2 injection tests, suite now **141/141**)
- **[2026-08-25]**: i18n `nav_pricing`/`pol_*` keys across all 16 locales

### Added (2026-08-25 Phase 3-G Promotion Analytics)

- **[2026-08-25]**: `src/lib/engine/promotion-analytics.ts`: TPM/TPO stage-8 measurement loop (`biz_logic.md` §11) — counterfactual-baseline increment & lift, mandatory 8-month post-promo dip correction, brand-level cannibalization adjustment, gross/net ROI + ROMI on contribution-rate basis, outcome classifier (true_incremental/post_dip/forward_buying_suspected) and PROMO-TOO-GOOD re-audit guard (+8 tests, suite now **129/129**)
- **[2026-08-25]**: New skill `trade-promotion-roi` (owner market-intelligence-analyst) — stage-8 evaluation procedure incl. deduction reconciliation rules and repeat-or-kill boundaries

### Added (2026-08-25 H-3 Structure Refactor + Executive PDF)

- **[2026-08-25]**: `src/features/{copilot,scenario,market}/`: feature-folder structure (ui + index.ts public API) for the three new surfaces; `SimulationDashboard` imports via `@/features/*`
- **[2026-08-25]**: Executive PDF report via dependency-free browser print pipeline — header/sidebar `print:hidden`, `@media print` white-background block, dashboard Print action; `pdf-export` SKILL v1.1 supersedes jspdf/pdfmake guidance with rationale
- **[2026-08-25]**: New skills `insight-synthesis` (cycle 8→next 0–2 memo) and `executive-presentation` (A4 skeleton, ledger-cited KPI strip, dark-screenshot ban) — registry now **17 active**

### Changed (2026-08-25 H-3 Chart Consolidation & Dead Code)

- **[2026-08-25]**: Single chart library — DashboardTab Line migrated to recharts (RTL parity kept); `chart.js`/`react-chartjs-2` removed from dependencies
- **[2026-08-25]**: Dead code removed — `SalesTab.tsx.bak`, orphan `ProductionCostTabV2.tsx`

### Added (2026-08-25 H-1 Reliability & Security Hardening)

- **[2026-08-25]**: `.github/workflows/ci.yml`: CI pipeline — frozen bun install, prisma generate, tsc, Vitest harness, workspace audit, production build on every PR/main push
- **[2026-08-25]**: `xlsx` pinned to `xlsx-0.20.3` tarball (floating `latest` was a reproducibility/supply-chain risk)
- **[2026-08-25]**: `src/lib/security/origin.ts` + `/api/copilot/chat`: Origin allowlist validation as CSRF defense-in-depth; rate-limit responses now carry `Retry-After`/`X-RateLimit-*`; periodic sweep prevents unbounded map growth
- **[2026-08-25]**: Root `error.tsx`/`loading.tsx` route boundaries

### Added (2026-08-25 Phase 3-F Part 2 — Trade-Line Economics & Dual Pricing)

- **[2026-08-25]**: `src/lib/engine/partner-pnl.ts`: Partner (distributor/retailer) P&L with portfolio assortment effect + weighted A/B/C trade-line scorecard (max-normalized revenue/OP/volume, absolute tenure & promo components; weights sum guard) (`biz_logic.md` §10.1–10.2; 6 tests)
- **[2026-08-25]**: `src/lib/engine/export-pricing.ts`: Domestic–export dual pricing — Incoterm stacks EXW⊂FOB⊂CIF, export VAT refund on cost base, USD quote at FX, domestic-margin comparison (+4 tests, suite now 102/102)
- **[2026-08-25]**: `actions/policies.ts`: ownership-guarded `PricingPolicy` CRUD with layer/kind cross-validation via engine Zod schemas

### Added (2026-08-25 Phase 3-D Pricing Research Engines)

- **[2026-08-25]**: `src/lib/engine/vw-gg.ts`: Van Westendorp PSM (PMC/OPP/IDP/PME via interpolated cumulative-curve crossings with flat-zero plateau guard) and Gabor-Granger demand/revenue curves with midpoint arc elasticity at the revenue-maximizing price (`biz_logic.md` §7–§8; 7 new tests, suite now 80/80)
- **[2026-08-25]**: New skills `van-westendorp-psm` and `gabor-granger` (owner: market-intelligence-analyst) registered in index and variant manifest
- **[2026-08-25]**: Plan amendment — Pricing Strategy Playbook (High-Low / Markdown / Dynamic with per-channel scope) integrated into Phase 3-F-4 scope per product decision

### Added (2026-08-25 Phase 3-C Snapshots + Market Tabs)

- **[2026-08-25]**: Scenario snapshots — freeze current state, list/delete, and A→B comparison re-simulating both frozen states into a yearly revenue/margin/units tri-view (`biz_logic.md` §6.5; 4 new tests)
- **[2026-08-25]**: New dashboard tabs `Scenario Compare` and `Market Data` (snapshot management, VW/GG CSV imports, competitor manual entry) with full 16-locale strings

### Added (2026-08-25 Phase 3-C Market Data + Copilot UI)

- **[2026-08-25]**: `src/lib/market-data.ts` + `actions/market.ts`: Van Westendorp / Gabor-Granger survey ingestion and competitor-price registry — RFC-4180 CSV parsers, Zod row guards, ownership-checked server actions with line-level import error reporting
- **[2026-08-25]**: `CopilotPanel` dashboard widget: streaming chat with servedBy fallback badge, ledger-citation hints, advisory disclaimer; mounted globally on the simulation dashboard
- **[2026-08-25]**: `/api/copilot/chat` now loads the project's persisted state (`Project.stateData`, ownership-checked) so the copilot ledger reflects real portfolio figures
- **[2026-08-25]**: i18n: 13 `copilot_*` keys added across all 16 locales; `ru.json` rebuilt from its pre-existing empty stub

### Added (2026-08-25 Phase 3-B Copilot Transport)

- **[2026-08-25]**: `src/lib/ai/*`: On-rails multi-provider copilot backend per ADR-0003 — provider registry (claude/gemini/codex/zai/deepseek, zero LLM SDKs), ordered failover with per-provider circuit breaker, computation ledger (`calc_id` menu), critic gate (untraceable-number + certainty-language blocking), SSE parsing, and `PRICE_*` Zod env contract
- **[2026-08-25]**: `/api/copilot/chat`: auth-gated, rate-limited SSE endpoint; figures sourced exclusively from engine diagnostics ledger; generic error surfaces (no provider internals leaked)
- **[2026-08-25]**: `.env.sample`: PRICE_* placeholder block with per-provider key/model/base-url layout

### Added (2026-08-25 Phase 3-A Diagnostics + Consulting Schema)

- **[2026-08-25]**: `src/lib/engine/diagnostics.ts`: Benchmark diagnostics engine — multiplier gap scoring, mix-weighted price-waterfall realization, Good/Better/Best inversion detection, Floor/Target/Stretch corridor (spec: `biz_logic.md` §6; 10 new `[Ref:]` tests, suite now 50/50)
- **[2026-08-25]**: `prisma/schema.prisma`: Consulting persistence batch — `ScenarioSnapshot`, `SurveyResponse(vw|gg)`, `CompetitorPrice`, `TradeLine(market)`, `DiscountPolicy(recognitionLagMonths)` + `Project` back-relations (additive push, zero data loss)

### Added (2026-08-25 Variant Conversion — Phase 2)

- **[2026-08-25]**: `agents/`: all 12 agents normalized to `agent.schema.json` frontmatter + golden seven-section structure; `pm.md` adopts the `extends:` override pattern; new agents `pricing-strategist`, `market-intelligence-analyst`, `engagement-director`
- **[2026-08-25]**: `skills/`: 10 SKILL.md files registered with schema-compliant frontmatter (owner/type/triggers); catalog moved to `skills/SKILLS.md` with bilingual README index
- **[2026-08-25]**: `AGENTS.md` rebuilt as a variant registry (six VARIANT marker sections); `CLAUDE.md`/`GEMINI.md` gained heading-parity `## Co Price Context` sections; engagement lifecycle phase gates added
- **[2026-08-25]**: `docs/lifecycle/{agents,skills}/`: 25 governance records
- **[2026-08-25]**: `docs/adr/`: ADR-0001..0005 (bun migration, scenario-B conversion, on-rails multi-provider copilot, deterministic consulting engine, docs consolidation)

### Changed (2026-08-25 Docs Consolidation)

- **[2026-08-25]**: All uppercase doc filenames lowercased (`BIZ_LOGIC.md`→`biz_logic.md`, `PRD.md`→`prd.md`, …); 29 referencing files updated including `[Ref:]` test tags
- **[2026-08-25]**: `deployment.md` merged into `architecture.md` §5–§6 (stale npm commands fixed to bun); `harness_protocol.md` absorbed into `skills/harness-verification/SKILL.md` v2.1.0; both source files removed — `docs/` reduced 13→11 files
- **[2026-08-25]**: `prd.md` roadmap synced with the v10.1 consulting evolution plan

### Added (2026-08-25 Variant Conversion — Phase 1)

- **[2026-08-25]**: `variant.json`, `_ORIGIN.md`, `_COMMON_VERSION.md`, `.claude/template-version.txt`: Workspace variant marker files (Scenario B governance conversion, `variant_type: consulting`)
- **[2026-08-25]**: `memory/co-price-plan.md`: v10.1 variant execution plan (simulation → pricing consulting platform roadmap)
- **[2026-08-25]**: `docs/user-guide.md` + `docs/user-guide_ko.md`: End-user guides (WS-11 requirement)

### Changed (2026-08-25 Variant Conversion — Phase 1)

- **[2026-08-25]**: Project identity unified as `co-price` — package.json name (`temp-app`), doc titles in CLAUDE/GEMINI/CONSTITUTION/CONTRIBUTING/CHANGELOG/context, stale `.gemini/settings.local.json` paths
- **[2026-08-25]**: Package manager migrated npm → bun — `package-lock.json` removed, `bun.lock` is the single lock source; `setup` script now runs `bun install`; Dockerfile deps stage installs via `bun install --frozen-lockfile` (builder/runner remain Node 22 for standalone runtime)
- **[2026-08-25]**: `next.config.ts`: Pin `outputFileTracingRoot` to project dir (parent workspace bun.lock caused wrong root inference)

### Fixed (2026-08-25 Variant Conversion — Phase 1)

- **[2026-08-25]**: `locales/ru.json`: Strip stray UTF-8 BOM from empty stub that blocked Turbopack JSON parsing (`next build` failed). Russian translations remain a backlog item; runtime falls back to `en`

### Fixed (2026-08-25 Docs-vs-Code Audit Remediation)

- **[2026-08-25]**: `src/lib/engine/tax.ts`: Enforce GUA-01 in `calculateTaxSG` — zero tax on non-positive profit (previously returned negative tax on losses)
- **[2026-08-25]**: `src/lib/schemas.ts`: Add GUA-03 Zod refinement (`ZChannelConfigList`) — channel `mixRatio` sums must equal 1.0 within ±0.001 for global and per-product channel lists
- **[2026-08-25]**: `src/lib/simulation.ts`: `calculateBEP` now uses full Annual_Fixed_Cost (depreciation + Y1 labor + fixed SG&A allocated by revenue share) per BIZ_LOGIC Section_5; orchestrator runs on `structuredClone(state)` to enforce immutability
- **[2026-08-25]**: `src/app/actions/financials.ts`: Rewrite persistence against normalized Prisma schema (FinancialStatement month=0 + IncomeStatement/BalanceSheet/CashFlowStatement upserts); old code targeted removed JSON-aggregation columns
- **[2026-08-25]**: `src/lib/i18n/currency.ts`: Restore corrupted UTF-8 currency symbols (₩/€/฿) and Korean unit suffixes (eok/man) that broke TypeScript compilation

### Added (2026-08-25 Engine Precision & Tests)

- **[2026-08-25]**: `src/lib/engine/precision.ts`: mathjs BigNumber helpers (fAdd/fSub/fMul/fDiv/fPow) enforcing MAT-01; adopted by formulas, tax accumulations, and orchestrator
- **[2026-08-25]**: 4 new harness tests — GUA-01 SG loss guard, GUA-03 mix-ratio reject/tolerance, BEP allocation monotonicity (40 tests total)

### Changed (2026-08-25 Documentation Sync)

- **[2026-08-25]**: `docs/erd.md`: FinancialStatement normalized IS/BS/CFS models with `month` field; User extras (`image`, `mustChangePassword`); calcMethod enum `fixed` → `direct_input`
- **[2026-08-25]**: `docs/architecture.md` / `architecture.md` / `context.md`: Correct stale references — dev port 9981, `CashFlowWaterfall.tsx`, NextAuth v4 host trust via `NEXTAUTH_URL` (no v5-style `trustHost`)
- **[2026-08-25]**: `src/app/globals.css`: Load JetBrains Mono per design.md spec (was Roboto Mono)

### Removed

- **[2026-05-23]**: `README.md` / `README_ko.md`: Remove obsolete manual kickoff instruction text.

### Fixed (2026-05-23 Audit Script —Relative Link Filter)

- **[2026-05-23]**: `scripts/audit.sh` / `audit.ps1`: Add `../../` relative-path exclusion to markdown link checker —GitHub Security Advisory links (`../../security/advisories/new`) are cross-repo relative URLs, not local file paths, and must be excluded from broken-link validation

### Added (2026-05-23 Project Structure Compliance)

- **[2026-05-23]**: `SECURITY.md`: Security vulnerability reporting policy (CONSTITUTION §1 required file)
- **[2026-05-23]**: `.github/pull_request_template.md`: Standard PR body template (CONSTITUTION §1 required file)
- **[2026-05-23]**: `.env.sample`: Environment variable template (CONSTITUTION §1 required file)

### Fixed (2026-05-22 Skill Command Wrappers)

- **[2026-05-23]**: `.claude/commands/`: New directory with 10 wrappers registering all project skills for Skill tool invocation
  —`double-entry-reconciliation`, `excel-export`, `financial-statement-prep`, `harness-verification`,
  `i18n-audit`, `math-function-plotter`, `pdf-export`, `prisma-7`, `sheet-model`, `ui-component-design`

### Added (2026-05-22)

- **[2026-05-23]**: `.claude/settings.json`: PostToolUse hook (Write|Edit —sync-md) for automated audit on file writes

### Fixed (2026-05-22)

- **[2026-05-23]**: `scripts/sync-md.sh` / `sync-md.ps1`: Skip audit hook for temporary/generated MD files (`scratch/`, `memory/`, `docs/superpowers/`) via `CLAUDE_FILE_PATHS` env var check

## [0.3.0] —2026-05-21

### Added
- `CHANGELOG.md` (this file) —project change history
- `scripts/audit.sh` / `audit.ps1` —documentation audit (absolute paths, broken links, script pairing, prd.md existence, CHANGELOG existence)
- `scripts/dev-sync.sh` / `dev-sync.ps1` —full sync pipeline (audit —memory —commit —PR branch —push —gh pr create)
- `scripts/git-sync.sh` / `git-sync.ps1` —lightweight commit + push without audit
- `scripts/sync-md.sh` / `sync-md.ps1` —PostToolUse hook wrapper calling audit
- `memory/MEMORY.md` —development log index
- `.claude/commands/sync.md` —`/sync` slash command
- `.claude/commands/memlog.md` —`/memlog` slash command
- `.claude/commands/new-task.md` —`/new-task` slash command
- `.claude/commands/celebrate.md` —`/celebrate` slash command
- `.claude/settings.json` —PostToolUse Write|Edit hook —`scripts/audit.sh`
- `.claude/settings.local.json` —git/gh/bash auto-approve permissions

### Changed
- Fix AGENTS.md absolute paths and broken agent file links
- `CLAUDE.md` —added Git & PR Workflow section (auto PR branch on main commit)
- `CLAUDE.md` language rule updated: KOREAN -> Korean

---

## [0.2.0] —2026-05-21

### Added
- `~/.claude/scripts/auto-pr.sh` —automatic push + GitHub PR creation after git commit (later superseded by `dev-sync.sh`)

---

## [0.1.0] —2026-05-21

### Added
- Initial project scaffold: Next.js + TypeScript + Prisma
- `CLAUDE.md` —initial Claude Code operational guide
- `docs/` —documentation directory
- `scripts/git-auto-sync.mjs` —legacy git sync script


