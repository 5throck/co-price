// ============================================================
// AIG Platform — ACME Fashion Corp Sample Data (v3.0)
// Verified by: P&L Agent, Costing Agent, Sales Agent
//
// NOTE: ALL FINANCIAL VALUES ARE HELD IN USD (BASE CURRENCY)
// Exchange Rate (KRW/USD): 1,400.0
// ============================================================

import { SimulationState, ChannelConfig, ProductInfo, LaborItem, CostItem, SimulationConfig } from './types';

const KRW_USD = 1400;

export const ACME_SAMPLE_CHANNELS: ChannelConfig[] = [
  {
    id: 'd2c',
    name: 'D2C (Own Store)',
    supplyRate: 0.70,
    commissionRate: 0.04,
    mixRatio: 0.20,
    enabled: true,
  },
  {
    id: 'dept',
    name: 'Department Store',
    supplyRate: 0.35,
    commissionRate: 0.30,
    mixRatio: 0.50,
    enabled: true,
  },
  {
    id: 'online',
    name: 'Open Market (Online)',
    supplyRate: 0.48,
    commissionRate: 0.12,
    mixRatio: 0.30,
    enabled: true,
  },
];

export const ACME_PRODUCTS: ProductInfo[] = [
  {
    id: 'acme-product-a',
    name: 'Classic Tee',
    msrp: 125000 / KRW_USD,
    fixedBOM: [
      { id: 'fb-a1', name: 'Pattern & Cutting Dies', costQuadrant: 'directFixed', investmentAmount: 2000000 / KRW_USD, totalProductionCapacity: 50000, depreciationYears: 5 },
    ],
    variableBOM: [
      { id: 'vb-a1', name: 'Fabric', unitCost: 38000 / KRW_USD, annualIncreaseRate: 0.03, costQuadrant: 'directVariable' },
      { id: 'vb-a2', name: 'Trim & Label', unitCost: 5000 / KRW_USD, annualIncreaseRate: 0.02, costQuadrant: 'directVariable' },
      { id: 'vb-b3', name: 'Packaging', unitCost: 2500 / KRW_USD, annualIncreaseRate: 0.01, costQuadrant: 'indirectVariable' },
      { id: 'vb-a4', name: 'QC & Logistics (Unit)', unitCost: 17000 / KRW_USD, annualIncreaseRate: 0.04, costQuadrant: 'directVariable' },
    ],
    yearlyTargetQty: 12000, 
    volumeGrowth: { mode: 'annual_rate', annualGrowthRate: 0.8 },
    seasonalityPreset: 'fashion',
    customSeasonality: Array(12).fill(1),
    useGlobalChannels: true,
    investment: 50000000 / KRW_USD,
    depreciationYears: 5,
    maxCapacity: 20000,
    launchYear: 1,
    launchMonth: 1,
    discontinueYear: 5,
    discontinueMonth: 12,
  },
  {
    id: 'acme-product-b',
    name: 'Premium Hoodie',
    msrp: 116000 / KRW_USD,
    fixedBOM: [
      { id: 'fb-b1', name: 'Mold & Sample Cost', costQuadrant: 'directFixed', investmentAmount: 1500000 / KRW_USD, totalProductionCapacity: 40000, depreciationYears: 5 },
    ],
    variableBOM: [
      { id: 'vb-b1', name: 'Fabric (Fleece)', unitCost: 42000 / KRW_USD, annualIncreaseRate: 0.03, costQuadrant: 'directVariable' },
      { id: 'vb-b2', name: 'Trim & Zipper', unitCost: 6000 / KRW_USD, annualIncreaseRate: 0.02, costQuadrant: 'directVariable' },
      { id: 'vb-b3', name: 'Packaging', unitCost: 3000 / KRW_USD, annualIncreaseRate: 0.01, costQuadrant: 'indirectVariable' },
      { id: 'vb-b4', name: 'QC & Logistics (Unit)', unitCost: 7000 / KRW_USD, annualIncreaseRate: 0.04, costQuadrant: 'directVariable' },
    ],
    yearlyTargetQty: 2383,
    volumeGrowth: { mode: 'annual_rate', annualGrowthRate: 0.6 },
    seasonalityPreset: 'fashion',
    customSeasonality: Array(12).fill(1),
    useGlobalChannels: true,
    investment: 30000000 / KRW_USD,
    depreciationYears: 5,
    maxCapacity: 15000,
    launchYear: 1,
    launchMonth: 1,
    discontinueYear: 5,
    discontinueMonth: 12,
  },
  {
    id: 'acme-product-c',
    name: 'Cargo Pants',
    msrp: 109000 / KRW_USD,
    fixedBOM: [
      { id: 'fb-c1', name: 'Pattern Tools', costQuadrant: 'directFixed', investmentAmount: 1000000 / KRW_USD, totalProductionCapacity: 60000, depreciationYears: 5 },
    ],
    variableBOM: [
      { id: 'vb-c1', name: 'Denim Fabric', unitCost: 36000 / KRW_USD, annualIncreaseRate: 0.03, costQuadrant: 'directVariable' },
      { id: 'vb-c2', name: 'Hardware (Zippers/Buttons)', unitCost: 8000 / KRW_USD, annualIncreaseRate: 0.02, costQuadrant: 'directVariable' },
      { id: 'vb-c3', name: 'Packaging', unitCost: 2500 / KRW_USD, annualIncreaseRate: 0.01, costQuadrant: 'indirectVariable' },
      { id: 'vb-c4', name: 'QC & Logistics (Unit)', unitCost: 8000 / KRW_USD, annualIncreaseRate: 0.04, costQuadrant: 'directVariable' },
    ],
    yearlyTargetQty: 8000,
    volumeGrowth: { mode: 'annual_rate', annualGrowthRate: 0.5 },
    seasonalityPreset: 'fashion',
    customSeasonality: Array(12).fill(1),
    useGlobalChannels: true,
    investment: 20000000 / KRW_USD,
    depreciationYears: 5,
    maxCapacity: 30000,
    launchYear: 1,
    launchMonth: 1,
    discontinueYear: 5,
    discontinueMonth: 12,
  },
];

