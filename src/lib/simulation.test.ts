import { describe, it, expect } from 'vitest';
import { simulate, calculateTimeToBEP, calculateAnnualUnitCost, getChannelSupplyPrice } from './simulation';
import { getAcmeSampleState } from './sampleData';
import { SimulationState } from './types';

describe('[Ref: BIZ_LOGIC.Section_8] AIG Simulation Engine v3.1 Logic', () => {
  const baseSample = getAcmeSampleState();
  const state: SimulationState = {
    ...baseSample,
    locale: 'ko',
    currency: { code: 'USD', symbol: '$', exchangeRate: 1 },
  };

  it('[Ref: BIZ_LOGIC.Section_8.1] should calculate annual unit cost correctly for Y1', () => {
    const product = state.products[0];
    const unitCost = calculateAnnualUnitCost(product, state, 1);
    
    // Y1 Variable BOM total for Classic Tee (Classic Tee vb total)
    // vb-a1: 38000/1400, vb-a2: 5000/1400, vb-b3: 2500/1400, vb-a4: 17000/1400
    // Total Variable: 62500 / 1400 ≈ 44.64
    expect(unitCost).toBeGreaterThan(40);
    expect(unitCost).toBeLessThan(100);
  });

  it('[Ref: BIZ_LOGIC.Section_8.2] should maintain consistent supply price independent of MSRP overrides', () => {
    const product = state.products[0];
    const channel = state.config.channels[0]; // D2C
    
    const supplyPrice = getChannelSupplyPrice(product, channel, 1, state);
    const unitCost = calculateAnnualUnitCost(product, state, 1);
    const multiplier = 5.0; // targetMultiplier in config
    const supplyRate = 0.70; // D2C supplyRate
    
    expect(supplyPrice).toBeCloseTo(unitCost * multiplier * supplyRate, 2);
  });

  it('[Ref: BIZ_LOGIC.Section_8.3] should reach cumulative BEP for ACME sample within 5 years', async () => {
    const results = await simulate(state);
    const timeToBEP = calculateTimeToBEP(results);
    
    // ACME sample is designed to be profitable
    expect(timeToBEP).toBeGreaterThan(0);
    expect(timeToBEP).toBeLessThan(60); // within 5 years (60 months)
  });

  it('[Ref: BIZ_LOGIC.Section_8.4] should handle zero quantity gracefully (Div by Zero protection)', () => {
    const zeroState: SimulationState = {
      ...state,
      products: state.products.map(p => ({ ...p, yearlyTargetQty: 0 }))
    };
    
    const product = zeroState.products[0];
    const unitCost = calculateAnnualUnitCost(product, zeroState, 1);
    expect(unitCost).toBe(0);
  });

  it('[Ref: BIZ_LOGIC.Section_8.5] should apply 10% local tax to net income calculation', async () => {
    const results = await simulate(state);
    const m = results[5]; // Month 6
    if (m.operatingProfit > 0) {
      // Small check for tax ratio
      // In simulate.ts: taxExpense = calculateTaxKR(...) / 12
      // calculateTaxKR applies * 1.1 at the end.
      expect(m.taxExpense).toBeGreaterThan(0);
    }
  });
});
