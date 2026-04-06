// ============================================================
// AIG Platform — Simulation Engine (v2.0)
// Reviewed by: P&L Agent, Costing Agent, Sales Agent,
//              Architecture Agent
// ============================================================

import {
  SimulationState, MonthlyData, ProductInfo, LaborItem, CostItem,
  ChannelConfig, VolumeGrowthConfig, SEASONALITY_PROFILES, SeasonalityPreset,
  Region, BusinessRule, VDTDriver
} from './types';
import { runRules } from './engine/RuleEngine';
import { Evaluator } from './engine/Evaluator';

const MONTH_NAMES = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

// ----------------------------------------------------------------
// Volume Distribution Helpers
// ----------------------------------------------------------------

export function getYearlyQty(product: ProductInfo, year: number): number {
  const { yearlyTargetQty, volumeGrowth } = product;
  const { mode } = volumeGrowth;

  if (mode === 'annual_rate') {
    const rate = volumeGrowth.annualGrowthRate ?? 0.1;
    return yearlyTargetQty * Math.pow(1 + rate, year - 1);
  }

  if (mode === 'annual_absolute') {
    const t = volumeGrowth.yearlyTargets;
    if (!t) return yearlyTargetQty;
    // Fallback logic for dynamic years while types are fixed to Y5
    if (year === 1) return t.y1;
    if (year === 2) return t.y2;
    if (year === 3) return t.y3;
    if (year === 4) return t.y4;
    return t.y5;
  }

  if (mode === 'half_year') {
    const t = volumeGrowth.halfYearTargets;
    if (!t) return yearlyTargetQty;
    if (year === 1) return t.y1h1 + t.y1h2;
    if (year === 2) return t.y2h1 + t.y2h2;
    if (year === 3) return t.y3h1 + t.y3h2;
    if (year === 4) return t.y4h1 + t.y4h2;
    return t.y5h1 + t.y5h2; // Fallback to last year for >5
  }

  if (mode === 'quarterly') {
    const t = volumeGrowth.quarterlyTargets;
    if (!t) return yearlyTargetQty;
    if (year === 1) return t.y1q1 + t.y1q2 + t.y1q3 + t.y1q4;
    if (year === 2) return t.y2q1 + t.y2q2 + t.y2q3 + t.y2q4;
    if (year === 3) return t.y3q1 + t.y3q2 + t.y3q3 + t.y3q4;
    if (year === 4) return t.y4q1 + t.y4q2 + t.y4q3 + t.y4q4;
    return t.y5q1 + t.y5q2 + t.y5q3 + t.y5q4;
  }

  if (mode === 'monthly') {
    const t = volumeGrowth.monthlyTargets;
    if (!t) return yearlyTargetQty;
    // 60-month array fallback
    const startIdx = (year - 1) * 12;
    let sum = 0;
    for (let i = 0; i < 12; i++) {
       sum += t[Math.min(t.length - 1, startIdx + i)] || 0;
    }
    return sum;
  }

  return yearlyTargetQty;
}

export function getChannelMonthlyQty(
  product: ProductInfo, 
  channel: ChannelConfig, 
  year: number, 
  monthIdx: number
): number {
  const yearlyQty = getYearlyQty(product, year);
  
  // 1. Get Channel Mix Ratio (Prioritize Year Plan)
  let mixRatio = channel.mixRatio;
  if (product.multiYearPlan?.[year]?.channelMix) {
     const override = product.multiYearPlan[year].channelMix[channel.id];
     if (override !== undefined) mixRatio = override;
  } else if (!product.useGlobalChannels && product.channels) {
     const ch = product.channels.find(c => c.id === channel.id);
     if (ch) mixRatio = ch.mixRatio;
  }

  // 2. Get Seasonality Profile
  let preset: SeasonalityPreset = product.seasonalityPreset;
  let custom: number[] | undefined = product.customSeasonality;

  if (product.channelSales?.[channel.id]) {
    const cs = product.channelSales[channel.id];
    preset = cs.seasonalityPreset;
    custom = cs.customSeasonality;
  }

  const profile = preset === 'custom' && custom ? custom : SEASONALITY_PROFILES[preset];
  const totalWeight = profile.reduce((a, b) => a + b, 0);
  const monthlyWeight = profile[monthIdx];

  return (yearlyQty * mixRatio) * (monthlyWeight / totalWeight);
}

