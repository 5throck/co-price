// ============================================================
// AIG Platform — Simulation Engine (v2.0)
// Reviewed by: P&L Agent, Costing Agent, Sales Agent,
//              Architecture Agent
// ============================================================

import {
  SimulationState, SimulationConfig, MonthlyData, ProductInfo, LaborItem, CostItem,
  ChannelConfig, VolumeGrowthConfig, SEASONALITY_PROFILES, SeasonalityPreset,
  Region, VDTDriver, LaborScalingRule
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
  
  // [SAFETY] Div by zero prevention
  if (totalWeight <= 0) return 0;
  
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
    const inflationFactor = Math.pow(1 + (inflationRate || 0), year - 1);
    return acc + (v.unitCost * inflationFactor);
  }, 0);

  // 2. Fixed Cost Allocation (Depreciation + Mfg Labor + Mfg Overhead)
  // FixedBOM 항목별 감가상각 기준 단위원가 (D4: 감가상각 기준)
  const annualFixedBOMDepreciation = product.fixedBOM.reduce((acc, fb) =>
    acc + (fb.investmentAmount ?? 0) / Math.max(fb.depreciationYears, 1), 0);
  // 하위호환 fallback: fixedBOM 없는 구 데이터
  const annualDepreciation = product.fixedBOM.length > 0
    ? annualFixedBOMDepreciation
    : (product.investment ?? 0) / Math.max(product.depreciationYears, 1);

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
  const unitFixedCost = yearlyQty > 0 ? totalFixedCostsForProduct / yearlyQty : 0;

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
  // FixedBOM 항목별 감가상각 합산 (하위호환 fallback 포함)
  const annualDepreciation = product.fixedBOM.length > 0
    ? product.fixedBOM.reduce((acc, fb) => acc + (fb.investmentAmount ?? 0) / Math.max(fb.depreciationYears, 1), 0)
    : (product.investment ?? 0) / Math.max(product.depreciationYears, 1);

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
    const annualBonus = annualBase * (labor.bonusRatio);
    const annualGross = annualBase + annualBonus;
    monthlyGross = annualGross / 12;
  }

  const benefitsMonthly = monthlyGross * (labor.benefitsRatio);
  const severanceMonthly = monthlyGross * (labor.severanceRatio);

  return (monthlyGross + benefitsMonthly + severanceMonthly) * headcount;
}

export async function getMonthlyLaborCost(
  labor: LaborItem, 
  year: number, 
  config: SimulationConfig
): Promise<number> {
  const benefitsRatio = labor.benefitsRatio || config.defaultBenefitsRatio || 0.095;
  const severanceRatio = labor.severanceRatio || config.defaultSeveranceRatio || 0.085;
  const headcount = labor.headcountByYear?.[year] ?? labor.count;

  let monthlyGross: number;
  if (labor.salaryByYear?.[year]) {
    // salaryByYear stores annual salary — divide by 12 to get monthly gross
    monthlyGross = labor.salaryByYear[year] / 12;
  } else {
    const increaseFactor = Math.pow(1 + (labor.annualIncreaseRate || 0), year - 1);
    const currentBaseMonthly = (labor.baseSalary || 0) * increaseFactor;
    const annualBase = currentBaseMonthly * 12;
    const annualBonus = annualBase * (labor.bonusRatio || 0);
    const annualGross = annualBase + annualBonus;
    monthlyGross = annualGross / 12;
  }

  const benefitsMonthly = monthlyGross * (benefitsRatio);
  const severanceMonthly = monthlyGross * (severanceRatio);

  return (monthlyGross + benefitsMonthly + severanceMonthly) * headcount;
}

// ----------------------------------------------------------------
// Fiscal & Tax Helpers
// ----------------------------------------------------------------

