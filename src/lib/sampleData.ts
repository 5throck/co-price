// ============================================================
// AIG Platform — ACME Fashion Corp Sample Data (v3.0)
// Verified by: P&L Agent, Costing Agent, Sales Agent
//
// NOTE: ALL FINANCIAL VALUES ARE HELD IN USD (BASE CURRENCY)
// Exchange Rate (KRW/USD): 1,400.0
// ============================================================

import { SimulationState, ChannelConfig, ProductInfo, LaborItem, CostItem, BusinessRule } from './types';
import INITIAL_RULES from './engine/rules.json';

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
      { id: 'fb-a1', name: 'Pattern & Cutting Dies', amount: 2000000 / KRW_USD },
    ],
    variableBOM: [
      { id: 'vb-a1', name: 'Fabric', unitCost: 38000 / KRW_USD },
      { id: 'vb-a2', name: 'Trim & Label', unitCost: 5000 / KRW_USD },
      { id: 'vb-a3', name: 'Packaging', unitCost: 2500 / KRW_USD },
      { id: 'vb-a4', name: 'QC & Logistics (Unit)', unitCost: 17000 / KRW_USD },
    ],
    yearlyTargetQty: 1600,
    volumeGrowth: {
      mode: 'annual_rate',
      annualGrowthRate: 0.8,
    },
    seasonalityPreset: 'fashion',
    customSeasonality: [1,1,1,1,1,1,1,1,1,1,1,1],
    useGlobalChannels: true,
    investment: 50000000 / KRW_USD,
    depreciationYears: 5,
    maxCapacity: 20000,
    launchYear: 1,
    discontinueYear: 5,
  },
  {
    id: 'acme-product-b',
    name: 'Premium Hoodie',
    msrp: 116000 / KRW_USD,
    fixedBOM: [
      { id: 'fb-b1', name: 'Mold & Sample Cost', amount: 1500000 / KRW_USD },
    ],
    variableBOM: [
      { id: 'vb-b1', name: 'Fabric (Fleece)', unitCost: 42000 / KRW_USD },
      { id: 'vb-b2', name: 'Trim & Zipper', unitCost: 6000 / KRW_USD },
      { id: 'vb-b3', name: 'Packaging', unitCost: 3000 / KRW_USD },
      { id: 'vb-b4', name: 'QC & Logistics (Unit)', unitCost: 7000 / KRW_USD },
    ],
    yearlyTargetQty: 2383,
    volumeGrowth: {
      mode: 'annual_rate',
      annualGrowthRate: 0.6,
    },
    seasonalityPreset: 'fashion',
    customSeasonality: [1,1,1,1,1,1,1,1,1,1,1,1],
    useGlobalChannels: true,
    investment: 30000000 / KRW_USD,
    depreciationYears: 5,
    maxCapacity: 15000,
    launchYear: 1,
    discontinueYear: 5,
  },
  {
    id: 'acme-product-c',
    name: 'Cargo Pants',
    msrp: 109000 / KRW_USD,
    fixedBOM: [
      { id: 'fb-c1', name: 'Pattern Tools', amount: 1000000 / KRW_USD },
    ],
    variableBOM: [
      { id: 'vb-c1', name: 'Denim Fabric', unitCost: 36000 / KRW_USD },
      { id: 'vb-c2', name: 'Hardware (Zippers/Buttons)', unitCost: 8000 / KRW_USD },
      { id: 'vb-c3', name: 'Packaging', unitCost: 2500 / KRW_USD },
      { id: 'vb-c4', name: 'QC & Logistics (Unit)', unitCost: 8000 / KRW_USD },
    ],
    yearlyTargetQty: 3974,
    volumeGrowth: {
      mode: 'annual_rate',
      annualGrowthRate: 0.5,
    },
    seasonalityPreset: 'fashion',
    customSeasonality: [1,1,1,1,1,1,1,1,1,1,1,1],
    useGlobalChannels: true,
    investment: 20000000 / KRW_USD,
    depreciationYears: 5,
    maxCapacity: 30000,
    launchYear: 1,
    discontinueYear: 5,
  },
];

export const ACME_LABOR: LaborItem[] = [
  {
    id: 'labor-exec',
    category: 'Exec',
    title: 'Executive (CEO/CBO)',
    count: 1,
    baseSalary: 4000000 / KRW_USD,
    bonusRatio: 20,
    benefitsRatio: 9.5,
    severanceRatio: 8.5,
    annualIncreaseRate: 3,
    headcountByYear: { 1: 1, 2: 2, 3: 2, 4: 2, 5: 3 },
  },
  {
    id: 'labor-sales',
    category: 'Sales',
    title: 'Sales Staff',
    count: 4,
    baseSalary: 2500000 / KRW_USD,
    bonusRatio: 10,
    benefitsRatio: 9.5,
    severanceRatio: 8.5,
    annualIncreaseRate: 3,
    headcountByYear: { 1: 4, 2: 7, 3: 12, 4: 15, 5: 20 },
  },
  {
    id: 'labor-admin',
    category: 'Admin',
    title: 'Admin & Finance',
    count: 1,
    baseSalary: 2800000 / KRW_USD,
    bonusRatio: 10,
    benefitsRatio: 9.5,
    severanceRatio: 8.5,
    annualIncreaseRate: 3,
    headcountByYear: { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5 },
  },
];

