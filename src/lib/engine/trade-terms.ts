/**
 * PRICING track — trade terms stack (거래조건·운영).
 * [Ref: biz_logic.Section_9.1] Conditions attached to transactions: discount
 * stacks, caps, floors and settlement timing.
 */
import { z } from 'zod';
import { fAdd, fMul, fSub } from './precision';

export const WHOLESALE_KINDS = [
  'quantity_tier',
  'revenue_rebate',
  'promotion_allowance',
] as const;
export type WholesaleKind = (typeof WHOLESALE_KINDS)[number];

/** Settlement mode drives the CF-timing leg of the §9.3 waterfall. */
export const SETTLEMENT_MODES = ['on_invoice', 'bill_back'] as const;
export type SettlementMode = (typeof SETTLEMENT_MODES)[number];

export const wholesaleParamsSchema = z.discriminatedUnion('kind', [
  z.object({
    kind: z.literal('quantity_tier'),
    tiers: z.array(z.object({ minQty: z.number().positive(), pct: z.number().min(0).max(1) })).min(1),
  }),
  z.object({
    kind: z.literal('revenue_rebate'),
    minRevenueYTD: z.number().positive(),
    pct: z.number().min(0).max(1),
  }),
  z.object({
    kind: z.literal('promotion_allowance'),
    pct: z.number().min(0).max(1),
    months: z.array(z.number().int().min(1)).min(1),
  }),
]);
export type WholesaleConfig = z.infer<typeof wholesaleParamsSchema>;

/** Hard cap on the summed terms stack — GUA-PW2. */
export const REBATE_STACK_CAP = 0.4;

export interface MonthContext {
  month: number; // global month index, 1-based
  monthlyQty: number;
  ytdRevenue: number;
}

/** Rebate rate a single term yields in the given month context. */
export function wholesaleRate(config: WholesaleConfig, ctx: MonthContext): number {
  switch (config.kind) {
    case 'quantity_tier': {
      let r = 0;
      for (const t of [...config.tiers].sort((a, b) => b.minQty - a.minQty)) {
        if (ctx.monthlyQty >= t.minQty) {
          r = t.pct;
          break;
        }
      }
      return r;
    }
    case 'revenue_rebate':
      return ctx.ytdRevenue >= config.minRevenueYTD ? config.pct : 0;
    case 'promotion_allowance':
      return config.months.includes(ctx.month) ? config.pct : 0;
  }
}

export interface StackResult {
  totalRebate: number; // capped
  rawSum: number;
  capped: boolean; // GUA-PW2 warn when true
}

/** Sum of active term rates with the §9.1 hard cap. */
export function stackWholesale(configs: WholesaleConfig[], ctx: MonthContext): StackResult {
  let rawSum = 0;
  for (const c of configs) rawSum += wholesaleRate(c, ctx);
  const capped = rawSum > REBATE_STACK_CAP;
  return { totalRebate: capped ? REBATE_STACK_CAP : rawSum, rawSum, capped };
}

/** GUA-PW1 margin floor: net supply never drops below unit cost. */
export function netSupplyPrice(
  grossSupply: number,
  totalRebate: number,
  unitCost: number,
): { price: number; clamped: boolean } {
  const discounted = fMul(grossSupply, fSub(1, totalRebate));
  return discounted < unitCost
    ? { price: unitCost, clamped: true }
    : { price: discounted, clamped: false };
}
