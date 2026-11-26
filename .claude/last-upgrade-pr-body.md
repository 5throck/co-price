## Upgrade delivery

Auto-composed from `.claude/last-upgrade-delivery.json` at delivery time — this body describes exactly the merged content.

- Variant: co-price
- Template: 0.30.0 → 0.30.0
- Delivered: 137 file(s) at 2026-11-26T05:32:43.541Z

### Delivery footprint

- scripts/ — 41 file(s)
- .claude/ — 15 file(s)
- skills/ — 15 file(s)
- .agents/ — 14 file(s)
- .codex/ — 14 file(s)
- .gemini/ — 14 file(s)
- .hermes/ — 14 file(s)
- (root) — 4 file(s)
- .github/ — 2 file(s)
- docs/ — 2 file(s)
- .githooks/ — 1 file(s)
- agents/ — 1 file(s)

### Decisions

- INFO: 202 / WARN: 136 / ERROR: 0

_Full inventory: `.claude/last-upgrade-delivery.json` (dev-sync Step 3.9 auto-E5 diff attribution; ERROR dispositions block auto-E5 until resolved)._

### Owner-approved effect waiver (DEC-20261126-01)

- Decision record: `docs/decisions/DEC-20261126-01.md` (owner instruction 2026-11-26 (verbatim message in Korean, translated: "I will waive the effect advisory")).
- Waiver entry added to `.github/dependency-waivers.toml`: advisory GHSA-7589-6fvf-x4pw (Effect ReDoS, high), package `effect` 3.20.0, scope production, revisit_by 2027-02-26.
- Rationale: no fix path — `@prisma/config` 7.10.0–7.10.1 pins effect exactly 3.20.0; fixed in effect 3.22.1; migration path is prisma 8.
- `bun scripts/dependency-audit.ts` exits 0 with the waiver applied (fail-closed guards intact).
