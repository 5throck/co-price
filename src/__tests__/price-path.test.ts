/**
 * PRICE track harness — [Ref: biz_logic.Section_9.2]
 * Consumer shelf-multiplier paths.
 */
import { describe, it, expect } from 'vitest';
import {
  avgPath,
  buildShelfMultiplierPath,
  consumerMultiplierPath,
  type ConsumerConfig,
} from '../lib/engine/price-path';

describe('[Ref: biz_logic.Section_9.2] consumer multiplier paths', () => {
  it('edlp holds the base multiplier flat', () => {
    const cfg: ConsumerConfig = { kind: 'edlp' };
    const path = consumerMultiplierPath(4.0, cfg, 6);
    expect(path).toEqual(Array(6).fill(4.0));
  });

  it('high_low dips only inside windows; overlaps take the deepest discount', () => {
    const cfg: ConsumerConfig = {
      kind: 'high_low',
      windows: [
        { months: [2], depthPct: 0.2 },
        { months: [2, 5], depthPct: 0.3 },
      ],
    };
    const path = consumerMultiplierPath(4.0, cfg, 6);
    expect(path[0]).toBeCloseTo(4.0, 8);
    expect(path[1]).toBeCloseTo(4.0 * 0.7, 8);
    expect(path[4]).toBeCloseTo(4.0 * 0.7, 8);
    expect(path[2]).toBeCloseTo(4.0, 8);
  });

  it('markdown compounds lifecycle step-downs from their start months', () => {
    const cfg: ConsumerConfig = {
      kind: 'markdown',
      steps: [
        { fromMonth: 7, dropPct: 0.2 },
        { fromMonth: 3, dropPct: 0.1 },
      ],
    };
    const path = consumerMultiplierPath(4.0, cfg, 8);
    expect(path[1]).toBeCloseTo(4.0, 8);
    expect(path[2]).toBeCloseTo(4.0 * 0.9, 8);
    expect(path[6]).toBeCloseTo(4.0 * 0.9 * 0.8, 8);
    expect(avgPath(path)).toBeLessThan(4.0);
  });

  it('dynamic rules compound monthly and clamp to the floor/ceil band', () => {
    const cfg: ConsumerConfig = {
      kind: 'dynamic',
      rules: [{ trigger: 'demand_index', op: '>', threshold: 1, adjustPct: 0.05 }],
    };
    const path = consumerMultiplierPath(4.0, cfg, 8, () => ({ demand_index: 1.2 }));
    expect(path[0]).toBeCloseTo(4.0 * 1.05, 8);
    expect(path[1]).toBeCloseTo(4.0 * 1.05 * 1.05, 8);
    expect(Math.max(...path)).toBeCloseTo(4.0 * 1.3, 8);

    const flat = consumerMultiplierPath(4.0, cfg, 4, () => ({ demand_index: 0.9 }));
    expect(flat).toEqual(Array(4).fill(4.0));
  });

  it('dynamic without trigger provider stays neutral', () => {
    const cfg: ConsumerConfig = { kind: 'dynamic', rules: [] };
    expect(consumerMultiplierPath(4.0, cfg, 3)).toEqual(Array(3).fill(4.0));
  });

  it('exposes the domain-language alias for shelf paths', () => {
    expect(buildShelfMultiplierPath).toBe(consumerMultiplierPath);
  });
});