export const ACME_LABOR: LaborItem[] = [
  {
    id: 'labor-exec',
    category: 'Exec',
    title: 'Executive (CEO/CBO)',
    count: 1,
    baseSalary: 4000000 / KRW_USD,
    bonusRatio: 0.20,
    benefitsRatio: 0.095,
    severanceRatio: 0.085,
    annualIncreaseRate: 0.03,
    headcountByYear: { 1: 1, 2: 2, 3: 2, 4: 2, 5: 3 },
    costQuadrant: 'indirectFixed',
  },
  {
    id: 'labor-sales',
    category: 'Sales',
    title: 'Sales Staff',
    count: 4,
    baseSalary: 2500000 / KRW_USD,
    bonusRatio: 0.10,
    benefitsRatio: 0.095,
    severanceRatio: 0.085,
    annualIncreaseRate: 0.03,
    headcountByYear: { 1: 4, 2: 7, 3: 12, 4: 15, 5: 20 },
    costQuadrant: 'indirectFixed',
  },
  {
    id: 'labor-admin',
    category: 'Admin',
    title: 'Admin & Finance',
    count: 1,
    baseSalary: 2800000 / KRW_USD,
    bonusRatio: 0.10,
    benefitsRatio: 0.095,
    severanceRatio: 0.085,
    annualIncreaseRate: 0.03,
    headcountByYear: { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5 },
    costQuadrant: 'indirectFixed',
  },
];

