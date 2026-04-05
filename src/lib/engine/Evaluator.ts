import { evaluate } from 'mathjs';

/**
 * AIG Calculation Evaluator
 * Safely parses and executes mathematical formulas from strings.
 */
export class Evaluator {
  /**
   * Evaluates a formula string with the given variables.
   * Example: "base * 0.095" with { base: 100 } returns 9.5
   */
  evaluate(formula: string, variables: Record<string, number>): number {
    try {
      // Use mathjs evaluate which is safer and supports robust expressions.
      const result = evaluate(formula, variables);
      return typeof result === 'number' ? result : Number(result);
    } catch (e) {
      console.error(`Failed to evaluate formula: ${formula}`, e);
      return 0;
    }
  }

  /**
   * Static utility to quickly evaluate a formula.
   */
  static run(formula: string, variables: Record<string, number>): number {
    const evaluator = new Evaluator();
    return evaluator.evaluate(formula, variables);
  }
}
