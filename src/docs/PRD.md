# Product Requirements Document (PRD) v4.1 — Strategic Audit Ready

This document is the **Single Source of Truth (SST)** for the **AIG v4.1 Platform**. It defines the high-level requirements, vision, and roadmap for the Pricing Management Simulation.

---

## 1. Vision & UI Identity
*   **Persona**: Strategic Financial Consultant.
*   **Design**: Glassmorphism, Onyx Dark Mode, HSL Color precision.
*   **Core Value**: Bridging the gap between raw data and executive decision-making.

---

## 2. Strategic Business Logic
All mathematical formulas, calculation rules, and simulation constraints have been moved to a dedicated tactical specification file to ensure modularity and maintainability.

> [!IMPORTANT]
> For detailed mathematical logic (Revenue, COGS, Tax, Working Capital) and strict calculation rules, refer to:
> [**BIZ_LOGIC.md (Business Logic Master Specification)**](./BIZ_LOGIC.md)

---

## 3. Feature Roadmap (Implementing v4.1+)

*   **[PLANNED] Hiring Lag**: Implementation of a 2-month delay between crossing a headcount threshold and actual staff onboarding.
*   **[PLANNED] Scenario Comparison**: Side-by-side visualization of different `SimulationState` objects in the Intelligence Matrix.
*   **[PLANNED] Global Tax Engines**: Region-specific tax algorithms (e.g., US Federal/State, VAT optimization).

---

## 4. Calculation Integrity Verification
*   **Vitest**: Mathematical logic in `formulas.ts` must be covered by unit tests, cross-referenced with `BIZ_LOGIC.md`.
*   **P&L Auditor**: Final verification of accounting consistency (IS/BS balance) is mandatory for every PRD version.

## 5. Deployment & Environment Standards
*   **Production Portability**: Standalone output mode enabled for containerized deployment efficiency.
*   **Security Protocol**: Dynamic cookie prefixing ( __Secure-/__Host-) prioritized for all HTTPS-based production environments.
*   **Environment Safety**: Project root must be isolated from parent-directory `package.json` configurations to ensure module resolution integrity.

---
*Maintained by AIG Product Lead.*
