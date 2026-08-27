import { describe, it, expect } from 'vitest';
import { calculateRequiredCount, calculateHeadcountBreakdown } from '../lib/engine/labor';
import { getKBeautySampleState } from '../lib/sampleData';
import { SimulationConfig } from '../lib/types';

// ============================================================
// [Ref: BIZ_LOGIC.Section_3.2] Labor Scaling & Hierarchy
// ============================================================

describe('[Ref: BIZ_LOGIC.Section_3.2] Labor Scaling & Hierarchy', () => {

  const state = getKBeautySampleState();
  const config = state.config as SimulationConfig;

  it('[Ref: BIZ_LOGIC.Section_3.2.1] fixed trigger should always return initialCount regardless of metric', () => {
    // Find any fixed-trigger labor function
    const rules = config.laborScaling?.rules ?? {};
    const fixedType = Object.entries(rules).find(([, r]) => r.triggerType === 'fixed')?.[0];

    if (!fixedType) {
      // No fixed-type in sample — skip gracefully
      console.log('No fixed-trigger labor rule found in sample state — skipping.');
      return;
    }

    const rule = rules[fixedType as keyof typeof rules];
    const low = calculateRequiredCount(fixedType as any, { revenue: 0, volume: 0 }, config);
    const high = calculateRequiredCount(fixedType as any, { revenue: 999_999_999, volume: 999_999 }, config);

    expect(low).toBe(rule.initialCount);
    expect(high).toBe(rule.initialCount);
  });

  it('[Ref: BIZ_LOGIC.Section_3.2.2] revenue trigger should scale headcount by threshold', () => {
    const rules = config.laborScaling?.rules ?? {};
    const revenueType = Object.entries(rules).find(([, r]) => r.triggerType === 'revenue')?.[0];

    if (!revenueType) {
      console.log('No revenue-trigger labor rule found — skipping.');
      return;
    }

    const rule = rules[revenueType as keyof typeof rules];
    const threshold = rule.triggerThreshold;
    const initialCount = rule.initialCount;

    // At exactly 0 revenue: initialCount
    const atZero = calculateRequiredCount(revenueType as any, { revenue: 0, volume: 0 }, config);
    expect(atZero).toBe(initialCount);

    // At 1x threshold: initialCount + 1
    const at1x = calculateRequiredCount(revenueType as any, { revenue: threshold, volume: 0 }, config);
    expect(at1x).toBe(initialCount + 1);

    // At 2x threshold: initialCount + 2
    const at2x = calculateRequiredCount(revenueType as any, { revenue: threshold * 2, volume: 0 }, config);
    expect(at2x).toBe(initialCount + 2);
  });

  it('[Ref: BIZ_LOGIC.Section_3.2.3] hierarchy breakdown should satisfy CEO + Leader + Member = Total', () => {
    const rules = config.laborScaling?.rules ?? {};
    const anyType = Object.keys(rules)[0];
    if (!anyType) return;

    [5, 10, 20, 50].forEach((totalHC) => {
      const breakdown = calculateHeadcountBreakdown(anyType as any, totalHC, config);
      const sum = breakdown.CEO + breakdown.Leader + breakdown.Member;
      expect(sum).toBe(totalHC);
    });
  });

  it('[Ref: BIZ_LOGIC.Section_3.2.4] Admin function should always have exactly 1 CEO', () => {
    const rules = config.laborScaling?.rules ?? {};
    const adminExists = 'Admin' in rules;

    if (!adminExists) {
      console.log('No Admin labor rule found — skipping.');
      return;
    }

    const breakdown = calculateHeadcountBreakdown('Admin' as any, 5, config);
    expect(breakdown.CEO).toBe(1);
  });

  it('[Ref: BIZ_LOGIC.Section_3.2.5] non-Admin functions should have 0 CEO', () => {
    const rules = config.laborScaling?.rules ?? {};
    const nonAdminType = Object.entries(rules).find(([k]) => k !== 'Admin')?.[0];

    if (!nonAdminType) {
      console.log('No non-Admin labor rule found — skipping.');
      return;
    }

    const breakdown = calculateHeadcountBreakdown(nonAdminType as any, 10, config);
    expect(breakdown.CEO).toBe(0);
  });
});