export function calculateTaxKR(ebt: number, exchangeRate: number = 1400): number {
  if (ebt <= 0) return 0;
  const krwEbt = ebt * exchangeRate;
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
  // [PRECISION] Apply 10% local income tax (지방소득세)
  const totalAnnualTax = annualTax * 1.1; 
  return (totalAnnualTax / exchangeRate);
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
  // cumulativeCapex: FixedBOMItem 수준으로 계산 (D1)
  const cumulativeCapex = products.reduce((acc, p) => {
    const fromBOM = p.fixedBOM.reduce((s, fb) => s + (fb.investmentAmount ?? 0), 0);
    // 하위호환 fallback: fixedBOM 없는 구 데이터는 product.investment 사용
    return acc + (fromBOM > 0 ? fromBOM : (p.investment ?? 0));
  }, 0);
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
      // Mfg 인건비 월 합계 별도 추적 (제품별 배부용 D3)
      let totalMfgLaborThisMonth = 0;
      // SGA 세부 추적 변수 (products 루프보다 먼저 초기화해야 TDZ 방지)
      let sgaFixed = 0;
      let sgaVariable = 0;
      let sgaChannelCommission = 0;

      functions.forEach(fn => {
        const rule = scaling.rules[fn];
        let memberCount = rule.initialCount;

        if (scaling.enabled && rule.triggerType !== 'fixed') {
          const lagTargetMonth = monthNumber - rule.hiringLag;
          if (lagTargetMonth > 0) {
             const pastPerformance = results[lagTargetMonth - 1];
             if (!pastPerformance) return;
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
          const monthlyGross = monthlyBase * (1 + 0.1); // 10% bonus default
          const benefits = monthlyGross * (config.defaultBenefitsRatio || 0.095);
          const severance = monthlyGross * (config.defaultSeveranceRatio || 0.085);
          const totalMonthlyPerPerson = monthlyGross + benefits + severance;
          const totalCost = totalMonthlyPerPerson * count;

          if (fn === 'Mfg') {
            directVariable += totalCost;
            totalMfgLaborThisMonth += totalCost; // Mfg 인건비 별도 누적 (D3)
          } else {
            indirectFixed += totalCost;
            sgaLaborCost += totalCost; // Sales + Admin labor tracked separately
          }
        });
      });

      // Static labor fallback (if any)
      for (const l of labor) {
         const cost = calculateLaborCostSync(l, year, state); // returns monthly cost already
         const quad = l.costQuadrant || (l.category === 'Mfg' ? 'directVariable' : 'indirectFixed');
         if (quad === 'directVariable') {
           directVariable += cost;
           if (l.category === 'Mfg') totalMfgLaborThisMonth += cost; // Mfg 스태틱 인건비도 누적
         }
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

      // 판매수량 비례 Mfg 인건비 배부를 위한 사전 계산 (D3)
      const totalMonthlyQtyAllProducts = products
        .filter(p => year >= p.launchYear && year <= p.discontinueYear)
        .reduce((sum, p) => {
          const chs = (p.useGlobalChannels ? config.channels : (p.channels ?? config.channels)).filter(c => c.enabled);
          return sum + chs.reduce((s, c) => s + getChannelMonthlyQty(p, c, year, monthIdx), 0);
        }, 0);
      const productMfgLaborAllocated: Record<string, number> = {};

      for (const p of products) {
        const isActive = year >= p.launchYear && year <= p.discontinueYear;
        const activeChannels = p.useGlobalChannels ? config.channels : (p.channels ?? config.channels);
        const effectiveChannels = activeChannels.filter(c => c.enabled);

        // FixedBOM 항목별 감가상각 (매월 균등, D1/D4)
        for (const fb of p.fixedBOM) {
          const isDeprActive = year <= (fb.depreciationYears || 5);
          if (isDeprActive) {
            const monthlyDepr = (fb.investmentAmount ?? 0) / (Math.max(fb.depreciationYears, 1) * 12);
            const quad = fb.costQuadrant || 'directFixed';
            if (quad === 'directVariable') directVariable += monthlyDepr;
            else if (quad === 'directFixed') directFixed += monthlyDepr;
            else if (quad === 'indirectVariable') indirectVariable += monthlyDepr;
            else indirectFixed += monthlyDepr;
            totalCogsMaterialFixed += monthlyDepr;
          }
        }
        // 하위호환 fallback: fixedBOM 없는 구 데이터 (product.investment 기반 감가상각)
        if (p.fixedBOM.length === 0 && (p.investment ?? 0) > 0) {
          const isDeprActive = year <= (p.depreciationYears || 5);
          if (isDeprActive) {
            const monthlyDepr = (p.investment ?? 0) / (Math.max(p.depreciationYears, 1) * 12);
            directFixed += monthlyDepr;
            totalCogsMaterialFixed += monthlyDepr;
          }
        }

        if (isActive) {
          let productMonthlyQty = 0;
          for (const c of effectiveChannels) {
            const qty = getChannelMonthlyQty(p, c, year, monthIdx);
            const msrp = getChannelMSRP(p, c, year, state);
            const supplyPrice = getChannelSupplyPrice(p, c, year, state);

            const msrpRev = qty * msrp;
            const rev = qty * supplyPrice;

            // [Auto-Commission v3.0] — Calculate commission based on channelRate
            const commission = rev * (c.commissionRate || 0);
            sgaChannelCommission += commission;
            indirectVariable += commission; // 수수료는 변동 판관비(SG&A) — Gross Profit에 영향 없음

            totalRevenue += rev;
            totalMsrpRevenue += msrpRev;
            totalQty += qty;
            productMonthlyQty += qty;
            channelRevenue[c.id] = (channelRevenue[c.id] || 0) + rev;
            productRevenue[p.id] = (productRevenue[p.id] || 0) + rev;
            if (!productChannelRevenue[p.id]) productChannelRevenue[p.id] = {};
            productChannelRevenue[p.id][c.id] = (productChannelRevenue[p.id][c.id] || 0) + rev;

            p.variableBOM.forEach(vb => {
              const quad = vb.costQuadrant || 'directVariable';
              const inflationRate = vb.annualIncreaseRate ?? state.config.globalInflationRate ?? 0.03;
              const inflationFactor = Math.pow(1 + inflationRate, year - 1);
              const cost = vb.unitCost * inflationFactor * qty;
              if (quad === 'directVariable') directVariable += cost;
              else if (quad === 'directFixed') directFixed += cost;
              else if (quad === 'indirectVariable') indirectVariable += cost;
              else indirectFixed += cost;
              totalCogsMaterialVariable += cost;
            });
          }
          // 판매수량 비례 Mfg 인건비 배부 (D3)
          productMfgLaborAllocated[p.id] = totalMonthlyQtyAllProducts > 0
            ? totalMfgLaborThisMonth * (productMonthlyQty / totalMonthlyQtyAllProducts)
            : 0;
        }
      }

      const channelAdvertisingSpend: Record<string, number> = {};

      for (const ex of expenses) {
        let monthlyCost = 0;
        const method = ex.calcMethod || (ex.isVariable ? 'revenue_ratio' : 'direct_input');

        if (method === 'revenue_ratio') {
          // 매출액 연동 (다중 채널 또는 전체 매출)
          let targetRevenue = totalRevenue;
          if (ex.linkedChannelIds && ex.linkedChannelIds.length > 0 && !ex.linkedChannelIds.includes('all')) {
            targetRevenue = ex.linkedChannelIds.reduce((sum, id) => sum + (channelRevenue[id] || 0), 0);
          }
          monthlyCost = targetRevenue * (ex.variableRatio || 0);
          // channel_commission is now auto-calculated in the products loop.
          // We ignore any remaining 'channel_commission' categories here to avoid double counting.
          if (ex.category !== 'channel_commission') {
            sgaVariable += monthlyCost;
          }
        } 
        else if (method === 'per_person') {
          // 인원수 배부 (부서/직급 필터링)
          let filteredCount = 0;
          const functions = ex.headcountFilter?.functions || ['Sales', 'Mfg', 'Admin'];
          const hierarchies = ex.headcountFilter?.hierarchies || ['CEO', 'Leader', 'Member'];

          functions.forEach(fn => {
            hierarchies.forEach(h => {
              filteredCount += headcountData[fn][h as keyof typeof headcountData['Sales']] || 0;
            });
          });
          monthlyCost = (ex.perPersonAmount || 0) * filteredCount;
          sgaFixed += monthlyCost;
        } 
        else {
          // 직접 입력 (인플레이션 연동 옵션 포함)
          const baseYearly = ex.amountByYear?.[year] ?? (ex.yearlyAmount || 0);
          const inflationFactor = ex.useInflation ? Math.pow(1 + config.globalInflationRate, year - 1) : 1;
          // 월별 배분 로직 제거 (사용자 요청: Monthly Weight Distribution 로직 제거) -> 균등 배분 (1/12)
          monthlyCost = (baseYearly * inflationFactor) / 12;
          sgaFixed += monthlyCost;
        }

        // 카테고리별 누적 (광고비 채널 매칭 포함)
        if (ex.category === 'advertising') {
          totalAdvertisingSpend += monthlyCost;
          if (ex.linkedChannelIds && ex.linkedChannelIds.length > 0) {
            // 다중 채널 광고비의 경우, 해당 채널들에 균등 배분하여 ROAS 분석용으로 사용
            const validChannels = ex.linkedChannelIds.filter(id => id !== 'all');
            if (validChannels.length > 0) {
              validChannels.forEach(id => {
                channelAdvertisingSpend[id] = (channelAdvertisingSpend[id] || 0) + (monthlyCost / validChannels.length);
              });
            }
          }
        }

        // 4분위 비용 누적
        const quad = ex.costQuadrant || (ex.isVariable ? 'indirectVariable' : 'indirectFixed');
        if (quad === 'directVariable') directVariable += monthlyCost;
        else if (quad === 'directFixed') directFixed += monthlyCost;
        else if (quad === 'indirectVariable') indirectVariable += monthlyCost;
        else indirectFixed += monthlyCost;
      }

      // 채널별 ROAS 계산
      const channelRoas: Record<string, number> = {};
      Object.keys(channelRevenue).forEach(chid => {
        const adSpend = channelAdvertisingSpend[chid] || 0;
        if (adSpend > 0) {
          channelRoas[chid] = channelRevenue[chid] / adSpend;
        }
      });

      const totalCost = directVariable + directFixed + indirectVariable + indirectFixed;
      // Gross Profit = Revenue - COGS (Material Fixed + Material Variable + Direct Labor/overhead)
      // directVariable already contains totalCogsMaterialVariable (variable BOM), so we must NOT add it again.
      // directFixed already contains totalCogsMaterialFixed (depreciation + fixed BOM). Same rule applies.
      // COGS = directVariable + directFixed (direct production costs only, excluding indirect SGA)
      const grossProfit = totalRevenue - directVariable - directFixed;
      const operatingProfit = totalRevenue - totalCost;
      const ebitda = operatingProfit + totalCogsMaterialFixed;
      
      const taxExpense = operatingProfit > 0 ? calculateTaxKR(operatingProfit * 12, state.currency?.exchangeRate || 1400) / 12 : 0;
      const netIncome = operatingProfit - taxExpense;

      const arDays = config.arDays || 30;
      const invDays = config.inventoryDays || 45;
      const apDays = config.apDays || 30;

      const currentAR = (totalRevenue * arDays) / 30;
      const currentInventory = ((directVariable + directFixed) * invDays) / 30;
      const currentAP = ((directVariable + directFixed) * apDays) / 30;
      const deltaAR = currentAR - prevAR;
      const deltaInv = currentInventory - prevInventory;
      const deltaAP = currentAP - prevAP;
      const changeInWC = deltaAR + deltaInv - deltaAP;
      
      const monthlyCapex = (year === 1 && monthIdx === 0) ? cumulativeCapex : 0;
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
        roas: totalAdvertisingSpend > 0 ? totalRevenue / totalAdvertisingSpend : 0,
        channelRevenue,
        productRevenue,
        productChannelRevenue,
        productMfgLaborAllocated,
        headcount: headcountData,
        channelRoas
      });
    }
  }
  return results;
}

