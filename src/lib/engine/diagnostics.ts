/**
 * Benchmark Diagnostics Engine — [Ref: biz_logic.Section_6]
 * Advisory layer comparing simulated pricing posture against industry multiplier
 * benchmarks. Deterministic, ledger-ready output (ADR-0004).
 */
import type { SimulationState, ProductInfo, ChannelConfig } from '../types';
import { calculateAnnualUnitCost, getChannelMSRP, getChannelSupplyPrice, getYearlyQty } from './formulas';
import { INDUSTRY_BENCHMARKS } from '../constants/benchmarks';
import { fAdd, fDiv, fMul, fSub } from './precision';

export interface IndustryRef {
  id: string;
  defaultMultiplier: number;
  lo: number;
  hi: number;
}

export type GapStatus = 'below' | 'in_range' | 'above';

export interface GapScore {
  productId: string;
  productName: string;
  effectiveMultiplier: number;
  defaultMultiplier: number;
  lo: number;
  hi: number;
  status: GapStatus;
  /** percentage distance of M_p from the industry default */
  gapPct: number;
}

export interface WaterfallRow {
  productName: string;
  channelName: string;
  msrp: number;
  supplyPrice: number;
  /** manufacturer's list-price share captured by the channel: 1 - P_S/MSRP */
  takeRate: number;
  /** normalized mix weight used for aggregation */
  weight: number;
}

export interface WaterfallResult {
  productId: string;
  year: number;
  rows: WaterfallRow[];
  /** Σ(P_S·w·Qty) / Σ(MSRP·w·Qty); neutral 1 when denominator is zero */
  realization: number;
}

export interface GBBViolation {
  highCostProduct: string;
  lowCostProduct: string;
  highCostMSRP: number;
  lowCostMSRP: number;
}

export interface FTSCorridor {
  productId: string;
  productName: string;
  floor: number;
  target: number;
  stretch: number;
  withinCorridor: boolean;
}

export interface DiagnosticFinding {
  code: string;
  severity: 'info' | 'warn';
  messageKey?: string;
}

export interface DiagnosticReport {
  industryId: string;
  year: number;
  gaps: GapScore[];
  waterfall: WaterfallResult[];
  gbbViolations: GBBViolation[];
  corridors: FTSCorridor[];
  findings: DiagnosticFinding[];
}

/** Effective multiplier precedence per biz_logic §2.2 / §6 preamble. */
export function getEffectiveMultiplier(product: ProductInfo, state: SimulationState, year: number): number {
  return (
    product.multiYearPlan?.[year]?.targetMultiplierOverride ??
    state.config.targetMultiplier ??
    5.0
  );
}

function activeChannels(product: ProductInfo, state: SimulationState): ChannelConfig[] {
  const list = product.useGlobalChannels
    ? state.config.channels
    : product.channels ?? state.config.channels;
  return list.filter((c) => c.enabled);
}

/** Neutral probe channel for channel-independent price bases (MSRP does not vary by channel). */
const PROBE_CHANNEL: ChannelConfig = {
  id: '__diag_probe__',
  name: 'Probe',
  supplyRate: 1,
  commissionRate: 0,
  mixRatio: 1,
  enabled: true,
};

// ── [Ref: biz_logic.Section_6.1] ────────────────────────────────────────────
export function scoreMultiplierGap(
  product: ProductInfo,
  state: SimulationState,
  industry: IndustryRef,
  year = 1,
): GapScore {
  const m = getEffectiveMultiplier(product, state, year);
  const status: GapStatus = m < industry.lo ? 'below' : m > industry.hi ? 'above' : 'in_range';
  const gapPct = fMul(fDiv(fSub(m, industry.defaultMultiplier), industry.defaultMultiplier), 100);
  return {
    productId: product.id,
    productName: product.name,
    effectiveMultiplier: m,
    defaultMultiplier: industry.defaultMultiplier,
    lo: industry.lo,
    hi: industry.hi,
    status,
    gapPct,
  };
}

