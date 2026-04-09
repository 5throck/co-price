import { SimulationState } from "../types";

/**
 * Rebases all monetary fields in the SimulationState based on a currency conversion ratio.
 * Ensures that all financial seeds (MSRP, Costs, Salaries, Capital) are shifted 
 * consistently to maintain the same USD-equivalent value.
 */
export function rebaseSimulationState(
  state: SimulationState, 
  ratio: number, 
  targetCurrencyCode: string
): SimulationState {
  // Rounding strategy based on currency
  const noDecimals = ["KRW", "JPY", "VND", "IDR"].includes(targetCurrencyCode);
  const round = (val: number) => {
    if (noDecimals) return Math.round(val);
    return Math.round(val * 100) / 100; // Round to 2 decimals
  };

  const newState = JSON.parse(JSON.stringify(state)) as SimulationState;

  // 1. Config rebasing
  if (newState.config.capitalStock) {
    newState.config.capitalStock = round(newState.config.capitalStock * ratio);
  }

  // 2. Labor rebasing
  newState.labor = newState.labor.map(l => ({
    ...l,
    baseSalary: round(l.baseSalary * ratio),
    salaryByYear: l.salaryByYear 
      ? Object.fromEntries(Object.entries(l.salaryByYear).map(([y, s]) => [y, round(s * ratio)]))
      : undefined
  }));

  // 3. Expenses rebasing
  newState.expenses = newState.expenses.map(e => ({
    ...e,
    yearlyAmount: e.yearlyAmount ? round(e.yearlyAmount * ratio) : undefined,
    perPersonAmount: e.perPersonAmount ? round(e.perPersonAmount * ratio) : undefined,
    amountByYear: e.amountByYear
      ? Object.fromEntries(Object.entries(e.amountByYear).map(([y, a]) => [y, round(a * ratio)]))
      : undefined
  }));

  // 4. Products rebasing
  newState.products = newState.products.map(p => ({
    ...p,
    msrp: round(p.msrp * ratio),
    investment: round((p.investment || 0) * ratio),
    fixedBOM: p.fixedBOM.map(fb => ({
      ...fb,
      investmentAmount: round(fb.investmentAmount * ratio)
    })),
    variableBOM: p.variableBOM.map(vb => ({
      ...vb,
      unitCost: round(vb.unitCost * ratio)
    })),
    channelSales: p.channelSales
      ? Object.fromEntries(Object.entries(p.channelSales).map(([cid, data]) => [
          cid,
          {
            ...data,
            priceAdjustment: data.priceAdjustment
              ? Object.fromEntries(Object.entries(data.priceAdjustment).map(([k, v]) => [k, round(v * ratio)]))
              : undefined
          }
        ]))
      : undefined,
    multiYearPlan: p.multiYearPlan
      ? Object.fromEntries(Object.entries(p.multiYearPlan).map(([y, plan]) => [
          y,
          {
            ...plan as any,
            channelMSRP: plan.channelMSRP
              ? Object.fromEntries(Object.entries(plan.channelMSRP).map(([cid, m]) => [cid, round(m * ratio)]))
              : undefined,
            referencePriceOverride: plan.referencePriceOverride ? round(plan.referencePriceOverride * ratio) : undefined
          }
        ]))
      : undefined
  }));

  return newState;
}
