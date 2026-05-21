# Project-Wide Rules & Context

This file serves as the centralized rulebook for all AIG Agents working on the `Pricing-Mgmt-Simulation` project.

## 1. Multi-Agent Consultation Protocols
1. **Strategic Council:** Upon receiving a user request, the Lead Agent MUST convene relevant business and technical agents.
2. **Document First:** Creates or updates `implementation_plan.md` based on consultations.
3. **Schema & Guidelines:** For DB changes, Prisma models are finalized first.
4. **Integrity Audit & Harness Verification:** Implementations must provide a "Harness Pass Certificate".
5. **Git Auto-Sync (MANDATORY):** Upon successful Security Audit Pass, all changes MUST be synced via `node scripts/git-auto-sync.mjs`.
6. **Knowledge Distillation:** Summarize changes in `walkthrough.md`. Any critical business decisions (e.g., threshold overrides, formula changes) MUST be logged permanently in `memory/YYYY-MM-DD.md` (daily log) to maintain long-term context across AI sessions.

## 2. Global Financial Input Rules
- **Capital Stock (Equity Base)**: $1 to $10,000,000 USD.
- **Financial Seeds**: Must be positive values (> 0).
- **Quantity & Time**: Must be **Integers** (Whole Numbers) and positive (> 0).
- **Percentage Inputs**: Must be between 0% and 100%.
- **Exceptions**: Growth rates and inflation rates are NOT strictly capped at 0-100%.

## 3. Language Policy
- **User Interaction**: Korean (한국어)
- **Code/Docs**: English (Master)
- **README Sync**: Whenever `README.md` is modified, `README.ko.md` MUST be updated simultaneously.
