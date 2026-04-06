// ============================================================
// AIG Platform — Core Type Definitions (v2.0)
// Reviewed by: Architecture Agent, Costing Agent, P&L Agent,
//              Sales Agent, Global Strategy Agent
// ============================================================

export type Locale = 'en' | 'ko';
export type Region = 'KR' | 'US' | 'GLOBAL';

export interface CurrencyInfo {
  code: string;
  symbol: string;
  exchangeRate: number; // Rate relative to USD (base)
}

// --- Channel Configuration ---
export interface ChannelConfig {
  id: string;
  name: string;             // "D2C", "Department Store", "Open Market", "Wholesale"
  supplyRate: number;       // % of MSRP → e.g. 0.70 = 70% of MSRP goes to supplier
  commissionRate: number;   // Platform/concession fee % of channel revenue
  mixRatio: number;         // % of total volume sold through this channel (0–1, must sum to 1)
  enabled: boolean;
}

// --- Volume Growth Strategy ---
export type VolumeGrowthMode =
  | 'annual_rate'       // Y2 = Y1 × (1 + rate), ..., Y5 = Y4 × (1 + rate)
  | 'annual_absolute'   // Y1–Y5 total qty specified directly
  | 'half_year'         // H1/H2 qty specified per year
  | 'quarterly'         // Q1/Q2/Q3/Q4 qty specified per year
  | 'monthly';          // All 60 months individually specified

export interface VolumeGrowthConfig {
  mode: VolumeGrowthMode;
  annualGrowthRate?: number; // Used when mode='annual_rate' (e.g., 0.10 = +10%/yr)
  yearlyTargets?: { y1: number; y2: number; y3: number; y4: number; y5: number }; // mode='annual_absolute'
  halfYearTargets?: {         // mode='half_year'
    y1h1: number; y1h2: number;
    y2h1: number; y2h2: number;
    y3h1: number; y3h2: number;
    y4h1: number; y4h2: number;
    y5h1: number; y5h2: number;
  };
  quarterlyTargets?: {        // mode='quarterly'
    y1q1: number; y1q2: number; y1q3: number; y1q4: number;
    y2q1: number; y2q2: number; y2q3: number; y2q4: number;
    y3q1: number; y3q2: number; y3q3: number; y3q4: number;
    y4q1: number; y4q2: number; y4q3: number; y4q4: number;
    y5q1: number; y5q2: number; y5q3: number; y5q4: number;
  };
  monthlyTargets?: number[];   // mode='monthly' — 60 numbers
}

// --- Seasonality Presets ---
export type SeasonalityPreset = 'uniform' | 'fashion' | 'electronics' | 'fmcg' | 'custom';