// ── [Ref: biz_logic.Section_6.2] ────────────────────────────────────────────
export function computeWaterfall(
  product: ProductInfo,
  state: SimulationState,
  year = 1,
): WaterfallResult {
  const channels = activeChannels(product, state);
  const totalMix = channels.reduce((acc, c) => fAdd(acc, c.mixRatio), 0);
  const qty = getYearlyQty(product, year);

  let numerator = 0;
  let denominator = 0;
  const rows: WaterfallRow[] = channels.map((c) => {
    const w = totalMix > 0 ? fDiv(c.mixRatio, totalMix) : 0;
    const msrp = getChannelMSRP(product, c, year, state);
    const supply = getChannelSupplyPrice(product, c, year, state);
    numerator = fAdd(numerator, fMul(supply, fMul(w, qty)));
    denominator = fAdd(denominator, fMul(msrp, fMul(w, qty)));
    return {
      productName: product.name,
      channelName: c.name,
      msrp,
      supplyPrice: supply,
      takeRate: msrp > 0 ? fSub(1, fDiv(supply, msrp)) : 0,
      weight: w,
    };
  });

  // GUA-04 extension (§6.2): no priced volume ⇒ neutral realization.
  const realization = denominator === 0 ? 1 : fDiv(numerator, denominator);

  return { productId: product.id, year, rows, realization };
}

// ── [Ref: biz_logic.Section_6.3] ────────────────────────────────────────────
export function findGBBInversions(
  products: ProductInfo[],
  state: SimulationState,
  year = 1,
): GBBViolation[] {
  const priced = products.map((p) => ({
    name: p.name,
    cost: calculateAnnualUnitCost(p, state, year),
    msrp: getChannelMSRP(p, PROBE_CHANNEL, year, state),
  }));

  const violations: GBBViolation[] = [];
  for (let i = 0; i < priced.length; i++) {
    for (let j = 0; j < priced.length; j++) {
      if (i === j) continue;
      // Violation(i,j): Cost_i > Cost_j AND MSRP_i <= MSRP_j
      if (priced[i].cost > priced[j].cost && priced[i].msrp <= priced[j].msrp) {
        violations.push({
          highCostProduct: priced[i].name,
          lowCostProduct: priced[j].name,
          highCostMSRP: priced[i].msrp,
          lowCostMSRP: priced[j].msrp,
        });
      }
    }
  }
  return violations;
}

// ── [Ref: biz_logic.Section_6.4] ────────────────────────────────────────────
export function computeFTSCorridor(
  product: ProductInfo,
  state: SimulationState,
  industry: IndustryRef,
  year = 1,
): FTSCorridor {
  const cost = calculateAnnualUnitCost(product, state, year);
  const target = fMul(cost, getEffectiveMultiplier(product, state, year));
  const floor = fMul(cost, industry.lo);
  const stretch = fMul(cost, industry.hi);
  const gap = scoreMultiplierGap(product, state, industry, year);
  return {
    productId: product.id,
    productName: product.name,
    floor,
    target,
    stretch,
    withinCorridor: gap.status === 'in_range',
  };
}

// ── [Ref: biz_logic.Section_6] Aggregation ──────────────────────────────────
export function runBenchmarkDiagnostics(
  state: SimulationState,
  industryId: string,
  year = 1,
): DiagnosticReport {
  const bench = INDUSTRY_BENCHMARKS[industryId];
  if (!bench) {
    throw new Error(`Unknown industry benchmark: ${industryId}`);
  }
  const industry: IndustryRef = {
    id: bench.id,
    defaultMultiplier: bench.defaultMultiplier,
    lo: bench.multiplierRange[0],
    hi: bench.multiplierRange[1],
  };

  const gaps = state.products.map((p) => scoreMultiplierGap(p, state, industry, year));
  const waterfall = state.products.map((p) => computeWaterfall(p, state, year));
  const gbbViolations = findGBBInversions(state.products, state, year);
  const corridors = state.products.map((p) => computeFTSCorridor(p, state, industry, year));

  const findings: DiagnosticFinding[] = [];
  gaps
    .filter((g) => g.status !== 'in_range')
    .forEach((g) =>
      findings.push({
        code: g.status === 'below' ? 'DIAG-GAP-BELOW' : 'DIAG-GAP-ABOVE',
        severity: 'warn',
        messageKey: g.status === 'below' ? 'diag_gap_below' : 'diag_gap_above',
      }),
    );
  if (gbbViolations.length > 0) {
    findings.push({ code: 'DIAG-GBB-INVERSION', severity: 'warn', messageKey: 'diag_gbb_inversion' });
  }

  return { industryId, year, gaps, waterfall, gbbViolations, corridors, findings };
}
