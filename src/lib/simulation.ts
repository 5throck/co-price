// ============================================================
// AIG Platform — Simulation Engine (v2.0)
// Reviewed by: P&L Agent, Costing Agent, Sales Agent,
//              Architecture Agent
// ============================================================

import {
  SimulationState, SimulationConfig, MonthlyData, ProductInfo, LaborItem, CostItem,
  ChannelConfig, VolumeGrowthConfig, SEASONALITY_PROFILES, SeasonalityPreset,
  Region, VDTDriver
} from './types';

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
    return t.y5h1 + t.y5h2; 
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
  
  let mixRatio = channel.mixRatio;
  if (product.multiYearPlan?.[year]?.channelMix) {
     const override = product.multiYearPlan[year].channelMix[channel.id];
     if (override !== undefined) mixRatio = override;
  } else if (!product.useGlobalChannels && product.channels) {
     const ch = product.channels.find(c => c.id === channel.id);
     if (ch) mixRatio = ch.mixRatio;
  }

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

/**
 * Calculates Annual Unit Cost for a product (Variable + Allocated Fixed)
 * This is the core basis for Cost-Plus Pricing.
 */
export function calculateAnnualUnitCost(product: ProductInfo, state: SimulationState, year: number): number {
  const { products, labor, expenses } = state;
  const yearlyQty = getYearlyQty(product, year);
  if (yearlyQty <= 0) return 0;

  // 1. Variable BOM Cost (Base per unit + inflation)
  const unitVarCost = product.variableBOM.reduce((acc, v) => {
    const inflationRate = (v.annualIncreaseRate === 0.03 || v.annualIncreaseRate === undefined) ? (state.config.globalInflationRate ?? 0.03) : v.annualIncreaseRate;
    const inflationFactor = Math.pow(1 + inflationRate, year - 1);
    return acc + (v.unitCost * inflationFactor);
  }, 0);

  // 2. Fixed Cost Allocation (Depreciation + Mfg Labor + Mfg Overhead)
  const annualDepreciation = product.investment / Math.max(product.depreciationYears, 1);
  
  // Manufacturing Labor Allocation (By Qty share among all products in that year)
  const totalQtyAllProducts = products.reduce((sum, p) => sum + getYearlyQty(p, year), 0);
  const qtyShare = totalQtyAllProducts > 0 ? yearlyQty / totalQtyAllProducts : 1;

  const totalAnnualMfgLabor = labor
    .filter(l => l.category === 'Mfg')
    .reduce((sum, l) => sum + calculateLaborCostSync(l, year, state) * 12, 0);
    
  const allocatedMfgLabor = totalAnnualMfgLabor * qtyShare;

  // Manufacturing Overhead Allocation (Fixed expenses categorized as 'mfg_overhead')
  const totalAnnualMfgOverhead = expenses
    .filter(ex => ex.category === 'mfg_overhead')
    .reduce((sum, ex) => {
       const yearlyAmount = ex.amountByYear?.[year] ?? (ex.yearlyAmount || 0);
       return sum + yearlyAmount;
    }, 0);
    
  const allocatedMfgOverhead = totalAnnualMfgOverhead * qtyShare;

  // 3. Aggregate Unit Cost
  const totalFixedCostsForProduct = annualDepreciation + allocatedMfgLabor + allocatedMfgOverhead;
  const unitFixedCost = totalFixedCostsForProduct / yearlyQty;

  return unitVarCost + unitFixedCost;
}

/**
 * Derives MSRP based on Unit Cost * Multiplier + Channel Adjustment
 */
export function getChannelMSRP(product: ProductInfo, channel: ChannelConfig, year: number, state: SimulationState): number {
  const config = state.config;
  const unitCost = calculateAnnualUnitCost(product, state, year);
  const multiplier = product.multiYearPlan?.[year]?.targetMultiplierOverride 
    ?? config.targetMultiplier 
    ?? 5.0;
    
  const baseMSRP = unitCost * multiplier;
  let referencePrice = baseMSRP;
  const plan = product.multiYearPlan?.[year];
  if (plan?.referencePriceOverride !== undefined) {
    referencePrice = plan.referencePriceOverride;
  }
  return referencePrice;
}

/**
 * Calculates Final Supply Price based on Unit Cost * StandardMultiplier * SupplyRate + Adjustment
 * This is independent of manual MSRP overrides (Strategic decoupling).
 */
