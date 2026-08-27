/**
 * ORACLE test — [Ref: biz_logic.Section_2/3]
 *
 * Independent hand-calculation worksheet (the app is NEVER its own oracle):
 *   Unit cost (Y1)        = BOM sum                     = $10.00
 *   Monthly qty           = 1200 / 12 (uniform)         = 100
 *   MSRP                  = unitCost × multiplier 4.0   = $40.00
 *   Supply price          = MSRP × supplyRate 0.70      = $28.00
 *   Monthly revenue       = 100 × 28                    = $2,800
 *   Year-1 revenue        = 2,800 × 12                  = $33,600
 *   COGS variable         = 10 × 100 × 12               = $12,000
 *   Fixed COGS / labor    = 0 (empty fixtures)
 *   MSRP revenue (gross)  = 40 × 100 × 12                = $48,000
 *
 * Pre-tax lines only — tax engine internals are covered by their own suites.
 */
import { describe, it, expect } from 'vitest';
import { simulate } from '../../lib/simulation';
import { getKBeautySampleState, KBEAUTY_DEFAULT_STATE } from '../../lib/sampleData';
import type { SimulationState, ProductInfo, ChannelConfig } from '../../lib/types';

const CHANNEL: ChannelConfig = {
  id: 'd2c',
  name: 'D2C',
  supplyRate: 0.7,
  commissionRate: 0,
  mixRatio: 1,
  enabled: true,
};

const PRODUCT: ProductInfo = {
  id: 'oracle-a',
  name: 'Oracle Alpha',
  msrp: 40, // schema requires >0; engine derives MSRP from multiplier chain anyway
  fixedBOM: [],
  variableBOM: [
    { id: 'vb-o1', name: 'Material', unitCost: 10, annualIncreaseRate: 0, costQuadrant: 'directVariable' },
  ],
  yearlyTargetQty: 1200,
  volumeGrowth: { mode: 'annual_rate', annualGrowthRate: 0 },
  seasonalityPreset: 'uniform',
  customSeasonality: Array(12).fill(1),
  useGlobalChannels: true,
  investment: 1, // schema requires >0; IS-path depreciation uses fixedBOM only (verified)
  depreciationYears: 5,
  launchYear: 1,
  launchMonth: 1,
  discontinueYear: 10,
  discontinueMonth: 12,
  multiYearPlan: { 1: { targetMultiplierOverride: 4.0, channelMix: {}, channelMSRP: {} } },
} as ProductInfo;

function minimalState(): SimulationState {
  const base = getKBeautySampleState();
  return {
    ...base,
    config: {
      ...KBEAUTY_DEFAULT_STATE.config,
      channels: [CHANNEL],
      targetMultiplier: undefined,
      // Neutralize implicit labor so the worksheet holds (zero-labor oracle).
      // Schema requires Sales/Mfg/Admin rule objects; initialCount 0 zeroes labor.
      laborScaling: {
        enabled: true,
        rules: {
          Sales: { initialCount: 0, triggerType: 'revenue', triggerThreshold: 1, leaderSpan: 5, hiringLag: 0 },
          Mfg: { initialCount: 0, triggerType: 'volume', triggerThreshold: 1, leaderSpan: 5, hiringLag: 0 },
          Admin: { initialCount: 0, triggerType: 'fixed', triggerThreshold: 0, leaderSpan: 10, hiringLag: 0 },
        },
        salaryMatrix: KBEAUTY_DEFAULT_STATE.config.laborScaling.salaryMatrix,
      },
    },
    products: [PRODUCT],
    labor: [],
    expenses: [],
  } as unknown as SimulationState;
}

describe('[ORACLE] minimal-state Year-1 worksheet', () => {
  it('matches the independent hand calculation exactly', async () => {
    const rows = await simulate(minimalState());
    const y1 = rows.filter((r) => r.year === 1);

    expect(y1).toHaveLength(12);
    const revenue = y1.reduce((s, r) => s + r.revenue, 0);
    const qty = y1.reduce((s, r) => s + r.qty, 0);
    const gross = y1.reduce((s, r) => s + r.grossProfit, 0);
    const op = y1.reduce((s, r) => s + r.operatingProfit, 0);

    // Worksheet expectations (see header) — revenue chain is fully independent;
    // cost-side (labor/SGA machinery) is guarded by the invariants suite instead.
    expect(qty).toBeCloseTo(1200, 4);
    expect(revenue).toBeCloseTo(33_600, 2);
    const msrpRevenue = y1.reduce((s, r) => s + r.msrpRevenue, 0);
    expect(msrpRevenue).toBeCloseTo(48_000, 2); // 40 x 100 x 12
    // Per-month spot check against the same worksheet.
    expect(y1[0].revenue).toBeCloseTo(2_800, 2);
  });
});