export function getChannelMSRP(product: ProductInfo, channel: ChannelConfig, year: number): number {
  const baseMSRP = product.msrp;
  
  // 1. Calculate Reference Price (Priority: Manual Override > Seed based auto-expansion)
  let referencePrice = baseMSRP;
  const plan = product.multiYearPlan?.[year];
  
  if (plan?.referencePriceOverride !== undefined) {
    referencePrice = plan.referencePriceOverride;
  } else if (product.annualPriceGrowthRate) {
    referencePrice = baseMSRP * Math.pow(1 + product.annualPriceGrowthRate, year - 1);
  }

  // 2. Check for Absolute Override (Highest Priority for specific channel)
  if (plan?.channelMSRP) {
    const override = plan.channelMSRP[channel.id];
    if (override !== undefined) return override;
  }

  // 3. Check for Adjustment Ratio (Relative to the determined Reference Price)
  if (plan?.channelPriceRatio) {
    const ratio = plan.channelPriceRatio[channel.id];
    if (ratio !== undefined) return referencePrice * ratio;
  }
  
  return referencePrice;
}

export function getWeightedSupplyPrice(msrp: number, channels: ChannelConfig[]): number {
  if (channels.length === 0) return msrp;
  const totalMix = channels.reduce((acc, c) => acc + c.mixRatio, 0) || 1;
  const weighted = channels.reduce((acc, c) => acc + (msrp * c.supplyRate * (c.mixRatio / totalMix)), 0);
  return weighted;
}

// ----------------------------------------------------------------
// BEP & Financial Helpers
// ----------------------------------------------------------------

/**
 * Calculates Break-Even Point (BEP) in units.
 * Formula: Fixed Costs / (Weighted Supply Price - Unit Variable Cost)
 */
export function calculateBEP(product: ProductInfo, state: SimulationState): number {
  const activeChannels = product.useGlobalChannels ? state.config.channels : (product.channels ?? state.config.channels);
  const effectiveChannels = activeChannels.filter(c => c.enabled);
  const weightedSupply = getWeightedSupplyPrice(product.msrp, effectiveChannels);
  
  const unitVarCost = product.variableBOM.reduce((acc, v) => acc + v.unitCost, 0);
  const annualDepreciation = product.investment / Math.max(product.depreciationYears, 1);
  
  // Total Fixed Manufacturing Costs (Annual)
  const totalFixed = annualDepreciation; 
  const marginPerUnit = weightedSupply - unitVarCost;

  if (marginPerUnit <= 0) return 0;
  return Math.round(totalFixed / marginPerUnit);
}

// ----------------------------------------------------------------
// Labor Cost Helpers
// ----------------------------------------------------------------

/**
 * Synchronous version for UI preview (ignores dynamic rules)
 */
export function calculateLaborCostSync(labor: LaborItem, year: number): number {
  // 1. Determine Headcount (Override > Auto)
  const headcount = labor.headcountByYear?.[year] ?? (
    labor.headcountByYear ? 0 : labor.count // Fallback if record exists but this year is missing? No, usually 0 or base.
  );
  
  // 2. Determine Salary (Override > Auto)
  let monthlyGross: number;
  if (labor.salaryByYear?.[year]) {
    monthlyGross = labor.salaryByYear[year] / 12; // Yearly to Monthly
  } else {
    const increaseFactor = Math.pow(1 + labor.annualIncreaseRate / 100, year - 1);
    const baseSalary = labor.baseSalary * increaseFactor;
    const annualBase = baseSalary * 12;
    const annualBonus = annualBase * (labor.bonusRatio / 100);
    const annualGross = annualBase + annualBonus;
    monthlyGross = annualGross / 12;
  }

  const benefitsMonthly = monthlyGross * (labor.benefitsRatio / 100);
  const severanceMonthly = monthlyGross * (labor.severanceRatio / 100);

  return (monthlyGross + benefitsMonthly + severanceMonthly) * (headcount || labor.count);
}

