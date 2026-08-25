/**
 * PRICING track harness — [Ref: biz_logic.Section_9.1]
 * Trade-terms stack, caps and floors.
 */
import { describe, it, expect } from 'vitest';
import {
  REBATE_STACK_CAP,
  netSupplyPrice,
  stackWholesale,
  wholesaleRate,
  type MonthContext,
  type WholesaleConfig,
} from '../lib/engine/trade-terms';

const ctx = (over: Partial<MonthContext> = {}): MonthContext => ({
  month: 1,
  monthlyQty: 0,
  ytdRevenue: 0,
  ...over,
});

describe('[Ref: biz_logic.Section_9.1] trade-terms rates & stacking', () => {
  const tiers: WholesaleConfig = {
    kind: 'quantity_tier',
    tiers: [
      { minQty: 1000, pct: 0.05 },
      { minQty: 500, pct: 0.03 },
    ],
  };

  it('quantity_tier: highest crossed tier wins', () => {
    expect(wholesaleRate(tiers, ctx({ monthlyQty: 800 }))).toBeCloseTo(0.03, 8);
    expect(wholesaleRate(tiers, ctx({ monthlyQty: 1200 }))).toBeCloseTo(0.05, 8);
    expect(wholesaleRate(tiers, ctx({ monthlyQty: 100 }))).toBe(0);
  });

  it('revenue_rebate fires on YTD threshold', () => {
    const rr: WholesaleConfig = { kind: 'revenue_rebate', minRevenueYTD: 50_000, pct: 0.02 };
    expect(wholesaleRate(rr, ctx({ ytdRevenue: 49_999 }))).toBe(0);
    expect(wholesaleRate(rr, ctx({ ytdRevenue: 50_000 }))).toBeCloseTo(0.02, 8);
  });

  it('promotion_allowance applies only in listed months', () => {
    const pa: WholesaleConfig = { kind: 'promotion_allowance', pct: 0.07, months: [3, 4] };
    expect(wholesaleRate(pa, ctx({ month: 3 }))).toBeCloseTo(0.07, 8);
    expect(wholesaleRate(pa, ctx({ month: 5 }))).toBe(0);
  });

  it('stacks policies with the 40% hard cap (GUA-PW2)', () => {
    const a: WholesaleConfig = { kind: 'revenue_rebate', minRevenueYTD: 1, pct: 0.25 };
    const b: WholesaleConfig = { kind: 'revenue_rebate', minRevenueYTD: 1, pct: 0.25 };
    const r = stackWholesale([a, b], ctx({ ytdRevenue: 100 }));
    expect(r.rawSum).toBeCloseTo(0.5, 8);
    expect(r.capped).toBe(true);
    expect(r.totalRebate).toBeCloseTo(REBATE_STACK_CAP, 8);
  });

  it('GUA-PW1 clamps net supply at unit cost', () => {
    const r = netSupplyPrice(10, 0.4, 8);
    expect(r.price).toBeCloseTo(8, 8);
    expect(r.clamped).toBe(true);
    const ok = netSupplyPrice(10, 0.2, 8);
    expect(ok.price).toBeCloseTo(8, 8);
    expect(ok.clamped).toBe(false);
  });
});
