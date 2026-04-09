# Product Requirements Document (PRD) v4.0 — Strategic Audit Ready

This document is the **Single Source of Truth (SST)** for the **AI-based Pricing Management Simulation Platform (AIG v4.0)**. It is designed to be **Vibe Coding Ready**, meaning it contains enough mathematical and logical detail for an AI to implement the engine without ambiguity.

---

## 1. Overview & UI Design System
*   **Aesthetics**: Glassmorphism, Dark Mode, v5.0 Semantic Radius (12px/16px/20px/24px).
*   **Rounding Rule**: All Volume (Qty) output MUST use `Math.round()` to prevent floating-point anomalies in BEP calculation.
*   **Currency**: Global multi-currency support via USD-base exchange rates.

---

## 2. Core Business Logic & Formulas

### 2.1. Sales & Revenue Architecture
The system uses a **Supply-base Revenue** model. Revenue is calculated monthly per channel.

*   **Launch/Discontinue Boundary ($B_{m}$):**
    If $Month < Launch$ OR $Month > Discontinue$, then $Qty = 0$.
    
*   **Channel MSRP ($P_{MSRP,c}$):**
    $$P_{MSRP,c} = \text{UnitCost} \times \text{Multiplier} \times (1 + \text{MSRP Adjustment ratio})$$
    
*   **Channel Supply Price ($P_{supply,c}$):**
    $$P_{supply,c} = P_{MSRP,c} \times \text{SupplyRate}$$
    
*   **Monthly Net Revenue ($R_{net}$):**
    $$R_{net} = \sum_{c} (P_{supply,c} \times \text{ChannelQty}_c)$$

### 2.2. Cost Structure (P&L Components)

#### A. COGS (Cost of Goods Sold)
*   **Material VC**: $\text{Qty} \times \text{UnitBOM} \times (1 + \text{Inflation})^{Year-1}$
*   **Material FC**: $\sum (\text{Investment} / (\text{DeprYears} \times 12))$
*   **Mfg Labor**: Directly allocated using the **Sales Volume Weight** per product if shared.

#### B. SG&A & Labor Scaling
*   **Labor Cost ($L$):** Includes Base Salary, Bonus, Benefits, and Severance.
    $$L = \sum (\text{MonthlySalary} \times \text{Headcount} \times (1 + \text{Bonus} + \text{Benefits} + \text{Severance}))$$
*   **Hiring Lag**: Scaling rules (e.g., 1 member per $500M revenue) apply with a **2-month lag**. If threshold reached in M1, headcount increases in M3.

### 2.3. Tax & Net Income
The engine utilizes **Progressive Monthly Accrual**.

*   **Annualized Operating Profit ($OP_{ann}$):**
    $$OP_{ann} = (\frac{\text{YTD Operating Profit}}{\text{Elapsed Months}}) \times 12$$
    
*   **Monthly Tax Expense ($Tax_{m}$):**
    $$Tax_{m} = \frac{\text{CalculateProgressiveTax}(OP_{ann})}{12}$$
    *(Note: Tax applies only if $OP_{ann} > 0$)*

---

## 3. Calculation Integrity Rules (STRICT)
1.  **Revenue Precedence**: Revenue MUST use $P_{supply} \times Qty$. Do NOT calculate as $P_{MSRP} \times SupplyRate$ post-aggregation to avoid rounding drift.
2.  **Labor Cost Hierarchy**: CEO/Exec headcount is typically fixed, while Sales/Mfg scale dynamically.
3.  **Inflation Boundary**: Applied on the first month of each year ($Month = 0, 12, 24, \dots$).
4.  **Contribution Margin (CM)**: 
    *   $CM = \text{Revenue} - (\text{Variable Material Cost} + \text{Channel Commission} + \text{Variable SG&A})$. 
    *   **Labor is excluded from CM** (treated as Indirect Fixed/Allocated).

---

## 4. Edge Cases for AI Implementation
*   **Div by Zero**: Protect against zero quantity in unit cost calculation.
*   **Negative Profit**: Tax expense must be 0 for negative profits.
*   **Partial Years**: Ensure simulation works correctly even if period is not a multiple of 12.
