# Architecture Reference v4.0 — Developer & AI Implementation Guide

This document describes the technical architecture of the **AIG v4.0** platform. It is optimized for **Vibe Coding**, providing clear module boundaries and data flow logic.

---

## 1. Core Tech Stack
*   **Framework**: Next.js 16 (App Router, React 19)
*   **Database**: SQLite 3 / Prisma 7 ORM
*   **Logic**: High-Precision Math (TypeScript)
*   **Authentication**: NextAuth.js (Session-based)

---

## 2. Directory & Module Map

### 2.1. `src/lib/engine` — The Mathematical Core
All financial intelligence is isolated here. Modifying these files impacts the entire simulation.
*   `formulas.ts`: Core unit cost, supply price, and monthly quantity logic.
*   `labor.ts`: Dynamic headcount scaling and leader-member span rules.
*   `tax.ts`: Progressive tax calculation algorithms.

### 2.2. `src/lib/simulation.ts` — The Orchestrator
*   Input: `SimulationState` object.
*   Process: Iterative 60-120 month loop.
*   Output: `MonthlyData[]` (Ready for charting and P&L reporting).

### 2.3. `src/components/dashboard` — UI Layers
*   `SimulationDashboard.tsx`: Top-level state owner. Passes `state` and `onStateChange` to tabs.
*   `SalesPlanTab.tsx`: PLM, Channel mix, and Allocation logic.
*   `IntelligenceMatrix.tsx`: High-end grid for multi-dimensional data visualization.

---

## 3. Data Flow & Synchronization

### 3.1. The "State-to-Engine" Loop
1.  **User Input**: Updates a field in `SimulationState` via a Server Action or local React state.
2.  **Simulation Execution**: The `simulate(state)` function is triggered (typically memoized).
3.  **UI Refresh**: Results flow into `MonthlyData`, updating charts and KPIs.
4.  **Persistence**: The entire `SimulationState` is serialized as JSON and saved to `Project.stateData`.

### 3.2. Server Actions Pattern
All database mutations MUST use Next.js Server Actions (e.g., `updateProjectAction`).
*   **Location**: `src/app/actions.ts`
*   **Validation**: Uses `zod` for schema enforcement.

---

## 4. Technical Debt & Safety Rules (STRICT)

1.  **Immutability**: Always return a new state object during updates (`{ ...state, products: ... }`).
2.  **Precision**: Unit costs and salaries are stored in their native scale. Only convert symbols at the UI layer using `formatCurrency`.
3.  **Scaling Lag**: Labor scaling triggers MUST look back 2 months to determine current headcount impact.
4.  **Security**: Dashboard access is protected by the `auth.ts` middleware logic. Ensure `userId` check is present in all project fetchers.

---

## 5. Deployment & Execution
*   **Dev Server**: `npm run dev` (Runs on Port 9981 by default).
*   **Database**: `npx prisma db push` to synchronize SQLite schema.
*   **Tests**: `npm test` runs vitest suites covering the mathematical engine.
