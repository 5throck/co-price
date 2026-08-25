/**
 * Snapshot comparison harness — [Ref: biz_logic.Section_6.5]
 */
import { describe, it, expect } from 'vitest';
import { buildYearlyTriView } from '../lib/engine/snapshot-compare';
import type { MonthlyData } from '../lib/types';

function month(year: number, m: number, over: Partial<MonthlyData> = {}): MonthlyData {
  return {
    month: (year - 1) * 12 + m,
    year,
    monthName: 'Jan',
    qty: 0,
    revenue: 0,
    msrpRevenue: 0,
    cogsMaterialFixed: 0,
    cogsMaterialVariable: 0,
    cogsLabor: 0,
    cogsOverhead: 0,
    directVariable: 0,
    directFixed: 0,
    indirectVariable: 0,
    indirectFixed: 0,
    variableCogs: 0,
    fixedCogs: 0,
    sgaLabor: 0,
    sgaFixed: 0,
    sgaVariable: 0,
    sgaChannelCommission: 0,
    totalCost: 0,
    ebitda: 0,
    grossProfit: 0,
    operatingProfit: 0,
    taxExpense: 0,
    netIncome: 0,
    margin: 0,
    grossMargin: 0,
    netMargin: 0,
    ...over,
  } as MonthlyData;
}

describe('[Ref: biz_logic.Section_6.5] buildYearlyTriView', () => {
  it('aggregates additively and recomputes op margin per year', () => {
    const a = [
      month(1, 1, { revenue: 100, operatingProfit: 20, qty: 10 }),
      month(1, 2, { revenue: 100, operatingProfit: 30, qty: 10 }),
      month(2, 1, { revenue: 200, operatingProfit: 50, qty: 20 }),
    ];
    const view = buildYearlyTriView(a, a);
    expect(view).toHaveLength(2);
    expect(view[0].a.revenue).toBe(200);
    expect(view[0].a.operatingProfit).toBe(50);
    expect(view[0].a.qty).toBe(20);
    expect(view[0].a.opMarginPct).toBeCloseTo(25, 6);
    expect(view[0].deltaRevenuePct).toBe(0); // identical scenarios
  });

  it('computes signed deltas against the baseline A', () => {
    const a = [month(1, 1, { revenue: 100, operatingProfit: 40, qty: 10 })];
    const b = [month(1, 1, { revenue: 120, operatingProfit: 30, qty: 12 })];
    const v = buildYearlyTriView(a, b)[0];
    expect(v.deltaRevenuePct).toBeCloseTo(20, 6);
    expect(v.deltaOpPct).toBeCloseTo(-25, 6);
  });

  it('returns null deltas when the baseline cell is zero', () => {
    const a = [month(1, 1, { revenue: 0, operatingProfit: 0, qty: 0 })];
    const b = [month(1, 1, { revenue: 500, operatingProfit: 50, qty: 5 })];
    const v = buildYearlyTriView(a, b)[0];
    expect(v.deltaRevenuePct).toBeNull();
    expect(v.deltaOpPct).toBeNull();
  });

  it('caps years at maxYears', () => {
    const a = Array.from({ length: 7 }, (_, i) => month(i + 1, 1));
    expect(buildYearlyTriView(a, a).length).toBe(7);
    expect(buildYearlyTriView(a, a, { maxYears: 5 }).length).toBe(5);
  });
});