export function getChannelSupplyPrice(product: ProductInfo, channel: ChannelConfig, year: number, state: SimulationState): number {
  const config = state.config;
  const unitCost = calculateAnnualUnitCost(product, state, year);
  
  // [BUG FIX v2.1] — targetMultiplierOverride를 우선 참조 (getChannelMSRP와 동일한 로직 적용)
  // 연도별 multiplier override가 있을 경우 반드시 반영해야 UI(Base MSRP)와 계산값이 일치함
  const multiplier = product.multiYearPlan?.[year]?.targetMultiplierOverride
    ?? config.targetMultiplier 
    ?? 5.0;
    
  const standardSupplyPrice = unitCost * multiplier * (channel.supplyRate || 0.5);
  
  const plan = product.multiYearPlan?.[year];
  if (!plan) return standardSupplyPrice;

  const adjValue = plan.channelSupplyAdjustment?.[channel.id] ?? 0;
  const adjMode = plan.channelSupplyAdjustmentMode?.[channel.id] ?? 'percent';

  if (adjMode === 'absolute') {
    return standardSupplyPrice + adjValue;
  } else {
    return standardSupplyPrice * (1 + adjValue);
  }
}

export function getWeightedSupplyPrice(msrp: number, channels: ChannelConfig[]): number {
  if (channels.length === 0) return msrp;
  const totalMix = channels.reduce((acc, c) => acc + c.mixRatio, 0) || 1;
  const weighted = channels.reduce((acc, c) => acc + (msrp * c.supplyRate * (c.mixRatio / totalMix)), 0);
  return weighted;
}

export function calculateBEP(product: ProductInfo, state: SimulationState): number {
  const activeChannels = product.useGlobalChannels ? state.config.channels : (product.channels ?? state.config.channels);
  const effectiveChannels = activeChannels.filter(c => c.enabled);
  if (effectiveChannels.length === 0) return 0;

  const msrp = getChannelMSRP(product, effectiveChannels[0], 1, state);
  const weightedSupply = getWeightedSupplyPrice(msrp, effectiveChannels);

  const unitVarCost = product.variableBOM.reduce((acc, v) => acc + v.unitCost, 0);
  const annualDepreciation = product.investment / Math.max(product.depreciationYears, 1);

  // Include fixed SGA expenses (non-variable, non-commission) in the BEP fixed cost base.
  // These are real cash obligations the business must cover before reaching break-even.
  const annualSgaFixed = (state.expenses ?? [])
    .filter(e => !e.isVariable && e.category !== 'channel_commission')
    .reduce((sum, e) => sum + (e.amountByYear?.[1] ?? e.yearlyAmount ?? 0), 0);

  const totalFixed = annualDepreciation + annualSgaFixed;
  const marginPerUnit = weightedSupply - unitVarCost;

  if (marginPerUnit <= 0) return 0;
  return Math.round(totalFixed / marginPerUnit);
}

// ----------------------------------------------------------------
// Labor Cost Helpers
// ----------------------------------------------------------------

export function calculateLaborCostSync(labor: LaborItem, year: number, state: SimulationState): number {
  const increaseFactor = Math.pow(1 + (state.config.globalInflationRate || 0.03), year - 1);
  const headcount = labor.headcountByYear?.[year] ?? labor.count;
  
  let monthlyGross: number;
  if (labor.salaryByYear?.[year]) {
    monthlyGross = labor.salaryByYear[year] / 12;
  } else {
    const baseSalary = labor.baseSalary * increaseFactor;
    const annualBase = baseSalary * 12;
    const annualBonus = annualBase * (labor.bonusRatio / 100);
    const annualGross = annualBase + annualBonus;
    monthlyGross = annualGross / 12;
  }

  const benefitsMonthly = monthlyGross * (labor.benefitsRatio / 100);
  const severanceMonthly = monthlyGross * (labor.severanceRatio / 100);

  return (monthlyGross + benefitsMonthly + severanceMonthly) * headcount;
}