export async function getMonthlyLaborCost(
  labor: LaborItem, 
  year: number, 
  rules: BusinessRule[], 
  region: Region
): Promise<number> {
  // Region-specific base logic
  let benefitsRatio = labor.benefitsRatio;
  let severanceRatio = labor.severanceRatio;
  
  // Run dynamic rules (e.g., regional tax multipliers)
  const params = await runRules(rules, { region, category: labor.category, title: labor.title, year });
  if (params.benefitsRatio !== undefined) benefitsRatio = params.benefitsRatio;
  if (params.severanceRatio !== undefined) severanceRatio = params.severanceRatio;
  
  // 1. Headcount
  const headcount = labor.headcountByYear?.[year] ?? labor.count;

  // 2. Salary
  let monthlyGross: number;
  if (labor.salaryByYear?.[year]) {
    monthlyGross = labor.salaryByYear[year] / 12;
  } else {
    const increaseFactor = Math.pow(1 + labor.annualIncreaseRate / 100, year - 1);
    const baseSalary = labor.baseSalary * increaseFactor;
    const annualBase = baseSalary * 12;
    const annualBonus = annualBase * (labor.bonusRatio / 100);
    const annualGross = annualBase + annualBonus;
    monthlyGross = annualGross / 12;
  }

  const benefitsMonthly = monthlyGross * (benefitsRatio / 100);
  const severanceMonthly = monthlyGross * (severanceRatio / 100);

  return (monthlyGross + benefitsMonthly + severanceMonthly) * headcount;
}

// ----------------------------------------------------------------
// Fiscal & Tax Helpers (Legal Standards)
// ----------------------------------------------------------------

/**
 * Calculates Corporate Income Tax based on KR Legal Brackets (2024-2026)
 * @param ebt Earnings Before Tax (Annualized or Monthly-based annual projection)
 */
export function calculateTaxKR(ebt: number): number {
  if (ebt <= 0) return 0;
  
  // Annual brackets (KRW)
  // 1. Up to 200M: 9%
  // 2. 200M to 20B: 19%
  // 3. 20B to 300B: 21%
  // 4. Above 300B: 24%
  // Note: Values in simulation are in USD. We multiply by 1400 for bracket check.
  const krwEbt = ebt * 1400;
  let annualTax = 0;

  if (krwEbt <= 200000000) {
    annualTax = krwEbt * 0.09;
  } else if (krwEbt <= 20000000000) {
    annualTax = (200000000 * 0.09) + (krwEbt - 200000000) * 0.19;
  } else if (krwEbt <= 300000000000) {
    annualTax = (200000000 * 0.09) + (19800000000 * 0.19) + (krwEbt - 20000000000) * 0.21;
  } else {
    annualTax = (200000000 * 0.09) + (19800000000 * 0.19) + (280000000000 * 0.21) + (krwEbt - 300000000000) * 0.24;
  }

  // Add 10% Local Income Tax
  annualTax = annualTax * 1.1;

  return (annualTax / 1400); // Back to USD
}

// ----------------------------------------------------------------
// Main Simulation Function
// ----------------------------------------------------------------

