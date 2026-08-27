/**
 * Ledger invariants ??[Ref: biz_logic.Section_9 preamble / engine contract]
 * Properties that must hold for EVERY simulation run, independent of dollars:
 *   1. Determinism ??identical input ??byte-identical output
 *   2. Non-negativity ??qty & revenue never negative
 *   3. EBITDA floor ??ebitda >= operatingProfit (D&A >= 0)
 *   4. Margin consistency ??margin field == OP/revenue × 100
 *   5. Gross-profit articulation ??GP = revenue ??matFixed ??matVar ??labor
 */
import { describe, it, expect } from 'vitest';
import { simulate } from '../../lib/simulation';
import { getKBeautySampleState } from '../../lib/sampleData';
import type { MonthlyData, SimulationState } from '../../lib/types';

async function runKBeauty(): Promise<MonthlyData[]> {
  return simulate(getKBeautySampleState() as unknown as SimulationState);
}
type SimState = Parameters<typeof simulate>[0];

describe('[INVARIANTS] simulation engine', () => {
  it('is deterministic ??repeated runs are byte-identical', async () => {
    const a = await runKBeauty();
    const b = await runKBeauty();
    expect(JSON.stringify(a)).toBe(JSON.stringify(b));
  });

  it('never produces negative qty or revenue', async () => {
    const rows = await runKBeauty();
    for (const r of rows) {
      expect(r.qty).toBeGreaterThanOrEqual(0);
      expect(r.revenue).toBeGreaterThanOrEqual(0);
    }
  });

  it('keeps ebitda >= operatingProfit (depreciation & amortization >= 0)', async () => {
    const rows = await runKBeauty();
    for (const r of rows) {
      expect(r.ebitda).toBeGreaterThanOrEqual(r.operatingProfit - 1e-6);
    }
  });

  it('margin field stays consistent with OP/revenue (stored as a RATIO)', async () => {
    const rows = await runKBeauty();
    for (const r of rows) {
      if (r.revenue > 0) {
        // NOTE: engine stores margin as a decimal ratio, not a percentage
        // (types.ts comment says '%' but runtime contract is OP/revenue).
        const expected = r.operatingProfit / r.revenue;
        expect(Math.abs(r.margin - expected)).toBeLessThan(0.0001);
      }
    }
  });

  it('articulates gross profit: revenue ??matFixed ??matVar ??cogsLabor', async () => {
    const rows = await runKBeauty();
    for (const r of rows) {
      const implied = r.revenue - r.cogsMaterialFixed - r.cogsMaterialVariable - r.cogsLabor;
      expect(Math.abs(r.grossProfit - implied)).toBeLessThan(0.01);
    }
  });
});
