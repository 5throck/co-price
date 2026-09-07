# _ORIGIN.md — Provenance & Reconcile Survival Notes

## Origin

`co-price` did **not** originate from an L2/L3 scaffold. It began as an
independent repository (`Pricing-Mgmt-Simulation`) and was converted into a
workspace-compliant **Scenario B** variant (existing project → variant-based)
on **2026-08-25**, per `docs/variant-conversion-guide.md`.

Because of this lineage, most files are **variant-owned**, not copies of
workspace common. Do **not** assume reconcile pruning rules apply to them.

## Inheritance Table

| Path | Source | Status |
|------|--------|--------|
| `.githooks/` | workspace `templates/common/.githooks/` | common-synced |
| `scripts/{dev-sync,audit,sync-md,gen-pr-body,setup}.ts` | TS ports of former ps1/sh pairs (retired 2026-08-25) | diverged - must survive reconcile |
| `scripts/audit.ts` | TS port (retired ps1/sh 2026-08-25) | diverged - must survive reconcile |
| `scripts/sync-md.ts` | TS port (retired ps1/sh 2026-08-25) | diverged - must survive reconcile |
| `CLAUDE.md`, `GEMINI.md` | workspace structure + variant context | diverged (must survive reconcile) |
| `docs/co-price.context.md` | governance & integrity rules (ex-CONSTITUTION content, 2026-09-08) | variant-owned |
| `agents/*.md` (12) | variant-authored (AIG roster) | variant-owned |
| `skills/*` (10) | variant-authored | variant-owned |
| `docs/*` (BIZ_LOGIC, context, ERD, …) | variant-authored | variant-owned |
| `src/`, `prisma/`, `locales/` | variant application code | variant-owned |
| `AGENTS.md` | variant roster registry | variant-owned |

## Reconcile Survival Warning

`CLAUDE.md`, `GEMINI.md`, and `AGENTS.md` intentionally diverge from any
common template. During a hypothetical Phase B reconciliation these files
**must not be pruned or overwritten** by common versions.

## Phase B Manual Copy Checklist

When syncing common assets, copy manually (never bulk-overwrite):

- [ ] `.githooks/*` — compare before overwrite; hooks are referenced via
      `git config core.hooksPath .githooks`
- [ ] `scripts/{dev-sync,audit,sync-md}.{ps1,sh}` — preserve any
      co-price-specific edits (e.g., port checks)
- [ ] `.env.sample` additions — merge keys, never replace

## Common Skills Note

Variant skills live under `skills/` and are tracked declaratively in
`variant.json → skill_manifest.variant_specific`. Workspace-level common
skills (e.g., `security-scan`, `audit-workspace`) are invoked from the
workspace root and are never copied into this repository.
