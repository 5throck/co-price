import { Engine, Fact, RuleProperties } from 'json-rules-engine';
import { BusinessRule } from '../types';

/**
 * AIG Rule Engine Wrapper
 * Manages business logic separation via json-rules-engine.
 */
export class RuleEngine {
  private engine: Engine;

  constructor(rules: BusinessRule[]) {
    this.engine = new Engine();
    this.addRules(rules);
  }

  /**
   * Adds multiple business rules to the engine.
   */
  private addRules(rules: BusinessRule[]) {
    rules.forEach(rule => {
      this.engine.addRule({
        conditions: rule.conditions,
        event: rule.event,
        priority: rule.priority || 1,
      } as RuleProperties);
    });
  }

  /**
   * Evaluates rules against a given fact (context).
   * Returns an array of events that were triggered.
   */
  async evaluate(fact: Record<string, any>): Promise<any[]> {
    const { events } = await this.engine.run(fact);
    return events;
  }

  /**
   * Helper to get specific parameters from triggered rules.
   * Merges all event params into a single object.
   */
  async getParams(fact: Record<string, any>): Promise<Record<string, any>> {
    const events = await this.evaluate(fact);
    return events.reduce((acc, event) => ({ ...acc, ...event.params }), {});
  }
}

/**
 * Static utility to run rules without persistent engine instance.
 */
export async function runRules(rules: BusinessRule[], fact: Record<string, any>): Promise<Record<string, any>> {
  const engine = new RuleEngine(rules);
  return engine.getParams(fact);
}