export const SEASONALITY_PROFILES: Record<SeasonalityPreset, number[]> = {
  uniform:     [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  fashion:     [0.5, 0.5, 0.8, 1.0, 1.0, 0.8, 0.6, 0.7, 1.0, 1.2, 1.5, 1.8],
  electronics: [0.8, 0.7, 0.9, 1.0, 1.0, 1.1, 1.0, 1.0, 1.1, 1.2, 1.5, 1.7],
  fmcg:        [1.0, 0.9, 1.0, 1.0, 1.1, 1.2, 1.3, 1.2, 1.1, 1.0, 0.9, 1.3],
  custom:      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
};

// --- BOM Components ---
export interface FixedBOMItem {
  id: string;
  name: string;
  amount: number;         // One-time CAPEX (Year 1, Month 1)
}

export interface VariableBOMItem {
  id: string;
  name: string;
  unitCost: number;       // Per-unit material cost
}

// --- Product Definition ---
export interface ProductInfo {
  id: string;
  name: string;
  msrp: number;           // Manufacturer's Suggested Retail Price
  fixedBOM: FixedBOMItem[];
  variableBOM: VariableBOMItem[];

  // Volume
  yearlyTargetQty: number;       // Y1 total (base)
  volumeGrowth: VolumeGrowthConfig;
  annualPriceGrowthRate?: number; // % growth/decline per year for MSRP (e.g. 0.05 = +5%/yr)

  // Seasonality (Product-level override; fallback if channelSales not used)
  seasonalityPreset: SeasonalityPreset;
  customSeasonality: number[];   // 12 monthly weights (used when preset='custom')

  // Channels & Sales Plan
  useGlobalChannels: boolean;
  channels?: ChannelConfig[];    // Active channels for this product
  
  // Channel-specific planning (New Focus)
  channelSales?: Record<string, { 
    yearlyTargetQty: number; 
    seasonalityPreset: SeasonalityPreset;
    customSeasonality?: number[];
  }>;
  
  // Advanced Channel Strategy (v2.2)
  multiYearPlan?: MultiYearPlan;

  // Lifecycle & Status (PLM)
  launchYear: number;            // Year product enters the market (1-10)
  discontinueYear: number;       // Year product exits the market (1-10)

  // Investment & Production Cost (CAPEX)
  investment: number;            // Total CAPEX
  depreciationYears: number;     // Useful life for depreciation
  maxCapacity?: number;          // Total capable production capacity per year
  minProductionQty?: number;     // Minimum production/sales threshold for efficiency
}

export interface MultiYearPlan {
  [year: number]: {
    channelMix: Record<string, number>;    // mapping channelId -> ratio (0.0–1.0)
    channelMSRP: Record<string, number>;   // mapping channelId -> custom MSRP (Absolute)
    channelPriceRatio?: Record<string, number>; // mapping channelId -> adjustment ratio (Relative to Ref)
    referencePriceOverride?: number;       // Manual Reference Price for the year
  };
}

// --- Labor ---
export interface LaborItem {
  id: string;
  category: 'Sales' | 'Admin' | 'Exec' | 'Mfg';
  title: string;          // Job title
  count: number;          // Y1 headcount (base)
  baseSalary: number;     // Monthly base salary (Y1)
  bonusRatio: number;     // % of annual salary
  benefitsRatio: number;  // 4대보험 % (typically 9.5%)
  severanceRatio: number; // 퇴직급여 % (typically 8.5%)
  annualIncreaseRate: number; // % per year
  
  // Year-specific overrides (Y1-Y5)
  // If set, these values override the auto-calculated values for that year
  headcountByYear?: Record<number, number>; 
  salaryByYear?: Record<number, number>;
}

// --- SGA Expense Items ---
export type ExpenseCategory =
  | 'channel_commission'   // Channel fees (variable, per channel)
  | 'variable_sga'         // Variable SGA (% of revenue)
  | 'fixed_sga'            // Fixed SGA (monthly amount)
  | 'advertising'          // Marketing/Advertising (fixed or variable)
  | 'mfg_overhead';        // Manufacturing overhead

export interface CostItem {
  id: string;
  name: string;
  category: ExpenseCategory;
  isVariable: boolean;
  // For variable items
  variableRatio?: number;      // % of revenue
  linkedChannelId?: string;    // For channel_commission, which channel does this apply to
  // For fixed items
  yearlyAmount?: number;       // Base amount (Y1 or default)
  amountByYear?: Record<number, number>; // Manual overrides for specific years (1-5)
  monthlyDistribution: number[]; // 12 monthly weights
  monthlyAmounts: number[];      // Computed values for chart display
}

// --- Global Simulation Configuration ---
export interface SimulationConfig {
  channels: ChannelConfig[];                     // Global channel mix (can be overridden per product)
  volumeGrowthMode: VolumeGrowthMode;            // Default growth mode for new products
  defaultAnnualGrowthRate: number;               // Default annual growth rate (e.g., 1.0 = 100% = doubling)
  seasonalityPreset: SeasonalityPreset;
  customSeasonality: number[];                   // Global custom seasonality weights
  simulationPeriodYears: number;                 // Planning horizon (Default: 5)
  targetMultiplier?: number;                     // Strategic pricing target (e.g., 5.0x for Luxury)
  strategyLock?: boolean;                        // If true, certain calculated fields are protected
  
  // --- New Expert Financial Config ---
  capitalStock: number;                          // Starting Paid-in Capital (Base Currency)
  arDays: number;                                // Accounts Receivable Days (DSO) - default 30-45
  inventoryDays: number;                         // Inventory Days (DIO) - default 30-60
  apDays: number;                                // Accounts Payable Days (DPO) - default 30-45
  taxRate?: number;                              // Global flat tax fallback (Progressive is default in engine)
  wacc?: number;                                 // Weighted Average Cost of Capital (for NPV/DCF)
}

// --- P&L Monthly Result ---
export interface MonthlyData {
  month: number;
  year: number;
  monthName: string;
  qty: number;
  revenue: number;               // Net revenue (after channel supply rates)
  msrpRevenue: number;           // Gross MSRP value (before channel discounts)

  // COGS breakdown
  cogsMaterialFixed: number;     // Fixed BOM CAPEX / Depreciation
  cogsMaterialVariable: number;  // Variable BOM × qty
  cogsLabor: number;             // Mfg labor
  cogsOverhead: number;          // Mfg overhead (Fixed/Variable)
  
  variableCogs: number;          // Aggregated Variable COGS
  fixedCogs: number;             // Aggregated Fixed COGS

  // SGA breakdown (20 Standard Items potentially grouped)
  sgaLabor: number;              // Sales/Admin/Exec labor
  sgaFixed: number;              // Fixed SGA expenses
  sgaVariable: number;           // Variable SGA (excl. channel commission)
  sgaChannelCommission: number;  // Channel commission expense

  // P&L
  totalCost: number;
  ebitda: number;
  grossProfit: number;           // Revenue - COGS
  operatingProfit: number;       // EBIT (Revenue - Total Cost)
  taxExpense: number;            // Progressive Tax Charge
  netIncome: number;             // OP - Tax
  
  margin: number;                // OP / Revenue %
  grossMargin: number;           // GP / Revenue %
  netMargin: number;             // NI / Revenue %

  // Balance Sheet (Monthly Snapshot)
  cash: number;
  accountsReceivable: number;
  inventory: number;
  netFixedAssets: number;
  accountsPayable: number;
  totalAssets: number;
  totalLiabilities: number;
  capitalStock: number;
  retainedEarnings: number;
  totalEquity: number;

  // Cash Flow (Monthly Delta)
  cfo: number;                   // Operating CF
  cfi: number;                   // Investing CF
  cff: number;                   // Financing CF
  netCashFlow: number;

  // Key metrics
  contributionMargin: number;    // Revenue - Variable Costs
  contributionMarginRatio: number; // %
  roas: number;                  // Revenue / Advertising Spend × 100

  // Per-channel breakdown
  channelRevenue: Record<string, number>;
}

// --- Business Rules (json-rules-engine) ---
export interface RuleCondition {
  all?: RuleCondition[];
  any?: RuleCondition[];
  fact?: string;
  operator?: string;
  value?: any;
  path?: string;
}

export interface RuleEvent {
  type: string;
  params: Record<string, any>;
}

export interface BusinessRule {
  id: string;
  name: string;
  priority?: number;
  conditions: RuleCondition;
  event: RuleEvent;
}

// --- Value Driver Tree Sensitivity ---
export interface VDTDriver {
  key: string;
  label: string;
  currentValue: number;
  targetValue?: number;
  unit: string;            // '%', '₩', 'units', etc.
  sensitivityDeltaOP: number;  // ΔOperatingProfit per Δ1% change in this driver
  sensitivityPct: number;      // Sensitivity as % of base OP
  impactLevel: 'high' | 'medium' | 'low';
  operator?: '+' | '-' | 'x' | '/';
  children?: VDTDriver[];
}

// --- Root Simulation State ---
export interface SimulationState {
  project?: {
    id: string;
    name: string;
    industry: string;
    createdAt: Date;
  };
  config: SimulationConfig;
  products: ProductInfo[];
  labor: LaborItem[];
  expenses: CostItem[];
  rules: BusinessRule[]; // Added Dynamic Rules
  locale: Locale;
  region: Region;
  currency: CurrencyInfo;
}

// --- Financial Reports (DB Cache) ---
export type FinancialType = 'IS' | 'BS' | 'CFS';

export interface FinancialReport {
  id: string;
  projectId: string;
  year: number;
  type: FinancialType;
  data: any; // Serialized result for that year
  updatedAt: Date;
}
