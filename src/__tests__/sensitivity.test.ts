/**
 * Cost Shock Sensitivity harness — [Ref: biz_logic.Section_12]
 */
import { describe, it, expect } from 'vitest';
import {
  shockedUnitCost,
  sensitivityTornado,
  marginNeutralReprice,
} from '../lib/engine/sensitivity';
import { buildExportQuote } from '../lib/engine/export-pricing';

// ── [Ref: biz_logic.Section_12.1] shocked unit cost ─────────────────────────
describe('[Ref: biz_logic.Section_12.1] shocked unit cost', () => {
  const bom = [
    { materialName: 'Fabric', unitCost: 60 },
    { materialName: 'Trim', unitCost: 40 },
  ]; // total 100, Fabric share .6

  it('weights the shock by each material COGS share', () => {
    // Fabric +15% → C' = 100 × (1 + .6×.15) = 109
    expect(shockedUnitCost(bom, [{ materialName: 'Fabric', pct: 0.15 }])).toBeCloseTo(109, 6);
  });

  it('combines multiple shocks additively on the weighted axis', () => {
    const r = shockedUnitCost(bom, [
      { materialName: 'Fabric', pct: 0.15 },
      { materialName: 'Trim', pct: 0.10 },
    ]);
    expect(r).toBeCloseTo(100 * (1 + 0.09 + 0.04), 6);
  });

  it('unmatched material names are a silent no-op', () => {
    expect(shockedUnitCost(bom, [{ materialName: 'Ghost', pct: 0.5 }])).toBeCloseTo(100, 6);
  });

  it('handles an empty BOM without NaN', () => {
    expect(shockedUnitCost([], [{ materialName: 'X', pct: 1 }])).toBe(0);
  });
});

// ── [Ref: biz_logic.Section_12.1] tornado ranking ───────────────────────────
describe('[Ref: biz_logic.Section_12.1] sensitivity tornado', () => {
  it('sorts products by absolute Year-1 profit erosion (desc)', () => {
    const rows = sensitivityTornado(
      [
        { productName: 'Big', unitCost: 10, supplyPrice: 28, qtyY1: 1200 },   // ΔΠ = 1200×−2 = −2400 @+20%
        { productName: 'Small', unitCost: 10, supplyPrice: 28, qtyY1: 300 },  // −600
      ],
      0.2,
    );
    expect(rows[0].productName).toBe('Big');
    expect(rows[0].deltaProfit).toBeCloseTo(-2400, 6);
    expect(rows[1].deltaProfit).toBeCloseTo(-600, 6);
  });
});

// ── [Ref: biz_logic.Section_12.2] margin-neutral repricing ──────────────────
describe('[Ref: biz_logic.Section_12.2] margin-neutral repricing', () => {
  it('absolute_profit holds the original per-unit profit', () => {
    // C=10 → C'=11.5 (+15%), S=28, Π₀=18 ⇒ P'=29.5, uplift≈5.357%
    const r = marginNeutralReprice({
      currentUnitCost: 10,
      shockedUnitCost: 11.5,
      currentSupplyPrice: 28,
      policy: 'absolute_profit',
    });
    expect(r.requiredSupplyPrice).toBeCloseTo(29.5, 6);
    expect(r.upliftPct).toBeCloseTo(((29.5 - 28) / 28) * 100, 4);
  });

  it('ratio_preserving scales the cost-plus multiplier', () => {
    // C'=11.5 × M=4 ⇒ P'=46; uplift vs current supply 28 = 64.29%
    const r = marginNeutralReprice({
      currentUnitCost: 10,
      shockedUnitCost: 11.5,
      currentSupplyPrice: 28,
      multiplier: 4,
      policy: 'ratio_preserving',
    });
    expect(r.requiredSupplyPrice).toBeCloseTo(46, 6);
    expect(r.upliftPct).toBeCloseTo(((46 - 28) / 28) * 100, 4);
  });

  it('rejects multiplier <= 1 for ratio_preserving', () => {
    expect(() =>
      marginNeutralReprice({
        currentUnitCost: 10,
        shockedUnitCost: 11,
        currentSupplyPrice: 28,
        multiplier: 1,
        policy: 'ratio_preserving',
      }),
    ).toThrow(/multiplier/);
  });
});

// ── [Ref: biz_logic.Section_12.3] FX band overlay on export quotes ──────────
describe('[Ref: biz_logic.Section_12.3] FX band overlay', () => {
  const base = {
    domesticNetSupply: 120,
    unitCost: 60,
    incoterm: 'FOB' as const,
    costs: { inlandLoading: 5, freightIntl: 12, insurance: 3 },
    vatRefundRate: 0.07,
  };

  it('state-currency appreciation reduces the USD quote', () => {
    const neutral = buildExportQuote({ ...base, fxRate: 1300 });
    const strong = buildExportQuote({ ...base, fxRate: 1300 * 1.1 }); // +10% appreciation
    expect(strong.priceUSD).toBeLessThan(neutral.priceUSD);
  });

  it('depreciation raises the USD quote (sign symmetry)', () => {
    const neutral = buildExportQuote({ ...base, fxRate: 1300 });
    const weak = buildExportQuote({ ...base, fxRate: 1300 * 0.9 });
    expect(weak.priceUSD).toBeGreaterThan(neutral.priceUSD);
  });
});
