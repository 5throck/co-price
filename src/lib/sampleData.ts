// ============================================================
// AIG Platform — Sample Data Gateway
// Only K-Beauty educational sample is bundled.
// ============================================================

import { SimulationState } from './types';
import { KBEAUTY_DEFAULT_STATE } from './kbeautySampleData';

export { KBEAUTY_DEFAULT_STATE } from './kbeautySampleData';
export { KBEAUTY_PRICING_POLICIES } from './kbeautySampleData';
export { KBEAUTY_TRADE_TERMS } from './kbeautySampleData';
export { KBEAUTY_PROMO_CALENDAR } from './kbeautySampleData';
export { KBEAUTY_SURVEY_DATA } from './kbeautySampleData';
export { KBEAUTY_COMPETITORS } from './kbeautySampleData';

export function getKBeautySampleState(): Omit<SimulationState, 'project' | 'locale' | 'currency'> {
  const { project, locale, currency, ...rest } = KBEAUTY_DEFAULT_STATE;
  return rest;
}
