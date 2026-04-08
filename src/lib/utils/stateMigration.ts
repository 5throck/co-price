// ============================================================
// AIG Platform — State Migration Utility (v1.0)
// Purpose: Normalize percentage fields loaded from DB that may
//          have been saved in the pre-standardization format (0-100)
//          instead of the current standard (0-1 decimal).
// ============================================================

import { SimulationState } from '../types';

/**
 * Normalizes a ratio/percentage field that should be in 0-1 decimal range.
 * If the stored value exceeds 1.0, it is assumed to be in 0-100 format
 * and is divided by 100.
 *
 * @param v - The stored value (possibly 0-100 or 0-1)
 * @param fallback - Default value if v is undefined/null
 * @returns Normalized value in 0-1 decimal range
 */
function normRatio(v: number | undefined | null, fallback = 0): number {
  if (v === undefined || v === null || isNaN(v)) return fallback;
  return v > 1 ? v / 100 : v;
}

/**
 * Migrates a SimulationState loaded from the database to ensure all
 * percentage/ratio fields are in the standard 0-1 decimal format.
 *
 * This handles backward compatibility for projects saved before the
 * global percentage standardization (where some fields were stored as 0-100).
 */
export function migrateStateFromDb(state: SimulationState): SimulationState {
  return {
    ...state,
    config: {
      ...state.config,
      // Global config ratios
      globalInflationRate: normRatio(state.config.globalInflationRate, 0.03),
      defaultBenefitsRatio: normRatio(state.config.defaultBenefitsRatio, 0.095),
      defaultSeveranceRatio: normRatio(state.config.defaultSeveranceRatio, 0.085),
      // Channel configs
      channels: state.config.channels.map(ch => ({
        ...ch,
        supplyRate: normRatio(ch.supplyRate, 0.5),
        commissionRate: normRatio(ch.commissionRate, 0),
        mixRatio: normRatio(ch.mixRatio, 0),
      })),
    },
    products: state.products.map(p => ({
      ...p,
      // Per-product channel overrides
      channels: p.channels?.map(ch => ({
        ...ch,
        supplyRate: normRatio(ch.supplyRate, 0.5),
        commissionRate: normRatio(ch.commissionRate, 0),
        mixRatio: normRatio(ch.mixRatio, 0),
      })),
      // Variable BOM annual increase rates
      variableBOM: p.variableBOM.map(vb => ({
        ...vb,
        annualIncreaseRate: normRatio(vb.annualIncreaseRate, 0.03),
      })),
    })),
    labor: state.labor.map(l => ({
      ...l,
      bonusRatio: normRatio(l.bonusRatio, 0.1),
      benefitsRatio: normRatio(l.benefitsRatio, 0.095),
      severanceRatio: normRatio(l.severanceRatio, 0.085),
      annualIncreaseRate: normRatio(l.annualIncreaseRate, 0.03),
    })),
    expenses: state.expenses.map(e => ({
      ...e,
      // Only normalize variableRatio — yearlyAmount and perPersonAmount are absolute values
      variableRatio: e.variableRatio !== undefined
        ? normRatio(e.variableRatio, 0)
        : undefined,
    })),
  };
}
