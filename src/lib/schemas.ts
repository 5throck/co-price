import { z } from 'zod';
import { CostQuadrant, ExpenseCategory, LaborFunction, LaborHierarchy, Locale, Region, SeasonalityPreset, SgaCalcMethod, VolumeGrowthMode } from './types';

export const ZLocale = z.enum(['en', 'ko', 'de', 'fr', 'es', 'it', 'ar', 'zh', 'ja', 'th', 'id', 'vi', 'pt', 'ms', 'zhtw']);
export const ZRegion = z.enum([
  'GLOBAL', 'NORTH_AMERICA', 'SOUTH_AMERICA', 
  'EUROPE', 'MIDDLE_EAST', 
  'SOUTHEAST_ASIA', 'EAST_ASIA', 'SOUTH_ASIA', 
  'OCEANIA', 'KR', 'US', 'JP', 'CN', 'UK', 'FR', 'DE', 'ES', 'IT', 'SA', 'AE', 'SG', 'TH', 'BR', 'AU', 'ID', 'VN', 'CA', 'MY', 'TW', 'CH', 'PT'
]);
export const ZCostQuadrant = z.enum(['directVariable', 'directFixed', 'indirectVariable', 'indirectFixed']);

export const ZCurrencyInfo = z.object({
  code: z.string(),
  symbol: z.string(),
  exchangeRate: z.number().positive(),
});

export const ZChannelConfig = z.object({
  id: z.string(),
  name: z.string(),
  supplyRate: z.number().min(0).max(1),
  commissionRate: z.number().min(0).max(1),
  mixRatio: z.number().min(0).max(1),
  enabled: z.boolean(),
});

// [Ref: BIZ_LOGIC.GUA-03] Component mix ratios per product must satisfy Σ Ratio = 1.0
const MIX_RATIO_TOLERANCE = 0.001;
export const isChannelMixValid = (channels: { mixRatio: number }[]): boolean =>
  channels.length === 0 ||
  Math.abs(channels.reduce((sum, c) => sum + c.mixRatio, 0) - 1) <= MIX_RATIO_TOLERANCE;

export const ZChannelConfigList = ZChannelConfig.array().refine(isChannelMixValid, {
  message: `GUA-03: Channel mix ratios must sum to 1.0 (±${MIX_RATIO_TOLERANCE})`,
});

export const ZVolumeGrowthMode = z.enum(['annual_rate', 'annual_absolute', 'half_year', 'quarterly', 'monthly']);

export const ZVolumeGrowthConfig = z.object({
  mode: ZVolumeGrowthMode,
  annualGrowthRate: z.number().optional(),
  yearlyTargets: z.object({
    y1: z.number().int().min(1),
    y2: z.number().int().min(1),
    y3: z.number().int().min(1),
    y4: z.number().int().min(1),
    y5: z.number().int().min(1),
  }).optional(),
  halfYearTargets: z.object({
    y1h1: z.number().int().min(1), y1h2: z.number().int().min(1),
    y2h1: z.number().int().min(1), y2h2: z.number().int().min(1),
    y3h1: z.number().int().min(1), y3h2: z.number().int().min(1),
    y4h1: z.number().int().min(1), y4h2: z.number().int().min(1),
    y5h1: z.number().int().min(1), y5h2: z.number().int().min(1),
  }).optional(),
  quarterlyTargets: z.object({
    y1q1: z.number().int().min(1), y1q2: z.number().int().min(1), y1q3: z.number().int().min(1), y1q4: z.number().int().min(1),
    y2q1: z.number().int().min(1), y2q2: z.number().int().min(1), y2q3: z.number().int().min(1), y2q4: z.number().int().min(1),
    y3q1: z.number().int().min(1), y3q2: z.number().int().min(1), y3q3: z.number().int().min(1), y3q4: z.number().int().min(1),
    y4q1: z.number().int().min(1), y4q2: z.number().int().min(1), y4q3: z.number().int().min(1), y4q4: z.number().int().min(1),
    y5q1: z.number().int().min(1), y5q2: z.number().int().min(1), y5q3: z.number().int().min(1), y5q4: z.number().int().min(1),
  }).optional(),
  monthlyTargets: z.array(z.number().int().min(1)).optional(),
});

export const ZSeasonalityPreset = z.enum(['uniform', 'fashion', 'electronics', 'fmcg', 'custom']);

export const ZFixedBOMItem = z.object({
  id: z.string(),
  name: z.string(),
  costQuadrant: ZCostQuadrant,
  investmentAmount: z.number().positive(),
  totalProductionCapacity: z.number().int().min(1),
  depreciationYears: z.number().int().min(1),
});