/**
 * Calculates the month index (1-based) where cumulative net income becomes positive.
 * Returns -1 if it never reaches BEP within the period.
 */
export function calculateTimeToBEP(results: MonthlyData[]): number {
  for (const m of results) {
    if (m.cumulativeNetIncome > 0) return m.month;
  }
  return -1;
}

export async function calculateVDT(state: SimulationState): Promise<VDTDriver[]> {
  const baseResults = await simulate(state);
  const maxYear = state.config.simulationPeriodYears || 5;
  const y1 = baseResults.filter(m => m.year === 1);
  const yN = baseResults.filter(m => m.year === maxYear);
  const sum = (arr: MonthlyData[], key: keyof MonthlyData) =>
    arr.reduce((acc, m) => acc + ((m[key] as number) || 0), 0);

  // ── Core P&L ──
  const opY1 = sum(y1, 'operatingProfit'), opYN = sum(yN, 'operatingProfit');
  const gmY1 = sum(y1, 'grossProfit'), gmYN = sum(yN, 'grossProfit');
  const revY1 = sum(y1, 'revenue'), revYN = sum(yN, 'revenue');
  const qtyY1 = sum(y1, 'qty'), qtyYN = sum(yN, 'qty');
  const aspY1 = qtyY1 > 0 ? revY1 / qtyY1 : 0;
  const aspYN = qtyYN > 0 ? revYN / qtyYN : 0;

  // ── Variable Cost breakdown ──
  const vcMatY1 = sum(y1, 'cogsMaterialVariable'), vcMatYN = sum(yN, 'cogsMaterialVariable');
  const vcCommY1 = sum(y1, 'sgaChannelCommission'), vcCommYN = sum(yN, 'sgaChannelCommission');
  const vcSgaY1 = sum(y1, 'sgaVariable'), vcSgaYN = sum(yN, 'sgaVariable');
  const vcTotalY1 = vcMatY1 + vcCommY1 + vcSgaY1;
  const vcTotalYN = vcMatYN + vcCommYN + vcSgaYN;

  // ── Fixed Cost breakdown ──
  const fcLaborMfgY1 = sum(y1, 'cogsLabor'), fcLaborMfgYN = sum(yN, 'cogsLabor');
  const fcLaborSgaY1 = sum(y1, 'sgaLabor'), fcLaborSgaYN = sum(yN, 'sgaLabor');
  const fcLaborY1 = fcLaborMfgY1 + fcLaborSgaY1;
  const fcLaborYN = fcLaborMfgYN + fcLaborSgaYN;
  const fcOverheadY1 = sum(y1, 'sgaFixed'), fcOverheadYN = sum(yN, 'sgaFixed');
  const fcDeprecY1 = sum(y1, 'cogsOverhead') + sum(y1, 'cogsMaterialFixed');
  const fcDeprecYN = sum(yN, 'cogsOverhead') + sum(yN, 'cogsMaterialFixed');
  const fcTotalY1 = fcLaborY1 + fcOverheadY1 + fcDeprecY1;
  const fcTotalYN = fcLaborYN + fcOverheadYN + fcDeprecYN;

  // ── Sensitivity helpers ──
  // sensitivityDeltaOP = change in OP when this driver changes by 1%
  const cmY1 = revY1 - vcTotalY1; // contribution margin
  const absOP = Math.abs(opY1) || 1;

  const revSens  = { sensitivityDeltaOP: revY1 * 0.01,   sensitivityPct: (revY1 * 0.01) / absOP * 100 };
  const aspSens  = { sensitivityDeltaOP: revY1 * 0.01,   sensitivityPct: (revY1 * 0.01) / absOP * 100 };
  const volSens  = { sensitivityDeltaOP: cmY1 * 0.01,    sensitivityPct: (cmY1 * 0.01) / absOP * 100 };
  const vcSens   = { sensitivityDeltaOP: -vcTotalY1 * 0.01, sensitivityPct: (vcTotalY1 * 0.01) / absOP * 100 };
  const fcSens   = { sensitivityDeltaOP: -fcTotalY1 * 0.01, sensitivityPct: (fcTotalY1 * 0.01) / absOP * 100 };
  const mkSens   = (base: number) => ({ sensitivityDeltaOP: -base * 0.01, sensitivityPct: (base * 0.01) / absOP * 100 });
  const mkRevS   = (base: number) => ({ sensitivityDeltaOP: base * 0.01,  sensitivityPct: (base * 0.01) / absOP * 100 });

  const impact = (pct: number): 'high' | 'medium' | 'low' =>
    Math.abs(pct) >= 20 ? 'high' : Math.abs(pct) >= 8 ? 'medium' : 'low';

  // ── Per-channel Volume breakdown ──
  const channels = (state.config?.channels ?? []).filter(c => c.enabled);
  const channelChildren: VDTDriver[] = channels.length > 1
    ? channels.map(ch => {
        const chRevY1 = y1.reduce((a, m) => a + (m.channelRevenue?.[ch.id] || 0), 0);
        const chRevYN = yN.reduce((a, m) => a + (m.channelRevenue?.[ch.id] || 0), 0);
        const s = mkRevS(chRevY1);
        return {
          key: `ch_${ch.id}`, label: ch.name,
          currentValue: chRevY1, targetValue: chRevYN,
          unit: 'currency', operator: '+' as const,
          nodeType: 'revenue' as const,
          ...s, impactLevel: impact(s.sensitivityPct),
        };
      })
    : [];

  return [{
    key: 'profit', label: 'Operating Profit',
    currentValue: opY1, targetValue: opYN, unit: 'currency',
    nodeType: 'profit',
    sensitivityDeltaOP: 0, sensitivityPct: 0, impactLevel: 'high',
    children: [
      {
        key: 'gross_margin', label: 'Gross Margin',
        currentValue: gmY1, targetValue: gmYN, unit: 'currency',
        nodeType: 'revenue',
        sensitivityDeltaOP: 0, sensitivityPct: 0, impactLevel: 'high',
        children: [
          {
            key: 'revenue', label: 'Revenue',
            currentValue: revY1, targetValue: revYN, unit: 'currency',
            nodeType: 'revenue',
            ...revSens, impactLevel: 'high',
            children: [
              {
                key: 'asp', label: 'Avg Selling Price',
                currentValue: aspY1, targetValue: aspYN, unit: 'currency',
                operator: 'x', nodeType: 'revenue',
                ...aspSens, impactLevel: impact(aspSens.sensitivityPct),
              },
              {
                key: 'volume', label: 'Sales Volume (Units)',
                currentValue: qtyY1, targetValue: qtyYN, unit: 'units',
                operator: 'x', nodeType: 'revenue',
                ...volSens, impactLevel: impact(volSens.sensitivityPct),
                children: channelChildren.length > 0 ? channelChildren : undefined,
              },
            ],
          },
          {
            key: 'variable_costs', label: 'Variable Costs',
            currentValue: vcTotalY1, targetValue: vcTotalYN, unit: 'currency',
            operator: '-', nodeType: 'cost',
            ...vcSens, impactLevel: impact(vcSens.sensitivityPct),
            children: [
              { key: 'vc_material', label: 'Material (Variable BOM)', currentValue: vcMatY1, targetValue: vcMatYN, unit: 'currency', nodeType: 'cost' as const, ...mkSens(vcMatY1), impactLevel: impact(mkSens(vcMatY1).sensitivityPct) },
              { key: 'vc_commission', label: 'Channel Commission',    currentValue: vcCommY1, targetValue: vcCommYN, unit: 'currency', operator: '+' as const, nodeType: 'cost' as const, ...mkSens(vcCommY1), impactLevel: impact(mkSens(vcCommY1).sensitivityPct) },
              { key: 'vc_sga', label: 'Variable SG&A',               currentValue: vcSgaY1,  targetValue: vcSgaYN,  unit: 'currency', operator: '+' as const, nodeType: 'cost' as const, ...mkSens(vcSgaY1),  impactLevel: impact(mkSens(vcSgaY1).sensitivityPct) },
            ],
          },
        ],
      },
      {
        key: 'fixed_costs', label: 'Fixed Costs',
        currentValue: fcTotalY1, targetValue: fcTotalYN, unit: 'currency',
        operator: '-', nodeType: 'cost',
        ...fcSens, impactLevel: impact(fcSens.sensitivityPct),
        children: [
          {
            key: 'fc_labor', label: 'Labor Cost',
            currentValue: fcLaborY1, targetValue: fcLaborYN, unit: 'currency',
            nodeType: 'cost',
            ...mkSens(fcLaborY1), impactLevel: impact(mkSens(fcLaborY1).sensitivityPct),
            children: [
              { key: 'fc_labor_mfg', label: 'Mfg. Labor',  currentValue: fcLaborMfgY1, targetValue: fcLaborMfgYN, unit: 'currency', nodeType: 'cost' as const, ...mkSens(fcLaborMfgY1), impactLevel: impact(mkSens(fcLaborMfgY1).sensitivityPct) },
              { key: 'fc_labor_sga', label: 'SG&A Staff',   currentValue: fcLaborSgaY1, targetValue: fcLaborSgaYN, unit: 'currency', operator: '+' as const, nodeType: 'cost' as const, ...mkSens(fcLaborSgaY1), impactLevel: impact(mkSens(fcLaborSgaY1).sensitivityPct) },
            ],
          },
          { key: 'fc_overhead', label: 'Overhead / Rent',      currentValue: fcOverheadY1, targetValue: fcOverheadYN, unit: 'currency', operator: '+' as const, nodeType: 'cost' as const, ...mkSens(fcOverheadY1), impactLevel: impact(mkSens(fcOverheadY1).sensitivityPct) },
          { key: 'fc_deprec',  label: 'Depreciation & Plant',  currentValue: fcDeprecY1,  targetValue: fcDeprecYN,  unit: 'currency', operator: '+' as const, nodeType: 'cost' as const, ...mkSens(fcDeprecY1),  impactLevel: impact(mkSens(fcDeprecY1).sensitivityPct) },
        ],
      },
    ],
  }];
}
