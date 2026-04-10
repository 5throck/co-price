# Strategic Business Logic & Formulas (BIZ_LOGIC.md) v4.1

This document is the **Tactical Master Specification** for all business rules, mathematical formulas, and simulation constraints within the AIG platform. It serves as the primary reference for the simulation engine and financial auditors.

---

## 1. Logic Matrix & Tactical Constraints

### 1.1. Core Calculation Rules
| Code | Rule Name | Description | Source |
|---|---|---|---|
| **MAT-01** | **Precision Retention** | Currency and cost values must keep 4+ decimal places in memory. | `Internal Standard` |
| **MAT-02** | **Quantity Rounding** | Final unit volumes (Sales, Headcount) must use `Math.round()`. | `src/lib/simulation.ts` |
| **MAT-03** | **Inflation Anchor** | Inflation factor: $F_{inf} = (1 + r_{inf})^{Y-1}$. Locked at M1. | `src/lib/engine/formulas.ts` |
| **MAT-04** | **YTD Tax Accrual** | Tax expense = $Tax(YTD\_OP) - Tax(LastMonth\_YTD\_OP)$. | `src/lib/simulation.ts` |

### 1.2. Boundary Conditions & Guards
| Code | Rule Name | Constraint | Failure Action |
|---|---|---|---|
| **GUA-01** | **Negative Profit** | If $Annualized\_OP < 0$, Tax = 0. | `src/lib/engine/tax.ts` |
| **GUA-02** | **LifeCycle Filter** | If $m < m_{launch}$ or $m > m_{discontinue}$, $Qty = 0$. | `src/lib/engine/formulas.ts` |
| **GUA-03** | **Mix Ratio Sum** | Component ratios per product must satisfy $\sum Ratio_{mix} = 1.0$. | `src/lib/types.ts` |
| **GUA-04** | **Division Stability** | Protect $ASP$ and $Margin\%$ if $Qty = 0$ or $Rev = 0$. | `src/lib/simulation.ts` |

---

## 2. Revenue & Sales Dynamics

### 2.1. Monthly Sales Quantity Projection
Sales volume is determined by the interaction of yearly targets, growth modes, and seasonality profiles.

$$Qty_{m,c} = Qty_{yearly} \times (1 + r_{growth})^{Y-1} \times Ratio_{mix,c} \times \frac{W_{m,p}}{\sum_{i=1}^{12} W_{i,p}}$$

Where:
- $r_{growth}$: Annual growth rate (or specific yearly absolute targets).
- $Ratio_{mix,c}$: Channel specific distribution ratio.
- $W_{m,p}$: Weight of month $m$ for seasonality preset $p$ (e.g., Q4_Peak, Uniform).

### 2.2. Pricing Engine (Supply-Base)
The engine calculates the realized revenue base from the Bill of Materials (BOM) up to the channel supply price.

*   **Unit Manufacturing Cost ($C_{unit}$):**
    $$C_{unit} = \sum (C_{var,i} \times F_{inf,i}) + \sum \frac{I_{fixed,j}}{Capacity_{j}}$$
*   **Realized Supply Price ($P_{supply,c}$):**
    $$P_{supply,c} = P_{msrp,active} \times Rate_{supply,c} \times (1 + Adj_{c}) + Adj_{absolute}$$
    
    Where:
    - $P_{msrp,active}$: The active MSRP, prioritizing manual overrides (Reference Price) over cost-plus calculations.
    - $Adj_{c}$: Percentage or absolute adjustment from product-level `channelSales` or yearly `multiYearPlan`.

---

## 3. Cost Structure & Labor Scaling

### 3.1. Material COGS
- **Variable (BOM)**: $VC_{mat} = \sum_{p} (Qty_{m,p} \times \sum (C_{unit,i} \times F_{inf}))$.
- **Fixed (Depreciation)**: $FC_{depr} = \sum \frac{Investment}{Years \times 12}$.

