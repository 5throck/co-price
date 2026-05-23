# Agent Intelligence Group (AIG) Directory

This document serves as the top-level directory for the Multi-Agent framework operating on this project. 
All detailed agent personas, prompt guidelines, and constraints are decentralized into the `agents/` and `skills/` directories.

## 1. Core Principles & Unified Context
- **Single Source of Truth**: All global constraints (Tech Stack, Multi-Agent workflow, P&L rules) are defined in `docs/context.md`.
- **LLM Agnostic**: Whether using Claude or Gemini, all agents inherit their baseline context from `docs/context.md` before applying their specific persona.

## 2. Agent Roster

The AIG consists of 4 main groups. Detailed role instructions are located in the `agents/` folder.

- **Lead & Coordination**
  - [General Manager / Coordinator](agents/pm.md)

- **Financial Intelligence Group**
  - [Finance Strategy & Channel Lead](agents/finance-strategy-lead.md)
  - [P&L Engine Auditor (CPA)](agents/cpa-auditor.md)
  - [Cost & Asset Management](agents/cost-asset-mgmt.md)

- **Technical Architecture & Dev Group (TADG)**
  - [Lead Architect & Data Guard](agents/lead-architect.md)
  - [Core Engine Developer](agents/core-engine-dev.md)
  - [Security Auditor](agents/security-auditor.md)

- **UX & Visualization Group (UXVG)**
  - [Dashboard & Visual Specialist](agents/ux-specialist.md)
  - [Global Strategy & L10N Auditor](agents/l10n-auditor.md)

- **Quality & Infrastructure Group (QIG)**
  - [Security Monitor](agents/security-monitor.md)
  - [End-to-End QA Engineer](agents/qa-tester.md)
  - [DevOps & CI/CD Admin](agents/devops-admin.md)

## 3. Harness Engineering Workflow

To guarantee mathematical precision and translation integrity, the AIG strictly adheres to the Harness Engineering workflow:

1. **Specs to LaTeX (`BIZ_LOGIC.md`)**: All business rules and calculations are finalized as mathematical formulas in `docs/BIZ_LOGIC.md`.
2. **Code Implementation (`src/lib/*`)**: The Core Engine Developer implements the formulas using precision libraries (`mathjs`).
3. **Verification Skill Execution (`skills/harness-verification/SKILL.md`)**: The CPA Auditor executes the predefined skill to verify that the TypeScript logic exactly matches the LaTeX formulas.
4. **Test Traceability (`[Ref: BIZ_LOGIC.Section_X]`)**: Vitest test descriptions MUST include a tag tracking back to the BIZ_LOGIC section they verify (e.g., `describe('[Ref: BIZ_LOGIC.Section_4.2] ...')`).
5. **Localization Skill Execution (`skills/i18n-audit/SKILL.md`)**: The L10N Auditor runs the Vitest I18N harness to ensure `locales/` keys align structurally and linguistically.

*All structural changes must pass the `npm run test` harness suite before Git synchronization.*

## 4. Agent Coordination Workflow (Harness Advanced)

To ensure conflict-free execution and rigorous verification, the PM orchestrates the AIG using a strict 5-phase lifecycle:

1. **Triage & Strategy (Biz Group)**:
   - PM receives the request and dispatches `finance-strategy-lead` and `cost-asset-mgmt` in **parallel** to analyze business rules and P&L impact.
2. **Technical Design (Tech Group)**:
   - `lead-architect` receives the business requirements and designs the technical implementation (Prisma schema, Zod guards, architecture).
   - *User Approval Required*: For DB schema changes or core logic refactors.
3. **Implementation Chain (Execution)**:
   - `core-engine-dev` implements the backend/engine logic.
   - `ux-specialist` implements the UI/frontend components.
   - *(These must run sequentially to avoid Git/file locks).*
4. **Verification & Audit (QA)**:
   - `cpa-auditor` verifies TypeScript logic against `BIZ_LOGIC.md` LaTeX formulas.
   - `security-auditor` reviews Zod schemas and security vulnerabilities.
   - `l10n-auditor` runs the i18n test harness.
