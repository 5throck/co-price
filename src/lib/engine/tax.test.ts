import { describe, it, expect } from 'vitest';
import { calculateTax } from './tax';

describe('[Ref: BIZ_LOGIC.Section_7] Global Tax Engine', () => {
  it('[Ref: BIZ_LOGIC.Section_7.1] calculates KR tax correctly (Progressive)', () => {
    // 100M KRW profit: Tier 1 (9%) + 10% Local = 9.9M
    expect(calculateTax(100_000_000, 'KR')).toBeCloseTo(9_900_000, 0);
    // 1B KRW profit: (200M * 0.09 + 800M * 0.19) * 1.1 = (18M + 152M) * 1.1 = 170M * 1.1 = 187M
    expect(calculateTax(1_000_000_000, 'KR')).toBeCloseTo(187_000_000, 0);
  });

  it('[Ref: BIZ_LOGIC.Section_7.2] calculates US/CA tax correctly (Flat + Min)', () => {
    // Loss: Should be $800 Min Tax
    expect(calculateTax(-1000, 'US')).toBe(800);
    // 100k USD profit: State 8.84k + Fed (91.16k * 0.21) = 8.84k + 19.1436k = 27.9836k
    expect(calculateTax(100_000, 'US')).toBeCloseTo(27983.6, 1);
  });

  it('[Ref: BIZ_LOGIC.Section_7.3] calculates JP tax correctly (SME Tiered)', () => {
    // 5M JPY profit (SME Tier: 15%): 750k
    expect(calculateTax(5_000_000, 'JP')).toBe(750_000);
    // 10M JPY profit: (8M * 0.15) + (2M * 0.306) = 1.2M + 0.612M = 1.812M
    expect(calculateTax(10_000_000, 'JP')).toBeCloseTo(1_812_000, 0);
  });

  it('[Ref: BIZ_LOGIC.Section_7.4] calculates CN tax correctly (Incentive)', () => {
    // 2M RMB profit (Small Tier: 5%): 100k
    expect(calculateTax(2_000_000, 'CN')).toBe(100_000);
    // 5M RMB profit (Standard: 25%): 1.25M
    expect(calculateTax(5_000_000, 'CN')).toBe(1_250_000);
  });

  it('[Ref: BIZ_LOGIC.Section_7.5] calculates TW tax correctly (Exempt threshold)', () => {
    // 100k TWD: 0
    expect(calculateTax(100_000, 'TW')).toBe(0);
    // 1M TWD: 200k
    expect(calculateTax(1_000_000, 'TW')).toBe(200_000);
  });

  it('[Ref: BIZ_LOGIC.Section_7.6] calculates European taxes correctly', () => {
    // DE (30%): 30k on 100k
    expect(calculateTax(100_000, 'DE')).toBeCloseTo(29900, 0);
    // CH (14.7%): 14.7k on 100k
    expect(calculateTax(100_000, 'CH')).toBeCloseTo(14700, 0);
    // UK (Progressive small tier: 19%): 1900 on 10k
    expect(calculateTax(10_000, 'UK')).toBe(1900);
  });

  it('[Ref: BIZ_LOGIC.Section_7.7] calculates Asia-Pacific & LATAM taxes correctly', () => {
    // SG (Partial exemption): 100k profit. Exempt = 75k. Taxable = 25k. Tax = 25k * 0.17 = 4250
    expect(calculateTax(100_000, 'SG')).toBeCloseTo(4250, 0);
    // BR (34%): 34k on 100k
    expect(calculateTax(100_000, 'BR')).toBe(34000);
    // AE (Threshold 375k): 400k profit. Tax = (400k-375k)*0.09 = 25k*0.09 = 2250
    expect(calculateTax(400_000, 'AE')).toBe(2250);
  });

  it('[Ref: BIZ_LOGIC.Section_1.2 GUA-01] returns zero tax for SG losses (no negative tax)', () => {
    expect(calculateTax(-1_000, 'SG')).toBe(0);
    expect(calculateTax(0, 'SG')).toBe(0);
  });
});