export async function getMonthlyLaborCost(
  labor: LaborItem, 
  year: number, 
  config: SimulationConfig
): Promise<number> {
  let benefitsRatio = (labor.benefitsRatio === 9.5 || !labor.benefitsRatio) ? (config.defaultBenefitsRatio ?? 9.5) : labor.benefitsRatio;
  let severanceRatio = (labor.severanceRatio === 8.5 || !labor.severanceRatio) ? (config.defaultSeveranceRatio ?? 8.5) : labor.severanceRatio;
  const headcount = labor.headcountByYear?.[year] ?? labor.count;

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
// Fiscal & Tax Helpers
// ----------------------------------------------------------------

export function calculateTaxKR(ebt: number): number {
  if (ebt <= 0) return 0;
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
  annualTax = annualTax * 1.1;
  return (annualTax / 1400);
}

// ----------------------------------------------------------------
// Main Simulation Function
// ----------------------------------------------------------------

export async function simulate(state: SimulationState): Promise<MonthlyData[]> {
  const { products, labor, expenses, config } = state;
  const results: MonthlyData[] = [];
  const years = config.simulationPeriodYears || 5;

  let cumulativeCash = config.capitalStock || 0;
  let cumulativeNetIncome = 0;
  let cumulativeCapex = products.reduce((acc, p) => acc + p.investment, 0);
  let cumulativeDepreciation = 0;
  
  let prevAR = 0;
  let prevInventory = 0;
  let prevAP = 0;

  const yearsArray = Array.from({ length: years }, (_, i) => i + 1);

  // Track dynamic headcount state per function
  let currentStaff = {
    Sales: config.laborScaling.rules.Sales.initialCount,
    Mfg: config.laborScaling.rules.Mfg.initialCount,
    Admin: config.laborScaling.rules.Admin.initialCount
  };

  for (let year = 1; year <= years; year++) {
    for (let monthIdx = 0; monthIdx < 12; monthIdx++) {
      const monthNumber = (year - 1) * 12 + monthIdx + 1;
      
      // A. DYNAMIC LABOR CALCULATION (v2.5)
      const yrInflation = Math.pow(1 + config.globalInflationRate, year - 1);
      const scaling = config.laborScaling;
      const functions: Array<'Sales' | 'Mfg' | 'Admin'> = ['Sales', 'Mfg', 'Admin'];
      const headcountData: MonthlyData['headcount'] = { 
        Sales: { CEO: 0, Leader: 0, Member: 0, total: 0 },
        Mfg: { CEO: 0, Leader: 0, Member: 0, total: 0 },
        Admin: { CEO: 0, Leader: 0, Member: 0, total: 0 },
        total: 0 
      };

      // Initialize costs for this month
      let directVariable = 0;
      let directFixed = 0;
      let indirectVariable = 0;
      let indirectFixed = 0;
      let totalAdvertisingSpend = 0;
      // sgaLabor tracks ONLY Sales + Admin labor (separate from indirectFixed which accumulates all indirect costs)
      let sgaLaborCost = 0;

      functions.forEach(fn => {
        const rule = scaling.rules[fn];
        let memberCount = rule.initialCount;

        if (scaling.enabled && rule.triggerType !== 'fixed') {
          const lagTargetMonth = monthNumber - rule.hiringLag;
          if (lagTargetMonth > 0) {
             const pastPerformance = results[lagTargetMonth - 1];
             const triggerVal = rule.triggerType === 'revenue' ? pastPerformance.revenue : pastPerformance.qty;
             if (rule.triggerThreshold > 0) {
               memberCount = rule.initialCount + Math.floor(triggerVal / rule.triggerThreshold);
             }
          }
        }

        const leaderCount = rule.leaderSpan > 0 ? Math.floor(memberCount / rule.leaderSpan) : 0;
        const ceoCount = (fn === 'Admin' || fn === 'Sales') ? (fn === 'Sales' ? 1 : 0) : 0; // CEO assigned to Sales (Example)

        headcountData[fn] = {
          CEO: ceoCount,
          Leader: leaderCount,
          Member: memberCount,
          total: ceoCount + leaderCount + memberCount
        };
        headcountData.total += headcountData[fn].total;

        // Calculate labor cost for this function
        const salaries = scaling.salaryMatrix[fn];
        ['CEO', 'Leader', 'Member'].forEach(h => {
          const count = headcountData[fn][h as keyof typeof headcountData['Sales']] as number;
          if (count <= 0) return;

          const annualBase = (salaries[h as keyof typeof salaries] || 0) * yrInflation;
          const monthlyBase = annualBase / 12;
          const monthlyGross = monthlyBase * (1 + 10 / 100); // 10% bonus default
          const benefits = monthlyGross * (config.defaultBenefitsRatio / 100);
          const severance = monthlyGross * (config.defaultSeveranceRatio / 100);
          const totalMonthlyPerPerson = monthlyGross + benefits + severance;
          const totalCost = totalMonthlyPerPerson * count;

          if (fn === 'Mfg') {
            directVariable += totalCost;
          } else {
            indirectFixed += totalCost;
            sgaLaborCost += totalCost; // Sales + Admin labor tracked separately
          }
        });
      });

      // Static labor fallback (if any)
      for (const l of labor) {
         const cost = calculateLaborCostSync(l, year, state) / 12;
         const quad = l.costQuadrant || (l.category === 'Mfg' ? 'directVariable' : 'indirectFixed');
         if (quad === 'directVariable') directVariable += cost;
         else if (quad === 'directFixed') directFixed += cost;
         else if (quad === 'indirectVariable') indirectVariable += cost;
         else {
           indirectFixed += cost;
           // Static non-Mfg labor also counts as SGA labor
           if (l.category !== 'Mfg') sgaLaborCost += cost;
         }
      }

      // B. REVENUE & PRODUCTION CALCULATION
      let totalRevenue = 0;
      let totalMsrpRevenue = 0;
      let totalQty = 0;
      const channelRevenue: Record<string, number> = {};
      const productRevenue: Record<string, number> = {};
      // Record<ProductId, Record<ChannelId, Revenue>>
      const productChannelRevenue: Record<string, Record<string, number>> = {};
      
      let totalCogsMaterialFixed = 0;
      let totalCogsMaterialVariable = 0;

      for (const p of products) {
        const isActive = year >= p.launchYear && year <= p.discontinueYear;
        const activeChannels = p.useGlobalChannels ? config.channels : (p.channels ?? config.channels);
        const effectiveChannels = activeChannels.filter(c => c.enabled);

        const isDepreciationActive = year <= (p.depreciationYears || 5);
        const monthlyDepreciation = p.investment / (Math.max(p.depreciationYears, 1) * 12);

        if (year === 1 && monthIdx === 0) {
          p.fixedBOM.forEach(fb => {
             const quad = fb.costQuadrant || 'directFixed';
             const amount = fb.amount;
             if (quad === 'directVariable') directVariable += amount;
             else if (quad === 'directFixed') directFixed += amount;
             else if (quad === 'indirectVariable') indirectVariable += amount;
             else indirectFixed += amount;
             totalCogsMaterialFixed += amount;
          });
        }
        
        if (isDepreciationActive) {
          directFixed += monthlyDepreciation;
          totalCogsMaterialFixed += monthlyDepreciation;
        }

        if (isActive) {
          for (const c of effectiveChannels) {
            const qty = getChannelMonthlyQty(p, c, year, monthIdx);
            const msrp = getChannelMSRP(p, c, year, state);
            const supplyPrice = getChannelSupplyPrice(p, c, year, state);
            
            const msrpRev = qty * msrp;
            const rev = qty * supplyPrice;
            
            totalRevenue += rev;
            totalMsrpRevenue += msrpRev;
            totalQty += qty;
            channelRevenue[c.id] = (channelRevenue[c.id] || 0) + rev;
            productRevenue[p.id] = (productRevenue[p.id] || 0) + rev;
            if (!productChannelRevenue[p.id]) productChannelRevenue[p.id] = {};
            productChannelRevenue[p.id][c.id] = (productChannelRevenue[p.id][c.id] || 0) + rev;

            p.variableBOM.forEach(vb => {
              const quad = vb.costQuadrant || 'directVariable';
              const inflationRate = (vb.annualIncreaseRate === 0.03 || vb.annualIncreaseRate === undefined) ? (state.config.globalInflationRate ?? 0.03) : vb.annualIncreaseRate;
              const inflationFactor = Math.pow(1 + inflationRate, year - 1);
              const cost = vb.unitCost * inflationFactor * qty;
              if (quad === 'directVariable') directVariable += cost;
              else if (quad === 'directFixed') directFixed += cost;
              else if (quad === 'indirectVariable') indirectVariable += cost;
              else indirectFixed += cost;
              totalCogsMaterialVariable += cost;
            });
          }
        }
      }

      let sgaFixed = 0;
      let sgaVariable = 0;
      let sgaChannelCommission = 0;

      for (const ex of expenses) {
        const effectiveVariableRatio = ex.variableRatio || 0;
        if (ex.category === 'channel_commission') {
           const rev = channelRevenue[ex.linkedChannelId || ''] || 0;
           const comm = rev * effectiveVariableRatio;
           sgaChannelCommission += comm;
           const quad = ex.costQuadrant || 'directVariable';
           if (quad === 'directVariable') directVariable += comm;
           else if (quad === 'directFixed') directFixed += comm;
           else if (quad === 'indirectVariable') indirectVariable += comm;
           else indirectFixed += comm;
        } else if (ex.isVariable) {
           const varCost = totalRevenue * effectiveVariableRatio;
           sgaVariable += varCost;
           const quad = ex.costQuadrant || 'indirectVariable';
           if (quad === 'directVariable') directVariable += varCost;
           else if (quad === 'directFixed') directFixed += varCost;
           else if (quad === 'indirectVariable') indirectVariable += varCost;
           else indirectFixed += varCost;
        } else {
           const yearlyAmount = ex.amountByYear?.[year] ?? (ex.yearlyAmount || 0);
           const monthly = yearlyAmount * (ex.monthlyDistribution[monthIdx] / 12);
           sgaFixed += monthly;
           if (ex.category === 'advertising') totalAdvertisingSpend += monthly;

           const quad = ex.costQuadrant || 'indirectFixed';
           if (quad === 'directVariable') directVariable += monthly;
           else if (quad === 'directFixed') directFixed += monthly;
           else if (quad === 'indirectVariable') indirectVariable += monthly;
           else indirectFixed += monthly;
        }
      }

      const totalCost = directVariable + directFixed + indirectVariable + indirectFixed;
      // Gross Profit = Revenue - COGS (Material Fixed + Material Variable + Direct Labor/overhead)
      // directVariable already contains totalCogsMaterialVariable (variable BOM), so we must NOT add it again.
      // directFixed already contains totalCogsMaterialFixed (depreciation + fixed BOM). Same rule applies.
      // COGS = directVariable + directFixed (direct production costs only, excluding indirect SGA)
      const grossProfit = totalRevenue - directVariable - directFixed;
      const operatingProfit = totalRevenue - totalCost;
      const ebitda = operatingProfit + totalCogsMaterialFixed;
      
      const taxExpense = operatingProfit > 0 ? calculateTaxKR(operatingProfit * 12) / 12 : 0;
      const netIncome = operatingProfit - taxExpense;

      const arDays = config.arDays || 30;
      const invDays = config.inventoryDays || 45;
      const apDays = config.apDays || 30;

      const currentAR = (totalRevenue * arDays) / 30;
      const currentInventory = ((directVariable + directFixed) * invDays) / 30;
      const currentAP = (totalCost * apDays) / 30;
      const deltaAR = currentAR - prevAR;
      const deltaInv = currentInventory - prevInventory;
      const deltaAP = currentAP - prevAP;
      const changeInWC = deltaAR + deltaInv - deltaAP;
      
      let monthlyCapex = (year === 1 && monthIdx === 0) ? cumulativeCapex : 0;
      const monthlyDepr = totalCogsMaterialFixed;
      cumulativeDepreciation += monthlyDepr;
      
      const cfo = netIncome + monthlyDepr - changeInWC;
      const cfi = -monthlyCapex;
      const cff = 0;
      const netCashFlow = cfo + cfi + cff;

      cumulativeCash += netCashFlow;
      cumulativeNetIncome += netIncome;
      
      const netFixedAssets = cumulativeCapex - cumulativeDepreciation;
      const totalAssets = cumulativeCash + currentAR + currentInventory + netFixedAssets;
      const totalEquity = (config.capitalStock || 0) + cumulativeNetIncome;
      
      prevAR = currentAR;
      prevInventory = currentInventory;
      prevAP = currentAP;

      results.push({
        month: monthNumber, year, monthName: MONTH_NAMES[monthIdx],
        qty: totalQty, revenue: totalRevenue, msrpRevenue: totalMsrpRevenue,
        cogsMaterialFixed: totalCogsMaterialFixed,
        cogsMaterialVariable: totalCogsMaterialVariable,
        cogsLabor: directVariable,
        cogsOverhead: indirectFixed,
        directVariable, directFixed, indirectVariable, indirectFixed,
        variableCogs: directVariable, fixedCogs: directFixed,
        sgaLabor: sgaLaborCost,
        sgaFixed, sgaVariable, sgaChannelCommission,
        totalCost, ebitda, grossProfit, operatingProfit, taxExpense, netIncome,
        margin: totalRevenue > 0 ? (operatingProfit / totalRevenue) : 0,
        grossMargin: totalRevenue > 0 ? (grossProfit / totalRevenue) : 0,
        netMargin: totalRevenue > 0 ? (netIncome / totalRevenue) : 0,
        cash: cumulativeCash, accountsReceivable: currentAR, inventory: currentInventory,
        netFixedAssets, accountsPayable: currentAP, totalAssets, totalLiabilities: currentAP,
        capitalStock: config.capitalStock || 0, retainedEarnings: cumulativeNetIncome, totalEquity,
        cfo, cfi, cff, netCashFlow, cumulativeCash, cumulativeNetIncome,
        contributionMargin: totalRevenue - (directVariable + indirectVariable),
        contributionMarginRatio: totalRevenue > 0 ? (totalRevenue - (directVariable + indirectVariable)) / totalRevenue : 0,
        roas: totalAdvertisingSpend > 0 ? (totalRevenue / totalAdvertisingSpend) * 100 : 0, 
        channelRevenue,
        productRevenue,
        productChannelRevenue,
        headcount: headcountData
      });
    }
  }
  return results;
}

export async function calculateVDT(state: SimulationState): Promise<VDTDriver[]> {
  const baseResults = await simulate(state);
  const years = state.config.simulationPeriodYears || 5;
  const y1 = baseResults.filter(m => m.year === 1);
  const y5 = baseResults.filter(m => m.year === years);
  const sum = (arr: MonthlyData[], key: keyof MonthlyData) => arr.reduce((acc, m) => acc + (m[key] as number), 0);

  const profitY1 = sum(y1, 'operatingProfit');
  const profitY5 = sum(y5, 'operatingProfit');
  const gmY1 = sum(y1, 'grossProfit');
  const gmY5 = sum(y5, 'grossProfit');
  const revY1 = sum(y1, 'revenue');
  const revY5 = sum(y5, 'revenue');
  const vcY1 = sum(y1, 'cogsMaterialVariable') + sum(y1, 'sgaVariable') + sum(y1, 'sgaChannelCommission');
  const vcY5 = sum(y5, 'cogsMaterialVariable') + sum(y5, 'sgaVariable') + sum(y5, 'sgaChannelCommission');
  const fcLaborY1 = sum(y1, 'cogsLabor') + sum(y1, 'sgaLabor');
  const fcLaborY5 = sum(y5, 'cogsLabor') + sum(y5, 'sgaLabor');
  const fcOverheadY1 = sum(y1, 'cogsOverhead') + sum(y1, 'sgaFixed');
  const fcOverheadY5 = sum(y5, 'cogsOverhead') + sum(y5, 'sgaFixed');
  const fcDeprecY1 = sum(y1, 'cogsMaterialFixed');
  const fcDeprecY5 = sum(y5, 'cogsMaterialFixed');
  const fcTotalY1 = fcLaborY1 + fcOverheadY1 + fcDeprecY1;
  const fcTotalY5 = fcLaborY5 + fcOverheadY5 + fcDeprecY5;

  const def = { sensitivityDeltaOP: 0, sensitivityPct: 0, impactLevel: 'medium' as const };

  return [{
    key: 'profit', label: 'Profit', currentValue: profitY1, targetValue: profitY5, unit: 'currency',
    sensitivityDeltaOP: 0, sensitivityPct: 0, impactLevel: 'high',
    children: [
      {
        key: 'gross_margin', label: 'Gross Margin', currentValue: gmY1, targetValue: gmY5, unit: 'currency',
        ...def,
        children: [
          { key: 'revenue', label: 'Revenue', currentValue: revY1, targetValue: revY5, unit: 'currency', ...def },
          { key: 'variable_costs', label: 'Variable Cost', currentValue: vcY1, targetValue: vcY5, unit: 'currency', operator: '-', ...def }
        ]
      },
      {
        key: 'fixed_costs', label: 'Fixed Costs', currentValue: fcTotalY1, targetValue: fcTotalY5, unit: 'currency', operator: '-',
        ...def,
        children: [
          { key: 'fc_labor', label: 'Staff (Labor)', currentValue: fcLaborY1, targetValue: fcLaborY5, unit: 'currency', ...def },
          { key: 'fc_overhead', label: 'Overhead / Rent', currentValue: fcOverheadY1, targetValue: fcOverheadY5, unit: 'currency', operator: '+', ...def },
          { key: 'fc_deprec', label: 'Depreciation / Plant', currentValue: fcDeprecY1, targetValue: fcDeprecY5, unit: 'currency', operator: '+', ...def }
        ]
      }
    ]
  }];
}
