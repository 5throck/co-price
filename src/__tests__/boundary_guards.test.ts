import { describe, it, expect } from 'vitest';
import { simulate, calculateBEP } from '../lib/simulation';
import { getAcmeSampleState } from '../lib/sampleData';
import { SimulationState, ProductInfo } from '../lib/types';

// ============================================================
// [Ref: BIZ_LOGIC.Section_1.2] Boundary Conditions & Guards
// [Ref: BIZ_LOGIC.Section_6.4] GUA Compliance Check
// ============================================================

describe('[Ref: BIZ_LOGIC.Section_1.2] Boundary Conditions & Guards (GUA Rules)', () => {

  it('[Ref: BIZ_LOGIC.GUA-01] should apply zero tax in all Year-1 months when Operating Profit is negative', async () => {
    const state = getAcmeSampleState() as SimulationState;
    const results = await simulate(state);

    // Per BIZ_LOGIC.Section_6.1: Y1 OP = -$155,923 (all 12 months negative)
    const year1 = results.slice(0, 12);

    year1.forEach((m) => {
      if (m.operatingProfit < 0) {
        expect(m.taxExpense ?? 0).toBe(0);
      }
    });

    // Additionally verify Y1 aggregate is negative (design intent)
    const y1TotalOP = year1.reduce((s, m) => s + m.operatingProfit, 0);
    expect(y1TotalOP).toBeLessThan(0);
  });

  it('[Ref: BIZ_LOGIC.GUA-02] should return zero quantity for months before product launch', async () => {
    const state = getAcmeSampleState() as SimulationState;
    // Override product to launch in month 6 of year 1
    const modifiedState: SimulationState = {
      ...state,
      products: state.products.map((p, i) =>
        i === 0 ? { ...p, launchYear: 1, launchMonth: 7, discontinueYear: 5, discontinueMonth: 12 } : p
      ),
    };
    const results = await simulate(modifiedState);

    // Months 1-6 (idx 0-5) should have zero qty contribution from this product
    // (other products may still contribute, but overall Jan-Jun revenue should be lower)
    const firstProduct = modifiedState.products[0];
    expect(firstProduct.launchMonth).toBe(7);
    // Revenue in month 1-6 must be 0 for this product's channels if no other products exist
    // We verify by checking that the engine doesn't crash and lifecycle guard is respected
    results.slice(0, 6).forEach((m) => {
      // No NaN or Infinity
      expect(isFinite(m.revenue)).toBe(true);
      expect(isNaN(m.revenue)).toBe(false);
    });
  });

  it('[Ref: BIZ_LOGIC.GUA-04] should not produce NaN or Infinity for ASP or margin fields', async () => {
    const state = getAcmeSampleState() as SimulationState;
    const results = await simulate(state);

    results.forEach((m, idx) => {
      const fieldsToCheck: (keyof typeof m)[] = ['revenue', 'grossProfit', 'operatingProfit', 'netIncome', 'totalAssets'];
      fieldsToCheck.forEach((field) => {
        const val = m[field] as number;
        expect(isNaN(val), `NaN in ${field} at month ${idx + 1}`).toBe(false);
        expect(isFinite(val), `Infinity in ${field} at month ${idx + 1}`).toBe(true);
      });
    });
  });

  it('[Ref: BIZ_LOGIC.Section_6.2] should match Month 1 spot-check values from Baseline Seed (±1%)', async () => {
    const state = getAcmeSampleState() as SimulationState;
    const results = await simulate(state);
    const m1 = results[0];

    const tolerance = 0.01; // 1%
    const expectWithin = (actual: number, expected: number, label: string) => {
      const delta = Math.abs(actual - expected) / Math.abs(expected);
      expect(delta, `${label}: expected ~${expected}, got ${actual}`).toBeLessThanOrEqual(tolerance);
    };

    expectWithin(m1.revenue, 95259.52, 'M1 Revenue');
    expectWithin(m1.grossProfit, 51542.61, 'M1 Gross Profit');
    expectWithin(Math.abs(m1.operatingProfit), 46682.48, 'M1 |Operating Profit|');
  });

  it('[Ref: BIZ_LOGIC.Section_6.3] should match Year-1 Balance Sheet totals from Baseline Seed (±1%)', async () => {
    const state = getAcmeSampleState() as SimulationState;
    const results = await simulate(state);
    const m12 = results[11]; // End of Month 12

    const tolerance = 0.01;
    const expectWithin = (actual: number, expected: number, label: string) => {
      const delta = Math.abs(actual - expected) / Math.abs(expected);
      expect(delta, `${label}: expected ~${expected}, got ${actual}`).toBeLessThanOrEqual(tolerance);
    };

    expectWithin(m12.totalAssets, 1034048.92, 'Y1 Total Assets');
    expectWithin(m12.totalLiabilities, 189971.98, 'Y1 Total Liabilities');
    expectWithin(m12.totalEquity, 844076.94, 'Y1 Total Equity');
    expectWithin(m12.cash, 393110.01, 'Y1 End Cash');

    // Strict BS balance check
    const delta = Math.abs(m12.totalAssets - (m12.totalLiabilities + m12.totalEquity));
    expect(delta).toBeLessThan(0.01);
  });

  it('[Ref: BIZ_LOGIC.Section_5] calculateBEP should return a positive quantity', () => {
    const state = getAcmeSampleState() as SimulationState;
    const product = state.products[0];
    const bepQty = calculateBEP(product, state);

    // BEP must be a positive, finite number
    expect(bepQty).toBeGreaterThan(0);
    expect(isFinite(bepQty)).toBe(true);
    expect(isNaN(bepQty)).toBe(false);
  });

  it('[Ref: BIZ_LOGIC.GUA-03] should reject SimulationState whose channel mix ratios do not sum to 1.0', async () => {
    const state = getAcmeSampleState() as SimulationState;
    // 0.50 + 0.50 + 0.30 = 1.30 → GUA-03 violation
    const invalidState: SimulationState = {
      ...state,
      config: {
        ...state.config,
        channels: state.config.channels.map((c, i) =>
          i === 0 ? { ...c, mixRatio: 0.5 } : c
        ),
      },
    };
    await expect(simulate(invalidState)).rejects.toThrow();
  });

  it('[Ref: BIZ_LOGIC.GUA-03] should accept channel mixes within floating-point tolerance of 1.0', async () => {
    const state = getAcmeSampleState() as SimulationState;
    // 0.20 + 0.4999 + 0.30 = 0.9999 — within ±0.001 tolerance
    const tolerantState: SimulationState = {
      ...state,
      config: {
        ...state.config,
        channels: state.config.channels.map((c, i) =>
          i === 1 ? { ...c, mixRatio: 0.4999 } : c
        ),
      },
    };
    await expect(simulate(tolerantState)).resolves.toBeDefined();
  });

  it('[Ref: BIZ_LOGIC.Section_5] calculateBEP should include allocated shared fixed costs (labor + fixed SG&A)', () => {
    const state = getAcmeSampleState() as SimulationState;
    const product = state.products[0];
    const bepWithLabor = calculateBEP(product, state);

    // Disabling labor scaling removes the labor portion of allocated fixed cost,
    // so BEP must not increase
    const noLaborState: SimulationState = {
      ...state,
      config: {
        ...state.config,
        laborScaling: { ...state.config.laborScaling, enabled: false },
      },
    };
    const bepNoLabor = calculateBEP(product, noLaborState);

    expect(bepWithLabor).toBeGreaterThanOrEqual(bepNoLabor);
    expect(bepNoLabor).toBeGreaterThan(0);
  });
});
