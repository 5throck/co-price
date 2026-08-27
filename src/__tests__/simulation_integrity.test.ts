import { describe, it, expect } from 'vitest';
import { simulate } from '../lib/simulation';
import { getKBeautySampleState } from '../lib/sampleData';
import { SimulationState } from '../lib/types';

describe('[Ref: BIZ_LOGIC.Section_5] Financial Statement Integrity (IS-BS-CFS Integration)', () => {
    
  it('[Ref: BIZ_LOGIC.Section_5.1] should maintain Balance Sheet equilibrium (A = L + E) for all 60 months', async () => {
    const state = getKBeautySampleState() as SimulationState;
    const results = await simulate(state);

    results.forEach((m, idx) => {
      const { totalAssets, totalLiabilities, totalEquity, month } = m;
      
      // Floating point tolerance: 0.01
      const delta = Math.abs(totalAssets - (totalLiabilities + totalEquity));
      
      try {
        expect(delta).toBeLessThan(0.01);
      } catch (err) {
        console.error(`BS Imbalance at Month ${month}: Assets=${totalAssets}, L+E=${totalLiabilities + totalEquity}, Delta=${delta}`);
        throw err;
      }
    });

    console.log(`??Success: All 60 months are perfectly balanced.`);
  });

  it('[Ref: BIZ_LOGIC.Section_5.2] should synchronize Cash Flow with Balance Sheet (Net Cash Flow vs Cash Delta)', async () => {
    const state = getKBeautySampleState() as SimulationState;
    const results = await simulate(state);

    let prevCash = state.config.capitalStock || 0;

    results.forEach((m) => {
      const { netCashFlow, cash, month } = m;
      
      const expectedCash = prevCash + netCashFlow;
      const delta = Math.abs(cash - expectedCash);

      try {
        expect(delta).toBeLessThan(0.01);
      } catch (err) {
        console.error(`Cash Flow Mismatch at Month ${month}: Expected=${expectedCash}, Actual=${cash}, Delta=${delta}`);
        throw err;
      }
      
      prevCash = cash;
    });

    console.log(`??Success: Cash Flow correctly drives Balance Sheet cash.`);
  });

  it('[Ref: BIZ_LOGIC.Section_5.3] should link Net Income with Retained Earnings (Net Income vs Equity Delta)', async () => {
    const state = getKBeautySampleState() as SimulationState;
    const results = await simulate(state);

    let prevCumulativeNI = 0;

    results.forEach((m) => {
      const { netIncome, cumulativeNetIncome, retainedEarnings, month } = m;
      
      // cumulativeNetIncome is used as Retained Earnings in this simulation
      const expectedCumulativeNI = prevCumulativeNI + netIncome;
      const delta = Math.abs(cumulativeNetIncome - expectedCumulativeNI);

      try {
        expect(delta).toBeLessThan(0.01);
        expect(retainedEarnings).toBeCloseTo(cumulativeNetIncome, 2);
      } catch (err) {
        console.error(`Earnings Linkage Error at Month ${month}: Expected NI Sum=${expectedCumulativeNI}, Actual=${cumulativeNetIncome}, Delta=${delta}`);
        throw err;
      }
      
      prevCumulativeNI = cumulativeNetIncome;
    });

    console.log(`??Success: Net Income correctly accumulates in Retained Earnings.`);
  });

  it('[Ref: BIZ_LOGIC.Section_4.2] should correctly classify Mfg Labor as Fixed Cost in P&L', async () => {
    const state = getKBeautySampleState() as SimulationState;
    const results = await simulate(state);

    results.forEach((m) => {
      const { directVariable, fixedCogs, cogsLabor, cogsMaterialFixed } = m;
      
      // Our fix: directVariable should be 0 because labor is now fixed
      expect(directVariable).toBe(0);
      
      // fixedCogs should be MaterialFixed + Labor
      expect(fixedCogs).toBeCloseTo(cogsMaterialFixed + cogsLabor, 2);
    });

    console.log(`??Success: Mfg Labor is properly classified as Direct Fixed Cost.`);
  });
});
