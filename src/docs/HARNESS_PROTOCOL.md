# Harness Engineering Protocol v1.0 — AIG Agentic Standard

The **Harness Engineering Protocol** defines the requirements for making documentation machine-readable and implementation verifiable. This ensures that AI agents can "harness" the documentation to drive autonomous development and validation.

---

## 1. Machine-Readable Specifications

To allow agents to programmatically harvest logic, the following formats are mandatory:

### 1.1. Mathematical Formulas
All business formulas must be written in **LaTeX** within the documentation.
- **Goal**: Allow agents to parse equations and convert them into TypeScript code.
- **Example**: `$$R_{net} = \sum_{c} (P_{S,c} \times Qty_{c})$$`

### 1.2. JSON Schema References
Any complex data structure mentioned in `ARCHITECTURE.md` must have a corresponding **TypeScript Interface** defined in `src/lib/types.ts`.
- **Goal**: Documentation-to-code structural alignment.

---

## 2. Validation Harness

The "Harness" connects documentation to test suites.

### 2.1. Documentation-to-Test Mapping
Every core logic block in `BIZ_LOGIC.md` must be cross-referenced to a unit test file in `src/__tests__`.
- **Naming Convention**: `[Ref: BIZ_LOGIC.Section_2.1]` in the test suite description.

### 2.2. Seed-to-Output Verification
A "Harness Test" is a specific type of test that uses a standard "Baseline Seed" (SimulationState) and verifies that the output matches the "Baseline Result" (P&L snapshot) defined in the documentation.

---

## 3. Runtime Guardrails (Harnessing State)

Agents must implement runtime validation to protect the simulation's integrity:

1.  **Zod Schema Enforcement**: All inputs to `simulate()` must be validated via Zod schemas that mirror the constraints in `ERD.md`.
2.  **Type-Safe Math**: Use `mathjs` or similar for calculations involving high-precision requirements to avoid IEEE 754 floating-point drift.
3.  **Boundary Guards**: Implement early returns or error throwing for invalid simulation states (e.g., Mix Ratio != 1.0).

---

## 4. Agentic Workflow
When implementing a new feature, a "Harness-First" approach is used:
1.  **Define Spec**: Write the mathematical formula in `BIZ_LOGIC.md`.
2.  **Create Harness**: Write a Vitest suite based on the BIZ_LOGIC formula.
3.  **Implement Engine**: Develop the TS code until the Harness test passes.
4.  **Sync**: Ensure the new rule is indexed in the Logic Matrix section of `BIZ_LOGIC.md`.

---
*Standard established for AIG v4.1+*
