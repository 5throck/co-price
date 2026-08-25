/**
 * Trade-line economics — [Ref: biz_logic.Section_10]
 * Partner (distributor/retailer) P&L per trade line, weighted A/B/C scorecard,
 * and portfolio aggregation. Pure & deterministic (ADR-0004).
 */
import { fDiv, fMul, fSub } from './precision';

// ── [Ref: biz_logic.Section_10.1] Partner P&L ───────────────────────────────
export interface PartnerLineItem {
  /** our realized net supply price to this trade line */
  netSupply: number;
  /** shelf price the partner sells at (consumer path output) */
  shelf: number;
  qty: number;
}

export interface PartnerPnlInput {
  items: PartnerLineItem[];
  /** partner operating-expense ratio applied to their shelf revenue */
  opexRatio: number; // e.g., 0.15
}

export interface PartnerPnlResult {
  shelfRevenue: number;
  purchaseCost: number;
  grossMargin: number;
  opex: number;
  profit: number;
  marginOnShelfPct: number;
}

export function computePartnerPnl(input: PartnerPnlInput): PartnerPnlResult {
  let shelfRevenue = 0;
  let purchaseCost = 0;
  for (const it of input.items) {
    shelfRevenue += fMul(it.shelf, it.qty);
    purchaseCost += fMul(it.netSupply, it.qty);
  }
  const grossMargin = fSub(shelfRevenue, purchaseCost);
  const opex = fMul(shelfRevenue, input.opexRatio);
  const profit = fSub(grossMargin, opex);
  return {
    shelfRevenue,
    purchaseCost,
    grossMargin,
    opex,
    profit,
    marginOnShelfPct: shelfRevenue !== 0 ? fDiv(profit, shelfRevenue) * 100 : 0,
  };
}

// ── [Ref: biz_logic.Section_10.2] Trade-line scorecard ──────────────────────
export interface ScorecardWeights {
  revenue: number;
  opContribution: number;
  volume: number;
  tenureMonths: number; // weight for tenure/24 normalization
  promoParticipation: number; // weight for promoMonths/12 normalization
}

export const DEFAULT_WEIGHTS: ScorecardWeights = {
  revenue: 0.3,
  opContribution: 0.25,
  volume: 0.15,
  tenureMonths: 0.15,
  promoParticipation: 0.15,
};

export interface TradeLineMetrics {
  tradeLineId: string;
  name: string;
  /** our net-supply revenue over window W */
  revenue: number;
  /** our operating-profit contribution attributable to the line */
  opContribution: number;
  /** units sold over W */
  volume: number;
  /** months since relationship start (capped at 24 in normalization) */
  tenureMonths: number;
  /** months with an active promotion during W (capped at 12) */
  promoMonths: number;
}

export type Grade = 'A' | 'B' | 'C';

export interface ScorecardRow extends Omit<TradeLineMetrics, never> {
  score: number;
  grade: Grade;
  components: Record<keyof ScorecardWeights, number>; // normalized 0..1 contributions
}

function maxOrZero(xs: number[]): number {
  return xs.length === 0 ? 0 : Math.max(...xs);
}

export function scoreTradeLines(
  metrics: TradeLineMetrics[],
  weights: ScorecardWeights = DEFAULT_WEIGHTS,
): ScorecardRow[] {
  const wSum = weights.revenue + weights.opContribution + weights.volume + weights.tenureMonths + weights.promoParticipation;
  if (Math.abs(wSum - 1) > 1e-6) throw new Error('scorecard weights must sum to 1');

  const maxRev = maxOrZero(metrics.map((m) => m.revenue));
  const maxOp = maxOrZero(metrics.map((m) => m.opContribution));
  const maxVol = maxOrZero(metrics.map((m) => m.volume));

  return metrics
    .map((m) => {
      const nRev = maxRev === 0 ? 0 : m.revenue / maxRev;
      const nOp = maxOp === 0 ? 0 : m.opContribution / maxOp;
      const nVol = maxVol === 0 ? 0 : m.volume / maxVol;
      const nTen = Math.min(m.tenureMonths, 24) / 24;
      const nPromo = Math.min(m.promoMonths, 12) / 12;

      const score =
        100 *
        (weights.revenue * nRev +
          weights.opContribution * nOp +
          weights.volume * nVol +
          weights.tenureMonths * nTen +
          weights.promoParticipation * nPromo);

      const grade: Grade = score >= 80 ? 'A' : score >= 60 ? 'B' : 'C';
      return {
        ...m,
        score,
        grade,
        components: { revenue: nRev, opContribution: nOp, volume: nVol, tenureMonths: nTen, promoParticipation: nPromo },
      };
    })
    .sort((x, y) => y.score - x.score);
}
