import { describe, it, expect } from 'vitest';
import { calculateRequiredCount, calculateRequiredCountWithLag, calculateHeadcountBreakdown } from '../lib/engine/labor';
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

// ============================================================
// [Ref: BIZ_LOGIC.Section_3.2 hiring-lag] Hiring Lag (onboarding delay)
// ============================================================
describe('[Ref: BIZ_LOGIC.Section_3.2 hiring-lag] Hiring Lag', () => {

  const state = getKBeautySampleState();
  const base = state.config as SimulationConfig;

  // Deterministic rules: Sales revenue-trigger (initial 3, threshold 100, lag 2),
  // Mfg volume-trigger (initial 2, threshold 10, lag 2), Admin fixed (initial 1, lag 0).
  const makeLagConfig = (): SimulationConfig => ({
    ...base,
    laborScaling: {
      ...base.laborScaling,
      rules: {
        Sales: { triggerType: 'revenue', initialCount: 3, triggerThreshold: 100, leaderSpan: 5, hiringLag: 2 },
        Mfg: { triggerType: 'volume', initialCount: 2, triggerThreshold: 10, leaderSpan: 5, hiringLag: 2 },
        Admin: { triggerType: 'fixed', initialCount: 1, triggerThreshold: 0, leaderSpan: 10, hiringLag: 0 },
      },
    },
  });

  // Monthly trigger metrics: month 1, 2, 3 (0-based history index = month - 1)
  const history = [
    { revenue: 250, volume: 25 }, // month 1
    { revenue: 0, volume: 0 },    // month 2
    { revenue: 40, volume: 8 },   // month 3
  ];

  it('[Ref: BIZ_LOGIC.Section_3.2 hiring-lag.warmup] keeps initialCount while t <= L', () => {
    const config = makeLagConfig();
    // t = 1, 2 → no metric at t-L yet (warm-up): base staff only
    expect(calculateRequiredCountWithLag('Sales', history, 1, config)).toBe(3);
    expect(calculateRequiredCountWithLag('Sales', history, 2, config)).toBe(3);
    expect(calculateRequiredCountWithLag('Mfg', history, 2, config)).toBe(2);
  });

  it('[Ref: BIZ_LOGIC.Section_3.2 hiring-lag.lag] uses Metric_{t-L} once t > L', () => {
    const config = makeLagConfig();
    // t=3 → Metric_1 = { revenue: 250 } → 3 + floor(250/100) = 5
    expect(calculateRequiredCountWithLag('Sales', history, 3, config)).toBe(5);
    // t=4 → Metric_2 = { revenue: 0 } → 3
    expect(calculateRequiredCountWithLag('Sales', history, 4, config)).toBe(3);
    // volume trigger: t=3 → Metric_1 volume 25 → 2 + floor(25/10) = 4
    expect(calculateRequiredCountWithLag('Mfg', history, 3, config)).toBe(4);
    // t=4 → Metric_2 volume 0 → 2
    expect(calculateRequiredCountWithLag('Mfg', history, 4, config)).toBe(2);
  });

  it('[Ref: BIZ_LOGIC.Section_3.2 hiring-lag.pure] is a pure function — staff may shrink', () => {
    const config = makeLagConfig();
    // Lagged metric falls (250 → 0): headcount follows it down, no hysteresis
    const t3 = calculateRequiredCountWithLag('Sales', history, 3, config);
    const t4 = calculateRequiredCountWithLag('Sales', history, 4, config);
    expect(t3).toBe(5);
    expect(t4).toBe(3);
    expect(t4).toBeLessThan(t3);
  });

  it('[Ref: BIZ_LOGIC.Section_3.2 hiring-lag.fixed] fixed trigger is exempt from lag', () => {
    const config = makeLagConfig();
    expect(calculateRequiredCountWithLag('Admin', [], 1, config)).toBe(1);
    expect(calculateRequiredCountWithLag('Admin', history, 10, config)).toBe(1);
  });

  it('[Ref: BIZ_LOGIC.Section_3.2 hiring-lag.lag0] hiringLag 0 reduces to the instantaneous rule', () => {
    const config = makeLagConfig();
    const lag0: SimulationConfig = {
      ...config,
      laborScaling: {
        ...config.laborScaling,
        rules: {
          ...config.laborScaling.rules,
          Sales: { triggerType: 'revenue', initialCount: 3, triggerThreshold: 100, leaderSpan: 5, hiringLag: 0 },
        },
      },
    };
    // L=0 → t=1 already uses Metric_1 → 3 + floor(250/100) = 5
    expect(calculateRequiredCountWithLag('Sales', history, 1, lag0)).toBe(5);
  });
});