export const ACME_EXPENSES: CostItem[] = [
  {
    id: 'exp-delivery',
    name: 'Delivery & Logistics (Variable)',
    category: 'variable_sga',
    isVariable: true,
    variableRatio: 0.005,
    monthlyDistribution: Array(12).fill(1),
    monthlyAmounts: [],
    costQuadrant: 'indirectVariable',
  },
  {
    id: 'exp-entertainment',
    name: 'Entertainment & Hospitality',
    category: 'variable_sga',
    isVariable: true,
    variableRatio: 0.005,
    monthlyDistribution: Array(12).fill(1),
    monthlyAmounts: [],
    costQuadrant: 'indirectVariable',
  },
  {
    id: 'exp-rent',
    name: 'Office / Showroom Rent',
    category: 'fixed_sga',
    isVariable: false,
    yearlyAmount: 28800000 / KRW_USD,
    monthlyDistribution: Array(12).fill(1),
    monthlyAmounts: [],
    costQuadrant: 'indirectFixed',
  },
  {
    id: 'exp-advertising',
    name: 'Advertising & Marketing',
    category: 'advertising',
    isVariable: false,
    yearlyAmount: 36000000 / KRW_USD,
    monthlyDistribution: Array(12).fill(1),
    monthlyAmounts: [],
    costQuadrant: 'indirectFixed',
  },
  {
    id: 'exp-telecom',
    name: 'Telecom & IT',
    category: 'fixed_sga',
    isVariable: false,
    yearlyAmount: 3840000 / KRW_USD,
    monthlyDistribution: Array(12).fill(1),
    monthlyAmounts: [],
    costQuadrant: 'indirectFixed',
  },
  {
    id: 'exp-vehicle',
    name: 'Vehicle & Transportation',
    category: 'fixed_sga',
    isVariable: false,
    yearlyAmount: 28800000 / KRW_USD,
    monthlyDistribution: Array(12).fill(1),
    monthlyAmounts: [],
    costQuadrant: 'indirectFixed',
  },
  {
    id: 'exp-education',
    name: 'Training & Education',
    category: 'fixed_sga',
    isVariable: false,
    yearlyAmount: 2880000 / KRW_USD,
    monthlyDistribution: Array(12).fill(1),
    monthlyAmounts: [],
    costQuadrant: 'indirectFixed',
  },
  {
    id: 'exp-misc',
    name: 'Miscellaneous Fixed Expenses',
    category: 'fixed_sga',
    isVariable: false,
    yearlyAmount: 1920000 / KRW_USD,
    monthlyDistribution: Array(12).fill(1),
    monthlyAmounts: [],
    costQuadrant: 'indirectFixed',
  },
];

export const ACME_SIMULATION_CONFIG: SimulationConfig = {
  channels: ACME_SAMPLE_CHANNELS,
  volumeGrowthMode: 'annual_rate' as const,
  defaultAnnualGrowthRate: 0.5, 
  seasonalityPreset: 'fashion' as const,
  customSeasonality: Array(12).fill(1),
  simulationPeriodYears: 5,
  targetMultiplier: 5.0,
  capitalStock: 1000000,
  arDays: 30,
  inventoryDays: 45,
  apDays: 30,
  globalInflationRate: 0.03,
  defaultBenefitsRatio: 0.095,
  defaultSeveranceRatio: 0.085,
  laborScaling: {
    enabled: true,
    rules: {
      Sales: { initialCount: 1, triggerType: 'revenue', triggerThreshold: 500000000 / KRW_USD, leaderSpan: 5, hiringLag: 2 },
      Mfg: { initialCount: 1, triggerType: 'volume', triggerThreshold: 2000, leaderSpan: 5, hiringLag: 2 },
      Admin: { initialCount: 1, triggerType: 'fixed', triggerThreshold: 0, leaderSpan: 10, hiringLag: 0 },
    },
    salaryMatrix: {
      Sales: { CEO: 100000000 / KRW_USD, Leader: 60000000 / KRW_USD, Member: 36000000 / KRW_USD },
      Mfg: { CEO: 100000000 / KRW_USD, Leader: 55000000 / KRW_USD, Member: 32000000 / KRW_USD },
      Admin: { CEO: 100000000 / KRW_USD, Leader: 55000000 / KRW_USD, Member: 34000000 / KRW_USD },
    }
  }
};

export function getAcmeSampleState(): Omit<SimulationState, 'project' | 'locale' | 'currency'> {
  return {
    config: ACME_SIMULATION_CONFIG,
    products: ACME_PRODUCTS,
    labor: ACME_LABOR,
    expenses: ACME_EXPENSES,
    region: 'US',
  };
}

// ============================================================
// K-Beauty Cosmetics Sample Data
// Target: 10대/20대 Z세대/밀레니얼 타겟 K-Beauty 브랜드
// ============================================================

import { KBEAUTY_DEFAULT_STATE, KBEAUTY_CHANNELS, KBEAUTY_PRODUCTS, KBEAUTY_LABOR, KBEAUTY_COSTS } from './kbeautySampleData';

export function getKBeautySampleState(): Omit<SimulationState, 'project' | 'locale' | 'currency'> {
  return {
    config: {
      currency: { code: 'KRW', symbol: '₩', exchangeRate: 1350 },
      startYear: 2026,
      startMonth: 1,
      projectionMonths: 60,
      maxCapacity: 200000,
      inventoryDays: 30,
      arDays: 45,
      apDays: 60,
    },
    channels: KBEAUTY_CHANNELS,
    products: KBEAUTY_PRODUCTS,
    labor: KBEAUTY_LABOR,
    expenses: KBEAUTY_COSTS,
    region: 'KR',
  };
}
