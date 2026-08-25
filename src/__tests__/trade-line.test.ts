/**
 * Trade-line economics harness — [Ref: biz_logic.Section_10]
 */
import { describe, it, expect } from 'vitest';
import {
  computePartnerPnl,
  scoreTradeLines,
  DEFAULT_WEIGHTS,
  type TradeLineMetrics,
} from '../lib/engine/partner-pnl';
import {
  buildExportQuote,
  buildExportQuotes,
} from '../lib/engine/export-pricing';

// ── [Ref: biz_logic.Section_10.1] Partner P&L ───────────────────────────────
describe('[Ref: biz_logic.Section_10.1] partner P&L', () => {
  it('computes portfolio gross margin and profit with opex ratio', () => {
    const r = computePartnerPnl({
      items: [
        { netSupply: 70, shelf: 100, qty: 10 }, // GM 300
        { netSupply: 50, shelf: 80, qty: 5 }, // GM 150
      ],
      opexRatio: 0.15,
    });
    expect(r.shelfRevenue).toBeCloseTo(100 * 10 + 80 * 5, 6); // 1400
    expect(r.purchaseCost).toBeCloseTo(950, 6);
    expect(r.grossMargin).toBeCloseTo(450, 6);
    expect(r.opex).toBeCloseTo(210, 6);
    expect(r.profit).toBeCloseTo(240, 6);
    expect(r.marginOnShelfPct).toBeCloseTo((240 / 1400) * 100, 6);
  });

  it('captures the portfolio effect — loss-leader offset by profitable mix', () => {
    const single = computePartnerPnl({ items: [{ netSupply: 90, shelf: 100, qty: 10 }], opexRatio: 0.2 });
    expect(single.profit).toBeCloseTo(-100, 6); // this product alone loses money

    const withMix = computePartnerPnl({
      items: [
        { netSupply: 90, shelf: 100, qty: 10 },
        { netSupply: 40, shelf: 120, qty: 8 },
      ],
      opexRatio: 0.2,
    });
    expect(withMix.profit).toBeGreaterThan(0); // profitable mix partner rescues the line
  });

  it('handles zero revenue without NaN', () => {
    const r = computePartnerPnl({ items: [], opexRatio: 0.15 });
    expect(r.marginOnShelfPct).toBe(0);
    expect(r.profit).toBe(0);
  });
});

// ── [Ref: biz_logic.Section_10.2] Scorecard ─────────────────────────────────
describe('[Ref: biz_logic.Section_10.2] trade-line scorecard', () => {
  const lines: TradeLineMetrics[] = [
    { tradeLineId: 't1', name: 'Alpha Mart', revenue: 500_000, opContribution: 60_000, volume: 20_000, tenureMonths: 24, promoMonths: 6 },
    { tradeLineId: 't2', name: 'Beta Wholesale', revenue: 250_000, opContribution: 30_000, volume: 12_000, tenureMonths: 12, promoMonths: 3 },
    { tradeLineId: 't3', name: 'Gamma Corner', revenue: 50_000, opContribution: 5_000, volume: 1_000, tenureMonths: 3, promoMonths: 0 },
    // Engineered for the B band: .15+.05+.135+.15+.15 = 0.62 → 62
    { tradeLineId: 't4', name: 'Delta Trade', revenue: 250_000, opContribution: 12_000, volume: 16_000, tenureMonths: 24, promoMonths: 12 },
  ];

  it('max-normalizes components and grades A/B/C with default weights', () => {
    const rows = scoreTradeLines(lines);
    // Alpha: max on rev/op/vol + full tenure ⇒ .30+.25+.15+.15 + promo .5×.15 = 92.5
    const alpha = rows.find((r) => r.name === 'Alpha Mart')!;
    expect(alpha.grade).toBe('A');
    expect(alpha.score).toBeCloseTo(92.5, 4);
    // Beta: .15+.125+.09+.075+.0375 = 47.75
    const beta = rows.find((r) => r.name === 'Beta Wholesale')!;
    expect(beta.score).toBeCloseTo(47.75, 4);
    expect(beta.grade).toBe('C');
    const delta = rows.find((r) => r.name === 'Delta Trade')!;
    expect(delta.score).toBeCloseTo(62, 4);
    expect(delta.grade).toBe('B');
    // sorted by score desc
    const scores = rows.map((r) => r.score);
    expect([...scores].sort((a, b) => b - a)).toEqual(scores);
  });

  it('rejects weights that do not sum to 1', () => {
    expect(() =>
      scoreTradeLines(lines, { ...DEFAULT_WEIGHTS, revenue: 0.5 }),
    ).toThrow(/sum to 1/);
  });

  it('zero-revenue lines normalize to zero without NaN', () => {
    const zeros: TradeLineMetrics[] = lines.map((l) => ({ ...l, revenue: 0, opContribution: 0, volume: 0 }));
    const rows = scoreTradeLines(zeros);
    for (const r of rows) {
      expect(Number.isFinite(r.score)).toBe(true);
      expect(r.components.revenue).toBe(0);
    }
  });
});

// ── [Ref: biz_logic.Section_10.3] Dual pricing / Incoterms ──────────────────
describe('[Ref: biz_logic.Section_10.3] domestic–export dual pricing', () => {
  const base = {
    domesticNetSupply: 100,
    unitCost: 60,
    costs: { inlandLoading: 5, freightIntl: 12, insurance: 3 },
    vatRefundRate: 0.07,
    fxRate: 1300,
  };

  it('stacks Incoterm costs EXW ⊂ FOB ⊂ CIF', () => {
    const q = buildExportQuotes(base);
    expect(q[0].priceLocal).toBeCloseTo(100, 6); // EXW
    expect(q[1].priceLocal).toBeCloseTo(105, 6); // FOB +5
    expect(q[2].priceLocal).toBeCloseTo(120, 6); // CIF +15
  });

  it('adds VAT refund on the cost base and quotes USD at FX', () => {
    const q = buildExportQuote({ ...base, incoterm: 'FOB' });
    expect(q.refund).toBeCloseTo(60 * 0.07, 6); // 4.2
    // marginBase = 105 + 4.2 = 109.2 → USD = 109.2 / 1300
    expect(q.priceUSD).toBeCloseTo(109.2 / 1300, 6);
    expect(q.exportMarginPct).toBeCloseTo(((109.2 - 60) / 109.2) * 100, 6);
  });

  it('compares against the domestic margin on the shared cost base', () => {
    const q = buildExportQuote({ ...base, incoterm: 'EXW' });
    expect(q.domesticMarginPct).toBeCloseTo(((100 - 60) / 100) * 100, 6); // 40%
    // export adds refund ⇒ margin must beat domestic
    expect(q.exportMarginPct).toBeGreaterThan(q.domesticMarginPct);
  });

  it('rejects non-positive FX rates', () => {
    expect(() => buildExportQuote({ ...base, incoterm: 'EXW', fxRate: 0 })).toThrow(/fxRate/);
  });
});
