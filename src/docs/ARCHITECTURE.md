# Architecture Reference v3.1

This document describes the technical design, data flow, and security architecture of the **AIG v3.1** platform.

---

## 1. Overview & Tech Stack

### 1.1. Service Runtime
*   **Framework:** Next.js 16 (App Router, React 19)
*   **Language:** TypeScript (Strict Mode)
*   **Database:** SQLite 3 (Optimized for development and lightweight operations)
*   **ORM:** Prisma 7 (Rust-free ESM client)

### 1.2. Frontend Architecture
*   **Styling:** Vanilla CSS + CSS Modules (Global Reset & Tokens)
*   **Icons:** Lucide React (Symbol consistency)
*   **State Management:** React Hooks (`useState`, `useMemo`, `useCallback`)
*   **Charts:** Chart.js, React-ChartJS-2, Plotly.js (Exclusively for VDT)

---

## 2. Data Flow & Persistence Strategy

### 2.1. Persistence Model
*   **JSON Serialization**: Most simulation states (Products, Labor, Expenses, etc.) are stored as JSON strings in the `Project.stateData` field via the `SimulationState` interface.
    *   **Pros**: Flexible data schema management despite complex business logic changes.
    *   **Cons**: Restricted detailed field queries at the DB level (handled at the application layer).
*   **Financial Caching**: Annual summarized financial statements are cached in the `FinancialReport` table to optimize dashboard loading performance.

### 2.2. Simulation Engine Integration (Engine Sync)
1.  **Input**: User changes values through UI components (e.g., `NumericalInput`).
2.  **State Update**: The `state` of `SimulationDashboard` is updated immediately.
3.  **Real-time Calc**: The `simulate(state)` function is called via `useMemo` to derive monthly results.
4.  **Auto-save**: Status and recalculated financial information are saved to the DB via `ProjectAction`.

---

## 3. Directory Structure

*   `src/app`: App Router based pages (login, register, companies, page.tsx), API routes, and Server Actions.
*   `src/components`: 
    *   `dashboard/`: Main components per tab (SalesPlanTab, LaborTab, etc.).
    *   `common/`: Common UI elements (NumericalInput, etc.).
*   `src/lib`:
    *   `simulation.ts`: Core business logic and calculation engine.
    *   `types.ts`: Global type definitions (SST: Single Source of Truth).
    *   `i18n/`: Multilingual and currency formatting context.
*   `src/locales`: JSON translation files per language (en.json, ko.json).
*   `src/docs`: Project design and functional specifications.
*   `prisma`: DB schema (`schema.prisma`) and migrations.

---

## 4. Security & Routing

*   **Authentication**: Session-based security via `NextAuth.js` (Credentials Provider).
*   **Protection**: Unauthenticated dashboard access is blocked in `src/proxy.ts` (Next.js 16 convention; `middleware.ts` is deprecated).
*   **Passwords**: Stored with salt hashing using `bcryptjs`.
*   **Environment Variables**: Utilizes the built-in environment variable injection system of Node.js 20+.
*   **Server Actions Validation**: All data-modifying Server Actions are processed after verifying ownership through the `company.userId` chain.

---

## 5. Technical Debt & Improvement Roadmap

> Reviewed by AIG Architecture Agent — 2026-04-09

### 5.1. Prisma Schema Dead Tables
The `Product`, `LaborItem`, and `CostItem` tables are currently not used for actual data storage. All simulation states are stored in the `Project.stateData` JSON blob.
- **Rationale**: Decoupling schema from fluid business logic.
- **Future Plan (v4.0)**: Migrate to structured tables to support DB-level queries.

### 5.2. Performance Optimization Priorities

| Priority | Item | Location | Expected Effect |
|---|---|---|---|
| High | Unit cost calculation caching in `simulate()` | `simulation.ts` | 60-80% reduction in computations |
| High | Update `calculateVDT(results)` signature | `simulation.ts:701` | Prevent double simulation in VDT tab |
| Medium | Async simulation via Web Worker | `SimulationDashboard.tsx` | Prevent UI blocking |
| Medium | State management transition to Context/Zustand | `SimulationDashboard.tsx` | Remove Props Drilling |

### 5.3. TypeScript Improvements
- `next-auth.d.ts`: Remove `as any` casting by extending `Session.user.id` and `Session.user.role` types.
- `types.ts`: Replace `FinancialReport.data: any` with `YearlyFinancials` type.
- `LaborItem.salaryByYear`: Stored as **Monthly Salary**. `calculateLaborCostSync()` does not apply `/ 12` (as it's already monthly).

### 5.4. Recommended Database Indices
```prisma
model Company {
  @@index([userId])
}
model Project {
  @@index([companyId])
}
```
