/**
 * AIG Simulation Engine — Main Orchestrator (v3.2)
 * Audited by: Lead Architect, P&L Engine Auditor
 */
import {
  SimulationState, SimulationConfig, MonthlyData, ProductInfo, LaborItem, CostItem,
  ChannelConfig, VolumeGrowthConfig, SEASONALITY_PROFILES, SeasonalityPreset,
  Region, VDTDriver, LaborScalingRule, LaborFunction, LaborHierarchy
} from './types';

// [MODULES] Import refactored logic
import {
  calculateAnnualUnitCost,
  getChannelMSRP,
  getChannelSupplyPrice,
  getChannelMonthlyQty,
  getYearlyQty
} from './engine/formulas';
import {
  calculateRequiredCountWithLag,
  calculateHeadcountBreakdown
} from './engine/labor';
import { 
  calculateTax 
} from './engine/tax';
import { ZSimulationState } from './schemas';
import { fAdd, fSub, fMul, fDiv } from './engine/precision';

const MONTH_NAMES = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

// Re-export core formulas for backward compatibility with UI components
export { calculateAnnualUnitCost, getChannelMSRP, getChannelSupplyPrice, getChannelMonthlyQty, getYearlyQty };

/**
 * 전년도 실적 기반 연간 평균 급여 계산 (인플레이션 반영)
 */
export function calculateLaborCostSync(labor: LaborItem, year: number, state: SimulationState): number {
  const baseMonthly = labor.baseSalary;
  const inflation = labor.annualIncreaseRate ?? (state.config.globalInflationRate ?? 0.03);
  const factor = Math.pow(1 + inflation, year - 1);
  
  const monthly = baseMonthly * factor;
  const benefits = monthly * (labor.benefitsRatio ?? state.config.defaultBenefitsRatio ?? 0.1);
  const severance = monthly * (labor.severanceRatio ?? state.config.defaultSeveranceRatio ?? 0.083);
  
  return monthly + benefits + severance;
}

/**
 * Main 시뮬레이터 루프 (Time-Series Projection)
 * $O(N)$ 최적화 및 v3.2 재무 로직 탑재
 */
