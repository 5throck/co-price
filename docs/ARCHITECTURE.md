# Architecture Reference v4.1 — Developer & AI Implementation Guide

This document describes the technical architecture of the **AIG v4.1** platform. It provides clear module boundaries and data flow logic required for simulation execution and AI-assisted maintenance.

---

## 1. Core Tech Stack
*   **Framework**: Next.js 16 (App Router, React 19)
*   **Output**: Standalone Mode (Optimized for Node.js servers)
*   **Database**: SQLite 3 / Prisma 7 ORM (Relational + JSON Hybrid)
*   **Logic**: High-Precision Math (mathjs)
*   **Aesthetics**: Onyx 2.0 (Tailwind CSS 4 + Fixed Contrast)

---

## 2. Directory & Module Map

### 2.1. `src/lib/engine` — Mathematical Primitives
Isolated logic for unit-level calculations.
*   `formulas.ts`: Monthly quantity projection, Supply/MSRP pricing, Unit cost inflation.
*   `labor.ts`: Headcount scaling thresholds and hierarchy breakdown (CEO/Leader/Member).
*   `tax.ts`: Multi-regional progressive tax bracket logic (21 region codes).
*   `precision.ts`: mathjs BigNumber helpers (`fAdd/fSub/fMul/fDiv/fPow`) enforcing MAT-01 precision retention.

### 2.2. `src/lib/simulation.ts` — The Orchestrator
The main entry point for generating time-series data.
*   **`simulate(state)`**: Executes the main loop (typically 60-120 months).
*   **`generateVDTData(state)`**: Decomposes profit into a tree of causal drivers (Price, Volume, Fixed/Variable Costs).
*   **`calculateBEP(product, state)`**: Calculates static Break-Even Point based on weighted channel margins.

### 2.3. `src/components/dashboard` — BI Layers
*   `SimulationDashboard.tsx`: Root state manager for simulation results.
*   `IntelligenceMatrix.tsx`: High-density visualization of multi-dimensional financial data.
*   `CashFlowWaterfall.tsx`: Visual bridge for P&L variance analysis.

---

## 3. Simulation Data Flow

### 3.1. The "State-to-Engine" Loop (4 Phases)
1.  **Preparation**: Initialize seeds, pre-calculate yearly totals, and set starting cash/assets.
2.  **Monthly Cycle**:
    - **Sales**: Calculate Qty -> Project Revenue (Supply Price).
    - **Costs**: Calculate Material BOM -> Labor Costs -> SG&A Expenses.
    - **P&L**: Calculate Operating Profit -> Accrue Tax -> Net Income.
    - **Balance Sheet**: Adjust Working Capital (AR/Inv/AP) -> Update Cash -> Assets/Liabilities.
3.  **Aggregation**: Roll up monthly results into annual summaries.
4.  **Forecasting**: Apply growth rates and inflation factors for the remainder of the period.

### 3.2. VDT Decomposition logic
The Value Driver Tree (VDT) maps the P&L components into a hierarchical structure:
`Operating Profit` = `Gross Margin` - `Fixed Costs`
`Gross Margin` = `Revenue` - `Variable Costs`
`Revenue` = `Price (ASP)` x `Volume (Qty)`

---

## 4. Technical Debt & Safety Rules (STRICT)

1.  **Immutability**: The orchestrator must never mutate the `SimulationState`. Always return fresh `MonthlyData[]`.
2.  **Precision Handling**: Use high-precision floats for internal math. Conversion to integers is only permitted for **Volume (Qty)** outputs.
3.  **Hiring Lag (Feature Roadmap)**: Code currently identifies a 2-month lag requirement for headcount scaling. Implementation must ensure `M(t)` headcount is determined by `M(t-2)` metrics.
4.  **Synchronization**: Ensure that UI inputs triggering state changes re-invoke the memoized `simulate()` function to maintain "Live" feel.
5.  **Harness Compliance**: No engine modification is permitted without an accompanying test file tagged with a `[Ref: BIZ_LOGIC]` marker, ensuring traceability between code and mathematical specs.

---

## 5. Execution Environment
*   **Port**: 9981 (Default Dev Port)
*   **Commands**:
    - `npm run dev`: Start environment.
    - `npm run test`: Run Vitest suites for engine verification.
    - `npx prisma db push`: Synchronize schema changes.
    - `bash scripts/dev-sync.sh`: Mandatory repository synchronization.

---

## 6. Security & Proxy Architecture

### 6.1. Deployment Configuration
*   **Listening Address**: `0.0.0.0` is used to allow external interface access, essential for Cloudflare Tunnel or Reverse Proxy environments.
*   **Standalone Build**: `output: 'standalone'` is enabled in `next.config.ts`, reducing production bundle size and optimizing for Node.js server execution.

### 6.2. Authentication Security (NextAuth)
The platform implements a strict **Dynamic Cookie Protocol** to ensure session persistence over proxied HTTPS:
*   **Host Trust**: NextAuth v4 derives trusted hosts from the validated `NEXTAUTH_URL` environment variable (no `trustHost` option exists in v4).
*   **`allowedDevOrigins`**: Explicitly defined in the root config to permit HMR and cross-origin requests from the production domain during development/preview phases.
*   **Cookie Prefixing**: 
    - Automatically applies `__Secure-` (Session/Callback) and `__Host-` (CSRF) prefixes when `NEXTAUTH_URL` starts with `https`.
    - `SameSite: 'lax'` is used for balanced security and external callback compatibility.

### 6.3. Environment Isolation & Guarding
*   **Resolver Integrity**: The application is sensitive to parent-directory `package.json` files. Production environments must ensure the project root is isolated to prevent module resolution hijacking.
*   **Node/NVM Baseline**: Standardized on Node.js v24+ for performance and App Router efficiency.
