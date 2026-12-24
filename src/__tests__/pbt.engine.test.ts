/**
 * PBT harness — fast-check with a pinned seed for deterministic CI
 * (FC_SEED overrides; default seed documented here: 20260825).
 * Properties over the pure engine core only (no I/O — PBT-appropriate).
 */
import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { fAdd, fMul, fSub } from '../lib/engine/precision';
import { isChannelMixValid } from '../lib/schemas';
import { REBATE_STACK_CAP, stackWholesale, type WholesaleConfig } from '../lib/engine/trade-terms';
import { formatNumber } from '../lib/ai/ledger';

// Deterministic CI runs (seed pinned per best practice)
const SEED = Number(process.env.FC_SEED ?? 20260825);
fc.configureGlobal({ seed: SEED, numRuns: 200 });

/** Clean decimal amounts: integer cents mapped to [0, 1e6]. */
const money = fc.integer({ min: 0, max: 100_000_000 }).map((n) => n / 100);

describe('[PBT] mathjs precision wrappers', () => {
  it('fAdd is commutative and associative on clean decimals', async () => {
    await fc.assert(
      fc.property(money, money, money, (a, b, c) => {
        const ab = fAdd(a, b);
        expect(String(fAdd(ab, c))).toBe(String(fAdd(c, ab)));
        // associativity via exact string equality (decimal arithmetic)
        const left = fAdd(fAdd(a, b), c);
        const right = fAdd(a, fAdd(b, c));
        expect(String(left)).toBe(String(right));
      }),
    );
  });

  it('fMul is commutative', async () => {
    await fc.assert(
      fc.property(money, money, (a, b) => {
        expect(String(fMul(a, b))).toBe(String(fMul(b, a)));
      }),
    );
  });

  it('fSub(a, a) is exactly zero', async () => {
    await fc.assert(
      fc.property(money, (a) => {
        expect(String(fSub(a, a))).toBe('0');
      }),
    );
  });
});

describe('[PBT] GUA-03 channel mix normalization', () => {
  it('any positive weight vector normalizes to a valid mix list', async () => {
    const weights = fc.array(fc.integer({ min: 1, max: 10_000 }), { minLength: 1, maxLength: 6 });
    await fc.assert(
      fc.property(weights, (w) => {
        const sum = w.reduce((s, x) => s + x, 0);
        const mix = w.map((x) => ({ mixRatio: x / sum }));
        expect(isChannelMixValid(mix)).toBe(true);
      }),
    );
  });
});

describe('[PBT] wholesale stack cap (GUA-PW2)', () => {
  const arbPct = fc.integer({ min: 0, max: 45 }).map((n) => n / 100);
  const cfgArb = arbPct.map(
    (pct): WholesaleConfig => ({ kind: 'revenue_rebate', minRevenueYTD: 0, pct }),
  );

  it('stacked rebate never exceeds the 40% cap regardless of policy count', async () => {
    await fc.assert(
      fc.property(fc.array(cfgArb, { maxLength: 8 }), fc.integer({ min: 1, max: 60 }), (cfgs, month) => {
        const r = stackWholesale(cfgs, { month, monthlyQty: 0, ytdRevenue: 0 });
        return r.totalRebate <= REBATE_STACK_CAP + 1e-9;
      }),
    );
  });
});

describe('[PBT] ledger number formatting', () => {
  it('formatNumber is idempotent on scaled decimals', async () => {
    const scaled = fc.integer({ min: -100_000_000, max: 100_000_000 }).map((n) => n / 100);
    await fc.assert(
      fc.property(scaled, (x) => {
        const once = formatNumber(x);
        expect(formatNumber(Number(once))).toBe(once);
      }),
    );
  });
});
