# Harness Engineering Protocol v4.1 — AIG Agentic Standard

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

## 5. Agentic Verification Handover

To maintain the "Multi-Agent" integrity, the following handover protocol is mandatory:

1.  **Submission**: `Core Engine Developer` submits the code and the corresponding Vitest report.
2.  **Audit**: `P&L Engine Auditor (CPA)` reviews the Vitest code to ensure the test assertions perfectly match the LaTeX formulas in `BIZ_LOGIC.md`.
3.  **Certification**: The Auditor issues a "Harness Pass Certificate" (a documented approval marker in the implementation plan or walkthrough).

### 5.1. Precision Verification Checklist
- [ ] Is `mathjs` used for non-integer calculations?
- [ ] Does the test use the "Baseline Seed" defined in `HARNESS_PROTOCOL.md` Section 2.2?
- [ ] Are rounding rules (`Math.round`) only applied at the final output stage in the test expectations?

### 5.2. Security Audit Checklist
The **Security Auditor & Data Guard** must verify the following before repository synchronization:
- [ ] **No Secrets Leakage**: Verify `.env` is ignored and no hardcoded API keys/tokens are in the source.
- [ ] **Data Sanitization**: Ensure all simulation inputs are validated via Zod and no raw SQL is used (Prisma only).
- [ ] **Access Control**: Verify that all Server Actions use `getUserId()` or `auth()` to validate ownership.
- [ ] **Asset Integrity**: Check that the `prisma/dev.db` file is tracked correctly and not corrupted.

---

## 6. Spec Self-Healing & Drift Management

In the event of a "Logic Drift" (where code and spec differ):
1.  **Spec First**: Update `BIZ_LOGIC.md` with the new formula (LaTeX).
2.  **Harness Update**: Modify the test suite to match the new formula.
3.  **Implementation**: Adjust the TypeScript engine until the updated harness passes.
4.  **Audit**: Reconvene the Strategic Council for any formula change that impacts BEP or Contribution Margin.

---
*Standard established for AIG v4.1.1 | Strategic Multi-Agent Engineering*
