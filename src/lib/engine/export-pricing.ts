/**
 * Domestic–Export dual pricing — [Ref: biz_logic.Section_10.3]
 * Incoterm cost stacks (EXW/FOB/CIF), VAT refund on the cost base, and the
 * foreign-currency quote. Pure & deterministic.
 */
import { fAdd, fDiv, fMul, fSub } from './precision';

export type Incoterm = 'EXW' | 'FOB' | 'CIF';

export interface ExportCosts {
  /** inland transport + loading to vessel (FOB and beyond) */
  inlandLoading: number;
  /** international ocean/air freight (CIF only) */
  freightIntl: number;
  /** marine insurance (CIF only) */
  insurance: number;
}

export interface ExportQuoteInput {
  /** domestic net supply price (Layer-1 output) in state currency */
  domesticNetSupply: number;
  unitCost: number;
  incoterm: Incoterm;
  costs: ExportCosts;
  /** export VAT refund rate applied to the unit-cost base, e.g., 0.07 */
  vatRefundRate: number;
  /** FX rate: units of state currency per 1 USD (>0) */
  fxRate: number;
}

export interface ExportQuote {
  term: Incoterm;
  /** quote in the domestic (state) currency */
  priceLocal: number;
  /** quote in USD */
  priceUSD: number;
  refund: number;
  /** export margin % over (price + refund) against unit cost */
  exportMarginPct: number;
  /** domestic margin % for comparison, same base */
  domesticMarginPct: number;
}

export function buildExportQuote(input: ExportQuoteInput): ExportQuote {
  const { domesticNetSupply, unitCost, incoterm, costs, vatRefundRate, fxRate } = input;

  let price = domesticNetSupply; // EXW baseline
  if (incoterm === 'FOB' || incoterm === 'CIF') {
    price = fAdd(price, costs.inlandLoading);
  }
  if (incoterm === 'CIF') {
    price = fAdd(price, fAdd(costs.freightIntl, costs.insurance));
  }

  const refund = fMul(unitCost, vatRefundRate);
  const marginBase = fAdd(price, refund);

  if (fxRate <= 0) throw new Error('fxRate must be positive');

  return {
    term: incoterm,
    priceLocal: price,
    priceUSD: fDiv(marginBase, fxRate),
    refund,
    exportMarginPct: marginBase !== 0 ? fDiv(fSub(marginBase, unitCost), marginBase) * 100 : 0,
    domesticMarginPct:
      domesticNetSupply !== 0
        ? fDiv(fSub(domesticNetSupply, unitCost), domesticNetSupply) * 100
        : 0,
  };
}

/** All three Incoterms at once — convenience for quote sheets. */
export function buildExportQuotes(input: Omit<ExportQuoteInput, 'incoterm'>): ExportQuote[] {
  return (['EXW', 'FOB', 'CIF'] as Incoterm[]).map((t) => buildExportQuote({ ...input, incoterm: t }));
}
