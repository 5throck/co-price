# Agent Intelligence Group (AIG) Directory

This document serves as the top-level directory for the Multi-Agent framework operating on this project. 
All detailed agent personas, prompt guidelines, and constraints are decentralized into the `agents/` and `skills/` directories.

## 1. Core Principles & Unified Context
- **Single Source of Truth**: All global constraints (Tech Stack, Multi-Agent workflow, P&L rules) are defined in `docs/context.md`.
- **LLM Agnostic**: Whether using Claude or Gemini, all agents inherit their baseline context from `docs/context.md` before applying their specific persona.

## 2. Agent Roster

The AIG consists of 4 main groups. Detailed role instructions are located in the `agents/` folder.

- **Lead & Coordination**
  - [General Manager / Coordinator](file:///c:/git/Pricing-Mgmt-Simulation/agents/coordinator.md)

- **Financial Intelligence Group**
  - [Finance Strategy & Channel Lead](file:///c:/git/Pricing-Mgmt-Simulation/agents/finance-strategy.md)
  - [P&L Engine Auditor (CPA)](file:///c:/git/Pricing-Mgmt-Simulation/agents/cpa-auditor.md)
  - [Cost & Asset Management](file:///c:/git/Pricing-Mgmt-Simulation/agents/cost-asset.md)

- **Technical Architecture & Dev Group (TADG)**
  - [Lead Architect & Data Guard](file:///c:/git/Pricing-Mgmt-Simulation/agents/lead-architect.md)
  - [Core Engine Developer](file:///c:/git/Pricing-Mgmt-Simulation/agents/core-engine-dev.md)
  - [Security Auditor](file:///c:/git/Pricing-Mgmt-Simulation/agents/security-auditor.md)

- **UX & Visualization Group (UXVG)**
  - [Dashboard & Visual Specialist](file:///c:/git/Pricing-Mgmt-Simulation/agents/ux-specialist.md)
  - [Global Strategy & L10N Auditor](file:///c:/git/Pricing-Mgmt-Simulation/agents/l10n-auditor.md)

## 3. Harness Engineering Workflow

To guarantee mathematical precision and translation integrity, the AIG strictly adheres to the Harness Engineering workflow:

1. **Specs to LaTeX (`BIZ_LOGIC.md`)**: All business rules and calculations are finalized as mathematical formulas in `src/docs/BIZ_LOGIC.md`.
2. **Code Implementation (`src/lib/*`)**: The Core Engine Developer implements the formulas using precision libraries (`mathjs`).
3. **Verification Skill Execution (`skills/harness-verification.md`)**: The CPA Auditor executes the predefined skill to verify that the TypeScript logic exactly matches the LaTeX formulas.
4. **Test Traceability (`[Ref: BIZ_LOGIC.Section_X]`)**: Vitest test descriptions MUST include a tag tracking back to the BIZ_LOGIC section they verify (e.g., `describe('[Ref: BIZ_LOGIC.Section_4.2] ...')`).
5. **Localization Skill Execution (`skills/i18n-audit.md`)**: The L10N Auditor runs the Vitest I18N harness to ensure `locales/` keys align structurally and linguistically.

*All structural changes must pass the `npm run test` harness suite before Git synchronization.*
