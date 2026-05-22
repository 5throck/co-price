---
name: Sheet Model Validation
description: >
  Use when: cross-validating spreadsheet model outputs against simulation engine results, or verifying BEP calculations.
version: 1.0.0
---

# Financial Sheet Modeling Skill (`sheet-model`)

## 1. Description
Validation of advanced financial logic (P&L, IS, BS) and scenario analysis calculations.

## 2. Trigger Criteria
- "Model scenario"
- "Validate P&L math"
- "What-if analysis"

## 3. Allowed Tools
- `view_file`
- `run_command` (to execute vitest)

## 4. Behavior Rules
- Cross-validate the mathematical integrity of the `simulation.ts` engine based on Excel formulas.
- Simulate complex What-if scenarios (e.g., changes in operating profit due to exchange rate fluctuations).

## 5. Expected Output
Scenario validation reports or `simulation_v32.test.ts` suites.
