import { describe, it, expect } from 'vitest';
import { getYearlyQty } from '../lib/simulation';
import { ProductInfo } from '../lib/types';

describe('[Ref: BIZ_LOGIC.Section_3.1] Simulation Engine - Volume Calculations', () => {
  const mockProduct: Partial<ProductInfo> = {
    yearlyTargetQty: 1000,
    volumeGrowth: {
      mode: 'annual_rate',
      annualGrowthRate: 0.1, // 10% growth
    },
  };

  it('[Ref: BIZ_LOGIC.Section_3.1.1] calculates yearly quantity correctly with annual growth rate', () => {
    // Year 1: 1000 * (1.1)^0 = 1000
    expect(getYearlyQty(mockProduct as ProductInfo, 1)).toBe(1000);
    // Year 2: 1000 * (1.1)^1 = 1100
    expect(getYearlyQty(mockProduct as ProductInfo, 2)).toBe(1100);
    // Year 3: 1000 * (1.1)^2 = 1210
    expect(getYearlyQty(mockProduct as ProductInfo, 3)).toBe(1210);
  });

  it('[Ref: BIZ_LOGIC.Section_3.1.2] calculates absolute yearly targets correctly', () => {
    const productAbsolute: Partial<ProductInfo> = {
      yearlyTargetQty: 1000,
      volumeGrowth: {
        mode: 'annual_absolute',
        yearlyTargets: { y1: 500, y2: 1500, y3: 2500, y4: 3500, y5: 4500 }
      }
    };
    expect(getYearlyQty(productAbsolute as ProductInfo, 1)).toBe(500);
    expect(getYearlyQty(productAbsolute as ProductInfo, 2)).toBe(1500);
    expect(getYearlyQty(productAbsolute as ProductInfo, 3)).toBe(2500);
  });
});
