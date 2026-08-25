/**
 * Pricing research engines harness — [Ref: biz_logic.Section_7 / Section_8]
 */
import { describe, it, expect } from 'vitest';
import {
  analyzeVanWestendorp,
  analyzeGaborGranger,
  type VwThresholds,
} from '../lib/engine/vw-gg';

// ── [Ref: biz_logic.Section_7] Van Westendorp PSM ───────────────────────────
describe('[Ref: biz_logic.Section_7] Van Westendorp PSM', () => {
  // Two-respondent fixture with analytically clean crossings:
  //   grid = [5,15,25,35,45]
  //   PMC  = cross(tooCheap↓, expensive↑): 0.5 → -0.5 between 15..25 ⇒ 20
  //   OPP  = exact grid hit at 25 (bargain 0.5 == expensive 0.5)
  //   IDP  = bargain vs tooExp crossing between 25..35 ⇒ 30
  //   PME  = exact hit at 25 (tooCheap 0 == tooExp 0)
  const R1: VwThresholds = { tooCheap: 5, bargain: 15, expensive: 25, tooExpensive: 35 };
  const R2: VwThresholds = { tooCheap: 15, bargain: 25, expensive: 35, tooExpensive: 45 };

  it('computes PMC/OPP/IDP/PME via interpolated cumulative intersections', () => {
    const r = analyzeVanWestendorp([R1, R2]);
    expect(r.points.pmc).toBeCloseTo(20, 6);
    expect(r.points.opp).toBeCloseTo(25, 6);
    expect(r.points.idp).toBeCloseTo(30, 6);
    expect(r.points.pme).toBeCloseTo(25, 6);
    expect(r.ordered).toBe(true);
  });

  it('flags insufficient sample below n=5', () => {
    const r = analyzeVanWestendorp([R1, R2]);
    expect(r.findings.some((f) => f.code === 'VW-INSUFFICIENT-SAMPLE')).toBe(true);
  });

  it('stays ordered on a well-formed larger sample', () => {
    const rows: VwThresholds[] = [];
    for (let i = 0; i < 6; i++) {
      rows.push({ tooCheap: 8 + i, bargain: 18 + i, expensive: 28 + i * 2, tooExpensive: 38 + i * 2 });
    }
    const r = analyzeVanWestendorp(rows);
    expect(r.sampleSize).toBe(6);
    expect(r.findings.some((f) => f.code === 'VW-INSUFFICIENT-SAMPLE')).toBe(false);
    expect(r.ordered).toBe(true);
    expect(r.points.pmc).toBeLessThanOrEqual(r.points.opp);
    expect(r.points.opp).toBeLessThanOrEqual(r.points.pme);
  });
});

// ── [Ref: biz_logic.Section_8] Gabor-Granger ────────────────────────────────
describe('[Ref: biz_logic.Section_8] Gabor-Granger demand engine', () => {
  // pricePoints 10/20/30/40 with buy-rates .9/.7/.4/.1
  // revenues: 9, 14, 12, 4 → optimum = 20
  // arc elasticity (10→20): dq/q̄ = -0.2/0.8; dp/p̄ = 10/15 ⇒ -0.375
  function fixture() {
    const rows = [] as { pricePoint: number; wouldBuy: boolean }[];
    const spec: [number, number][] = [
      [10, 0.9],
      [20, 0.7],
      [30, 0.4],
      [40, 0.1],
    ];
    for (const [price, rate] of spec) {
      const n = 10;
      const buyers = Math.round(rate * n);
      for (let i = 0; i < n; i++) rows.push({ pricePoint: price, wouldBuy: i < buyers });
    }
    return rows;
  }

  it('builds the demand curve and finds the revenue-maximizing price', () => {
    const r = analyzeGaborGranger(fixture());
    expect(r.curve.map((c) => c.price)).toEqual([10, 20, 30, 40]);
    expect(r.optimalPrice).toBe(20);
    expect(r.maxRevenue).toBeCloseTo(14, 6);
    const at20 = r.curve.find((c) => c.price === 20)!;
    expect(at20.qRate).toBeCloseTo(0.7, 6);
  });

  it('reports midpoint arc elasticity at the optimum', () => {
    const r = analyzeGaborGranger(fixture());
    expect(r.elasticityAtOptimum).not.toBeNull();
    expect(r.elasticityAtOptimum!).toBeCloseTo(-0.375, 4);
  });

  it('returns null elasticity when optimum is the lowest tested price', () => {
    // only decreasing rates: highest revenue at the cheapest point
    const rows = [
      { pricePoint: 10, wouldBuy: true },
      { pricePoint: 10, wouldBuy: true },
      { pricePoint: 20, wouldBuy: false },
      { pricePoint: 20, wouldBuy: false },
    ];
    const r = analyzeGaborGranger(rows);
    expect(r.optimalPrice).toBe(10);
    expect(r.elasticityAtOptimum).toBeNull();
    expect(r.findings.some((f) => f.code === 'GG-ELASTICITY-UNDEFINED')).toBe(true);
  });

  it('handles empty input with GG-NO-DATA', () => {
    const r = analyzeGaborGranger([]);
    expect(r.curve).toHaveLength(0);
    expect(r.optimalPrice).toBeNull();
    expect(r.findings.some((f) => f.code === 'GG-NO-DATA')).toBe(true);
  });
});
