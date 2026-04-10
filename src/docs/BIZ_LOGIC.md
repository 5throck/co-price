# Strategic Business Logic & Formulas (BIZ_LOGIC.md) v4.1

This document is the **Tactical Master Specification** for all business rules, mathematical formulas, and simulation constraints within the AIG platform. It serves as the primary reference for the simulation engine and financial auditors.

---

## 1. Logic Matrix & Tactical Constraints

### 1.1. Core Calculation Rules
| Code | Rule Name | Description | Source |
|---|---|---|---|
| **MAT-01** | **Precision Retention** | Currency and cost values must keep 4+ decimal places in memory. | `Internal Standard` |
| **MAT-02** | **Quantity Rounding** | Final unit volumes (Sales, Headcount) must use `Math.round()`. | `src/lib/simulation.ts` |
| **MAT-03** | **Inflation Anchor** | Inflation factor: $F_{inf} = (1 + r_{inf})^{Y-1}$. Applied to Unit Costs and Fixed SGA. | `src/lib/engine/formulas.ts` |
| **MAT-04** | **YTD Tax Accrual** | Tax expense = $Tax(YTD\_OP) - Tax(LastMonth\_YTD\_OP)$. Ensures annual consistency. | `src/lib/simulation.ts` |

### 1.2. Boundary Conditions & Guards
| Code | Rule Name | Constraint | Failure Action |
|---|---|---|---|
| **GUA-01** | **Negative Profit** | If $Annualized\_OP < 0$, Tax = 0 (unless regional minimums apply). | `src/lib/engine/tax.ts` |
| **GUA-02** | **LifeCycle Filter** | If $m < m_{launch}$ or $m > m_{discontinue}$, $Qty = 0$ and $Depr = 0$. | `src/lib/engine/formulas.ts` |
| **GUA-03** | **Mix Ratio Sum** | Component ratios per product must satisfy $\sum Ratio_{mix} = 1.0$. | `src/lib/types.ts` |
| **GUA-04** | **Division Stability** | Protect $ASP$ and $Margin\%$ if $Qty = 0$ or $Rev = 0$. | `src/lib/simulation.ts` |

---

## 2. Revenue & Sales Dynamics

### 2.1. Monthly Sales Quantity Projection
Sales volume is determined by the interaction of yearly targets, growth modes, and seasonality profiles.

$$Qty_{m,c} = Qty_{yearly,c} \times (1 + r_{growth})^{Y-1} \times \frac{W_{m,p}}{\sum_{i=1}^{12} W_{i,p}}$$

Where:
- $Qty_{yearly,c}$: Channel-specific yearly target (prioritizes `channelSales.yearlyTargetQty` over global mix).
- $W_{m,p}$: Monthly weight for the selected seasonality preset.

### 2.2. Pricing Engine (Supply-Base)
The engine calculates realized revenue from MSRP down to the realized supply price.

**Realized Supply Price ($P_{S,c}$):**
$$P_{S,c} = [P_{MSRP} \times Rate_{supply,c} \times (1 + Adj_{c})] + Adj_{abs,Y}$$

Where:
- $P_{MSRP}$: The active MSRP, prioritizing `referencePriceOverride` over cost-plus.
- $Adj_{c}$: Channel-specific price adjustment ratio (e.g., D2C premium).
- $Adj_{abs,Y}$: Manual absolute adjustment from the `multiYearPlan`.

---

## 3. Cost Structure & Labor Scaling

### 3.1. Total Manufacturing Cost
$$COGS_{total} = COGS_{material,var} + COGS_{material,fixed} + Labor_{mfg}$$

- **Variable (BOM)**: $COGS_{mat,var} = \sum_{p} (Qty_{p} \times \sum (C_{unit,i} \times (1+r_{inf,i})^{Y-1}))$.
- **Fixed (Depreciation)**: $COGS_{mat,fixed} = \sum \frac{Investment}{DeprYears \times 12}$ (Filtered by Lifecycle).

### 3.2. Labor Scaling & Hierarchy
Headcount is dynamically adjusted based on departmental triggers (Revenue or Volume).

**Headcount Scaling Rule ($HC_{total}$):**
$$HC_{total} = HC_{initial} + \lfloor \frac{Metric_{current}}{Threshold} \rfloor$$

**Hierarchy Breakdown (Span of Control):**
- $HC_{ceo} = 1$ (Admin only), $0$ (otherwise).
- $HC_{member} = \text{round}(\frac{HC_{total} - HC_{ceo}}{1 + 1/Span})$
- $HC_{leader} = HC_{total} - HC_{ceo} - HC_{member}$

---

## 4. Financial Statement Engineering (P&L to CF)

### 4.1. Global Multi-Regional Tax Engine
The engine selects logic based on the `state.region` setting.

| Region | Primary Tax Logic | Key Constraint |
|---|---|---|
| **KR** | Progressive (9% / 19% / 21% / 24%) | +10% Local Surtax |
| **US/CA** | Fed (21%) + State (8.84%) | **$800 Minimum Tax** applies even at loss |
| **SG** | Tiered (17%) | Partial exemption on first $200k |
| **JP** | SME Tiered (15% / 30.6%) | Effective combined rate logic |

**YTD Accrual Formula:**
$Tax_{m} = Tax(OP_{YTD, region}) - \sum_{i=1}^{m-1} Tax_{i}$

### 4.2. Operating Cash Flow Bridge (WC)
Working capital adjustments are snapshots of sales and cost velocity.

$$CFO = NetIncome + Depr - \Delta AR - \Delta Inv + \Delta AP + \Delta Accrued$$

- **AR (Receivables)**: $Revenue \times (Day_{ar} / 30)$
- **Inv (Inventory)**: $COGS_{mat,var} \times (Day_{inv} / 30)$
- **AP (Payables)**: $COGS_{mat,var} \times (Day_{ap} / 30)$
- **Accrued Exp**: $(Labor_{total} + SGA_{fixed}) \times (Day_{accrued} / 30)$

---

## 5. Value Driver Tree (VDT) Analysis
The VDT decomposes Operating Profit into tactical drivers. Sensitivity is calculated as the impact on OP for a 1% change in a specific driver.

- **ASP Sensitivity**: $\Delta OP = Revenue \times 0.01$
- **Volume Sensitivity**: $\Delta OP = (Revenue - VariableCost) \times 0.01$
- **Break-Even Point (Static):**
  $$Qty_{BEP} = \frac{Annual\_Fixed\_Cost}{Weighted\_Supply\_Price - Unit\_Var\_Cost}$$

---
*Maintained by Agent Intelligence Group (AIG) v4.1 | Strategic Financial Intelligence*