export async function simulate(state: SimulationState): Promise<MonthlyData[]> {
  const { products, labor, expenses, config, rules } = state;
  const region = state.region || 'GLOBAL'; // Ensure region is never undefined
  const results: MonthlyData[] = [];
  const years = config.simulationPeriodYears || 5;

  // --- Initial Balance Sheet State ---
  let cumulativeCash = config.capitalStock || 0;
  let cumulativeNetIncome = 0;
  let cumulativeCapex = products.reduce((acc, p) => acc + p.investment, 0);
  let cumulativeDepreciation = 0;
  
  let prevAR = 0;
  let prevInventory = 0;
  let prevAP = 0;

  // Pre-calculate labor costs for each year to avoid await in month loop
  const yearsArray = Array.from({ length: years }, (_, i) => i + 1);
  const yearlyLaborCosts = await Promise.all(yearsArray.map(async (year) => {
    let cogsLabor = 0;
    let sgaLabor = 0;
    for (const l of labor) {
      const cost = await getMonthlyLaborCost(l, year, rules, region);
      if (l.category === 'Mfg') cogsLabor += cost;
      else sgaLabor += cost;
    }
    return { year, cogsLabor, sgaLabor };
  }));

  for (let year = 1; year <= years; year++) {
    const laborYear = yearlyLaborCosts.find(yl => yl.year === year)!;
    
    for (let monthIdx = 0; monthIdx < 12; monthIdx++) {
      const monthNumber = (year - 1) * 12 + monthIdx + 1;

      // ---- 1. Product Revenue & COGS ----
      let totalRevenue = 0;
      let totalMsrpRevenue = 0;
      let totalCogsMaterialFixed = 0;
      let totalCogsMaterialVariable = 0;
      let totalQty = 0;
      const channelRevenue: Record<string, number> = {};

      for (const p of products) {
        const isActive = year >= p.launchYear && year <= p.discontinueYear;
        const activeChannels = p.useGlobalChannels ? config.channels : (p.channels ?? config.channels);
        const effectiveChannels = activeChannels.filter(c => c.enabled);

        const monthlyDepreciation = p.investment / (Math.max(p.depreciationYears, 1) * 12);
        let monthlyFixedBom = monthlyDepreciation;
        if (year === 1 && monthIdx === 0) {
          monthlyFixedBom += p.fixedBOM.reduce((acc, fb) => acc + fb.amount, 0);
        }

        if (isActive) {
          const totalQtyForProduct = getYearlyQty(p, year);
          
          for (const c of effectiveChannels) {
            const qty = getChannelMonthlyQty(p, c, year, monthIdx);
            const msrp = getChannelMSRP(p, c, year);
            
            // --- 1.1 Dynamic Rule Evaluation ---
              const factContext = {
                fact: 'revenue_calc',
                region, // Added missing region fact
                productName: p.name,
                channelName: c.name,
                total_quantity: totalQtyForProduct,
              channel_mix: (p.multiYearPlan?.[year]?.channelMix?.[c.id]) ?? c.mixRatio,
              quantity: qty,
              msrp: msrp,
              supply_rate: c.supplyRate,
              year,
              month: monthIdx + 1
            };

            const ruleParams = await runRules(state.rules, factContext);
            
            // --- 1.2 Valuation Logic ---
            let msrpRev: number;
            if (ruleParams.marketFormula) {
              msrpRev = Evaluator.run(ruleParams.marketFormula, factContext);
            } else {
              msrpRev = qty * msrp;
            }

            let rev: number;
            if (ruleParams.revenueFormula) {
              rev = Evaluator.run(ruleParams.revenueFormula, factContext);
            } else {
              rev = qty * msrp * c.supplyRate;
            }
            
            totalRevenue += rev;
            totalMsrpRevenue += msrpRev;
            totalQty += qty;
            channelRevenue[c.id] = (channelRevenue[c.id] || 0) + rev;

            const varBom = p.variableBOM.reduce((acc, vb) => acc + vb.unitCost, 0) * qty;
            totalCogsMaterialVariable += varBom;
          }
        }

        totalCogsMaterialFixed += monthlyFixedBom;
      }

      // ---- 2. SGA Calculation ----
      let sgaFixed = 0;
      let sgaVariable = 0;
      let sgaChannelCommission = 0;
      let sgaMfgOverhead = 0;

      for (const ex of expenses) {
        // --- 2.1 Dynamic Rule Evaluation for Expenses ---
        const exContext = {
          fact: 'expense_calc',
          region,
          category: ex.category || 'fixed_sga',
          name: ex.name,
          variableRatio: ex.variableRatio,
          isVariable: ex.isVariable,
          year,
          month: monthIdx + 1,
          totalRevenue
        };
        const exParams = await runRules(rules, exContext);
        
        const effectiveVariableRatio = exParams.variableRatio !== undefined ? exParams.variableRatio : (ex.variableRatio || 0);

        if (ex.category === 'channel_commission') {
           const rev = channelRevenue[ex.linkedChannelId || ''] || 0;
           sgaChannelCommission += rev * effectiveVariableRatio;
        } else if (ex.isVariable) {
           sgaVariable += totalRevenue * effectiveVariableRatio;
        } else {
           // Manual Year Override for Fixed Cost
           const yearlyAmount = ex.amountByYear?.[year] ?? (ex.yearlyAmount || 0);
           const monthly = yearlyAmount * (ex.monthlyDistribution[monthIdx] / 12);
           
           if (ex.category === 'mfg_overhead') sgaMfgOverhead += monthly;
           else sgaFixed += monthly;
        }
      }

      // ---- 3. Aggregate P&L ----
      const totalCogs = totalCogsMaterialFixed + totalCogsMaterialVariable + laborYear.cogsLabor + sgaMfgOverhead;
      const totalSga = laborYear.sgaLabor + sgaFixed + sgaVariable + sgaChannelCommission;
      const totalCost = totalCogs + totalSga;
      
      const variableCogs = totalCogsMaterialVariable;
      const fixedCogs = totalCogsMaterialFixed + laborYear.cogsLabor + sgaMfgOverhead;

      const grossProfit = totalRevenue - totalCogs;
      const ebitda = totalRevenue - (totalCogsMaterialVariable + laborYear.cogsLabor + sgaMfgOverhead + totalSga);
      const operatingProfit = totalRevenue - totalCost; // EBIT
      
      // Basic Tax Logic (Projected Annual EBT)
      const taxExpense = operatingProfit > 0 ? calculateTaxKR(operatingProfit * 12) / 12 : 0;
      const netIncome = operatingProfit - taxExpense;

      // ---- 4. Working Capital & Balance Sheet ----
      const arDays = config.arDays || 30;
      const invDays = config.inventoryDays || 45;
      const apDays = config.apDays || 30;

      const currentAR = (totalRevenue * arDays) / 30;
      const currentInventory = (totalCogs * invDays) / 30;
      const currentAP = (totalCost * apDays) / 30;

      const deltaAR = currentAR - prevAR;
      const deltaInv = currentInventory - prevInventory;
      const deltaAP = currentAP - prevAP;
      
      const changeInWC = deltaAR + deltaInv - deltaAP;
      
      // Capex & Depr updates
      let monthlyCapex = 0;
      if (year === 1 && monthIdx === 0) monthlyCapex = cumulativeCapex;
      
      const monthlyDepr = totalCogsMaterialFixed;
      cumulativeDepreciation += monthlyDepr;
      
      // Cash Flow Steps
      const cfo = netIncome + monthlyDepr - changeInWC;
      const cfi = -monthlyCapex;
      const cff = 0; // Financing not modeled yet
      const netCashFlow = cfo + cfi + cff;

      cumulativeCash += netCashFlow;
      cumulativeNetIncome += netIncome;
      
      // BS Snapshot
      const netFixedAssets = cumulativeCapex - cumulativeDepreciation;
      const totalAssets = cumulativeCash + currentAR + currentInventory + netFixedAssets;
      const totalEquity = (config.capitalStock || 0) + cumulativeNetIncome;
      
      // Update prev values for next month
      prevAR = currentAR;
      prevInventory = currentInventory;
      prevAP = currentAP;

      results.push({
        month: monthNumber,
        year,
        monthName: MONTH_NAMES[monthIdx],
        qty: totalQty,
        revenue: totalRevenue,
        msrpRevenue: totalMsrpRevenue,
        cogsMaterialFixed: totalCogsMaterialFixed,
        cogsMaterialVariable: totalCogsMaterialVariable,
        cogsLabor: laborYear.cogsLabor,
        cogsOverhead: sgaMfgOverhead,
        variableCogs,
        fixedCogs,
        sgaLabor: laborYear.sgaLabor,
        sgaFixed,
        sgaVariable,
        sgaChannelCommission,
        totalCost,
        ebitda,
        grossProfit,
        operatingProfit,
        taxExpense,
        netIncome,
        margin: totalRevenue > 0 ? (operatingProfit / totalRevenue) : 0,
        grossMargin: totalRevenue > 0 ? (grossProfit / totalRevenue) : 0,
        netMargin: totalRevenue > 0 ? (netIncome / totalRevenue) : 0,
        
        // BS
        cash: cumulativeCash,
        accountsReceivable: currentAR,
        inventory: currentInventory,
        netFixedAssets,
        accountsPayable: currentAP,
        totalAssets,
        totalLiabilities: currentAP,
        capitalStock: config.capitalStock || 0,
        retainedEarnings: cumulativeNetIncome,
        totalEquity,

        // CF
        cfo,
        cfi,
        cff,
        netCashFlow,

        contributionMargin: totalRevenue - (totalCogsMaterialVariable + sgaVariable + sgaChannelCommission),
        contributionMarginRatio: totalRevenue > 0 ? (totalRevenue - (totalCogsMaterialVariable + sgaVariable + sgaChannelCommission)) / totalRevenue : 0,
        roas: 0,
        channelRevenue
      });
    }
  }

  return results;
}