export const ZVariableBOMItem = z.object({
  id: z.string(),
  name: z.string(),
  unitCost: z.number().positive(),
  annualIncreaseRate: z.number().optional(),
  costQuadrant: ZCostQuadrant,
});

export const ZMultiYearPlan = z.record(
  z.coerce.number(),
  z.object({
    channelMix: z.record(z.string(), z.number().min(0).max(1)),
    channelMSRP: z.record(z.string(), z.number().positive()),
    channelSupplyAdjustment: z.record(z.string(), z.number()).optional(),
    channelSupplyAdjustmentMode: z.record(z.string(), z.enum(['percent', 'absolute'])).optional(),
    referencePriceOverride: z.number().positive().optional(),
    targetMultiplierOverride: z.number().positive().optional(),
  })
);

export const ZProductInfo = z.object({
  id: z.string(),
  name: z.string(),
  msrp: z.number().positive(),
  fixedBOM: z.array(ZFixedBOMItem),
  variableBOM: z.array(ZVariableBOMItem),

  yearlyTargetQty: z.number().int().min(1),
  volumeGrowth: ZVolumeGrowthConfig,
  annualPriceGrowthRate: z.number().optional(),

  seasonalityPreset: ZSeasonalityPreset,
  customSeasonality: z.array(z.number()),

  useGlobalChannels: z.boolean(),
  channels: ZChannelConfigList.optional(),
  
  channelSales: z.record(
    z.string(),
    z.object({
      yearlyTargetQty: z.number().int().min(1),
      seasonalityPreset: ZSeasonalityPreset,
      customSeasonality: z.array(z.number()).optional(),
      priceAdjustment: z.record(z.string(), z.number()).optional(),
    })
  ).optional(),

  multiYearPlan: ZMultiYearPlan.optional(),

  launchYear: z.number().int().min(1).max(10),
  launchMonth: z.number().int().min(1).max(12),
  discontinueYear: z.number().int().min(1).max(10),
  discontinueMonth: z.number().int().min(1).max(12),

  investment: z.number().positive(),
  depreciationYears: z.number().int().min(1),
  maxCapacity: z.number().int().min(1).optional(),
});

export const ZLaborHierarchy = z.enum(['CEO', 'Leader', 'Member']);
export const ZLaborFunction = z.enum(['Sales', 'Mfg', 'Admin']);

export const ZLaborScalingRule = z.object({
  initialCount: z.number().int().min(0),
  triggerType: z.enum(['revenue', 'volume', 'fixed']),
  triggerThreshold: z.number().min(0),
  leaderSpan: z.number().int().min(1),
  hiringLag: z.number().int().min(0),
});

export const ZLaborScalingConfig = z.object({
  enabled: z.boolean(),
  rules: z.object({
    Sales: ZLaborScalingRule,
    Mfg: ZLaborScalingRule,
    Admin: ZLaborScalingRule,
  }),
  salaryMatrix: z.record(
    z.string(),
    z.record(z.string(), z.number().positive())
  ),
});

export const ZLaborItem = z.object({
  id: z.string(),
  category: z.enum(['Sales', 'Admin', 'Exec', 'Mfg']),
  title: z.string(),
  count: z.number().int().min(0),
  baseSalary: z.number().positive(),
  bonusRatio: z.number().min(0).max(1),
  benefitsRatio: z.number().min(0).max(1),
  severanceRatio: z.number().min(0).max(1),
  annualIncreaseRate: z.number(),
  
  headcountByYear: z.record(z.coerce.number(), z.number().int().min(0)).optional(),
  salaryByYear: z.record(z.coerce.number(), z.number().positive()).optional(),
  costQuadrant: ZCostQuadrant.optional(),
});

export const ZExpenseCategory = z.enum([
  'channel_commission', 'variable_sga', 'fixed_sga', 'advertising', 'mfg_overhead'
]);
export const ZSgaCalcMethod = z.enum(['revenue_ratio', 'per_person', 'direct_input']);

export const ZCostItem = z.object({
  id: z.string(),
  name: z.string(),
  category: ZExpenseCategory,
  isVariable: z.boolean(),
  costQuadrant: ZCostQuadrant.optional(),
  isLaborManaged: z.boolean().optional(),
  
  calcMethod: ZSgaCalcMethod.optional(),
  perPersonAmount: z.number().positive().optional(),
  headcountFilter: z.object({
    functions: z.array(ZLaborFunction).optional(),
    hierarchies: z.array(ZLaborHierarchy).optional(),
  }).optional(),
  useInflation: z.boolean().optional(),
  
  variableRatio: z.number().min(0).max(1).optional(),
  linkedChannelIds: z.array(z.string()).optional(),
  
  yearlyAmount: z.number().min(0).optional(),
  amountByYear: z.record(z.coerce.number(), z.number().min(0)).optional(),
  monthlyDistribution: z.array(z.number()),
  monthlyAmounts: z.array(z.number()),
});

