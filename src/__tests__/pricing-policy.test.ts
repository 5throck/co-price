/**
 * Two-Layer Pricing Policy Engine harness — [Ref: biz_logic.Section_9]
 */
import { describe, it, expect } from 'vitest';
import {
  REBATE_STACK_CAP,
  avgPath,
  consumerMultiplierPath,
  netSupplyPrice,
  scopeCoversChannel,
  scopeCoversTradeLine,
  stackWholesale,
  wholesaleRate,
  type ConsumerConfig,
  type MonthContext,
  type WholesaleConfig,
} from '../lib/engine/pricing-policy';

const ctx = (over: Partial<MonthContext> = {}): MonthContext => ({
  month: 1,
  monthlyQty: 0,
  ytdRevenue: 0,
  ...over,
});

// ── [Ref: biz_logic.Section_9] Scope selectors ──────────────────────────────
describe('[Ref: biz_logic.Section_9] scope resolution', () => {
  it('all covers every channel and trade line', () => {
    const s = { all: true };
    expect(scopeCoversChannel(s, 'd2c')).toBe(true);
    expect(scopeCoversTradeLine(s, 'tl-9')).toBe(true);
  });
  it('channelIds / tradeLineIds restrict coverage', () => {
    const s = { channelIds: ['dept'] };
    expect(scopeCoversChannel(s, 'dept')).toBe(true);
    expect(scopeCoversChannel(s, 'd2c')).toBe(false);
    const t = { tradeLineIds: ['tl-1'] };
    expect(scopeCoversTradeLine(t, 'tl-1')).toBe(true);
    expect(scopeCoversTradeLine(t, 'tl-2')).toBe(false);
  });
});

// ── [Ref: biz_logic.Section_9.1] Wholesale layer ────────────────────────────
describe('[Ref: biz_logic.Section_9.1] wholesale rates & stacking', () => {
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

// ── [Ref: biz_logic.Section_9.2] Consumer layer ─────────────────────────────
describe('[Ref: biz_logic.Section_9.2] consumer multiplier paths', () => {
  it('edlp holds the base multiplier flat', () => {
    const cfg: ConsumerConfig = { kind: 'edlp' };
    const path = consumerMultiplierPath(4.0, cfg, 6);
    expect(path).toEqual(Array(6).fill(4.0));
  });

  it('high_low dips only inside windows; overlaps take the deepest discount', () => {
    const cfg: ConsumerConfig = {
      kind: 'high_low',
      windows: [
        { months: [2], depthPct: 0.2 },
        { months: [2, 5], depthPct: 0.3 },
      ],
    };
    const path = consumerMultiplierPath(4.0, cfg, 6);
    expect(path[0]).toBeCloseTo(4.0, 8); // month 1 regular
    expect(path[1]).toBeCloseTo(4.0 * 0.7, 8); // month 2 deepest (.30)
    expect(path[4]).toBeCloseTo(4.0 * 0.7, 8); // month 5
    expect(path[2]).toBeCloseTo(4.0, 8); // month 3 regular
  });

  it('markdown compounds lifecycle step-downs from their start months', () => {
    const cfg: ConsumerConfig = {
      kind: 'markdown',
      steps: [
        { fromMonth: 7, dropPct: 0.2 },
        { fromMonth: 3, dropPct: 0.1 },
      ],
    };
    const path = consumerMultiplierPath(4.0, cfg, 8);
    expect(path[1]).toBeCloseTo(4.0, 8); // before first step
    expect(path[2]).toBeCloseTo(4.0 * 0.9, 8); // step @3
    expect(path[6]).toBeCloseTo(4.0 * 0.9 * 0.8, 8); // both steps @7
    expect(avgPath(path)).toBeLessThan(4.0);
  });

  it('dynamic rules compound monthly and clamp to the floor/ceil band', () => {
    const cfg: ConsumerConfig = {
      kind: 'dynamic',
      rules: [{ trigger: 'demand_index', op: '>', threshold: 1, adjustPct: 0.05 }],
    };
    // demand hot for the whole horizon → geometric climb capped at ceil
    const path = consumerMultiplierPath(4.0, cfg, 8, () => ({ demand_index: 1.2 }));
    expect(path[0]).toBeCloseTo(4.0 * 1.05, 8);
    expect(path[1]).toBeCloseTo(4.0 * 1.05 * 1.05, 8);
    const ceil = 4.0 * 1.3;
    expect(Math.max(...path)).toBeCloseTo(ceil, 8);

    // neutral triggers ⇒ flat baseline
    const flat = consumerMultiplierPath(4.0, cfg, 4, () => ({ demand_index: 0.9 }));
    expect(flat).toEqual(Array(4).fill(4.0));
  });

  it('dynamic without trigger provider stays neutral', () => {
    const cfg: ConsumerConfig = { kind: 'dynamic', rules: [] };
    expect(consumerMultiplierPath(4.0, cfg, 3)).toEqual(Array(3).fill(4.0));
  });
});
