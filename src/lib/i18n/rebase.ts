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
    return Math.round(val * 1000) / 1000; // Round to 3 decimals (Higher precision for conversion integrity)
  };

  const newState = JSON.parse(JSON.stringify(state)) as SimulationState;

  // 1. Config rebasing
  if (newState.config.capitalStock !== undefined && newState.config.capitalStock !== null) {
    newState.config.capitalStock = round(newState.config.capitalStock * ratio);
  }

  // 1.1 Labor Scaling (Config level)
  if (newState.config.laborScaling) {
    // Salary Matrix
    const sm = newState.config.laborScaling.salaryMatrix;
    if (sm) {
      Object.keys(sm).forEach(fn => {
        const f = fn as keyof typeof sm;
        Object.keys(sm[f]).forEach(h => {
          const hierarchy = h as keyof typeof sm[typeof f];
          if (sm[f][hierarchy] !== undefined && sm[f][hierarchy] !== null) {
            sm[f][hierarchy] = round(sm[f][hierarchy] * ratio);
          }
        });
      });
    }

    // Trigger Thresholds (Only for revenue triggers)
    const rules = newState.config.laborScaling.rules;
    if (rules) {
      Object.values(rules).forEach(rule => {
        if (rule.triggerType === 'revenue' && rule.triggerThreshold !== undefined && rule.triggerThreshold !== null) {
          rule.triggerThreshold = round(rule.triggerThreshold * ratio);
        }
      });
    }
  }

  // 2. Labor rebasing
  newState.labor = newState.labor.map(l => ({
    ...l,
    baseSalary: (l.baseSalary !== undefined && l.baseSalary !== null) ? round(l.baseSalary * ratio) : l.baseSalary,
    salaryByYear: l.salaryByYear 
      ? Object.fromEntries(Object.entries(l.salaryByYear).map(([y, s]) => [y, (s !== undefined && s !== null) ? round(s * ratio) : s]))
      : undefined
  }));

  // 3. Expenses rebasing
  newState.expenses = newState.expenses.map(e => ({
    ...e,
    yearlyAmount: (e.yearlyAmount !== undefined && e.yearlyAmount !== null) ? round(e.yearlyAmount * ratio) : e.yearlyAmount,
    perPersonAmount: (e.perPersonAmount !== undefined && e.perPersonAmount !== null) ? round(e.perPersonAmount * ratio) : e.perPersonAmount,
    amountByYear: e.amountByYear
      ? Object.fromEntries(Object.entries(e.amountByYear).map(([y, a]) => [y, (a !== undefined && a !== null) ? round(a * ratio) : a]))
      : e.amountByYear,
    monthlyAmounts: e.monthlyAmounts 
      ? e.monthlyAmounts.map(a => (a !== undefined && a !== null) ? round(a * ratio) : a)
      : [] // Ensure it is an array
  }));

  // 4. Products rebasing
  newState.products = newState.products.map(p => ({
    ...p,
    msrp: (p.msrp !== undefined && p.msrp !== null) ? round(p.msrp * ratio) : p.msrp,
    investment: (p.investment !== undefined && p.investment !== null) ? round(p.investment * ratio) : p.investment,
    fixedBOM: p.fixedBOM.map(fb => ({
      ...fb,
      investmentAmount: (fb.investmentAmount !== undefined && fb.investmentAmount !== null) ? round(fb.investmentAmount * ratio) : fb.investmentAmount
    })),
    variableBOM: p.variableBOM.map(vb => ({
      ...vb,
      unitCost: (vb.unitCost !== undefined && vb.unitCost !== null) ? round(vb.unitCost * ratio) : vb.unitCost
    })),
    channelSales: p.channelSales
      ? Object.fromEntries(Object.entries(p.channelSales).map(([cid, data]) => [
          cid,
          {
            ...data,
            priceAdjustment: data.priceAdjustment
              ? { ...data.priceAdjustment } // [FIX] It's a ratio (e.g. 0.1), DO NOT multiply by currency ratio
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
              ? Object.fromEntries(Object.entries(plan.channelMSRP).map(([cid, m]) => [cid, (m !== undefined && m !== null) ? round((m as number) * ratio) : m]))
              : undefined,
            channelSupplyAdjustment: plan.channelSupplyAdjustment
              ? Object.fromEntries(Object.entries(plan.channelSupplyAdjustment).map(([cid, adj]) => {
                  const mode = plan.channelSupplyAdjustmentMode?.[cid] || 'percent';
                  return [cid, mode === 'absolute' ? round((adj as number) * ratio) : adj];
                }))
              : undefined,
            referencePriceOverride: (plan.referencePriceOverride !== undefined && plan.referencePriceOverride !== null) ? round(plan.referencePriceOverride * ratio) : undefined
          }
        ]))
      : undefined
  }));

  return newState;
}