export async function simulate(state: SimulationState): Promise<MonthlyData[]> {
  // [Ref: ARCHITECTURE.Section_4.1] Immutability: never mutate the caller's SimulationState
  const workingState = structuredClone(state);
  ZSimulationState.parse(workingState);
  const { config, products, labor, expenses } = workingState;
  const years = config.simulationPeriodYears || 5;
  const results: MonthlyData[] = [];

  let cumulativeCash = config.capitalStock || 250000;
  let cumulativeNetIncome = 0;
  let netFixedAssets = products.reduce((sum, p) => {
    const fixedBOMTotal = (p.fixedBOM || []).reduce((acc, fb) => acc + (fb.investmentAmount || 0), 0);
    return sum + (p.investment || 0) + fixedBOMTotal;
  }, 0);
  const accruedExpensesDays = config.accruedExpensesDays ?? 14; 
  
  // Balance Sheet tracking
  let currentAR = 0;
  let currentInventory = 0;
  let currentAP = 0;
  let currentAccruedExpenses = 0;
  let currentShortTermDebt = 0;

  const yearsArray = Array.from({ length: years }, (_, i) => i + 1);

  // [PERFORMANCE] Pre-calculate total monthly quantities for all products
  const monthlyTotalQtyMap = new Map<number, number>();
  for (let y = 1; y <= years; y++) {
    for (let m = 0; m < 12; m++) {
      const monthNum = (y - 1) * 12 + m + 1;
      let total = 0;
      for (const p of products) {
        const activeChannels = p.useGlobalChannels ? config.channels : (p.channels ?? config.channels);
        const effectiveChannels = activeChannels.filter(c => c.enabled);
        for (const c of effectiveChannels) {
          total += getChannelMonthlyQty(p, c, y, m, config);
        }
      }
      monthlyTotalQtyMap.set(monthNum, total);
    }
  }

  // Headcount 상태 추적
  const currentStaff = {
    Sales: config.laborScaling.rules.Sales.initialCount,
    Mfg: config.laborScaling.rules.Mfg.initialCount,
    Admin: config.laborScaling.rules.Admin.initialCount
  };

  // [LABOR] 월별 트리거 지표 이력 — hiring lag 산출용 ([Ref: biz_logic.Section_3.2 hiring-lag])
  const laborMetricHistory: Array<{ revenue: number; volume: number }> = [];

  // 월별 루프 (1~60개월)
  for (let year = 1; year <= years; year++) {
    // 연간 누적 손익·세금 (YTD 누적 방식)
    let annualOP = 0;
    let cumulativeYearTax = 0; // YTD 누적 세금 (정확한 monthly accrual용)

    for (let monthIdx = 0; monthIdx < 12; monthIdx++) {
      const monthNumber = (year - 1) * 12 + monthIdx + 1;
      
      let totalQty = 0;
      let totalRevenue = 0; // Net Revenue (Supply Base)
      let totalMsrpRevenue = 0; // Gross MSRP
      let totalCogsMaterialFixed = 0; // Depreciation
      let totalCogsMaterialVariable = 0;
      let sgaChannelCommission = 0;
      
      const channelRevenue: Record<string, number> = {};
      const productRevenue: Record<string, number> = {};
      const productChannelRevenue: Record<string, Record<string, number>> = {};
      const productMfgLaborAllocated: Record<string, number> = {};

      const totalMonthlyQtyAllProducts = monthlyTotalQtyMap.get(monthNumber) || 0;

      for (const p of products) {
        const activeChannels = (p.useGlobalChannels ? config.channels : (p.channels ?? config.channels)).filter(c => c.enabled);
        let pQty = 0;
        let pRev = 0;
        
        productChannelRevenue[p.id] = {};

        for (const c of activeChannels) {
          const qty = getChannelMonthlyQty(p, c, year, monthIdx, config);
          const supplyPrice = getChannelSupplyPrice(p, c, year, state);
          const msrpPrice = getChannelMSRP(p, c, year, state);

          const rev = fMul(qty, supplyPrice);
          const comm = fMul(rev, (c.commissionRate || 0));

          totalQty = Math.round(totalQty + qty); // Volume logic uses Math.round()
          pQty = Math.round(pQty + qty);
          totalRevenue = fAdd(totalRevenue, rev);
          totalMsrpRevenue = fAdd(totalMsrpRevenue, fMul(qty, msrpPrice)); // MSRP 기준 총 소비자 가격 (채널 할인 전)
          pRev = fAdd(pRev, rev);
          sgaChannelCommission = fAdd(sgaChannelCommission, comm);

          channelRevenue[c.id] = fAdd(channelRevenue[c.id] || 0, rev);
          productChannelRevenue[p.id][c.id] = rev;
        }

        productRevenue[p.id] = pRev;

        // [COGS] Material Variable
        const unitVarCost = (p.variableBOM || []).reduce((acc, v) => {
          const inf = Math.pow(1 + (v.annualIncreaseRate || config.globalInflationRate || 0.03), year - 1);
          return acc + (v.unitCost * inf);
        }, 0);
        totalCogsMaterialVariable += pQty * unitVarCost;

        // [COGS] Depreciation — launchMonth/discontinueMonth 월 단위 필터링 적용
        const depr = (p.fixedBOM || []).reduce((acc, fb) =>
          acc + (fb.investmentAmount / (fb.depreciationYears * 12)), 0);
        const productLaunchMonth = ((p.launchYear || 1) - 1) * 12 + (p.launchMonth || 1);
        const productDiscontinueMonth = ((p.discontinueYear || 5) - 1) * 12 + (p.discontinueMonth || 12);
        totalCogsMaterialFixed += (monthNumber >= productLaunchMonth && monthNumber <= productDiscontinueMonth) ? depr : 0;
      }

      // [LABOR] Scaling Logic — hiring lag: HC_t derives from Metric_{t-L} ([Ref: biz_logic.Section_3.2 hiring-lag])
      if (config.laborScaling.enabled) {
        currentStaff.Sales = calculateRequiredCountWithLag('Sales', laborMetricHistory, monthNumber, config);
        currentStaff.Mfg = calculateRequiredCountWithLag('Mfg', laborMetricHistory, monthNumber, config);
        currentStaff.Admin = calculateRequiredCountWithLag('Admin', laborMetricHistory, monthNumber, config);
        // 현재 월 지표를 이력에 적체 (다음 월부터 lag 조회 대상)
        laborMetricHistory.push({ revenue: totalRevenue, volume: totalQty });
      }

      // [LABOR] Cost Calculation
      const inflationFactor = Math.pow(1 + config.globalInflationRate, year -1);
      const getSalary = (fn: LaborFunction, h: LaborHierarchy) => config.laborScaling.salaryMatrix[fn][h] * inflationFactor / 12 * (1 + config.defaultBenefitsRatio + config.defaultSeveranceRatio);

      const hcSales = calculateHeadcountBreakdown('Sales', currentStaff.Sales, config);
      const hcMfg = calculateHeadcountBreakdown('Mfg', currentStaff.Mfg, config);
      const hcAdmin = calculateHeadcountBreakdown('Admin', currentStaff.Admin, config);

      const salesLaborCost = hcSales.CEO * getSalary('Sales', 'CEO') + hcSales.Leader * getSalary('Sales', 'Leader') + hcSales.Member * getSalary('Sales', 'Member');
      const mfgLaborCost = hcMfg.CEO * getSalary('Mfg', 'CEO') + hcMfg.Leader * getSalary('Mfg', 'Leader') + hcMfg.Member * getSalary('Mfg', 'Member');
      const adminLaborCost = hcAdmin.CEO * getSalary('Admin', 'CEO') + hcAdmin.Leader * getSalary('Admin', 'Leader') + hcAdmin.Member * getSalary('Admin', 'Member');

      const sgaLaborCost = salesLaborCost + adminLaborCost;
      const mfgLaborCostTotal = mfgLaborCost;

      // [SG&A] Fixed & Variable Expenses
      let sgaFixed = 0;
      let sgaVariable = 0;
      let totalAdvertisingSpend = 0;

      for (const exp of expenses) {
        if (exp.isLaborManaged) continue;
        
        let amt = 0;
        if (exp.calcMethod === 'revenue_ratio') {
          amt = totalRevenue * (exp.variableRatio || 0);
          sgaVariable += amt;
        } else if (exp.calcMethod === 'per_person') {
          const totalHC = currentStaff.Sales + currentStaff.Mfg + currentStaff.Admin;
          amt = totalHC * (exp.perPersonAmount || 0);
          sgaFixed += amt;
        } else {
          amt = (exp.yearlyAmount || 0) * (exp.monthlyDistribution[monthIdx] || 1/12);
          if (exp.useInflation) amt *= inflationFactor;
          sgaFixed += amt;
        }

        if (exp.category === 'advertising') totalAdvertisingSpend += amt;
      }

      // [P&L] Summary
      const grossProfit = fSub(totalRevenue, fAdd(fAdd(totalCogsMaterialFixed, totalCogsMaterialVariable), mfgLaborCostTotal));
      const operatingProfit = fSub(grossProfit, fAdd(fAdd(fAdd(sgaLaborCost, sgaFixed), sgaVariable), sgaChannelCommission));
      const totalCost = fSub(totalRevenue, operatingProfit);
      const ebitda = fAdd(operatingProfit, totalCogsMaterialFixed);

      // [Interest Expense] Short term debt interest
      const interestRate = (config.wacc || 0.05) / 12; // monthly interest rate
      const interestExpense = fMul(currentShortTermDebt, interestRate);
      
      const ebt = fSub(operatingProfit, interestExpense);
      annualOP = fAdd(annualOP, ebt);

      // [TAX] YTD 누적 세금 기반 월별 accrual — 연간 합산 = calculateTaxKR(연간OP)와 일치
      let taxExpense = 0;
      if (annualOP > 0) {
        const newCumulativeYearTax = calculateTax(annualOP, workingState.region); // YTD 실제 OP 기준 누적 세금 (Region-aware)
        taxExpense = fSub(newCumulativeYearTax, cumulativeYearTax);
        cumulativeYearTax = newCumulativeYearTax;
      }
      
      const netIncome = fSub(ebt, taxExpense);
      cumulativeNetIncome = fAdd(cumulativeNetIncome, netIncome);

      // [CASH FLOW & BS]
      const depreciation = totalCogsMaterialFixed;
      const capex = (year === 1 && monthIdx === 0) ? netFixedAssets : 0; // Asset purchase in M1
      
      // Working Capital Deltas
      const newAR = fMul(totalRevenue, fDiv(config.arDays, 30));
      const arDelta = fSub(newAR, currentAR);
      currentAR = newAR;

      const newInv = fMul(totalCogsMaterialVariable, fDiv(config.inventoryDays, 30));
      const invDelta = fSub(newInv, currentInventory);
      currentInventory = newInv;

      // AP: 매입채무 — 재료비(변동 COGS)에 대한 외상매입금만 포함
      const newAP = fMul(totalCogsMaterialVariable, fDiv(config.apDays, 30));
      const apDelta = fSub(newAP, currentAP);
      currentAP = newAP;

      // 미지급비용: 인건비 + 고정판관비 (현금 미지급 발생주의 항목, AP와 별도 사이클)
      const newAccruedExpenses = fMul(fAdd(sgaLaborCost, fAdd(mfgLaborCostTotal, sgaFixed)), fDiv(accruedExpensesDays, 30));
      const accruedDelta = fSub(newAccruedExpenses, currentAccruedExpenses);
      currentAccruedExpenses = newAccruedExpenses;

      // CFO
      const cfo = fAdd(
        fAdd(netIncome, depreciation),
        fAdd(fSub(fSub(apDelta, arDelta), invDelta), accruedDelta)
      );
      
      const cfi = -capex;
      let cff = 0;
      
      // Revolver (Short Term Debt) for Cash Deficits
      const netCashFlowPreDebt = fAdd(cfo, cfi);
      const cashBeforeDebt = fAdd(cumulativeCash, netCashFlowPreDebt);
      
      let shortTermDebtIssued = 0;
      let shortTermDebtPaid = 0;
      
      if (cashBeforeDebt < 0) {
        // Issue debt to bring cash to 0
        shortTermDebtIssued = Math.abs(cashBeforeDebt);
        currentShortTermDebt = fAdd(currentShortTermDebt, shortTermDebtIssued);
        cff = fAdd(cff, shortTermDebtIssued);
      } else if (cashBeforeDebt > 0 && currentShortTermDebt > 0) {
        // Pay down debt
        shortTermDebtPaid = Math.min(cashBeforeDebt, currentShortTermDebt);
        currentShortTermDebt = fSub(currentShortTermDebt, shortTermDebtPaid);
        cff = fSub(cff, shortTermDebtPaid);
      }
      
      const netCashFlow = fAdd(fAdd(cfo, cfi), cff);
      cumulativeCash = fAdd(cumulativeCash, netCashFlow);
      netFixedAssets = fSub(netFixedAssets, depreciation);

      const totalAssets = fAdd(fAdd(fAdd(cumulativeCash, currentAR), currentInventory), netFixedAssets);
      const totalLiabilities = fAdd(fAdd(currentAP, currentAccruedExpenses), currentShortTermDebt);
      const capitalStock = config.capitalStock || 250000;
      const totalEquity = fAdd(capitalStock, cumulativeNetIncome);

      results.push({
        month: monthNumber, year, monthName: MONTH_NAMES[monthIdx],
        qty: totalQty, revenue: totalRevenue, msrpRevenue: totalMsrpRevenue,
        cogsMaterialFixed: totalCogsMaterialFixed,
        cogsMaterialVariable: totalCogsMaterialVariable,
        cogsLabor: mfgLaborCostTotal,
        cogsOverhead: 0,
        directVariable: 0, 
        directFixed: totalCogsMaterialFixed + mfgLaborCostTotal, 
        indirectVariable: sgaVariable + sgaChannelCommission, 
        indirectFixed: sgaFixed + sgaLaborCost,
        variableCogs: totalCogsMaterialVariable, 
        fixedCogs: totalCogsMaterialFixed + mfgLaborCostTotal,
        sgaLabor: sgaLaborCost,
        sgaFixed, sgaVariable, sgaChannelCommission,
        totalCost, ebitda, grossProfit, operatingProfit, taxExpense, netIncome,
        margin: totalRevenue > 0 ? (operatingProfit / totalRevenue) : 0,
        grossMargin: totalRevenue > 0 ? (grossProfit / totalRevenue) : 0,
        netMargin: totalRevenue > 0 ? (netIncome / totalRevenue) : 0,
        cash: cumulativeCash, accountsReceivable: currentAR, inventory: currentInventory,
        netFixedAssets, accountsPayable: currentAP, accruedExpenses: currentAccruedExpenses, 
        shortTermDebt: currentShortTermDebt, interestExpense, ebt,
        totalAssets, totalLiabilities,
        capitalStock, retainedEarnings: cumulativeNetIncome, totalEquity,
        cfo, cfi, cff, netCashFlow, cumulativeCash, cumulativeNetIncome,
        contributionMargin: totalRevenue - (totalCogsMaterialVariable + sgaChannelCommission + sgaVariable),
        contributionMarginRatio: totalRevenue > 0 ? (totalRevenue - (totalCogsMaterialVariable + sgaChannelCommission + sgaVariable)) / totalRevenue : 0,
        roas: totalAdvertisingSpend > 0 ? totalRevenue / totalAdvertisingSpend : 0,
        channelRevenue, 
        productRevenue, 
        productChannelRevenue,
        headcount: { Sales: hcSales, Mfg: hcMfg, Admin: hcAdmin, total: hcSales.total + hcMfg.total + hcAdmin.total }
      });
    }
  }

  return results;
}

