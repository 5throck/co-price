import { describe, it, expect } from 'vitest';
import { simulate, getChannelMonthlyQty } from './simulation';
import { getKBeautySampleState } from './sampleData';
import { SimulationState, ProductInfo } from './types';

describe('[Ref: BIZ_LOGIC.Section_9] AIG Simulation Engine v3.2 - Launch Month Logic', () => {
  const baseSample = getKBeautySampleState();
  
  it('[Ref: BIZ_LOGIC.Section_9.1] should return 0 quantity BEFORE launch month', () => {
    const product: ProductInfo = {
      ...baseSample.products[0],
      launchYear: 1,
      launchMonth: 6, // Launched in June
      discontinueYear: 5,
      discontinueMonth: 12
    };
    
    const channel = baseSample.config.channels[0]; // D2C
    
    // Jan to May (monthIdx 0 to 4) should be 0
    for (let i = 0; i < 5; i++) {
        const qty = getChannelMonthlyQty(product, channel, 1, i, baseSample.config);
        expect(qty).toBe(0);
    }
    
    // June (monthIdx 5) should be > 0
    const juneQty = getChannelMonthlyQty(product, channel, 1, 5, baseSample.config);
    expect(juneQty).toBeGreaterThan(0);
  });

  it('[Ref: BIZ_LOGIC.Section_9.2] should return 0 quantity AFTER discontinue month', () => {
    const product: ProductInfo = {
        ...baseSample.products[0],
        launchYear: 1,
        launchMonth: 1,
        discontinueYear: 1,
        discontinueMonth: 3 // Discontinued after March
      };
      
      const channel = baseSample.config.channels[0];
      
      // Jan to Mar (monthIdx 0 to 2) should be > 0
      for (let i = 0; i < 3; i++) {
          const qty = getChannelMonthlyQty(product, channel, 1, i, baseSample.config);
          expect(qty).toBeGreaterThan(0);
      }
      
      // April (monthIdx 3) should be 0
      const aprilQty = getChannelMonthlyQty(product, channel, 1, 3, baseSample.config);
      expect(aprilQty).toBe(0);
  });
});

describe('[Ref: BIZ_LOGIC.Section_9.3] AIG Simulation Engine v3.2 - Contribution Margin logic', () => {
    const baseSample = getKBeautySampleState();
    const state: SimulationState = {
        ...baseSample,
        locale: 'ko',
        currency: { code: 'USD', symbol: '$', exchangeRate: 1 },
    };

    it('[Ref: BIZ_LOGIC.Section_9.4] should calculate CM by excluding Mfg labor (CM v3.2 definition)', async () => {
        const results = await simulate(state);
        const m = results[0];
        
        // CM = Revenue - (Variable BOM + Commission + Var SGA)
        const expectedCM = m.revenue - (m.cogsMaterialVariable + m.sgaChannelCommission + m.sgaVariable);
        expect(m.contributionMargin).toBeCloseTo(expectedCM, 2);
        
        // Ensure m.cogsLabor (Mfg labor) is NOT subtracted from CM
        const cmWithLaborValue = m.revenue - (m.cogsMaterialVariable + m.sgaChannelCommission + m.sgaVariable + m.cogsLabor);
        if (m.cogsLabor > 0) {
            expect(m.contributionMargin).not.toBeCloseTo(cmWithLaborValue, 2);
        }
    });
});
