# Project Constitution — Pricing-Mgmt-Simulation (AIG Variant)

> **Status**: Standalone project-local governance document.
> This project is **self-governing**: it does not depend on any external workspace
> constitution or remote standards file. All rules below are derived from and kept
> in sync with this repository's own Single Source of Truth documents
> (`docs/context.md`, `AGENTS.md`, `docs/BIZ_LOGIC.md`).
>
> If a rule here conflicts with `docs/context.md`, the more specific project
> document wins, and this file must be updated to match.

---

## 1. Governance Model

- The project is operated by the **Agent Intelligence Group (AIG)** multi-agent framework defined in `AGENTS.md`.
- The PM agent orchestrates the 5-phase lifecycle: Triage → Technical Design → Implementation → Verification → Finalization.
- Structural changes MUST pass the `npm run test` harness suite before Git synchronization.

## 2. Single Sources of Truth

| Document | Authority |
|---|---|
| `docs/context.md` | Project-wide rules, tech stack, workflow |
| `docs/BIZ_LOGIC.md` | Mathematical formulas & business rules (**Constitution** for engine logic) |
| `docs/ERD.md` | Data architecture (Prisma + SimulationState JSON) |
| `AGENTS.md` | Agent roster, dispatch protocol, role boundaries |

## 3. Harness Engineering Workflow

1. **Specs first**: business rules are finalized as LaTeX formulas in `docs/BIZ_LOGIC.md`.
2. **Implementation**: engine code uses precision libraries (`mathjs`) per MAT rules.
3. **Verification**: the CPA Auditor runs `skills/harness-verification/SKILL.md` (5-gate PASS/FAIL).
4. **Traceability**: Vitest descriptions MUST carry `[Ref: BIZ_LOGIC.Section_X]` tags.
5. No engine modification is permitted without an accompanying tagged test.

## 4. Financial Integrity Rules

- Double-entry invariant: Assets = Liabilities + Equity must hold per month.
- Global input guards: capital stock $1–$10M USD; seeds positive; quantities integers > 0; percentages 0–100% (growth/inflation exempt).
- Boundary guards GUA-01…GUA-04 (`BIZ_LOGIC.md §1.2`) are enforced at engine level.

## 5. Security Boundaries

- Never expose or log secrets (API keys, tokens); use env vars + `.env.sample` templates only.
- Never commit `.env`, private keys, or credentials.
- Do not modify CI/CD pipelines without explicit user permission.
- All changes reach `main` via PR only — never direct push.

## 6. Git & Synchronization

- Sync flow: memlog → memory index → CHANGELOG `[Unreleased]` → `scripts/audit.*` gate (exit 0) → branch `pr/<date>-<slug>` → PR.
- Commit messages, PR titles, branch names, CHANGELOG entries, and `memory/` logs are **English only**.

## 7. File Standards

- All text files are saved as **UTF-8 without BOM**; script outputs specify explicit encoding.
- Markdown links must resolve locally (no broken relative paths).

## 8. Coding Behavior Guidelines

Full rationale lives in [`docs/context.md`](docs/context.md) §Coding Guidelines:

1. **Think Before Coding** — state assumptions explicitly; ask when uncertain; never guess silently; never hardcode secrets.
2. **Simplicity First** — write the minimum code that solves the problem; nothing speculative.
3. **Surgical Changes** — touch only what is necessary; do not "improve" adjacent code.
4. **Goal-Driven Execution** — convert every task into a verifiable goal before starting.
5. **Response Language** — conversational replies default to Korean; all code, config, commit messages, PR titles, branch names, CHANGELOG entries, and memory logs in English.
6. **Universal quality bar** — SOLID principles; unit tests accompany functional code; anti-patterns (over-restrictive blanket rules) are avoided.

## 9. Documentation Integrity

- `README.md` changes require a simultaneous `README_ko.md` sync.
- Significant architectural decisions are logged in `memory/YYYY-MM-DD.md` and indexed in `memory/MEMORY.md`.
- `CHANGELOG.md` records *what* changed (user-facing); `memory/` logs record *how* and *why* (developer-facing).

---
*Maintained by AIG PM | Variant lineage: independent since 2026-08-25 (no external workspace dependency).*
