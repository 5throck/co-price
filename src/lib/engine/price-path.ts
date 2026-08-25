/**
 * PRICE track — consumer shelf-multiplier paths (가격 수준 경로).
 * [Ref: biz_logic.Section_9.2] What the shelf price IS each month.
 */
import { z } from 'zod';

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
/** Engine boundary accepts the INPUT shape (defaults still optional). */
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

/** Domain-language alias — the PRICE track output is a shelf multiplier path. */
export const buildShelfMultiplierPath = consumerMultiplierPath;

/** KPI helper — average selling multiplier over the horizon. */
export function avgPath(path: number[]): number {
  if (path.length === 0) return 0;
  return path.reduce((s, v) => s + v, 0) / path.length;
}
