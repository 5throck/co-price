import { Region } from "../types";
import { fAdd, fMul, fSub } from "./precision";

/**
 * AIG Simulation Engine — Global Multi-Regional Tax Engine (v4.5)
 * Audited by: P&L Engine Auditor (CPA)
 * 
 * This engine selects the appropriate tax logic based on the simulation's region setting.
 * All calculation inputs are assumed to be Earnings Before Tax (EBT) or Annual Operating Profit (OP).
 */

export function calculateTax(annualOP: number, region: Region): number {

  switch (region) {
    case 'KR':
      return calculateTaxKR(annualOP);
    case 'US':
    case 'CA':
      return calculateTaxUS_CA(annualOP);
    case 'JP':
      return calculateTaxJP(annualOP);
    case 'CN':
      return calculateTaxCN(annualOP);
    case 'TW':
      return calculateTaxTW(annualOP);
    case 'UK':
      return calculateTaxUK(annualOP);
    case 'DE':
      return calculateTaxDE(annualOP);
    case 'FR':
      return calculateTaxFR(annualOP);
    case 'ES':
      return calculateTaxES(annualOP);
    case 'IT':
      return calculateTaxIT(annualOP);
    case 'CH':
      return calculateTaxCH(annualOP);
    case 'PT':
      return calculateTaxPT(annualOP);
    case 'SG':
      return calculateTaxSG(annualOP);
    case 'TH':
      return calculateTaxTH(annualOP);
    case 'ID':
      return calculateTaxID(annualOP);
    case 'VN':
      return calculateTaxVN(annualOP);
    case 'MY':
      return calculateTaxMY(annualOP);
    case 'SA':
      return calculateTaxSA(annualOP);
    case 'AE':
      return calculateTaxAE(annualOP);
    case 'BR':
      return calculateTaxBR(annualOP);
    default:
      return annualOP * 0.20; // Default fallback: 20% flat
  }
}

/**
 * [KR] South Korea — Progressive (9% ~ 24%) + 10% Local
 */
export function calculateTaxKR(annualOperatingProfit: number): number {
  if (annualOperatingProfit <= 0) return 0;
  let tax = 0;
  let remaining = annualOperatingProfit;

  // 1: Under 200M KRW (9%)
  const tier1 = Math.min(remaining, 200_000_000);
  tax = fAdd(tax, fMul(tier1, 0.09));
  remaining = fSub(remaining, tier1);

  if (remaining > 0) {
    // 2: 200M ~ 20B KRW (19%)
    const tier2 = Math.min(remaining, 19_800_000_000);
    tax = fAdd(tax, fMul(tier2, 0.19));
    remaining = fSub(remaining, tier2);
  }

  if (remaining > 0) {
    // 3: 20B ~ 300B KRW (21%)
    const tier3 = Math.min(remaining, 280_000_000_000);
    tax = fAdd(tax, fMul(tier3, 0.21));
    remaining = fSub(remaining, tier3);
  }

  if (remaining > 0) {
    // 4: Over 300B KRW (24%)
    tax = fAdd(tax, fMul(remaining, 0.24));
  }

  return fMul(tax, 1.1); // Add 10% local tax
}

/**
 * [US/CA] USA - California — Fed (21%) + CA State (8.84%) + $800 Min
 * Effective combined rate logic: Total Tax = State Tax + (Income - State Tax) * Fed Rate
 */
export function calculateTaxUS_CA(ebt: number): number {
  const minTax = 800; // CA Minimum Franchise Tax
  if (ebt <= 0) return minTax;

  const stateTax = fMul(ebt, 0.0884);
  const federalTax = fMul(fSub(ebt, stateTax), 0.21);
  return Math.max(minTax, fAdd(stateTax, federalTax));
}

/**
 * [JP] Japan — SME Tiered (15% / 30.6%)
 */
export function calculateTaxJP(profit: number): number {
  const effectiveRate = 0.306;
  const smeThreshold = 8_000_000; // 8M JPY
  
  if (profit <= 0) return 0;
  if (profit <= smeThreshold) {
    return fMul(profit, 0.15);
  }
  return fAdd(fMul(smeThreshold, 0.15), fMul(fSub(profit, smeThreshold), effectiveRate));
}

