# Database Schema Reference v3.1

This document describes the database structure and data management strategy for the **AIG v3.1** platform.

---

## 1. Current Implementation (JSON Serialization)

To flexibly manage complex and fluid simulation states, the current system serializes core data into JSON strings for storage.

### 1.1. Prisma Model Overview (`schema.prisma`)

#### `User` (User Management)
*   **id**: String (PK)
*   **email**: String (Unique)
*   **password**: String (Hash)

#### `Project` (Simulation Instance)
*   **id**: String (PK)
*   **userId**: String (FK)
*   **companyName**: String
*   **industry**: String
*   **stateData**: **LongText / String (JSON Serialization)** — A single source storing the entire simulation input state, including products, labor, and expenses.
*   **updatedAt**: DateTime

#### `FinancialReport` (Financial Analysis Cache)
*   **id**: String (PK)
*   **projectId**: String (FK)
*   **year**: Int
*   **type**: String (IS, BS, CFS)
*   **data**: String (JSON aggregated data)

---

## 2. Future Roadmap (Full Normalization)

To enable detailed business metric queries and handle bulk data, a transition to a fully normalized schema is planned.

### 2.1. Normalized Entities
1.  **Product Entity**: Manage individual product information and lifecycle.
2.  **Channel Entity**: Manage commissions, supply rates, and sales mix per distribution channel.
3.  **BOM Item Entity**: Manage fixed/variable materials per product.
4.  **Labor Item Entity**: Manage headcount and salaries by department and hierarchy.
5.  **Expense Item Entity**: Manage SG&A items and annual overrides.

### 2.2. Benefits of Normalization
*   Enables DB-level detailed metric analysis (e.g., extracting models with the top 10% ROAS across all projects).
*   Enforces data integrity validation at the DB constraint level.
*   Optimizes client memory usage (fetching only necessary data).

---

## 3. Data Transformation Process

*   **Load**: Fetch `stateData` from the DB and parse it into a `SimulationState` object.
*   **Update**: Modify internal information of `SimulationState` upon UI changes.
*   **Save**: Serialize the entire `SimulationState` back to JSON and update the DB.
*   **Audit**: Core fields (e.g., company name, industry) are promoted to separate columns for indexing and searching, managed through redundant storage.
