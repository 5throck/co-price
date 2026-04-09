# ERD & Data Schema Reference v4.0 — Developer & AI Guide

This document defines the data architecture of the **AIG v4.0** platform, covering both the relational Prisma schema and the internal JSON state structure. It is optimized for **Vibe Coding**.

---

## 1. Relational Schema (Prisma Layer)

The system uses SQLite/PostgreSQL for persistent storage.

```mermaid
erDiagram
    User ||--o{ Company : "manages"
    Company ||--o{ Project : "owns"
    Project ||--o{ Product : "aggregates"
    Project ||--o{ LaborItem : "calculates"
    Project ||--o{ CostItem : "tracks"
    Project ||--o{ FinancialStatement : "reports"
    
    User {
        String id PK
        String email UK
        String password
        String role
    }
    
    Project {
        String id PK
        String companyId FK
        String stateData "JSON - Single Source of Truth"
        String industry
    }
    
    Product {
        String id PK
        String projectId FK
        Float fixedBOM
        Float variableBOM
        Int yearlyTargetQty
    }
    
    FinancialStatement {
        String id PK
        Int year
        String type "IS | BS | CFS"
        String data "JSON Aggregation"
    }

    ExchangeRate {
        String code "USD | KRW | etc"
        Float rate
    }
```

---

## 2. Internal JSON Architecture (`SimulationState`)

The `Project.stateData` field contains a deeply nested JSON object. This is the **actual input** for the simulation engine.

### 2.1. Root Object Structure
```typescript
interface SimulationState {
  config: SimulationConfig;   // Global rules (Inflation, Scaling Rules)
  products: ProductInfo[];     // Multi-year planning & BOM
  labor: LaborItem[];         // Salaries & Headcount
  expenses: CostItem[];       // Fixed/Variable SGA
  currency: CurrencyInfo;     // Exchange rates
}
```

### 2.2. Critical Field Constraints
| Module | Field | Type | Rule |
|---|---|---|---|
| **Channel** | `mixRatio` | `0.0 - 1.0` | Sum of all active channels must be exactly 1.0. |
| **Product** | `yearlyTargetQty` | `Integer` | Base volume for Year 1. |
| **Labor** | `baseSalary` | `Float` | Monthly base salary (USD/Local). |
| **Expenses** | `monthlyDistribution` | `number[12]` | Weights per month for SG&A allocation. |

---

## 3. Data Flow Integrity Rules

1.  **Serialization**: Before saving, any circular dependencies in the React state must be scrubbed.
2.  **Versioning**: The engine detects if `stateData` is from an older version and applies migrations (e.g., adding `launchMonth` if missing).
3.  **Audit Consistency**: Core metadata (Project Name, Industry) in the DB columns MUST match the data inside `stateData` JSON.
4.  **Exchange Rates**: The `ExchangeRate` table provides the bridge for UI display in local currencies without altering the base USD logic in the engine.
