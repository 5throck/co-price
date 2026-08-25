/**
 * Scenario snapshot comparison — yearly margin/revenue/volume tri-view (Phase 3-C).
 * Pure aggregation over engine outputs; spec: biz_logic §6.5.
 */
import type { MonthlyData } from '../types';

export interface TriViewCell {
  revenue: number;
  operatingProfit: number;
  qty: number;
  opMarginPct: number;
}

export interface TriViewYear {
  year: number;
  a: TriViewCell;
  b: TriViewCell;
  deltaRevenuePct: number | null;
  deltaOpPct: number | null;
}

function aggregateYear(rows: MonthlyData[], year: number): TriViewCell {
  let revenue = 0;
  let op = 0;
  let qty = 0;
  for (const r of rows) {
    if (r.year !== year) continue;
    revenue += r.revenue;
    op += r.operatingProfit;
    qty += r.qty;
  }
  return {
    revenue,
    operatingProfit: op,
    qty,
    opMarginPct: revenue !== 0 ? (op / revenue) * 100 : 0,
  };
}

export function buildYearlyTriView(
  a: MonthlyData[],
  b: MonthlyData[],
  opts: { maxYears?: number } = {},
): TriViewYear[] {
  const years = new Set<number>();
  for (const r of [...a, ...b]) years.add(r.year);
  const sorted = [...years].sort((x, y) => x - y).slice(0, opts.maxYears ?? 10);

  return sorted.map((year) => {
    const cellA = aggregateYear(a, year);
    const cellB = aggregateYear(b, year);
    const deltaRevenuePct =
      cellA.revenue !== 0 ? ((cellB.revenue - cellA.revenue) / Math.abs(cellA.revenue)) * 100 : null;
    const deltaOpPct =
      cellA.operatingProfit !== 0
        ? ((cellB.operatingProfit - cellA.operatingProfit) / Math.abs(cellA.operatingProfit)) * 100
        : null;
    return { year, a: cellA, b: cellB, deltaRevenuePct, deltaOpPct };
  });
}
