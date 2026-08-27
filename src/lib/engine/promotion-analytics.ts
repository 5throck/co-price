/**
 * Promotion Analytics — [Ref: biz_logic.Section_11]
 * TPM/TPO measurement loop: counterfactual-baseline incremental revenue,
 * 8-week post-promo dip correction, brand-level cannibalization correction,
 * gross/net ROI with contribution-rate basis, and outcome classification.
 *
 * The baseline path comes from a no-promotion snapshot re-simulation — the
 * simulator itself is the causal-baseline generator (no matched-store design
 * needed). Pure & deterministic.
 */
import { fAdd, fDiv, fMul, fSub } from './precision';

export interface PromotionEventInput {
  /** monthly revenue WITHOUT promotion (baseline snapshot path) */
  baselinePath: number[];
  /** monthly revenue WITH promotion (policy snapshot path, discounted prices in) */
  promoPath: number[];
  /** global month indexes (1-based) where the promotion ran */
  windowMonths: number[];
  /** post-event observation length in months — spec default 2 (≈8 weeks, TPM best practice) */
  postWindowMonths?: number;
  /** trade spend keyed by global month (scan-downs on ALL units included here) */
  spendByMonth?: Record<number, number>;
  /** contribution rate on promo-window revenue, e.g., 0.35 */
  contributionRate: number;
  /** sibling-SKU revenue delta over the window (<0 = siblings lost sales) */
  siblingDeltaRevenue?: number;
  /** sell-in proxy rose while shelf stayed flat → forward-buying flag */
  sellInSpikeWithoutSellOut?: boolean;
}

export type PromoOutcome =
  | 'true_incremental'
  | 'post_dip'
  | 'forward_buying_suspected'
  | 'insufficient_data';

export interface PromotionEvaluation {
  window: {
    months: number[];
    baselineRevenue: number;
    actualRevenue: number;
    incrementalRevenue: number;
    liftPct: number | null;
  };
  post: { months: number; baselineRevenue: number; actualRevenue: number; deficit: number } | null;
  spendTotal: number;
  grossROI: number | null;
  netROI: number | null;
  romi: number | null;
  netIncrementalRevenue: number | null;
  classification: PromoOutcome;
  findings: { code: string; severity: 'info' | 'warn' }[];
}

const sumRange = (path: number[], months: number[]): number =>
  months.reduce((s, m) => s + (path[m - 1] ?? 0), 0);

const safeDiv = (a: number, b: number): number | null => (b === 0 ? null : fDiv(a, b));

export function evaluatePromotionEvent(input: PromotionEventInput): PromotionEvaluation {
  const findings: { code: string; severity: 'info' | 'warn' }[] = [];
  const { baselinePath, promoPath, windowMonths, spendByMonth = {}, contributionRate } = input;

  const postWindow = input.postWindowMonths ?? 2;
  if (
    baselinePath.length === 0 ||
    promoPath.length === 0 ||
    windowMonths.length === 0 ||
    contributionRate <= 0
  ) {
    return emptyEval(windowMonths);
  }

  // ── §11.1 event window ──
  const baseW = sumRange(baselinePath, windowMonths);
  const actW = sumRange(promoPath, windowMonths);
  const incW = actW - baseW;
  const liftPct = safeDiv(incW * 100, baseW);

  // ── §11.2 post-dip window (immediately after the last promo month) ──
  const lastPromo = Math.max(...windowMonths);
  const postMonths = Array.from(
    { length: postWindow },
    (_, i) => lastPromo + i + 1,
  ).filter((m) => m <= Math.max(baselinePath.length, promoPath.length));

  let post: PromotionEvaluation['post'] = null;
  let deficit = 0;
  if (postMonths.length > 0) {
    const pb = sumRange(baselinePath, postMonths);
    const pa = sumRange(promoPath, postMonths);
    for (const m of postMonths) {
      deficit += Math.max(0, (baselinePath[m - 1] ?? 0) - (promoPath[m - 1] ?? 0));
    }
    post = { months: postMonths.length, baselineRevenue: pb, actualRevenue: pa, deficit };
  }

  // ── §11.3 brand-level correction ──
  const siblingDelta = input.siblingDeltaRevenue ?? 0;
  const incNetW = incW - deficit + siblingDelta;

  // ── §11.4 ROI / ROMI ──
  let spendTotal = 0;
  for (const m of Object.keys(spendByMonth)) {
    spendTotal += spendByMonth[Number(m)] ?? 0;
  }
  const incMarginW = fMul(incW, contributionRate);
  const incMarginNet = fMul(incNetW, contributionRate);

  const grossROI = spendTotal === 0 ? null : safeDiv(incMarginW, spendTotal);
  const netROI = spendTotal === 0 ? null : safeDiv(incMarginNet, spendTotal);
  // ROMI = (incremental margin − spend) / spend  ≡  ROI − 1
  const romi = netROI === null ? null : fSub(netROI, 1);

  // ── §11.5 classification ──
  let classification: PromoOutcome = 'insufficient_data';
  const dipRatio = incW > 0 && deficit >= 0 ? deficit / incW : Number.POSITIVE_INFINITY;

  if (baseW === 0 || windowMonths.length === 0) {
    classification = 'insufficient_data';
  } else if (input.sellInSpikeWithoutSellOut) {
    classification = 'forward_buying_suspected';
    findings.push({ code: 'PROMO-FORWARD-BUYING', severity: 'warn' });
  } else if (deficit >= 0.2 * incW && incW > 0) {
    classification = 'post_dip';
  } else if (incNetW > 0) {
    classification = 'true_incremental';
  } else if (siblingDelta < 0 && incW > 0) {
    classification = 'insufficient_data'; // corrected to non-positive — report honestly
  }

  if (classification === 'true_incremental' && netROI !== null && netROI > 2.5) {
    findings.push({ code: 'PROMO-TOO-GOOD', severity: 'warn' });
  }
  if (spendTotal === 0) {
    findings.push({ code: 'PROMO-NO-SPEND', severity: 'info' });
  }

  return {
    window: { months: windowMonths, baselineRevenue: baseW, actualRevenue: actW, incrementalRevenue: incW, liftPct: liftPct ?? null },
    post,
    spendTotal,
    grossROI,
    netROI,
    romi,
    netIncrementalRevenue: post ? incNetW : incW + siblingDelta,
    classification,
    findings,
  };
}

function emptyEval(months: number[]): PromotionEvaluation {
  return {
    window: { months, baselineRevenue: 0, actualRevenue: 0, incrementalRevenue: 0, liftPct: null },
    post: null,
    spendTotal: 0,
    grossROI: null,
    netROI: null,
    romi: null,
    netIncrementalRevenue: null,
    classification: 'insufficient_data',
    findings: [{ code: 'PROMO-INSUFFICIENT-DATA', severity: 'warn' }],
  };
}