export const ZSimulationConfig = z.object({
  channels: ZChannelConfigList,
  volumeGrowthMode: ZVolumeGrowthMode,
  defaultAnnualGrowthRate: z.number(),
  seasonalityPreset: ZSeasonalityPreset,
  customSeasonality: z.array(z.number()),
  simulationPeriodYears: z.number().int().min(1),
  targetMultiplier: z.number().positive().optional(),
  strategyLock: z.boolean().optional(),
  
  capitalStock: z.number().min(1).max(10000000),
  arDays: z.number().int().min(0),
  inventoryDays: z.number().int().min(0),
  apDays: z.number().int().min(0),
  accruedExpensesDays: z.number().int().min(0).optional(),
  taxRate: z.number().min(0).max(1).optional(),
  wacc: z.number().min(0).max(1).optional(),

  globalInflationRate: z.number(),
  defaultBenefitsRatio: z.number().min(0).max(1),
  defaultSeveranceRatio: z.number().min(0).max(1),

  laborScaling: ZLaborScalingConfig,
});

export const ZSimulationState = z.object({
  project: z.object({
    id: z.string(),
    name: z.string(),
    industry: z.string(),
    createdAt: z.date(),
  }).optional(),
  config: ZSimulationConfig,
  products: z.array(ZProductInfo),
  labor: z.array(ZLaborItem),
  expenses: z.array(ZCostItem),
  locale: ZLocale.optional(),
  region: ZRegion.optional(),
  currency: ZCurrencyInfo.optional(),
});

export const ZIncomeStatementModel = z.object({
  id: z.string(),
  financialStatementId: z.string(),
  revenue: z.number(),
  cogsVariable: z.number(),
  cogsFixed: z.number(),
  grossProfit: z.number(),
  sgaVariable: z.number(),
  sgaFixed: z.number(),
  depreciation: z.number(),
  amortization: z.number(),
  ebitda: z.number(),
  operatingProfit: z.number(),
  interestExpense: z.number(),
  interestIncome: z.number(),
  ebt: z.number(),
  taxes: z.number(),
  netIncome: z.number(),
});

export const ZBalanceSheetModel = z.object({
  id: z.string(),
  financialStatementId: z.string(),
  cashAndEquivalents: z.number(),
  accountsReceivable: z.number(),
  inventory: z.number(),
  prepaidExpenses: z.number(),
  totalCurrentAssets: z.number(),
  grossPPE: z.number(),
  accumulatedDepreciation: z.number(),
  netPPE: z.number(),
  intangibleAssets: z.number(),
  totalNonCurrentAssets: z.number(),
  totalAssets: z.number(),
  accountsPayable: z.number(),
  accruedExpenses: z.number(),
  taxesPayable: z.number(),
  shortTermDebt: z.number(),
  deferredRevenue: z.number(),
  totalCurrentLiabs: z.number(),
  longTermDebt: z.number(),
  totalNonCurrentLiabs: z.number(),
  totalLiabilities: z.number(),
  retainedEarnings: z.number(),
  capitalStock: z.number(),
  totalEquity: z.number(),
});

export const ZCashFlowStatementModel = z.object({
  id: z.string(),
  financialStatementId: z.string(),
  netIncome: z.number(),
  depreciationAndAmort: z.number(),
  changeInAR: z.number(),
  changeInInventory: z.number(),
  changeInPrepaid: z.number(),
  changeInAP: z.number(),
  changeInAccrued: z.number(),
  changeInTaxesPayable: z.number(),
  changeInDeferredRev: z.number(),
  cashFromOperations: z.number(),
  capitalExpenditures: z.number(),
  cashFromInvesting: z.number(),
  shortTermDebtIssued: z.number(),
  longTermDebtIssued: z.number(),
  equityIssued: z.number(),
  dividendsPaid: z.number(),
  cashFromFinancing: z.number(),
  netChangeInCash: z.number(),
  beginningCashBalance: z.number(),
  endingCashBalance: z.number(),
});

export const ZFinancialStatementModel = z.object({
  id: z.string(),
  projectId: z.string(),
  year: z.number().int().min(1),
  month: z.number().int().min(0).max(12),
  createdAt: z.date(),
  updatedAt: z.date(),
  incomeStatement: ZIncomeStatementModel.optional(),
  balanceSheet: ZBalanceSheetModel.optional(),
  cashFlow: ZCashFlowStatementModel.optional(),
});
