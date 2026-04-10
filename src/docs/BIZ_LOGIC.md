# Strategic Business Logic & Formulas (BIZ_LOGIC.md) v1.0

This document is the **Tactical Master Specification** for all business rules, mathematical formulas, and simulation constraints within the AIG platform. It serves as the primary reference for the simulation engine and financial auditors.

---

## 1. Logic Matrix (Quick Reference)

### 1.1. Core Mathematical Rules
| Code | Rule Name | Description | Source |
|---|---|---|---|
| **MAT-01** | **Precision Retention** | Currency and cost values must keep 4+ decimal places in memory. | `Internal Standard` |
| **MAT-02** | **Quantity Rounding** | Final unit volumes (Sales, Headcount) must use `Math.round()`. | `PRD.Section_1` |
| **MAT-03** | **Inflation Anchor** | Inflation factor: `Math.pow(1 + rate, Year - 1)`. Locked at M1 of each year. | `simulation.ts` |
| **MAT-04** | **YTD Tax Accrual** | Tax expense = `Tax(YTD_OP) - Tax(LastMonth_YTD_OP)`. | `PRD.Section_2.3` |

### 1.2. Business Strategy Rules
| Code | Rule Name | Description | Source |
|---|---|---|---|
| **BUS-01** | **Supply-base Revenue** | Revenue = `SupplyPrice * Qty`. MSRP is for positioning only. | `PRD.Section_2.1` |
| **BUS-02** | **Channel Mix Sum** | Sum of `EnabledChannel.mixRatio` must be exactly `1.0`. | `ERD.Section_2.2` |
| **BUS-03** | **Labor Exclusion** | Labor is *excluded* from Contribution Margin; treated as indirect fixed cost. | `PRD.Section_3` |
| **BUS-04** | **Currency Bridge** | The engine runs in **USD**. Local currency displays use `ExchangeRate` bridge. | `ARCHITECTURE.Section_3` |

### 1.3. Boundary Conditions & Guards
| Code | Rule Name | Constraint | Failure Action |
|---|---|---|---|
| **GUA-01** | **Negative Profit** | If `AnnualizedOP < 0`, Tax = `0`. | `simulation.ts` |
| **GUA-02** | **Launch Timeline** | If `Month < LaunchMonth` or `Month > DiscontinueMonth`, Sales = `0`. | `simulation.ts` |
| **GUA-03** | **Investment Anchor** | Start-up CAPEX is booked entirely in Month 1 of Year 1. | `simulation.ts` |
| **GUA-04** | **Div-by-Zero** | Protect `ASP` and `Margin%` if Total Quantity or Total Revenue is 0. | `PRD.Section_4` |

---

## 2. Detailed Mathematical Engine

### 2.1. Revenue & Pricing (Supply-Base)
Revenue is tracked monthly per SKU and per Channel.

*   **Channel MSRP ($P_{M})$:**
    $$P_{M} = \text{UnitBOM} \times \text{Multiplier} \times (1 + \text{AdjRatio})$$
*   **Channel Supply Price ($P_{S}$):**
    $$P_{S} = P_{M} \times \text{SupplyRate}$$
*   **Monthly Net Revenue ($R_{net}$):**
    $$R_{net} = \sum (\text{Qty}_{m,c} \times P_{S,c})$$

### 2.2. Cost Architecture (P&L Components)

*   **Material COGS**: 
    - **Fixed**: Straight-line depreciation = `Investment / (Years x 12)`.
    - **Variable**: $\text{UnitBOM} \times \text{Qty} \times (1 + \text{Inflation})^{Year-1}$.
*   **Labor Scaling Cost ($L$):** 
    $$L = \text{BaseSalary} \times \text{Headcount} \times (1 + \text{Bonus\%} + \text{Benefits\%} + \text{Severance\%})$$

### 2.3. Tax Calculation (Cumulative Accrual)
Ensures mathematically precise monthly tax accrual for time-series data.

1.  **YTD Tax Liability ($Tax_{YTD}$)** = `CalculateProgressiveTax(Annualized_OP_YTD)`.
2.  **Monthly Tax Expense ($Tax_{m}$)** = $Tax_{YTD}(M) - Tax_{YTD}(M-1)$.

### 2.4. Working Capital & Cash Flow Bridge
*   **Accounts Receivable (AR)**: $\sum \text{Revenue} \times (\text{ARDays} / 30)$.
*   **Inventory (Inv)**: $\text{VariableCOGS} \times (\text{InventoryDays} / 30)$.
*   **Accounts Payable (AP)**: $\text{VariableCOGS} \times (\text{APDays} / 30)$.
*   **Accrued Expenses**: $(\text{Labor} + \text{FixedSGA}) \times (\text{AccruedDays} / 30)$.

---

## 3. Implementation Roadmap Features

*   **Hiring Lag (RM-LAG)**: A 2-month delay rule for dynamic headcount scaling.
*   **Global Tax Engines (RM-TAX)**: Region-specific progressive tax bracket algorithms.
*   **Optimization suggested**: Standardize `accruedPayDays` across all fixed expense modules.

---
*Maintained by Agent Intelligence Group (AIG) v4.1*
