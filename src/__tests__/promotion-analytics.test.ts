/**
 * Promotion analytics harness — [Ref: biz_logic.Section_11]
 */
import { describe, it, expect } from 'vitest';
import { evaluatePromotionEvent } from '../lib/engine/promotion-analytics';

const BASE = 12_000; // monthly baseline revenue

function paths(windowInc: number[], postDeficitPerMonth = 0, windowLen = 3) {
  const baselinePath = Array.from({ length: windowLen + 8 }, (_, i) => BASE);
  const promoPath = baselinePath.map((v, i) => {
    if (i < windowLen) return v + (windowInc[i] ?? 0);
    return Math.max(0, v - postDeficitPerMonth);
  });
  return { baselinePath, promoPath };
}

describe('[Ref: biz_logic.Section_11.1–11.2] incremental & dip correction', () => {
  it('computes window increment and lift % against the counterfactual', () => {
    const { baselinePath, promoPath } = paths([400, 400, 200]);
    const r = evaluatePromotionEvent({
      baselinePath,
      promoPath,
      windowMonths: [1, 2, 3],
      contributionRate: 0.35,
      spendByMonth: { 1: 300, 2: 300 },
    });
    expect(r.window.incrementalRevenue).toBeCloseTo(1000, 6);
    expect(r.window.liftPct).toBeCloseTo((1000 / (BASE * 3)) * 100, 4);
    expect(r.spendTotal).toBe(600);
    // no post deficit in fixture
    expect(r.post?.deficit).toBe(0);
    expect(r.netIncrementalRevenue).toBeCloseTo(1000, 6);
  });

  it('nets the post-promo dip over the default 8-week (≈2-month) window', () => {
    const { baselinePath, promoPath } = paths([500, 500, 500], 60); // 120 total dip over 2 post months
    const r = evaluatePromotionEvent({
      baselinePath,
      promoPath,
      windowMonths: [1, 2, 3],
      contributionRate: 0.4,
      spendByMonth: { 1: 400 },
    });
    expect(r.post).not.toBeNull();
    expect(r.post!.months).toBe(2);
    expect(r.post!.deficit).toBeCloseTo(120, 6);
    expect(r.netIncrementalRevenue).toBeCloseTo(1500 - 120, 6);
    expect(r.classification).toBe('true_incremental'); // 120/1500 = 8% < 20%
  });

  it('returns insufficient_data on zero baseline', () => {
    const r = evaluatePromotionEvent({
      baselinePath: [],
      promoPath: [],
      windowMonths: [1],
      contributionRate: 0.4,
    });
    expect(r.classification).toBe('insufficient_data');
    expect(r.grossROI).toBeNull();
  });
});

// ── [Ref: biz_logic.Section_11.3] brand-level correction ────────────────────
describe('[Ref: biz_logic.Section_11.3] cannibalization correction', () => {
  it('subtracts sibling losses from brand-level increment', () => {
    const { baselinePath, promoPath } = paths([600, 600, 300]); // inc 1500
    const r = evaluatePromotionEvent({
      baselinePath,
      promoPath,
      windowMonths: [1, 2, 3],
      contributionRate: 0.4,
      spendByMonth: { 1: 500 },
      siblingDeltaRevenue: -900, // siblings lost 900 → brand net 600
      postWindowMonths: 0,
    });
    expect(r.post).toBeNull(); // zero-length post window honored
    expect(r.netIncrementalRevenue).toBeCloseTo(1500 - 900, 6);
    expect(r.classification).toBe('true_incremental');
  });
});

// ── [Ref: biz_logic.Section_11.4] ROI / ROMI ────────────────────────────────
describe('[Ref: biz_logic.Section_11.4] ROI & ROMI with hurdle context', () => {
  it('gross ROI uses window increment × contribution rate over actual spend', () => {
    const { baselinePath, promoPath } = paths([400, 400, 200]); // inc 1000
    const r = evaluatePromotionEvent({
      baselinePath,
      promoPath,
      windowMonths: [1, 2, 3],
      contributionRate: 0.35,
      spendByMonth: { 1: 250, 2: 250 }, // 500
      postWindowMonths: 0,
    });
    expect(r.grossROI).not.toBeNull();
    expect(r.grossROI!).toBeCloseTo((1000 * 0.35) / 500, 6); // 0.7
    expect(r.romi).not.toBeNull();
    expect(r.romi!).toBeCloseTo(-0.3, 6);
  });

  it('flags suspiciously high net ROI (> 2.5 ⇒ PROMO-TOO-GOOD re-audit)', () => {
    const { baselinePath, promoPath } = paths([400, 400, 200], 0, 3);
    const r = evaluatePromotionEvent({
      baselinePath,
      promoPath,
      windowMonths: [1, 2, 3],
      contributionRate: 0.9,
      spendByMonth: { 1: 100 },
      postWindowMonths: 0,
    });
    // grossROI = 1000×0.9/100 = 9.0 > 2.5 after zero dip ⇒ warn
    expect(r.findings.some((f) => f.code === 'PROMO-TOO-GOOD')).toBe(true);
  });
});

// ── [Ref: biz_logic.Section_11.5] classification ────────────────────────────
describe('[Ref: biz_logic.Section_11.5] outcome classification', () => {
  it('classifies forward buying when sell-in spikes without sell-out', () => {
    const { baselinePath, promoPath } = paths([900, 900, 900], 700, 3);
    const r = evaluatePromotionEvent({
      baselinePath,
      promoPath,
      windowMonths: [1, 2, 3],
      contributionRate: 0.4,
      sellInSpikeWithoutSellOut: true,
    });
    expect(r.classification).toBe('forward_buying_suspected');
    expect(r.findings.some((f) => f.code === 'PROMO-FORWARD-BUYING')).toBe(true);
  });

  it('keeps true_incremental when the post window holds steady', () => {
    const { baselinePath, promoPath } = paths([400, 400, 200], 0, 3);
    const r = evaluatePromotionEvent({
      baselinePath,
      promoPath,
      windowMonths: [1, 2, 3],
      contributionRate: 0.5,
      spendByMonth: { 1: 400 }, // ROI = 1.25 ≤ 2.5 hurdle band ⇒ no re-audit warn
    });
    expect(r.classification).toBe('true_incremental');
    expect(r.findings.some((f) => f.code === 'PROMO-TOO-GOOD')).toBe(false);
  });
});
