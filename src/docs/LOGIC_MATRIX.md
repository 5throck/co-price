# Strategic Logic Matrix v1.0 — AIG Reference

This document serves as a centralized index of all critical business rules, rounding policies, and simulation boundary conditions. It is the tactical counterpart to the `PRD.md`.

---

## 1. Core Mathematical Rules

| Code | Rule Name | Description | Source |
|---|---|---|---|
| **MAT-01** | **Precision Retention** | Currency and cost values must keep 4+ decimal places in memory. | `PRD.Section_3` |
| **MAT-02** | **Quantity Rounding** | Final unit volumes (Sales, Headcount) must use `Math.round()`. | `PRD.Section_1` |
| **MAT-03** | **Inflation Anchor** | Inflation factor: `Math.pow(1 + rate, Year - 1)`. Locked at M1 of each year. | `simulation.ts` |
| **MAT-04** | **YTD Tax Accrual** | Tax expense = `Tax(YTD_OP) - Tax(LastMonth_YTD_OP)`. | `PRD.Section_2.3` |

---

## 2. Business & Strategy Logic

| Code | Rule Name | Description | Source |
|---|---|---|---|
| **BUS-01** | **Supply-base Revenue** | Revenue = `SupplyPrice * Qty`. MSRP is for positioning only. | `PRD.Section_2.1` |
| **BUS-02** | **Channel Mix Sum** | Sum of `EnabledChannel.mixRatio` must be exactly `1.0`. | `ERD.Section_2.2` |
| **BUS-03** | **Labor Exclusion** | Labor is *excluded* from Contribution Margin; treated as indirect fixed cost. | `PRD.Section_3` |
| **BUS-04** | **Currency Bridge** | The engine runs in **USD**. Local currency displays use `ExchangeRate` bridge. | `ARCHITECTURE.Section_3` |

---

## 3. Boundary Conditions & Guards

| Code | Rule Name | Constraint | Failure Action |
|---|---|---|---|
| **GUA-01** | **Negative Profit** | If `AnnualizedOP < 0`, Tax = `0`. | `simulation.ts` |
| **GUA-02** | **Launch Timeline** | If `Month < LaunchMonth` or `Month > DiscontinueMonth`, Sales = `0`. | `simulation.ts` |
| **GUA-03** | **Investment Anchor** | Start-up CAPEX is booked entirely in Month 1 of Year 1. | `simulation.ts` |
| **GUA-04** | **Div-by-Zero** | Protect `ASP` and `Margin%` if Total Quantity or Total Revenue is 0. | `PRD.Section_4` |

---

## 4. Feature Roadmap Links

- **RM-LAG**: Hiring Lag (2 months) - *Pending implementation*.
- **RM-COMP**: Side-by-side Scenario Comparison - *Pending UI/Vizu implementation*.
- **RM-VAT**: Global VAT/GST logic - *Pending regional algorithm expansion*.

---
*Maintained by FIG P&L Auditor & Lead Architect.*