export const ACME_EXPENSES: CostItem[] = [
  {
    id: 'exp-comm-dept',
    name: 'Department Store Concession Fee',
    category: 'channel_commission',
    isVariable: true,
    linkedChannelId: 'dept',
    monthlyDistribution: [1,1,1,1,1,1,1,1,1,1,1,1],
    monthlyAmounts: [],
  },
  {
    id: 'exp-comm-online',
    name: 'Open Market Platform Fee',
    category: 'channel_commission',
    isVariable: true,
    linkedChannelId: 'online',
    monthlyDistribution: [1,1,1,1,1,1,1,1,1,1,1,1],
    monthlyAmounts: [],
  },
  {
    id: 'exp-comm-d2c',
    name: 'D2C Payment Processing Fee',
    category: 'channel_commission',
    isVariable: true,
    linkedChannelId: 'd2c',
    monthlyDistribution: [1,1,1,1,1,1,1,1,1,1,1,1],
    monthlyAmounts: [],
  },
  {
    id: 'exp-delivery',
    name: 'Delivery & Logistics (Variable)',
    category: 'variable_sga',
    isVariable: true,
    variableRatio: 0.5,
    monthlyDistribution: [1,1,1,1,1,1,1,1,1,1,1,1],
    monthlyAmounts: [],
  },
  {
    id: 'exp-entertainment',
    name: 'Entertainment & Hospitality',
    category: 'variable_sga',
    isVariable: true,
    variableRatio: 0.5,
    monthlyDistribution: [1,1,1,1,1,1,1,1,1,1,1,1],
    monthlyAmounts: [],
  },
  {
    id: 'exp-rent',
    name: 'Office / Showroom Rent',
    category: 'fixed_sga',
    isVariable: false,
    yearlyAmount: 28800000 / KRW_USD,
    monthlyDistribution: [1,1,1,1,1,1,1,1,1,1,1,1],
    monthlyAmounts: [],
  },
  {
    id: 'exp-advertising',
    name: 'Advertising & Marketing',
    category: 'advertising',
    isVariable: false,
    yearlyAmount: 36000000 / KRW_USD,
    monthlyDistribution: [1,1,1,1,1,1,1,1,1,1,1,1],
    monthlyAmounts: [],
  },
  {
    id: 'exp-telecom',
    name: 'Telecom & IT',
    category: 'fixed_sga',
    isVariable: false,
    yearlyAmount: 3840000 / KRW_USD,
    monthlyDistribution: [1,1,1,1,1,1,1,1,1,1,1,1],
    monthlyAmounts: [],
  },
  {
    id: 'exp-vehicle',
    name: 'Vehicle & Transportation',
    category: 'fixed_sga',
    isVariable: false,
    yearlyAmount: 28800000 / KRW_USD,
    monthlyDistribution: [1,1,1,1,1,1,1,1,1,1,1,1],
    monthlyAmounts: [],
  },
  {
    id: 'exp-education',
    name: 'Training & Education',
    category: 'fixed_sga',
    isVariable: false,
    yearlyAmount: 2880000 / KRW_USD,
    monthlyDistribution: [1,1,1,1,1,1,1,1,1,1,1,1],
    monthlyAmounts: [],
  },
  {
    id: 'exp-misc',
    name: 'Miscellaneous Fixed Expenses',
    category: 'fixed_sga',
    isVariable: false,
    yearlyAmount: 1920000 / KRW_USD,
    monthlyDistribution: [1,1,1,1,1,1,1,1,1,1,1,1],
    monthlyAmounts: [],
  },
];

export const ACME_SIMULATION_CONFIG = {
  channels: ACME_SAMPLE_CHANNELS,
  volumeGrowthMode: 'annual_rate' as const,
  defaultAnnualGrowthRate: 0.5, 
  seasonalityPreset: 'fashion' as const,
  customSeasonality: [1,1,1,1,1,1,1,1,1,1,1,1],
  simulationPeriodYears: 5,
  capitalStock: 1000000,
  arDays: 30,
  inventoryDays: 45,
  apDays: 30,
};

export function getAcmeSampleState(): Omit<SimulationState, 'project' | 'locale' | 'currency'> {
  return {
    config: ACME_SIMULATION_CONFIG,
    products: ACME_PRODUCTS,
    labor: ACME_LABOR,
    expenses: ACME_EXPENSES,
    rules: INITIAL_RULES as BusinessRule[],
    region: 'KR',
  };
}