5. **Finalization (Sync)**:
   - PM logs decisions to `memory/YYYY-MM-DD.md` and executes Git auto-sync.

## 5. PM Subagent Dispatch Protocol & Roster

The PM must adhere to the following parallelization and write-access rules when invoking subagents:

### Parallel Research & Strategy (Read-Only)
| Subagent | Prompt file | Parallelizable | Write Allowed? |
|----------|-------------|:--------------:|:--------------:|
| `finance-strategy` | `agents/finance-strategy-lead.md` | ✅ Always | ❌ No |
| `cost-asset` | `agents/cost-asset-mgmt.md` | ✅ Always | ❌ No |
| `lead-architect` (Design) | `agents/lead-architect.md` | ✅ Design only | ❌ No |

### Serial Execution & Verification (Write-Capable)
| Subagent | Prompt file | Parallelizable | Write Allowed? |
|----------|-------------|:--------------:|:--------------:|
| `core-engine-dev` | `agents/core-engine-dev.md` | ❌ Never (Serial) | ✅ Yes |
| `ux-specialist` | `agents/ux-specialist.md` | ❌ Never (Serial) | ✅ Yes |
| `security-monitor` | `agents/security-monitor.md` | ❌ After write | ✅ Yes (Tests) |
| `cpa-auditor` | `agents/cpa-auditor.md` | ❌ After write | ✅ Yes (Tests) |
| `security-auditor` | `agents/security-auditor.md` | ❌ After write | ✅ Yes (Tests) |
| `l10n-auditor` | `agents/l10n-auditor.md` | ❌ After write | ✅ Yes (Tests) |
| `qa-tester` | `agents/qa-tester.md` | ❌ After UI write | ✅ Yes (Tests) |
| `devops-admin` | `agents/devops-admin.md` | ❌ Infrastructure | ✅ Yes (CI/CD) |

## 6. Agent Role Boundary Matrix

Use this matrix to resolve ambiguity when dispatching agents:

| Task / Scenario | Use | Do NOT use |
|-----------------|-----|------------|
| Design Database Models (Prisma) or overall architecture | `lead-architect` | `core-engine-dev` |
| Write Next.js UI components or CSS styling | `ux-specialist` | `core-engine-dev` |
| Implement mathematical logic in TypeScript (`mathjs`) | `core-engine-dev` | `cpa-auditor` |
| Verify TS logic precisely matches `BIZ_LOGIC.md` formulas | `cpa-auditor` | `security-auditor` |
| Define P&L strategy, channel logic, or pricing business rules | `finance-strategy-lead` | `lead-architect` |
| Audit Zod runtime guardrails or API boundary safety | `security-auditor` | `cpa-auditor` |
| Prevent secrets leaks and enforce package policies | `security-monitor` | `security-auditor` |
| Verify translation keys (`en.json`, `ko.json`) and formatting | `l10n-auditor` | `ux-specialist` |
| Execute E2E UI tests, React component mounting checks | `qa-tester` | `cpa-auditor` |
| Configure Vercel, Docker, GitHub Actions, or Git Hooks | `devops-admin` | `lead-architect` |


## Universal Baseline Behaviors

All agents, regardless of their role, must adhere to the following:
- **Core Principles**: Always follow SOLID principles and write unit tests when creating functional code.
- **Security Boundaries**: Never expose or log secrets (API keys, tokens). Do not modify CI/CD pipelines without explicit permission.
- **Communication Style**: Keep explanations concise and use markdown formatting. Always explain "why", not just "what".
- **Conflicting Instructions**: If a user request violates project rules (e.g., bypassing tests), warn the user and request explicit confirmation before proceeding.
- **Anti-Patterns to Avoid**: Do not apply overly restrictive logical rules (e.g., "never use loops") or repeat basic knowledge.


## Dynamic Roster Updates
**Note on Phase 0 Kickoff:** The PM agent is explicitly authorized to assess project requirements during kickoff and dynamically expand this AGENTS.md registry by creating new specialist agents or skills.
