# Harness Verification Protocol

This skill dictates how to verify the mathematical and logical integrity of the simulation engine.

## Trigger
Execute this chain after any write operation to `src/lib/simulation.ts` or related business logic.

## Steps
1. **Zod Schema Verification**: Ensure all new inputs are covered by `src/lib/schemas.ts`.
2. **Math Precision Check**: Verify that `mathjs` is used for all floating-point math instead of native operators (`*`, `/`, `+`, `-`).
3. **Documentation Mapping**: Ensure the implemented logic is documented in `BIZ_LOGIC.md` with LaTeX formulas.
4. **Test Harness**: Run `vitest` to ensure the specific `[Ref: BIZ_LOGIC.Section_X]` test suite passes with the Baseline Seed.

## Output
Produce a "Harness Pass Certificate" in the task log if all checks pass.
