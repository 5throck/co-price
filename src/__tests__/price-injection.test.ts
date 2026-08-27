/**
 * PRICE track injection harness — [Ref: biz_logic.Section_9.2 injection]
 * No-op invariant for unbound products + shelf-factor scaling on bound ones.
 */
import { describe, it, expect } from 'vitest';
import { simulate } from '../lib/simulation';
import { getKBeautySampleState, KBEAUTY_DEFAULT_STATE } from '../lib/sampleData';
import type { SimulationState, ProductInfo, ChannelConfig } from '../lib/types';

const CHANNEL: ChannelConfig = {
  id: 'd2c',
  name: 'D2C',
  supplyRate: 0.7,
  commissionRate: 0,
  mixRatio: 1,
  enabled: true,
};

function stateWith(shelfPathByProduct?: Record<string, number[]>): SimulationState {
  const base = getKBeautySampleState();
  const product: ProductInfo = {
    id: 'inj-a',
    name: 'Inject Alpha',
    msrp: 40,
    fixedBOM: [],
    variableBOM: [
      { id: 'vb-i', name: 'Material', unitCost: 10, annualIncreaseRate: 0, costQuadrant: 'directVariable' },
    ],
    yearlyTargetQty: 1200,
    volumeGrowth: { mode: 'annual_rate', annualGrowthRate: 0 },
    seasonalityPreset: 'uniform',
    customSeasonality: Array(12).fill(1),
    useGlobalChannels: true,
    investment: 1,
    depreciationYears: 5,
    launchYear: 1,
    launchMonth: 1,
    discontinueYear: 10,
    discontinueMonth: 12,
    multiYearPlan: { 1: { targetMultiplierOverride: 4.0, channelMix: {}, channelMSRP: {} } },
  } as ProductInfo;

  return {
    ...base,
    config: { ...KBEAUTY_DEFAULT_STATE.config, channels: [CHANNEL], targetMultiplier: undefined, shelfPathByProduct },
    products: [product],
    labor: [],
    expenses: [],
  } as unknown as SimulationState;
}

describe('[Ref: biz_logic.Section_9.2 injection] shelf factor via config', () => {
  it('scales Year-1 revenue by the bound factor (0.9 ⇒ ×0.9)', async () => {
    const rows = await simulate(stateWith({ 'inj-a': [0.9, 1, 1, 1, 1] }));
    const y1 = rows.filter((r) => r.year === 1);
    const revenue = y1.reduce((s, r) => s + r.revenue, 0);
    // Oracle worksheet baseline is 33,600 at factor 1.
    expect(revenue).toBeCloseTo(33_600 * 0.9, 2);
  });

  it('factor beyond year coverage is a no-op (byte-identical to unbound)', async () => {
    const unbound = await simulate(stateWith(undefined));
    const coveredLater = await simulate(stateWith({ 'inj-a': [1, 1, 1, 1, 0.9] }));
    const revOf = (rows: Awaited<ReturnType<typeof simulate>>) =>
      rows.filter((r) => r.year === 1).reduce((s, r) => s + r.revenue, 0);
    expect(revOf(unbound)).toBeCloseTo(revOf(coveredLater), 6);
  });
});
