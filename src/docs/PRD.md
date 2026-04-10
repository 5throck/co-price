# Product Requirements Document (PRD) v4.1 — Strategic Audit Ready

This document is the **Single Source of Truth (SST)** for the **AIG v4.1 Platform**. It contains the mathematical and logical specifications required for high-fidelity simulation.

---

## 1. Vision & UI Identity
*   **Persona**: Strategic Financial Consultant.
*   **Design**: Glassmorphism, Onyx Dark Mode, HSL Color precision.
*   **Core Value**: Bridging the gap between raw data and executive decision-making.

---

## 2. Mathematical Logic (Simulation Engine)

### 2.1. Revenue & Pricing (Supply-Base)
Revenue is tracked monthly per SKU and per Channel.

*   **Channel MSRP ($P_{M})$:**
    $$P_{M} = \text{BOM} \times \text{Multiplier} \times (1 + \text{AdjRatio})$$
*   **Channel Supply Price ($P_{S}$):**
    $$P_{S} = P_{M} \times \text{SupplyRate}$$
*   **Monthly Net Revenue ($R_{net}$):**
    $$R_{net} = \sum (\text{Qty}_{m} \times P_{S})$$

### 2.2. Cost Architecture (P&L)

*   **Material COGS**: 
    - Fixed: Straight-line depreciation based on Investment / (Years x 12).
    - Variable: $\text{UnitBOM} \times \text{Qty} \times (1 + \text{Inflation})^{Y-1}$.
*   **Labor Scaling**: 
    - Rules-based headcount: e.g., 1 Sales staff per $X revenue.
    - Full cost: $\text{Base} \times (1 + \text{Bonus\%} + \text{Benefits\%} + \text{Severance\%})$.

### 2.3. Tax Calculation (Cumulative Accrual) — UPDATED v4.1
The engine uses a **YTD (Year-to-Date) Cumulative** method to ensure precise monthly accruals.

1.  **Calculate YTD Operating Profit ($OP_{YTD}$)**.
2.  **Calculate Total YTD Tax Liability ($Tax_{YTD}$)** based on $OP_{YTD}$ using progressive tax brackets.
3.  **Monthly Tax Expense ($Tax_{m}$)** = $Tax_{YTD}(CurrentMonth) - Tax_{YTD}(PreviousMonth)$.
### 2.4. Seasonality & Volume Projection
Volume is projected using a hybrid of annual growth and monthly seasonality profiles.

*   **Monthly Quantity ($Qty_{m}$):**
    $$Qty_{m} = \text{MonthlyBase} \times (1 + \text{Growth})^{Y-1} \times \text{SeasonalityWeight}_{m}$$

### 2.5. Working Capital & Cash Flow (Accrual Bridge)
The engine bridges P&L to Cash Flow via Working Capital accounts.

*   **Accounts Receivable (AR)**: $\text{Revenue} \times (\text{ARDays} / 30)$.
*   **Inventory (Inv)**: $\text{VariableCOGS} \times (\text{InventoryDays} / 30)$.
*   **Accounts Payable (AP)**: $\text{VariableCOGS} \times (\text{APDays} / 30)$.
*   **Accrued Expenses**: $(\text{LaborCosts} + \text{FixedSGA}) \times (\text{AccruedDays} / 30)$.

---

## 3. Strict Calculation Rules

1.  **Rounding**: Only the final `Quantity (Units)` is rounded to the nearest integer. Financial currency values maintain decimal precision until UI display.
2.  **Supply Price Single Source**: Revenue MUST be calculated using the supply price. Reverse-calculating supply from MSRP after aggregation is prohibited.
3.  **Inflation Timing**: Inflation factors are locked on the first month of every calendar year.

---

## 4. Feature Roadmap (Implementing v4.1+)

*   **[PLANNED] Hiring Lag**: Implementation of a 2-month delay between crossing a headcount threshold and actual staff onboarding.
*   **[PLANNED] Scenario Comparison**: Side-by-side visualization of different `SimulationState` objects in the Intelligence Matrix.
*   **[PLANNED] Global Tax Engines**: Region-specific tax algorithms (e.g., US Federal/State, VAT optimization).

---

## 5. Calculation Integrity Verification
*   **Vitest**: Mathematical logic in `formulas.ts` must be covered by unit tests.
*   **P&L Auditor**: Final verification of accounting consistency (IS/BS balance) is mandatory for every PRD version.
