/**
 * Diagnostics Engine Harness — [Ref: biz_logic.Section_6]
 * Benchmark gap scoring, price-waterfall realization, G/B/B inversion check,
 * and Floor/Target/Stretch corridor on deterministic synthetic states.
 */
import { describe, it, expect } from 'vitest';
import { getKBeautySampleState, KBEAUTY_DEFAULT_STATE } from '../lib/sampleData';
import type { SimulationState, ProductInfo, ChannelConfig } from '../lib/types';
import {
  scoreMultiplierGap,
  computeWaterfall,
  findGBBInversions,
  computeFTSCorridor,
  runBenchmarkDiagnostics,
} from '../lib/engine/diagnostics';

// ── Fixtures ────────────────────────────────────────────────────────────────
const FASHION = { id: 'fashion', defaultMultiplier: 4.5, lo: 3.5, hi: 6.5 };

function makeChannel(id: string, mixRatio = 1, supplyRate = 0.7): ChannelConfig {
  return { id, name: id.toUpperCase(), supplyRate, commissionRate: 0.04, mixRatio, enabled: true };
}

function makeProduct(overrides: Partial<ProductInfo> & { id: string; name: string }): ProductInfo {
  return {
    msrp: 0,
    fixedBOM: [],
    variableBOM: [
      { id: `vb-${overrides.id}`, name: 'Material', unitCost: 10, annualIncreaseRate: 0, costQuadrant: 'directVariable' },
    ],
    yearlyTargetQty: 1000,
    volumeGrowth: { mode: 'annual_rate', annualGrowthRate: 0 },
    seasonalityPreset: 'uniform',
    customSeasonality: Array(12).fill(1),
    useGlobalChannels: true,
    investment: 0,
    depreciationYears: 5,
    launchYear: 1,
    launchMonth: 1,
    discontinueYear: 10,
    discontinueMonth: 12,
    ...overrides,
  } as ProductInfo;
}

function makeState(products: ProductInfo[], channels: ChannelConfig[]): SimulationState {
  const base = getKBeautySampleState();
  return {
    ...base,
    config: { ...KBEAUTY_DEFAULT_STATE.config, channels, targetMultiplier: undefined },
    products,
  } as SimulationState;
}


// MultiYearPlan year entries require channelMix/channelMSRP records; tests only
// exercise multiplier/override fields.
function y1Plan(over: { targetMultiplierOverride?: number; referencePriceOverride?: number } = {}) {
  return { channelMix: {}, channelMSRP: {}, ...over };
}
const ALPHA: ProductInfo = {
  ...makeProduct({ id: 'alpha', name: 'Alpha' }),
  multiYearPlan: { 1: y1Plan({ targetMultiplierOverride: 4.0 }) },
};

// ── [Ref: biz_logic.Section_6.1] Multiplier Gap Score ───────────────────────
describe('[Ref: biz_logic.Section_6.1] Multiplier gap scoring', () => {
  it('reports in_range with correct gap% when Lo <= M <= Hi', () => {
    // M=4.0 vs fashion D=4.5 → gap% = (4-4.5)/4.5*100
    const s = makeState([ALPHA], [makeChannel('d2c')]);
    const g = scoreMultiplierGap(ALPHA, s, FASHION);
    expect(g.status).toBe('in_range');
    expect(g.gapPct).toBeCloseTo((4.0 - 4.5) / 4.5 * 100, 4);
    expect(g.effectiveMultiplier).toBeCloseTo(4.0, 6);
  });

  it('flags below when M < Lo and above when M > Hi', () => {
    const low = { ...ALPHA, multiYearPlan: { 1: y1Plan({ targetMultiplierOverride: 3.0 }) } };
    const high = { ...ALPHA, multiYearPlan: { 1: y1Plan({ targetMultiplierOverride: 7.0 }) } };
    const s = makeState([low, high], [makeChannel('d2c')]);
    expect(scoreMultiplierGap(low, s, FASHION).status).toBe('below');
    expect(scoreMultiplierGap(high, s, FASHION).status).toBe('above');
  });
});

