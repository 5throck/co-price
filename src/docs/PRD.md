# Product Requirements Document (PRD) v4.0

This document is the **Single Source of Truth (SST)** for the **AI-based Pricing Management Simulation Platform (AIG v4.0)**, covering the entire functional scope, business and simulation logic, and data model.

---

## 1. Overview

### 1.1. Introduction
*   A SaaS platform that provides real-time simulation and validation of Operating Profit and P&L for modern corporations, with projections up to 120 months (10 years).
*   Based on a **Cost-Plus Pricing** strategy, it integrates Manufacturing Costs, Labor Costs, SG&A Expenses, and Channel Strategies to support corporate decision-making.

### 1.2. Design & UX Principles
*   **Aesthetics**: Premium dark mode and glassmorphism UI based on HSL color tokens.
*   **Precision**: All numeric values comply with I18N locale formats, supporting real-time thousand commas and currency symbols.
*   **Navigation**:탭 switching is handled consistently through a hierarchically structured left sidebar.
*   **Operational Flexibility**: Supports free reordering (Up/Down) of all list-type data, including Mfg costs, SG&A, and products.

---

## 2. Functional Specifications

### 2.1. Sales Plan
1.  **Product Lifecycle Mgmt (PLM)**: 
    *   Set **Launch Year & Month** and **Discontinue Year & Month** per product.
    *   All production/sales data is treated as zero before the launch month and after the discontinue month.
2.  **Sales Channel Policy**: 
    *   Manage **Supply Rate**, **Commission Rate**, and **Mix Ratio** per channel.
    *   Toggle support for channel activation/deactivation.
3.  **Sales Channel Allocation**: 
    *   Establish annual channel mix and volume allocation strategies.
4.  **Pricing Strategy**: 
    *   Calculate MSRP based on a **Strategic Multiplier** (Cost-Plus) and support supply price overrides per channel.
5.  **Intelligence Matrix**: 
    *   Matrix view and charts for cross-analysis between Product × Year × Channel.

### 2.2. Cost Structure
1.  **Labor Cost (Dynamic Scaling v2.5)**:
    *   **Trigger-based Scaling**: Auto-increase Member headcount when Revenue or Quantity thresholds are reached.
    *   **Span of Control**: Auto-increase Leader headcount linked to Member count.
    *   **Hiring Lag**: Reflects the time gap (default 2 months) between reaching a hiring threshold and the actual P&L impact.
    *   **Mfg Labor Allocation**: Auto-allocate total Mfg labor costs according to each product's sales volume ratio.
2.  **Production Cost (BOM & CAPEX)**:
    *   **Fixed BOM**: Manage investment amounts, total production capacity, and depreciation years per item.
    *   **Variable BOM**: Manage direct material costs per unit and annual inflation rates.
3.  **SG&A Expense**:
    *   Support various calculation methods including variable SG&A (revenue-linked), fixed SG&A (direct input), and headcount-linked costs.
    *   **Labor managed**: Labor-related items are auto-calculated in the Labor tab and displayed as read-only in the Expenses tab.
4.  **BEP Analysis**: 
    *   Calculate the Break-Even Quantity by dividing total fixed costs (depreciation + fixed SG&A/Labor) by the Contribution Margin (CM).

### 2.3. Analysis & Reports
1.  **Dashboard**: Integrated viewer for key KPIs (Revenue, OP, Margin) and monthly trend charts.
2.  **Financial Reports**: Generate and cache annual Income Statement (IS), Balance Sheet (BS), and Cash Flow Statement (CFS).
3.  **Value Driver Tree (VDT)**: 
    *   Visualize causal relationships between components of Profit (Revenue, VC, FC).
    *   Support Sensitivity analysis and Cumulative period adjustment via sliders.
4.  **Glossary**: 
    *   Definitions and search functionality for business and cost accounting terms (MSRP, BOM, ROAS, etc.).

---

## 3. Core Business Logic & Formulas

### 3.1. Revenue & Pricing
*   **Unit Cost ($C_u$):**
    $$C_u = \sum (\text{Variable BOM} \times \text{Inflation}) + \frac{\text{Allocated Fixed Costs}}{\text{Yearly Qty}}$$
*   **Channel MSRP ($P_m$):**
    $$P_m = C_u \times \text{Multiplier}$$
*   **Channel Supply Price ($P_s$):**
    $$P_s = C_u \times \text{Multiplier} \times \text{Supply Rate} \times (1 + \text{Adjustment})$$
*   **Net Revenue:**
    $$\text{Revenue} = \sum (P_s \times \text{Qty})$$

### 3.2. Costs & Profit
*   **COGS**: Direct Materials + Allocated Mfg Labor + Mfg Overhead + Depreciation.
*   **Operating Profit (OP)**: Net Revenue - COGS - SG&A Expenses.
*   **ROAS**: (Revenue / Advertising Spend) × 100.
*   **Contribution Margin (CM)**: Revenue - Variable Costs (Direct Material + Commission + Variable SG&A). 
    *   *Note: Mfg Labor is treated as an allocated fixed cost and excluded from CM to ensure pure product-level variable profitability analysis.*

### 3.3. Hybrid Control Rules
*   **Override Priority**: If a user directly enters figures (quantity, headcount, costs, etc.) for a specific year, it overrides the system's auto-inflation/scaling formulas.
*   **Inflation Link**: If a global inflation rate is set, it is applied annually as compound interest to all variable costs and base labor salaries.

---

## 4. Data Persistence & Management
*   **Snapshot**: All input states of the simulation are serialized as JSON and stored in the `stateData` field within the `Project` table.
*   **Background Sync**: Financial Reports are auto-recalculated and cached in the background upon data changes.
