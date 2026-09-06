// ============================================================
// AIG Platform — Core Type Definitions (v2.0)
// Reviewed by: Architecture Agent, Costing Agent, P&L Agent,
//              Sales Agent, Global Strategy Agent
// ============================================================

export type Locale = 'en' | 'ko' | 'de' | 'fr' | 'es' | 'it' | 'ar' | 'zh' | 'ja' | 'th' | 'id' | 'vi' | 'pt' | 'ms' | 'zhtw' | 'ru';
export type Region = 
  | 'GLOBAL' | 'NORTH_AMERICA' | 'SOUTH_AMERICA' 
  | 'EUROPE' | 'MIDDLE_EAST' 
  | 'SOUTHEAST_ASIA' | 'EAST_ASIA' | 'SOUTH_ASIA' 
  | 'OCEANIA' | 'KR' | 'US' | 'JP' | 'CN' | 'UK' | 'FR' | 'DE' | 'ES' | 'IT' | 'SA' | 'AE' | 'SG' | 'TH' | 'BR' | 'AU' | 'ID' | 'VN' | 'CA' | 'MY' | 'TW' | 'CH' | 'PT';
export type CostQuadrant = 'directVariable' | 'directFixed' | 'indirectVariable' | 'indirectFixed';

export interface CurrencyInfo {
  code: string;
  symbol: string;
  exchangeRate: number; // Rate relative to USD (base)
}

// --- Channel Configuration ---
export interface ChannelConfig {
  id: string;
  name: string;             // "D2C", "Department Store", "Open Market", "Wholesale"
  /** @range 0-1 decimal — e.g. 70% = 0.70 */
  supplyRate: number;
  /** @range 0-1 decimal — e.g. 30% = 0.30 */
  commissionRate: number;
  /** @range 0-1 decimal — share of total volume sold via this channel; all channels must sum to 1 */
  mixRatio: number;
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
  costQuadrant: CostQuadrant;         // Professional Classification
  investmentAmount: number;           // 총 투자비 (CAPEX)
  totalProductionCapacity: number;    // 총 생산가능수량 (생애주기 기준) — UI 표준원가 계산용
  depreciationYears: number;          // 감가상각년도
  // Derived (UI only):  unitStandardCost   = investmentAmount / totalProductionCapacity
  // Derived (P&L):      monthlyDepr        = investmentAmount / (depreciationYears * 12)
}

export interface VariableBOMItem {
  id: string;
  name: string;
  unitCost: number;       // Per-unit material cost (Y1 base)
  annualIncreaseRate?: number; // % growth/inflation per year (e.g., 0.03 = +3%/yr)
  costQuadrant: CostQuadrant; // Professional Classification
}

// --- Product Definition ---
export interface ProductInfo {
  id: string;
  name: string;
  msrp: number;           // Manufacturer's Suggested Retail Price (Manual MSRP - To be phased out/ignored)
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
    priceAdjustment?: Record<string, number>; // New: Channel ID -> Adjustment ratio (e.g. 0.1 for +10% premium)
  }>;
  
  // Advanced Channel Strategy (v2.2)
  multiYearPlan?: MultiYearPlan;

  // Lifecycle & Status (PLM)
  launchYear: number;            // Year product enters the market (1-10)
  launchMonth: number;           // Month product enters (1-12)
  discontinueYear: number;       // Year product exits the market (1-10)
  discontinueMonth: number;      // Month product exits (1-12)

  // Investment & Production Cost (CAPEX)
  /** @deprecated FixedBOMItem.investmentAmount 를 사용하세요. 하위호환용으로 유지됩니다. */
  investment: number;
  /** @deprecated FixedBOMItem.depreciationYears 를 사용하세요. 하위호환용으로 유지됩니다. */
  depreciationYears: number;
  maxCapacity?: number;          // Total capable production capacity per year
}

export interface MultiYearPlan {
  [year: number]: {
    channelMix: Record<string, number>;    // mapping channelId -> ratio (0.0–1.0)
    channelMSRP: Record<string, number>;   // Legacy: mapping channelId -> custom MSRP (Absolute)
    channelSupplyAdjustment?: Record<string, number>;      // Supply Price adjustment value
    channelSupplyAdjustmentMode?: Record<string, 'percent' | 'absolute'>; // Adjustment mode
    referencePriceOverride?: number;       // Manual Reference Price for the year (Used in Cost-Plus as unit cost override?)
    targetMultiplierOverride?: number;    // Manual Multiplier for the year
  };
}

// --- Labor Architecture (v2.5) ---
export type LaborHierarchy = 'CEO' | 'Leader' | 'Member';
export type LaborFunction = 'Sales' | 'Mfg' | 'Admin';