/**
 * [CN] China — Standard (25%) / Small Low-Profit (5%)
 */
export function calculateTaxCN(profit: number): number {
  if (profit <= 0) return 0;
  if (profit <= 3_000_000) { // Small & Low-profit Enterprise threshold
    return profit * 0.05;
  }
  return profit * 0.25;
}

/**
 * [TW] Taiwan — 120k TWD Exempt / 20% Flat
 */
export function calculateTaxTW(profit: number): number {
  if (profit <= 120_000) return 0;
  return profit * 0.20;
}

/**
 * [UK] United Kingdom — Small (19%) ~ Main (25%)
 */
export function calculateTaxUK(profit: number): number {
  if (profit <= 0) return 0;
  if (profit <= 50_000) return profit * 0.19;
  if (profit >= 250_000) return profit * 0.25;
  // Simplified marginal relief interpolation
  return fAdd(fMul(50_000, 0.19), fMul(fSub(profit, 50_000), 0.265));
}

/**
 * [DE] Germany — Combined ~30% (Fed 15% + Trade ~14% + Solidar)
 */
export function calculateTaxDE(profit: number): number {
  if (profit <= 0) return 0;
  return profit * 0.299;
}

/**
 * [FR] France — Standard 25% (+ Surcharges)
 */
export function calculateTaxFR(profit: number): number {
  if (profit <= 0) return 0;
  return profit * 0.258;
}

/**
 * [ES] Spain — Standard 25%
 */
export function calculateTaxES(profit: number): number {
  if (profit <= 0) return 0;
  return profit * 0.25;
}

/**
 * [IT] Italy — Combined ~27.8% (IRES 24% + IRAP 3.8%)
 */
export function calculateTaxIT(profit: number): number {
  if (profit <= 0) return 0;
  return profit * 0.278;
}

/**
 * [CH] Switzerland — Combined ~14.7% (Federal + Canton Avg)
 */
export function calculateTaxCH(profit: number): number {
  if (profit <= 0) return 0;
  return profit * 0.147;
}

/**
 * [PT] Portugal — Combined ~29.5%
 */
export function calculateTaxPT(profit: number): number {
  if (profit <= 0) return 0;
  return profit * 0.295;
}

/**
 * [SG] Singapore — Partial Exemption (Effective ~17%)
 */
export function calculateTaxSG(profit: number): number {
  // GUA-01: Negative profit must yield zero tax
  if (profit <= 0) return 0;
  // Simplified Startup Exemption: 75% on first 100k, 50% on next 100k
  let exemptAmount = 0;
  const tier1 = Math.min(profit, 100_000);
  exemptAmount = fAdd(exemptAmount, fMul(tier1, 0.75));
  if (profit > 100_000) {
    const tier2 = Math.min(profit - 100_000, 100_000);
    exemptAmount = fAdd(exemptAmount, fMul(tier2, 0.50));
  }
  return fMul(fSub(profit, exemptAmount), 0.17);
}

export function calculateTaxTH(profit: number): number { return profit > 0 ? profit * 0.20 : 0; }
export function calculateTaxID(profit: number): number { return profit > 0 ? profit * 0.22 : 0; }
export function calculateTaxVN(profit: number): number { return profit > 0 ? profit * 0.20 : 0; }

/**
 * [MY] Malaysia — SME Tiered (15% / 24%)
 */
export function calculateTaxMY(profit: number): number {
  if (profit <= 0) return 0;
  const smeThreshold = 150_000; // MYR
  if (profit <= smeThreshold) return fMul(profit, 0.15);
  return fAdd(fMul(smeThreshold, 0.15), fMul(fSub(profit, smeThreshold), 0.24));
}

export function calculateTaxSA(profit: number): number { return profit > 0 ? profit * 0.20 : 0; }

/**
 * [AE] UAE — Threshold 9% (375k AED)
 */
export function calculateTaxAE(profit: number): number {
  if (profit <= 375_000) return 0;
  return fMul(fSub(profit, 375_000), 0.09);
}

/**
 * [BR] Brazil — Combined ~34% (IRPJ + Surtax + CSLL)
 */
export function calculateTaxBR(profit: number): number {
  if (profit <= 0) return 0;
  return profit * 0.34;
}
