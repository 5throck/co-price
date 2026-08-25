/**
 * Cost Shock Sensitivity — [Ref: biz_logic.Section_12]
 * Material-shock tornado ranking, margin-neutral repricing guidance, and the
 * FX-band overlay for export quotes. Pure & deterministic (ADR-0004).
 */
import { fAdd, fDiv, fMul, fSub } from './precision';

// ── §12.1 Shocked unit cost & tornado ───────────────────────────────────────
export interface MaterialShock {
  materialName: string;
  pct: number; // e.g., 0.15 = +15%
}

export interface BomLine {
  materialName: string;
  unitCost: number; // Y1 base
}

/** Shocked unit cost: C'_u = C_u × (1 + Σ s_k·ω_k) per §12.1. */
export function shockedUnitCost(bom: BomLine[], shocks: MaterialShock[]): number {
  const total = bom.reduce((s, l) => fAdd(s, l.unitCost), 0);
  if (total === 0) return 0;
  let weighted = 0;
  for (const shock of shocks) {
    const share = bom
      .filter((l) => l.materialName === shock.materialName)
      .reduce((s, l) => fAdd(s, l.unitCost), 0);
    weighted = fAdd(weighted, fMul(fDiv(share, total), shock.pct));
    // Unmatched material names contribute zero — silent no-op by design.
  }
  return fMul(total, fAdd(1, weighted));
}

export interface TornadoRow {
  productName: string;
  baseUnitCost: number;
  shockedUnitCost: number;
  /** Year-1 absolute profit erosion at unchanged supply price */
  deltaProfit: number; // negative number
}

/**
 * Tornado rows for one uniform shock across every product's BOM.
 * ΔΠ_p = Qty_Y1 × (Π₀ − Π′₀); sorted |ΔΠ| descending.
 */
export function sensitivityTornado(
  products: { productName: string; unitCost: number; supplyPrice: number; qtyY1: number }[],
  shockPct: number,
): TornadoRow[] {
  const factor = 1 + shockPct;
  const rows = products.map((p) => {
    const c0 = p.unitCost;
    const c1 = fMul(c0, factor);
    const profit0 = fSub(p.supplyPrice, c0);
    const profit1 = fSub(p.supplyPrice, c1);
    const deltaProfit = fMul(p.qtyY1, fSub(profit1, profit0));
    return {
      productName: p.productName,
      baseUnitCost: c0,
      shockedUnitCost: c1,
      deltaProfit,
    };
  });
  return rows.sort((a, b) => Math.abs(b.deltaProfit) - Math.abs(a.deltaProfit));
}

// ── §12.2 Margin-neutral repricing ──────────────────────────────────────────
export type RepricePolicy = 'absolute_profit' | 'ratio_preserving';

export interface RepriceResult {
  policy: RepricePolicy;
  requiredSupplyPrice: number;
  upliftPct: number; // vs current supply price
}

/**
 * §12.2 — required supply-price uplift to absorb a cost shock.
 * - absolute_profit: P' = C' + Π₀ (holds original per-unit profit)
 * - ratio_preserving: P' = C' × M (margin % invariant under cost-plus multiplier M)
 */
export function marginNeutralReprice(input: {
  currentUnitCost: number;
  shockedUnitCost: number;
  currentSupplyPrice: number;
  /** cost-plus multiplier (ratio_preserving only) */
  multiplier?: number;
  policy: RepricePolicy;
}): RepriceResult {
  const { currentUnitCost, shockedUnitCost, currentSupplyPrice, multiplier, policy } = input;

  if (policy === 'ratio_preserving') {
    if (!multiplier || multiplier <= 1) throw new Error('multiplier must be > 1 for ratio_preserving');
    const price = fMul(shockedUnitCost, multiplier);
    return {
      policy,
      requiredSupplyPrice: price,
      upliftPct:
        currentSupplyPrice !== 0 ? fMul(fDiv(fSub(price, currentSupplyPrice), currentSupplyPrice), 100) : 0,
    };
  }

  const profit0 = fSub(currentSupplyPrice, currentUnitCost);
  const price = fAdd(shockedUnitCost, profit0);
  return {
    policy,
    requiredSupplyPrice: price,
    upliftPct:
      currentSupplyPrice !== 0 ? fMul(fDiv(fSub(price, currentSupplyPrice), currentSupplyPrice), 100) : 0,
  };
}