export interface LaborScalingRule {
  initialCount: number;
  triggerType: 'revenue' | 'volume' | 'fixed';
  triggerThreshold: number; // e.g. 500,000,000 for Sales or 2,000 for Mfg
  leaderSpan: number;      // 1 leader per X members
  hiringLag: number;       // Lag in months (default 2)
}

export interface LaborScalingConfig {
  enabled: boolean;
  rules: {
    Sales: LaborScalingRule;
    Mfg: LaborScalingRule;
    Admin: LaborScalingRule;
  };
  salaryMatrix: Record<LaborFunction, Record<LaborHierarchy, number>>; // Annual Salary (Y1 base)
}

// --- Labor ---
export interface LaborItem {
  id: string;
  category: 'Sales' | 'Admin' | 'Exec' | 'Mfg';
  title: string;          // Job title
  count: number;          // Headcount (Auto-calc or Manual)
  baseSalary: number;     // Monthly base salary (in base currency)
  /** @range 0-1 decimal — e.g. 10% bonus = 0.10 */
  bonusRatio: number;
  /** @range 0-1 decimal — e.g. 9.5% = 0.095 */
  benefitsRatio: number;
  /** @range 0-1 decimal — e.g. 8.5% = 0.085 */
  severanceRatio: number;
  /** @range 0-1 decimal — e.g. 3% annual raise = 0.03 */
  annualIncreaseRate: number;
  
  headcountByYear?: Record<number, number>; 
  salaryByYear?: Record<number, number>;
  costQuadrant?: CostQuadrant;
}

// --- SGA Expense Items ---
export type ExpenseCategory =
  | 'channel_commission'   // Channel fees (variable, per channel)
  | 'variable_sga'         // Variable SGA (% of revenue)
  | 'fixed_sga'            // Fixed SGA (monthly amount)
  | 'advertising'          // Marketing/Advertising (fixed or variable)
  | 'mfg_overhead';        // Manufacturing overhead

export type SgaCalcMethod = 'revenue_ratio' | 'per_person' | 'direct_input';

export interface CostItem {
  id: string;
  name: string;
  category: ExpenseCategory;
  isVariable: boolean;
  costQuadrant?: CostQuadrant; // Professional Classification
  isLaborManaged?: boolean;    // true = LaborTab 자동 관리, ExpensesTab에서 read-only
  
  // v3.0 New Calc Methods
  calcMethod?: SgaCalcMethod;
  perPersonAmount?: number;     // Amount per headcount (Monthly)
  headcountFilter?: { 
    functions?: LaborFunction[]; 
    hierarchies?: LaborHierarchy[] 
  };
  useInflation?: boolean;       // For direct_input, link to global inflation
  
  // For variable items (calcMethod='revenue_ratio')
  /** @range 0-1 decimal — e.g. 0.5% of revenue = 0.005 */
  variableRatio?: number;
  linkedChannelIds?: string[]; // Multiple channels support
  
  // For fixed items (calcMethod='direct_input')
  yearlyAmount?: number;       // Base amount (Y1 or default)
  amountByYear?: Record<number, number>; // Manual overrides for specific years (1-5)
  monthlyDistribution: number[]; // 12 monthly weights
  monthlyAmounts: number[];      // Computed values for chart display
}

// --- Global Simulation Configuration ---
export interface SimulationConfig {
  channels: ChannelConfig[];                     // Global channel mix (can be overridden per product)
  /// PRICE track injection (§9.2): productId → per-year shelf factors (index = year−1).
  /// Built from active ConsumerPricePlans at state-load time; absent ⇒ no-op.
  shelfPathByProduct?: Record<string, number[]>;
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
  accruedExpensesDays?: number;                  // Accrued Expenses Days (labor/fixed SG&A) - default 14
  taxRate?: number;                              // Global flat tax fallback (Progressive is default in engine)
  wacc?: number;                                 // Weighted Average Cost of Capital (for NPV/DCF)

  // --- Global Cost Parameters (Replacing Rules) ---
  /** @range 0-1 decimal — e.g. 3% = 0.03 */
  globalInflationRate: number;
  /** @range 0-1 decimal — e.g. 9.5% = 0.095 */
  defaultBenefitsRatio: number;
  /** @range 0-1 decimal — e.g. 8.5% = 0.085 */
  defaultSeveranceRatio: number;

  // --- Dynamic Labor Config (v2.5) ---
  laborScaling: LaborScalingConfig;
}