/**
 * BEP 달성 시점 계산 (개월 수)
 */
/**
 * VDT (Value Driver Tree) 민감도 분석용 데이터 생성
 * Y1 vs YN 기준으로 수익 드라이버 트리를 계산합니다.
 */
export async function generateVDTData(state: SimulationState): Promise<VDTDriver[]> {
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
  const cmY1 = revY1 - vcTotalY1;
  const absOP = Math.abs(opY1) || 1;

  const revSens  = { sensitivityDeltaOP: revY1 * 0.01,      sensitivityPct: (revY1 * 0.01) / absOP * 100 };
  const aspSens  = { sensitivityDeltaOP: revY1 * 0.01,      sensitivityPct: (revY1 * 0.01) / absOP * 100 };
  const volSens  = { sensitivityDeltaOP: cmY1 * 0.01,       sensitivityPct: (cmY1 * 0.01) / absOP * 100 };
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
          unit: 'currency' as const, operator: '+' as const,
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
            ...revSens, impactLevel: 'high' as const,
            children: [
              {
                key: 'asp', label: 'Avg Selling Price',
                currentValue: aspY1, targetValue: aspYN, unit: 'currency',
                operator: 'x' as const, nodeType: 'revenue' as const,
                ...aspSens, impactLevel: impact(aspSens.sensitivityPct),
              },
              {
                key: 'volume', label: 'Sales Volume (Units)',
                currentValue: qtyY1, targetValue: qtyYN, unit: 'units',
                operator: 'x' as const, nodeType: 'revenue' as const,
                ...volSens, impactLevel: impact(volSens.sensitivityPct),
                children: channelChildren.length > 0 ? channelChildren : undefined,
              },
            ],
          },
          {
            key: 'variable_costs', label: 'Variable Costs',
            currentValue: vcTotalY1, targetValue: vcTotalYN, unit: 'currency',
            operator: '-' as const, nodeType: 'cost' as const,
            ...vcSens, impactLevel: impact(vcSens.sensitivityPct),
            children: [
              { key: 'vc_material',   label: 'Material (Variable BOM)', currentValue: vcMatY1,  targetValue: vcMatYN,  unit: 'currency' as const, nodeType: 'cost' as const, ...mkSens(vcMatY1),  impactLevel: impact(mkSens(vcMatY1).sensitivityPct) },
              { key: 'vc_commission', label: 'Channel Commission',       currentValue: vcCommY1, targetValue: vcCommYN, unit: 'currency' as const, operator: '+' as const, nodeType: 'cost' as const, ...mkSens(vcCommY1), impactLevel: impact(mkSens(vcCommY1).sensitivityPct) },
              { key: 'vc_sga',        label: 'Variable SG&A',            currentValue: vcSgaY1,  targetValue: vcSgaYN,  unit: 'currency' as const, operator: '+' as const, nodeType: 'cost' as const, ...mkSens(vcSgaY1),  impactLevel: impact(mkSens(vcSgaY1).sensitivityPct) },
            ],
          },
        ],
      },
      {
        key: 'fixed_costs', label: 'Fixed Costs',
        currentValue: fcTotalY1, targetValue: fcTotalYN, unit: 'currency',
        operator: '-' as const, nodeType: 'cost' as const,
        ...fcSens, impactLevel: impact(fcSens.sensitivityPct),
        children: [
          {
            key: 'fc_labor', label: 'Labor Cost',
            currentValue: fcLaborY1, targetValue: fcLaborYN, unit: 'currency',
            nodeType: 'cost' as const,
            ...mkSens(fcLaborY1), impactLevel: impact(mkSens(fcLaborY1).sensitivityPct),
            children: [
              { key: 'fc_labor_mfg', label: 'Mfg. Labor',  currentValue: fcLaborMfgY1, targetValue: fcLaborMfgYN, unit: 'currency' as const, nodeType: 'cost' as const, ...mkSens(fcLaborMfgY1), impactLevel: impact(mkSens(fcLaborMfgY1).sensitivityPct) },
              { key: 'fc_labor_sga', label: 'SG&A Staff',   currentValue: fcLaborSgaY1, targetValue: fcLaborSgaYN, unit: 'currency' as const, operator: '+' as const, nodeType: 'cost' as const, ...mkSens(fcLaborSgaY1), impactLevel: impact(mkSens(fcLaborSgaY1).sensitivityPct) },
            ],
          },
          { key: 'fc_overhead', label: 'Overhead / Rent',     currentValue: fcOverheadY1, targetValue: fcOverheadYN, unit: 'currency' as const, operator: '+' as const, nodeType: 'cost' as const, ...mkSens(fcOverheadY1), impactLevel: impact(mkSens(fcOverheadY1).sensitivityPct) },
          { key: 'fc_deprec',  label: 'Depreciation & Plant', currentValue: fcDeprecY1,  targetValue: fcDeprecYN,  unit: 'currency' as const, operator: '+' as const, nodeType: 'cost' as const, ...mkSens(fcDeprecY1),  impactLevel: impact(mkSens(fcDeprecY1).sensitivityPct) },
        ],
      },
    ],
  }];
}

