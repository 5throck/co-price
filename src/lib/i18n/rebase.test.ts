import { describe, it, expect } from 'vitest';
import { rebaseSimulationState } from './rebase';
import { SimulationState } from '../types';

describe('[Ref: BIZ_LOGIC.Section_10] rebaseSimulationState', () => {
  const mockState: SimulationState = {
    locale: 'en',
    region: 'US',
    currency: { code: 'USD', symbol: '$', exchangeRate: 1 },
    config: {
      capitalStock: 1000,
      globalInflationRate: 0.03,
      defaultBenefitsRatio: 0.1,
      defaultSeveranceRatio: 0.083,
      simulationPeriodYears: 5,
      volumeGrowthMode: 'annual_rate',
      defaultAnnualGrowthRate: 0.1,
      seasonalityPreset: 'uniform',
      customSeasonality: Array(12).fill(1),
      channels: [],
      arDays: 30,
      inventoryDays: 45,
      apDays: 30,
      laborScaling: {
        enabled: true,
        rules: {
          Sales: { initialCount: 1, triggerType: 'revenue', triggerThreshold: 500000, leaderSpan: 5, hiringLag: 2 },
          Mfg: { initialCount: 1, triggerType: 'volume', triggerThreshold: 2000, leaderSpan: 5, hiringLag: 2 },
          Admin: { initialCount: 1, triggerType: 'fixed', triggerThreshold: 0, leaderSpan: 10, hiringLag: 0 },
        },
        salaryMatrix: {
          Sales: { CEO: 100000, Leader: 60000, Member: 40000 },
          Mfg: { CEO: 100000, Leader: 55000, Member: 35000 },
          Admin: { CEO: 100000, Leader: 55000, Member: 35000 },
        }
      }
    },
    products: [
      {
        id: 'p1',
        name: 'Product 1',
        msrp: 100,
        yearlyTargetQty: 1000,
        volumeGrowth: { mode: 'annual_rate', annualGrowthRate: 0.1 },
        seasonalityPreset: 'uniform',
        customSeasonality: Array(12).fill(1),
        useGlobalChannels: true,
        fixedBOM: [{ id: 'fb1', name: 'Molds', costQuadrant: 'directFixed', investmentAmount: 10000, totalProductionCapacity: 10000, depreciationYears: 5 }],
        variableBOM: [{ id: 'vb1', name: 'Material', unitCost: 10, annualIncreaseRate: 0.03, costQuadrant: 'directVariable' }],
        investment: 10000,
        depreciationYears: 5,
        launchYear: 1, launchMonth: 1, discontinueYear: 5, discontinueMonth: 12,
        channelSales: {
          'd2c': {
            yearlyTargetQty: 200,
            seasonalityPreset: 'uniform',
            priceAdjustment: { 'd2c': 0.1 } // 10% premium (Ratio)
          }
        },
        multiYearPlan: {
          1: {
            channelMix: { 'd2c': 1.0 },
            channelMSRP: { 'd2c': 110 },
            channelSupplyAdjustment: { 'd2c': 5 },
            channelSupplyAdjustmentMode: { 'd2c': 'absolute' }
          },
          2: {
            channelMix: { 'd2c': 1.0 },
            channelMSRP: { 'd2c': 120 },
            channelSupplyAdjustment: { 'd2c': 0.05 },
            channelSupplyAdjustmentMode: { 'd2c': 'percent' }
          }
        }
      }
    ],
    labor: [],
    expenses: []
  };

  it('[Ref: BIZ_LOGIC.Section_10.1] correctly rebases from USD to KRW (ratio 1400)', () => {
    const ratio = 1400;
    const rebased = rebaseSimulationState(mockState, ratio, 'KRW');

    // 1. Config
    expect(rebased.config.capitalStock).toBe(1400000);
    
    // 2. Labor Scaling
    expect(rebased.config.laborScaling.salaryMatrix.Sales.CEO).toBe(140000000);
    expect(rebased.config.laborScaling.rules.Sales.triggerThreshold).toBe(700000000);
    expect(rebased.config.laborScaling.rules.Mfg.triggerThreshold).toBe(2000); // Volume threshold should not change

    // 3. Products
    const p1 = rebased.products[0];
    expect(p1.msrp).toBe(140000);
    expect(p1.fixedBOM[0].investmentAmount).toBe(14000000);
    expect(p1.variableBOM[0].unitCost).toBe(14000);
    
    // 4. Price Adjustment (Ratio)
    expect(p1.channelSales?.['d2c'].priceAdjustment?.['d2c']).toBe(0.1); // [FIXED] Should stay 0.1

    // 5. Channel Supply Adjustment
    expect(p1.multiYearPlan?.[1].channelSupplyAdjustment?.['d2c']).toBe(7000); // 5 * 1400
    expect(p1.multiYearPlan?.[2].channelSupplyAdjustment?.['d2c']).toBe(0.05); // 5% ratio stays same
  });

  it('[Ref: BIZ_LOGIC.Section_10.2] verifies round-trip consistency (USD -> KRW -> USD) with 3-decimal precision', () => {
    // 1. Initial State (USD)
    const originalState = mockState;
    const ratio = 1400;

    // 2. Rebase to KRW
    const krwState = rebaseSimulationState(originalState, ratio, 'KRW');
    
    // 3. Inverse Rebase to USD
    const usdState = rebaseSimulationState(krwState, 1 / ratio, 'USD');

    // Precision Check (USD values should maintain 3-decimal integrity)
    expect(usdState.config.capitalStock).toBe(originalState.config.capitalStock);
    expect(usdState.products[0].msrp).toBe(originalState.products[0].msrp);
    
    // Test a value that might have floating point drift
    const driftState: SimulationState = JSON.parse(JSON.stringify(mockState));
    driftState.products[0].msrp = 33.33; // 33.33 * 1400 = 46662. 46662 / 1400 = 33.33.

    const kState = rebaseSimulationState(driftState, 1400, 'KRW');
    const uState = rebaseSimulationState(kState, 1 / 1400, 'USD');
    expect(uState.products[0].msrp).toBe(33.33);
  });
});
