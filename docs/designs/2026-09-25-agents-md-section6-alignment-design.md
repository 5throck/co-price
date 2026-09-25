# Restore the missing §6 Skills section (shared variant edition + §7 alignment)

- **Date**: 2026-09-25
- **Status**: Approved (one-design-doc convention, ADR-0074; workspace-mandated remediation)
- **Spec**: 2026-09-25-agents-md-section6-alignment

Background: templates/co-price/AGENTS.md was the only variant template without `## §6: Skills`; this project inherited the absence, so audit #29 (skill-table integrity) silently skipped. Evidence: workspace duplication audit docs/analysis/2026-09-25-agents-md-duplication-audit.md F7 (fleet scan) and size analysis.
Change: insert the shared §6 edition (byte-identical to the 5-variant standard: co-design/co-deck/co-game/co-security/co-work) and align `## Universal Baseline Behaviors` → `## §7:` so the §6→§7 span the checker requires exists. Content is pointer boilerplate from the sibling edition — no new rules. Source fix landed in the workspace template in the same batch.

## Verification

- Rescan: every project AGENTS.md carries `^## §6: Skills` with a following `^## §7:` heading (checker span).
- Workspace gates: `bun scripts/audit.ts`, `bun scripts/validate-templates.ts` green after the batch lands.
