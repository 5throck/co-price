/**
 * Two-Layer Pricing Policy Engine — [Ref: biz_logic.Section_9]
 * Layer 1 Wholesale (B2B): discount/rebate stack against the supply-price path.
 * Layer 2 Consumer (B2C): monthly shelf-multiplier paths per strategy kind.
 * Pure, deterministic (ADR-0004); analysis rides the snapshot tri-view.
 */
import { z } from 'zod';
import { fAdd, fDiv, fMul, fSub } from './precision';

// ── Scope ───────────────────────────────────────────────────────────────────
export const scopeSchema = z.object({
  all: z.boolean().optional(),
  channelIds: z.array(z.string()).optional(),
  tradeLineIds: z.array(z.string()).optional(),
});
export type PolicyScope = z.infer<typeof scopeSchema>;

export function scopeCoversChannel(scope: PolicyScope, channelId: string): boolean {
  if (scope.all) return true;
  return Array.isArray(scope.channelIds) ? scope.channelIds.includes(channelId) : false;
}

export function scopeCoversTradeLine(scope: PolicyScope, tradeLineId: string): boolean {
  if (scope.all) return true;
  return Array.isArray(scope.tradeLineIds) ? scope.tradeLineIds.includes(tradeLineId) : false;
}

// ── Layer 1 · Wholesale ─────────────────────────────────────────────────────
export const WHOLESALE_KINDS = ['quantity_tier', 'revenue_rebate', 'promotion_allowance'] as const;
export type WholesaleKind = (typeof WHOLESALE_KINDS)[number];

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

/** Hard cap on the summed wholesale stack — GUA-PW2. */
export const REBATE_STACK_CAP = 0.4;

export interface MonthContext {
  month: number; // global month index, 1-based
  monthlyQty: number;
  ytdRevenue: number;
}

/** Rebate rate a single wholesale policy yields in the given month context. */
export function wholesaleRate(config: WholesaleConfig, ctx: MonthContext): number {
  switch (config.kind) {
    case 'quantity_tier': {
      let r = 0;
      // Highest crossed tier wins (tiers may be unsorted).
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

/** Sum of active wholesale rates with the §9.1 hard cap. */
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

// ── Layer 2 · Consumer ──────────────────────────────────────────────────────
export const CONSUMER_KINDS = ['edlp', 'high_low', 'markdown', 'dynamic'] as const;
export type ConsumerKind = (typeof CONSUMER_KINDS)[number];

export const consumerParamsSchema = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('edlp') }),
  z.object({
    kind: z.literal('high_low'),
    windows: z
      .array(z.object({ months: z.array(z.number().int().min(1)).min(1), depthPct: z.number().min(0).max(1) }))
      .min(1),
  }),
  z.object({
    kind: z.literal('markdown'),
    steps: z
      .array(z.object({ fromMonth: z.number().int().min(1), dropPct: z.number().min(0).max(1) }))
      .min(1),
  }),
  z.object({
    kind: z.literal('dynamic'),
    rules: z
      .array(
        z.object({
          trigger: z.enum(['demand_index', 'inventory_weeks', 'competitor_gap']),
          op: z.enum(['>', '<']),
          threshold: z.number(),
          adjustPct: z.number(),
        }),
      )
      .default([]),
    floorPct: z.number().default(0.7),
    ceilPct: z.number().default(1.3),
  }),
]);
export type ConsumerConfig = z.input<typeof consumerParamsSchema>;

export interface DynamicTriggerValues {
  /** realized qty vs target (≥1 ⇒ hot demand); keys mirror the spec's snake_case triggers */
  demand_index?: number;
  inventory_weeks?: number;
  competitor_gap?: number;
}

const DEFAULT_DYNAMIC_FLOOR = 0.7;
const DEFAULT_DYNAMIC_CEIL = 1.3;

function dynamicAdjust(
  cfg: Extract<ConsumerConfig, { kind: 'dynamic' }>,
  tv: DynamicTriggerValues | undefined,
): number {
  if (!tv) return 0;
  let adj = 0;
  for (const rule of cfg.rules ?? []) {
    const v = tv[rule.trigger];
    if (v === undefined) continue;
    if ((rule.op === '>' && v > rule.threshold) || (rule.op === '<' && v < rule.threshold)) {
      adj += rule.adjustPct;
    }
  }
  return adj;
}

/**
 * Monthly shelf-multiplier path (global months 1..horizon), §9.2 table.
 * `triggerAt` supplies dynamic-rule inputs; omitted ⇒ neutral month (no adjustment).
 */
export function consumerMultiplierPath(
  baseMultiplier: number,
  cfg: ConsumerConfig,
  horizonMonths: number,
  triggerAt?: (month: number) => DynamicTriggerValues,
): number[] {
  const out: number[] = new Array(horizonMonths);
  switch (cfg.kind) {
    case 'edlp': {
      for (let m = 1; m <= horizonMonths; m++) out[m - 1] = baseMultiplier;
      break;
    }
    case 'high_low': {
      for (let m = 1; m <= horizonMonths; m++) {
        // Overlapping windows take the deepest discount.
        let depth = 0;
        for (const w of cfg.windows) if (w.months.includes(m)) depth = Math.max(depth, w.depthPct);
        out[m - 1] = baseMultiplier * (1 - depth);
      }
      break;
    }
    case 'markdown': {
      const steps = [...cfg.steps].sort((a, b) => a.fromMonth - b.fromMonth);
      for (let m = 1; m <= horizonMonths; m++) {
        let factor = 1;
        for (const s of steps) if (m >= s.fromMonth) factor *= 1 - s.dropPct;
        out[m - 1] = baseMultiplier * factor;
      }
      break;
    }
    case 'dynamic': {
      const floorPct = cfg.floorPct ?? DEFAULT_DYNAMIC_FLOOR;
      const ceilPct = cfg.ceilPct ?? DEFAULT_DYNAMIC_CEIL;
      const floor = baseMultiplier * floorPct;
      const ceil = baseMultiplier * ceilPct;
      let prev = baseMultiplier;
      for (let m = 1; m <= horizonMonths; m++) {
        const next = Math.min(ceil, Math.max(floor, prev * (1 + dynamicAdjust(cfg, triggerAt?.(m)))));
        out[m - 1] = next;
        prev = next;
      }
      break;
    }
  }
  return out;
}

/** KPI helper — average selling multiplier over the horizon. */
export function avgPath(path: number[]): number {
  if (path.length === 0) return 0;
  return path.reduce((s, v) => s + v, 0) / path.length;
}
