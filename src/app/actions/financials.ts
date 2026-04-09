'use server';

import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { simulate } from '@/lib/simulation';
import { MonthlyData, SimulationState } from '@/lib/types';

export interface YearlyFinancials {
  year: number;
  totalQty: number;
  revenue: number;
  variableCogs: number;
  fixedCogs: number;
  cogs: number;
  grossProfit: number;
  ebitda: number;
  sga: number;
  operatingProfit: number;      // EBIT
  taxExpense: number;
  netIncome: number;
  margin: number;               // OP Margin
  grossMargin: number;          // GP Margin
  netMargin: number;            // NI Margin

  // BS (Year end balances)
  cash: number;
  ar: number;
  inventory: number;
  netFixedAssets: number;
  ap: number;
  accruedExpenses: number;       // 미지급비용 (인건비, 고정판관비)
  totalLiabilities: number;      // AP + AccruedExpenses
  totalAssets: number;
  totalEquity: number;
  capitalStock: number;
  retainedEarnings: number;

  // CF (Yearly sums)
  cfo: number;
  cfi: number;
  cff: number;
  netCashFlow: number;
  depreciationAddback: number;  // D&A non-cash add-back in CFO (indirect method)
  workingCapitalDelta: number;  // Net change in working capital (negative = WC increased, used cash)
  capexSpend: number;           // Capital expenditure (investing outflow)

  // Growth (YoY) — Income Statement
  revenueGrowth?: number;
  qtyGrowth?: number;
  cogsGrowth?: number;
  grossProfitGrowth?: number;
  ebitdaGrowth?: number;
  sgaGrowth?: number;
  opGrowth?: number;
  niGrowth?: number;

  // Growth (YoY) — Balance Sheet
  totalAssetsGrowth?: number;
  totalEquityGrowth?: number;
}

function sum(arr: MonthlyData[], key: keyof MonthlyData): number {
  return arr.reduce((acc, m) => acc + (m[key] as number), 0);
}