// ── [Ref: biz_logic.Section_6.2] Price Waterfall Realization ────────────────
describe('[Ref: biz_logic.Section_6.2] Price waterfall realization', () => {
  it('yields realization equal to supplyRate for a single unadjusted channel', () => {
    const s = makeState([ALPHA], [makeChannel('d2c', 1, 0.7)]);
    const w = computeWaterfall(ALPHA, s, 1);
    expect(w.realization).toBeCloseTo(0.7, 6);
    expect(w.rows).toHaveLength(1);
    expect(w.rows[0].takeRate).toBeCloseTo(0.3, 6);
    // MSRP = unitCost(10) × M(4.0); P_S = MSRP × 0.7
    expect(w.rows[0].msrp).toBeCloseTo(40, 6);
    expect(w.rows[0].supplyPrice).toBeCloseTo(28, 6);
  });

  it('is mix-weighted across multiple channels', () => {
    // d2c 60% @0.7, dept 40% @0.35 → realization = 0.6*0.7 + 0.4*0.35 = 0.56
    const s = makeState([ALPHA], [makeChannel('d2c', 0.6, 0.7), makeChannel('dept', 0.4, 0.35)]);
    const w = computeWaterfall(ALPHA, s, 1);
    expect(w.realization).toBeCloseTo(0.6 * 0.7 + 0.4 * 0.35, 6);
  });

  it('returns neutral 1.0 when no volume is priced (GUA-04 extension)', () => {
    const zero: ProductInfo = { ...ALPHA, yearlyTargetQty: 0 };
    const s = makeState([zero], [makeChannel('d2c')]);
    expect(computeWaterfall(zero, s, 1).realization).toBe(1);
  });
});

// ── [Ref: biz_logic.Section_6.3] Good/Better/Best Inversions ────────────────
describe('[Ref: biz_logic.Section_6.3] Good/Better/Best inversion check', () => {
  it('detects a higher-cost product priced at or below a cheaper one', () => {
    // Beta costs less (5/unit via cheaper BOM is same here — use override MSRP instead)
    // Beta costs more (20/unit) but is priced LOWER via a small multiplier:
    // Beta MSRP = 20 × 1.5 = 30 < Alpha MSRP = 10 × 4.0 = 40
    const beta = makeProduct({
      id: 'beta',
      name: 'Beta',
      multiYearPlan: { 1: y1Plan({ targetMultiplierOverride: 1.5 }) },
    });
    beta.variableBOM = [
      { id: 'vb-beta', name: 'Premium Mat', unitCost: 20, annualIncreaseRate: 0, costQuadrant: 'directVariable' },
    ];
    const s = makeState([ALPHA, beta], [makeChannel('d2c')]);
    const v = findGBBInversions([ALPHA, beta], s, 1);
    expect(v).toHaveLength(1);
    expect(v[0].highCostProduct).toBe('Beta');
    expect(v[0].lowCostProduct).toBe('Alpha');
    expect(v[0].highCostMSRP).toBeCloseTo(30, 4);
    expect(v[0].lowCostMSRP).toBeCloseTo(40, 4);
  });

  it('reports no violations for a coherent Good/Better/Best ladder', () => {
    const better = makeProduct({
      id: 'better',
      name: 'Better',
      multiYearPlan: { 1: y1Plan({ targetMultiplierOverride: 6.0 }) }, // MSRP 60 > 40, cost equal → fine
    });
    const s = makeState([ALPHA, better], [makeChannel('d2c')]);
    expect(findGBBInversions([ALPHA, better], s, 1)).toHaveLength(0);
  });
});

// ── [Ref: biz_logic.Section_6.4] Floor / Target / Stretch Corridor ──────────
describe('[Ref: biz_logic.Section_6.4] Floor/Target/Stretch corridor', () => {
  it('builds an ordered corridor from industry bounds (Floor=Cost*Lo, Stretch=Cost*Hi)', () => {
    const s = makeState([ALPHA], [makeChannel('d2c')]);
    const c = computeFTSCorridor(ALPHA, s, FASHION);
    expect(c.floor).toBeCloseTo(10 * 3.5, 6);
    expect(c.target).toBeCloseTo(40, 6);
    expect(c.stretch).toBeCloseTo(10 * 6.5, 6);
    expect(c.floor).toBeLessThanOrEqual(c.target);
    expect(c.target).toBeLessThanOrEqual(c.stretch);
    expect(c.withinCorridor).toBe(true);
  });

  it('marks outside-corridor targets as not within corridor', () => {
    const high = { ...ALPHA, multiYearPlan: { 1: y1Plan({ targetMultiplierOverride: 7.0 }) } };
    const s = makeState([high], [makeChannel('d2c')]);
    const c = computeFTSCorridor(high, s, FASHION);
    expect(c.withinCorridor).toBe(false);
  });
});

// ── [Ref: biz_logic.Section_6] Full report aggregation ──────────────────────
describe('[Ref: biz_logic.Section_6] runBenchmarkDiagnostics aggregation', () => {
  it('produces a full report over ACME sample state without throwing', () => {
    const state = getKBeautySampleState() as unknown as SimulationState;
    const report = runBenchmarkDiagnostics(state, 'fashion', 1);
    expect(report.industryId).toBe('fashion');
    expect(report.gaps.length).toBe(state.products.length);
    report.waterfall.forEach((w) => {
      expect(w.realization).toBeGreaterThan(0);
      expect(w.realization).toBeLessThanOrEqual(1);
    });
  });
});
