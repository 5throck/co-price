# Product Requirements Document (PRD) v4.1 — Strategic Audit Ready

This document is the **Single Source of Truth (SST)** for the **AIG v4.1 Platform**. It defines the high-level requirements, vision, and roadmap for the Pricing Management Simulation.

---

## 1. Vision & UI Identity
*   **Persona**: Strategic Financial Consultant / C-Level Strategist.
*   **Design Paradigm**: **Onyx 2.0 Aesthetics** (Strategic Density, Glassmorphism, HSL Precision).
*   **Core Value**: Bridging the gap between raw BOM data and executive profitability projections through multidimensional simulation.

---

## 2. Strategic Business Logic
All mathematical formulas, calculation rules, and simulation constraints are synchronized with the codebase and detailed in the Tactical Master Specification.

> [!IMPORTANT]
> For high-precision mathematical logic (Revenue Dynamics, COGS Scaling, Multi-Regional Tax, Working Capital) and machine-readable LaTeX formulas, refer to:
> [**BIZ_LOGIC.md (Master Specification)**](./BIZ_LOGIC.md)

---

## 3. Feature Roadmap (AIG v4.1+)

### **Completed**
- **[DONE] Next.js 16 (App Router)**: Migration to the latest React 19 / Next.js architecture.
- **[DONE] Standalone Mode**: Production-optimized build output for enterprise deployment.
- **[DONE] Proxy Security**: Dynamic `__Secure-` cookie protocol for Cloudflare/Proxy environments.
- **[DONE] Multi-Regional Tax v4.5**: Engine supporting 20+ regional tax logic sets.

### **In Progress / Planned**
- **[PLANNED] Hiring Lag**: Implementation of a 2-month delay between crossing a headcount threshold and actual staff onboarding ($M_{t}$ depends on $Metric_{t-2}$).
- **[PLANNED] Scenario Comparison**: Side-by-side visualization of different `SimulationState` snapshots in the Intelligence Matrix.
- **[PLANNED] Intelligent Forecasting**: AI-assisted projection adjustments based on historical industry benchmarks.

---

## 4. Calculation Integrity & Verification
To ensure mathematical excellence and investor confidence:
*   **Harness Protocol**: All core logic must be verifiable against the machine-readable LaTeX specs in `BIZ_LOGIC.md`.
*   **Vitest Engine QA**: Every formula in `src/lib/engine/` is covered by automated unit tests.
*   **P&L Auditor Review**: Mandatory CPA-level audit of the $NetIncome \to CFO$ bridge for accounting consistency.

---
*Maintained by AIG Product Lead | Strategic Financial Intelligence Group*