/**
 * 정적 BEP 수량 계산 (Single Product / Year-1 기준)
 * Formula [Ref: BIZ_LOGIC.Section_5]:
 *   Qty_BEP = Annual_Fixed_Cost / (Weighted_Supply_Price - Unit_Var_Cost)
 * Annual_Fixed_Cost = 제품 감가상각비 + (연간 인건비 + 연간 고정 SG&A)의
 *   Y1 매출 비중 배분액 (Shared fixed costs allocated by Y1 revenue mix)
 */
export function calculateBEP(product: ProductInfo, state: SimulationState): number {
    if (!product || !product.yearlyTargetQty) return 0;

    // 1. 연간 감가상각비 (Product-direct Fixed Cost)
    const annualDepreciation = product.fixedBOM.length > 0
      ? product.fixedBOM.reduce((acc, fb) => fAdd(acc, fDiv(fb.investmentAmount ?? 0, Math.max(fb.depreciationYears, 1))), 0)
      : fDiv(product.investment ?? 0, Math.max(product.depreciationYears, 1));

    // 2. 단위당 변동비 (Unit Variable Cost, Year-1 base — inflation factor = 1)
    const unitVarCost = product.variableBOM.reduce((acc, v) => fAdd(acc, v.unitCost ?? 0), 0);

    // 3. 가중 평균 공급가 (Weighted Supply Price, Year 1 — simulation과 동일 기준)
    const weightedSupplyOf = (p: ProductInfo): number => {
      const activeChannels = p.useGlobalChannels ? state.config.channels : (p.channels ?? state.config.channels);
      const effectiveChannels = activeChannels.filter(c => c.enabled);
      const totalMix = effectiveChannels.reduce((s, x) => fAdd(s, x.mixRatio), 0) || 1;
      return effectiveChannels.length > 0
        ? effectiveChannels.reduce((acc, c) =>
            fAdd(acc, fMul(getChannelSupplyPrice(p, c, 1, state), fDiv(c.mixRatio, totalMix))), 0)
        : (p.msrp ?? 0);
    };

    const weightedSupply = weightedSupplyOf(product);

    // 4. 공용 고정비 (인건비 + 고정 SG&A) — Y1 스냅샷 (simulation 루프와 동일 모델)
    const config = state.config;
    let annualLabor = 0;
    if (config?.laborScaling?.enabled) {
      const loadFactor = 1 + (config.defaultBenefitsRatio ?? 0) + (config.defaultSeveranceRatio ?? 0);
      (['Sales', 'Mfg', 'Admin'] as LaborFunction[]).forEach(fn => {
        const rule = config.laborScaling.rules[fn];
        if (!rule) return;
        const hc = calculateHeadcountBreakdown(fn, rule.initialCount, config);
        const salary = config.laborScaling.salaryMatrix[fn];
        annualLabor += (hc.CEO * salary.CEO + hc.Leader * salary.Leader + hc.Member * salary.Member) * loadFactor;
      });
    }

    const sgaFixedAnnual = state.expenses.reduce((sum, exp) => {
      if (exp.isLaborManaged) return sum;
      if (exp.calcMethod === 'revenue_ratio') return sum;
      if (exp.calcMethod === 'per_person') {
        const initialHC = (['Sales', 'Mfg', 'Admin'] as LaborFunction[])
          .reduce((s, fn) => s + (config?.laborScaling?.rules[fn]?.initialCount ?? 0), 0);
        return fAdd(sum, fMul(initialHC * 12, exp.perPersonAmount ?? 0));
      }
      return fAdd(sum, exp.amountByYear?.[1] ?? exp.yearlyAmount ?? 0);
    }, 0);
    const sharedFixedCost = annualLabor + sgaFixedAnnual;

    // 5. 배분 비중: 제품별 Y1 예상 매출 (Qty × Weighted Supply) 비율
    const ownRevenueEstimate = fMul(getYearlyQty(product, 1), weightedSupply);
    const totalRevenueEstimate = state.products.reduce(
      (s, p) => fAdd(s, fMul(getYearlyQty(p, 1), weightedSupplyOf(p))), 0);
    const revenueShare = totalRevenueEstimate > 0
      ? fDiv(ownRevenueEstimate, totalRevenueEstimate)
      : (state.products.length === 1 ? 1 : 0);

    const annualFixedCost = fAdd(annualDepreciation, fMul(sharedFixedCost, revenueShare));

    const marginPerUnit = fSub(weightedSupply, unitVarCost);
    if (marginPerUnit <= 0) return 0;

    return Math.round(fDiv(annualFixedCost, marginPerUnit));
}

// Backward compatibility aliases
export const calculateTimeToBEP = (results: MonthlyData[]) => {
  const bepIdx = results.findIndex(m => m.cumulativeNetIncome >= 0);
  return bepIdx === -1 ? -1 : bepIdx + 1;
};
export const calculateVDT = generateVDTData;