### 3.2. Labor Scaling & Hierarchy
Headcount is dynamically adjusted based on the dominant metric (Revenue or Volume).

*   **Headcount Scaling Rule ($HC_{total}$):**
    $$HC_{total} = HC_{initial} + \lfloor \frac{Metric_{current}}{Threshold} \rfloor$$
*   **Hierarchy Breakdown (Span of Control):**
    - $HC_{ceo} = 1$ (Admin only), $0$ (otherwise).
    - $HC_{member} = \text{round}(\frac{HC_{total} - HC_{ceo}}{1 + 1/Span_{leader}})$
    - $HC_{leader} = HC_{total} - HC_{ceo} - HC_{member}$

### 3.3. Total Labor Cost ($C_{labor}$)
$$C_{labor} = \sum_{hc} (\text{MonthlyBase} \times F_{inf} \times (1 + r_{benefits} + r_{severance}))$$

---

## 4. Financial Statement Engineering (P&L to CF)

### 4.1. Global Multi-Regional Tax Engine (v4.5)
The engine automatically shifts tax calculation logic based on the `state.region` setting.

| Region | Logic Type | Rate / Structure | Key Guard |
|---|---|---|---|
| **KR (South Korea)** | Progressive | 9% / 19% / 21% / 24% | + 10% Local Surtax |
| **US (USA/CA)** | Flat + Min | ~28.0% Combined (Fed + CA State) | **$800 Minimum Tax** applies even at loss |
| **JP (Japan)** | SME Tiered | 15% (first 8M) / 30.6% (Main) | SME incentives based on income |
| **CN (China)** | Incentive | 5% (Small) / 25% (Standard) | High-tech/Small enterprise tiers |
| **TW (Taiwan)** | Flat | 20.0% | $120k TWD tax-free threshold |
| **EU (UK/DE/FR/ES/IT/PT)** | Mixed | 25% - 30% | Includes UK marginal relief & DE trade tax |
| **ASIA (SG/MY/VN/TH/ID)** | Tiered | 17% - 24% | Singapore partial exemption modeled |
| **BR (Brazil)** | Combined | ~34.0% | IRPJ + Surtax + CSLL |

**Formula:** $Tax_{YTD} = f_{tax}(OP_{YTD}, Region)$

**Formula:** $Tax_{m} = [f_{tax}(OP_{YTD}) \times 1.1] - \sum Tax_{m-1..1}$

### 4.2. Operating Cash Flow Bridge (WC)
Working capital adjustments are calculated as snapshots of sales and cost velocity.

*   **Accounts Receivable (AR)**: $Revenue \times \frac{Day_{ar}}{30}$.
*   **Inventory (Inv)**: $VC_{mat} \times \frac{Day_{inv}}{30}$.
*   **Accounts Payable (AP)**: $VC_{mat} \times \frac{Day_{ap}}{30}$.
*   **Accrued Expenses**: $(C_{labor\_total} + FC_{overhead}) \times \frac{Day_{accrued}}{30}$.

**Cash from Operations (CFO):**
$$CFO = NetIncome + Depr - \Delta AR - \Delta Inv + \Delta AP + \Delta Accrued$$

---

## 5. Value Driver Tree (VDT) Analysis

The VDT decomposes Operating Profit into tactical drivers. Sensitivity is calculated as the impact on OP for a 1% change in a specific driver.

*   **Volume Sensitivity**: Impact of 1% Qty change using Contribution Margin ($CM$) delta.
*   **ASP Sensitivity**: Impact of 1% Supply Price change using Revenue delta.
*   **Break-Even Point (Static):**
    $$Qty_{BEP} = \frac{Annual\_Fixed\_Cost}{\text{Weighted\_Supply\_Price} - Unit\_Var\_Cost}$$

---
*Maintained by Agent Intelligence Group (AIG) v4.1 | Strategic Financial Intelligence*