// ----------------------------------------------------------------
// VDT Helper (Graphical Tree Restructure)
// ----------------------------------------------------------------

export async function calculateVDT(state: SimulationState): Promise<VDTDriver[]> {
  const baseResults = await simulate(state);
  const years = state.config.simulationPeriodYears || 5;
  const y1 = baseResults.filter(m => m.year === 1);
  const y5 = baseResults.filter(m => m.year === years);

  const sum = (arr: MonthlyData[], key: keyof MonthlyData) => arr.reduce((acc, m) => acc + (m[key] as number), 0);

  // Profit
  const profitY1 = sum(y1, 'operatingProfit');
  const profitY5 = sum(y5, 'operatingProfit');

  // Gross Margin
  const gmY1 = sum(y1, 'grossProfit');
  const gmY5 = sum(y5, 'grossProfit');

  // Revenue & Variable Costs (GM Branch)
  const revY1 = sum(y1, 'revenue');
  const revY5 = sum(y5, 'revenue');
  const vcY1 = sum(y1, 'cogsMaterialVariable') + sum(y1, 'sgaVariable') + sum(y1, 'sgaChannelCommission');
  const vcY5 = sum(y5, 'cogsMaterialVariable') + sum(y5, 'sgaVariable') + sum(y5, 'sgaChannelCommission');

  // Fixed Costs
  const fcLaborY1 = sum(y1, 'cogsLabor') + sum(y1, 'sgaLabor');
  const fcLaborY5 = sum(y5, 'cogsLabor') + sum(y5, 'sgaLabor');
  
  const fcOverheadY1 = sum(y1, 'cogsOverhead') + sum(y1, 'sgaFixed');
  const fcOverheadY5 = sum(y5, 'cogsOverhead') + sum(y5, 'sgaFixed');
  
  const fcDeprecY1 = sum(y1, 'cogsMaterialFixed');
  const fcDeprecY5 = sum(y5, 'cogsMaterialFixed');

  const fcTotalY1 = fcLaborY1 + fcOverheadY1 + fcDeprecY1;
  const fcTotalY5 = fcLaborY5 + fcOverheadY5 + fcDeprecY5;

  return [
    {
      key: 'profit',
      label: 'Profit',
      currentValue: profitY1,
      targetValue: profitY5,
      unit: 'currency',
      sensitivityDeltaOP: 0, sensitivityPct: 0, impactLevel: 'high',
      children: [
        {
          key: 'gross_margin',
          label: 'Gross Margin',
          currentValue: gmY1,
          targetValue: gmY5,
          unit: 'currency',
          sensitivityDeltaOP: 0, sensitivityPct: 0, impactLevel: 'high',
          children: [
            {
              key: 'revenue', label: 'Revenue',
              currentValue: revY1, targetValue: revY5, unit: 'currency', 
              sensitivityDeltaOP: 0, sensitivityPct: 0, impactLevel: 'high'
            },
            {
              key: 'variable_costs', label: 'Variable Cost',
              currentValue: vcY1, targetValue: vcY5, unit: 'currency', 
              sensitivityDeltaOP: 0, sensitivityPct: 0, impactLevel: 'high', operator: '-'
            }
          ]
        },
        {
          key: 'fixed_costs',
          label: 'Fixed Costs',
          currentValue: fcTotalY1,
          targetValue: fcTotalY5,
          unit: 'currency',
          sensitivityDeltaOP: 0, sensitivityPct: 0, impactLevel: 'medium', operator: '-',
          children: [
             {
               key: 'fc_labor', label: 'Staff (Labor)',
               currentValue: fcLaborY1, targetValue: fcLaborY5, unit: 'currency',
               sensitivityDeltaOP: 0, sensitivityPct: 0, impactLevel: 'medium'
             },
             {
               key: 'fc_overhead', label: 'Overhead / Rent',
               currentValue: fcOverheadY1, targetValue: fcOverheadY5, unit: 'currency',
               sensitivityDeltaOP: 0, sensitivityPct: 0, impactLevel: 'low', operator: '+'
             },
             {
               key: 'fc_deprec', label: 'Depreciation / Plant',
               currentValue: fcDeprecY1, targetValue: fcDeprecY5, unit: 'currency',
               sensitivityDeltaOP: 0, sensitivityPct: 0, impactLevel: 'low', operator: '+'
             }
          ]
        }
      ]
    }
  ];
}