export async function recalculateAndSaveFinancialsAction(projectId: string, state: SimulationState) {
  // Auth & ownership guard
  const session = await getServerSession(authOptions);
  const userId = (session?.user as any)?.id;
  if (!userId) return { error: 'Unauthorized' };

  if (projectId && !projectId.startsWith("p_") && !projectId.startsWith("acme")) {
    const ownerCheck = await prisma.project.findFirst({
      where: { id: projectId, company: { userId } }
    });
    if (!ownerCheck) return { error: 'Project not found or unauthorized' };
  }

  // 1. Run full simulation (Done on server now)
  const monthlyResults = await simulate(state);
  
  // 2. Aggregate by Year
  const years = state.config.simulationPeriodYears || 5;
  const yearlyData: YearlyFinancials[] = [];
  
  let runningCash = 0; 

  for (let y = 1; y <= years; y++) {
    const yearMonths = monthlyResults.filter(m => m.year === y);
    const lastMonth = yearMonths[yearMonths.length - 1];
    
    const totalQty = sum(yearMonths, 'qty');
    const revenue = sum(yearMonths, 'revenue');
    const variableCogs = sum(yearMonths, 'variableCogs');
    const fixedCogs = sum(yearMonths, 'fixedCogs');
    const cogs = variableCogs + fixedCogs;
    const grossProfit = revenue - cogs;
    const ebitda = sum(yearMonths, 'ebitda');
    const sga = sum(yearMonths, 'sgaLabor') + sum(yearMonths, 'sgaFixed') + sum(yearMonths, 'sgaVariable') + sum(yearMonths, 'sgaChannelCommission');
    const operatingProfit = sum(yearMonths, 'operatingProfit');
    const taxExpense = sum(yearMonths, 'taxExpense');
    const netIncome = sum(yearMonths, 'netIncome');

    // CF
    const cfo = sum(yearMonths, 'cfo');
    const cfi = sum(yearMonths, 'cfi');
    const cff = sum(yearMonths, 'cff');
    const netCashFlow = sum(yearMonths, 'netCashFlow');
    // CFS indirect method detail: cfo = netIncome + D&A - ΔWorkingCapital
    const depreciationAddback = sum(yearMonths, 'cogsMaterialFixed');
    const workingCapitalDelta = cfo - netIncome - depreciationAddback; // positive = WC decreased (source), negative = WC increased (use)
    const capexSpend = -cfi; // cfi is stored as negative outflow

    // YoY Growth
    let revenueGrowth: number | undefined;
    let qtyGrowth: number | undefined;
    let cogsGrowth: number | undefined;
    let grossProfitGrowth: number | undefined;
    let ebitdaGrowth: number | undefined;
    let sgaGrowth: number | undefined;
    let opGrowth: number | undefined;
    let niGrowth: number | undefined;
    let totalAssetsGrowth: number | undefined;
    let totalEquityGrowth: number | undefined;

    if (y > 1) {
      const prev = yearlyData[y - 2];
      if (prev.revenue > 0) revenueGrowth = (revenue - prev.revenue) / prev.revenue;
      if (prev.totalQty > 0) qtyGrowth = (totalQty - prev.totalQty) / prev.totalQty;
      if (prev.cogs > 0) cogsGrowth = (cogs - prev.cogs) / prev.cogs;
      if (Math.abs(prev.grossProfit) > 0) grossProfitGrowth = (grossProfit - prev.grossProfit) / Math.abs(prev.grossProfit);
      if (Math.abs(prev.ebitda) > 0) ebitdaGrowth = (ebitda - prev.ebitda) / Math.abs(prev.ebitda);
      if (prev.sga > 0) sgaGrowth = (sga - prev.sga) / prev.sga;
      if (Math.abs(prev.operatingProfit) > 0) opGrowth = (operatingProfit - prev.operatingProfit) / Math.abs(prev.operatingProfit);
      if (Math.abs(prev.netIncome) > 0) niGrowth = (netIncome - prev.netIncome) / Math.abs(prev.netIncome);
      if (prev.totalAssets > 0) totalAssetsGrowth = (lastMonth.totalAssets - prev.totalAssets) / prev.totalAssets;
      if (Math.abs(prev.totalEquity) > 0) totalEquityGrowth = (lastMonth.totalEquity - prev.totalEquity) / Math.abs(prev.totalEquity);
    }

    yearlyData.push({
      year: y,
      totalQty,
      revenue,
      variableCogs,
      fixedCogs,
      cogs,
      grossProfit,
      ebitda,
      sga,
      operatingProfit,
      taxExpense,
      netIncome,
      margin: revenue > 0 ? operatingProfit / revenue : 0,
      grossMargin: revenue > 0 ? grossProfit / revenue : 0,
      netMargin: revenue > 0 ? netIncome / revenue : 0,

      // BS (End of Year)
      cash: lastMonth.cash,
      ar: lastMonth.accountsReceivable,
      inventory: lastMonth.inventory,
      netFixedAssets: lastMonth.netFixedAssets,
      ap: lastMonth.accountsPayable,
      accruedExpenses: lastMonth.accruedExpenses,
      totalLiabilities: lastMonth.totalLiabilities,
      totalAssets: lastMonth.totalAssets,
      totalEquity: lastMonth.totalEquity,
      capitalStock: lastMonth.capitalStock,
      retainedEarnings: lastMonth.retainedEarnings,

      // CF
      cfo,
      cfi,
      cff,
      netCashFlow,
      depreciationAddback,
      workingCapitalDelta,
      capexSpend,

      // IS Growth
      revenueGrowth,
      qtyGrowth,
      cogsGrowth,
      grossProfitGrowth,
      ebitdaGrowth,
      sgaGrowth,
      opGrowth,
      niGrowth,

      // BS Growth
      totalAssetsGrowth,
      totalEquityGrowth,
    });
  }

  // 3. Save to Database (Skip if projectId is a non-DB sample/init ID or project not found)
  if (projectId && !projectId.startsWith("p_") && !projectId.startsWith("acme")) {
    const project = await prisma.project.findUnique({ where: { id: projectId } });
    if (project) {
      for (const data of yearlyData) {
        const serializedData = JSON.stringify(data);
        const types: ('IS' | 'BS' | 'CFS')[] = ['IS', 'BS', 'CFS'];
        
        for (const type of types) {
           await prisma.financialStatement.upsert({
             where: { projectId_year_type: { projectId, year: data.year, type } },
             update: { data: serializedData },
             create: { projectId, year: data.year, type, data: serializedData }
           });
        }
      }
    } else {
      console.warn(`Project ${projectId} not found in DB. Skipping persistent save.`);
    }
  } else {
    console.warn(`Transient Project ID ${projectId}. Skipping persistent save.`);
  }

  return yearlyData;
}

export async function getFinancialsFromDbAction(projectId: string) {
  // Auth & ownership guard
  const session = await getServerSession(authOptions);
  const userId = (session?.user as any)?.id;
  if (!userId) return [];

  if (projectId && !projectId.startsWith("p_") && !projectId.startsWith("acme")) {
    const ownerCheck = await prisma.project.findFirst({
      where: { id: projectId, company: { userId } }
    });
    if (!ownerCheck) return [];
  }

  const records = await prisma.financialStatement.findMany({
    where: { projectId },
    orderBy: [{ year: 'asc' }, { type: 'asc' }]
  });
  
  return records.map(r => ({
    ...r,
    data: JSON.parse(r.data) as YearlyFinancials
  }));
}