// --- Validation Helpers (Conceptual) ---
// These are used by the engine to ensure data integrity during simulation.
export const isValidSimulationState = (state: SimulationState): boolean => {
  return !!state.config && !!state.products && !!state.labor && !!state.expenses;
};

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
  
  // Professional 4-Quadrant Accumulators
  directVariable: number; 
  directFixed: number;
  indirectVariable: number;
  indirectFixed: number;

  variableCogs: number;          // Aggregated Variable COGS (Legacy/Fallback)
  fixedCogs: number;             // Aggregated Fixed COGS (Legacy/Fallback)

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
  
  margin: number;                // OP / Revenue as a DECIMAL RATIO (e.g., 0.15), not %
  grossMargin: number;           // GP / Revenue %
  netMargin: number;             // NI / Revenue %

  // Balance Sheet (Monthly Snapshot)
  cash: number;
  accountsReceivable: number;
  inventory: number;
  netFixedAssets: number;
  accountsPayable: number;
  accruedExpenses: number;       // 미지급비용 (인건비, 임대료 등 비현금 미지급 항목)
  shortTermDebt: number;         // 단기차입금 (Revolver)
  interestExpense: number;       // 월 이자비용
  ebt: number;                   // 세전이익 (EBT)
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

  cumulativeCash: number;
  cumulativeNetIncome: number;
  
  // Key metrics
  contributionMargin: number;    // Revenue - Variable Costs
  contributionMarginRatio: number; // %
  roas: number;                  // Revenue / Advertising Spend × 100

  // Per-product Mfg labor allocation (v3.0) — productId → 배부 Mfg 인건비
  productMfgLaborAllocated?: Record<string, number>;

  // Per-channel breakdown
  channelRevenue: Record<string, number>;
  productRevenue: Record<string, number>;
  productChannelRevenue: Record<string, Record<string, number>>; // productId -> channelId -> revenue

  // Headcount breakdown (v2.5)
  headcount: {
    Sales: { CEO: number; Leader: number; Member: number; total: number };
    Mfg: { CEO: number; Leader: number; Member: number; total: number };
    Admin: { CEO: number; Leader: number; Member: number; total: number };
    total: number;
  };

  // v3.0 Adv metrics
  channelRoas?: Record<string, number>;
}

// --- Simulation Result Item ---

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
  nodeType?: 'profit' | 'revenue' | 'cost';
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
  locale: Locale;
  region: Region;
  currency: CurrencyInfo;
}

export interface IncomeStatementModel {
  id: string;
  financialStatementId: string;
  revenue: number;
  cogsVariable: number;
  cogsFixed: number;
  grossProfit: number;
  sgaVariable: number;
  sgaFixed: number;
  depreciation: number;
  amortization: number;
  ebitda: number;
  operatingProfit: number;
  interestExpense: number;
  interestIncome: number;
  ebt: number;
  taxes: number;
  netIncome: number;
}

export interface BalanceSheetModel {
  id: string;
  financialStatementId: string;
  cashAndEquivalents: number;
  accountsReceivable: number;
  inventory: number;
  prepaidExpenses: number;
  totalCurrentAssets: number;
  grossPPE: number;
  accumulatedDepreciation: number;
  netPPE: number;
  intangibleAssets: number;
  totalNonCurrentAssets: number;
  totalAssets: number;
  accountsPayable: number;
  accruedExpenses: number;
  taxesPayable: number;
  shortTermDebt: number;
  deferredRevenue: number;
  totalCurrentLiabs: number;
  longTermDebt: number;
  totalNonCurrentLiabs: number;
  totalLiabilities: number;
  retainedEarnings: number;
  capitalStock: number;
  totalEquity: number;
}

export interface CashFlowStatementModel {
  id: string;
  financialStatementId: string;
  netIncome: number;
  depreciationAndAmort: number;
  changeInAR: number;
  changeInInventory: number;
  changeInPrepaid: number;
  changeInAP: number;
  changeInAccrued: number;
  changeInTaxesPayable: number;
  changeInDeferredRev: number;
  cashFromOperations: number;
  capitalExpenditures: number;
  cashFromInvesting: number;
  shortTermDebtIssued: number;
  longTermDebtIssued: number;
  equityIssued: number;
  dividendsPaid: number;
  cashFromFinancing: number;
  netChangeInCash: number;
  beginningCashBalance: number;
  endingCashBalance: number;
}

export interface FinancialStatementModel {
  id: string;
  projectId: string;
  year: number;
  month: number;
  createdAt: Date;
  updatedAt: Date;
  incomeStatement?: IncomeStatementModel;
  balanceSheet?: BalanceSheetModel;
  cashFlow?: CashFlowStatementModel;
}
