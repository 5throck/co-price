/**
 * Pricing research engines — [Ref: biz_logic.Section_7 / Section_8]
 * Van Westendorp PSM intersections and Gabor-Granger demand/elasticity.
 * Closed-form, deterministic (ADR-0004); outputs feed the copilot ledger.
 */
import { fAdd, fDiv, fMul, fSub } from './precision';

export interface ResearchFinding {
  code: string;
  severity: 'info' | 'warn';
}

export interface VwThresholds {
  tooCheap: number;
  bargain: number;
  expensive: number;
  tooExpensive: number;
}

export interface VwResult {
  sampleSize: number;
  points: { pmc: number; opp: number; idp: number; pme: number };
  ordered: boolean;
  findings: ResearchFinding[];
}

const uniqSorted = (xs: number[]) => [...new Set(xs)].sort((a, b) => a - b);

/** First sign change of D over grid; exact hit when D==0 (with rising share > 0),
 *  else linear interpolation from the last strictly-positive point to the first
 *  negative point whose rising share is positive. Flat-zero plateaus beyond every
 *  respondent's threshold are NOT intersections (§7.2). */
function crossDown(
  grid: number[],
  dAt: (p: number) => number,
  upAt: (p: number) => number,
): number | null {
  let lastPos: { p: number; d: number } | null = null;
  for (let i = 0; i < grid.length; i++) {
    const p = grid[i];
    const d = dAt(p);
    const u = upAt(p);
    if (d === 0) {
      if (u > 0) return p;
      continue; // ambiguous plateau — neither positive nor negative
    }
    if (d > 0) {
      lastPos = { p, d };
      continue;
    }
    // d < 0: genuine fall only meaningful once the rising curve is alive here
    if (u > 0 && lastPos) {
      const span = lastPos.d - d;
      const t = span === 0 ? 0 : lastPos.d / span;
      return lastPos.p + t * (p - lastPos.p);
    }
  }
  return null;
}

// ── [Ref: biz_logic.Section_7] Van Westendorp PSM ───────────────────────────
export function analyzeVanWestendorp(responses: VwThresholds[]): VwResult {
  const n = responses.length;
  const findings: ResearchFinding[] = [];
  if (n < 5) findings.push({ code: 'VW-INSUFFICIENT-SAMPLE', severity: 'warn' });

  const grid = uniqSorted(
    responses.flatMap((r) => [r.tooCheap, r.bargain, r.expensive, r.tooExpensive]),
  );
  const dec = (pick: (r: VwThresholds) => number) => (p: number) =>
    responses.filter((r) => pick(r) >= p).length / n;
  const inc = (pick: (r: VwThresholds) => number) => (p: number) =>
    responses.filter((r) => pick(r) <= p).length / n;

  const solve = (down: (p: number) => number, up: (p: number) => number): number =>
    crossDown(grid, (p) => down(p) - up(p), up) ?? NaN;

  const points = {
    pmc: solve(dec((r) => r.tooCheap), inc((r) => r.expensive)),
    opp: solve(dec((r) => r.bargain), inc((r) => r.expensive)),
    idp: solve(dec((r) => r.bargain), inc((r) => r.tooExpensive)),
    pme: solve(dec((r) => r.tooCheap), inc((r) => r.tooExpensive)),
  };

  // Canonical ordering per §7.3: PMC <= OPP <= PME and OPP <= IDP.
  // (IDP <= PME is not guaranteed by the method.)
  const ordered =
    [points.pmc, points.opp, points.idp, points.pme].every(Number.isFinite) &&
    points.pmc <= points.opp &&
    points.opp <= points.pme &&
    points.opp <= points.idp;
  if (!ordered) findings.push({ code: 'VW-ORDER-VIOLATION', severity: 'warn' });

  return { sampleSize: n, points, ordered, findings };
}

// ── [Ref: biz_logic.Section_8] Gabor-Granger ────────────────────────────────
export interface GgResponse {
  pricePoint: number;
  wouldBuy: boolean;
}

export interface GgCurvePoint {
  price: number;
  asked: number;
  buyers: number;
  qRate: number;
  revenue: number;
}

export interface GgResult {
  curve: GgCurvePoint[]; // ascending by price
  optimalPrice: number | null;
  maxRevenue: number | null;
  /** arc elasticity between nearest lower tested price and the optimum; null if undefined */
  elasticityAtOptimum: number | null;
  findings: ResearchFinding[];
}

export function analyzeGaborGranger(responses: GgResponse[]): GgResult {
  const findings: ResearchFinding[] = [];

  const groups = new Map<number, { asked: number; buyers: number }>();
  for (const r of responses) {
    const g = groups.get(r.pricePoint) ?? { asked: 0, buyers: 0 };
    g.asked += 1;
    if (r.wouldBuy) g.buyers += 1;
    groups.set(r.pricePoint, g);
  }

  const curve: GgCurvePoint[] = [...groups.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([price, g]) => {
      const qRate = fDiv(g.buyers, g.asked);
      return { price, asked: g.asked, buyers: g.buyers, qRate, revenue: fMul(price, qRate) };
    });

  if (curve.length === 0) {
    findings.push({ code: 'GG-NO-DATA', severity: 'warn' });
    return { curve, optimalPrice: null, maxRevenue: null, elasticityAtOptimum: null, findings };
  }

  let optimalPrice = curve[0].price;
  let maxRevenue = curve[0].revenue;
  for (const pt of curve) {
    if (pt.revenue > maxRevenue) {
      maxRevenue = pt.revenue;
      optimalPrice = pt.price;
    }
  }

  // Arc elasticity at optimum vs nearest tested price below (midpoint method)
  let elasticityAtOptimum: number | null = null;
  const optIdx = curve.findIndex((c) => c.price === optimalPrice);
  if (optIdx > 0) {
    const lo = curve[optIdx - 1];
    const hi = curve[optIdx];
    const dq = fSub(hi.qRate, lo.qRate);
    const qBar = fDiv(fAdd(lo.qRate, hi.qRate), 2);
    const dp = fSub(hi.price, lo.price);
    const pBar = fDiv(fAdd(lo.price, hi.price), 2);
    if (qBar !== 0 && pBar !== 0) {
      elasticityAtOptimum = fDiv(fDiv(dq, qBar), fDiv(dp, pBar));
    }
  } else {
    findings.push({ code: 'GG-ELASTICITY-UNDEFINED', severity: 'info' });
  }

  return { curve, optimalPrice, maxRevenue, elasticityAtOptimum, findings };
}
