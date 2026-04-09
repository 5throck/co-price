/**
 * AIG Simulation Engine — Progressive Tax Calculation (v3.2)
 * Audited by: P&L Engine Auditor (CPA)
 */

/**
 * 한국 법인세율 적용 로직 (Progressive Taxation)
 * 2억 이하: 9%, 2억~200억: 19%, 200억~3000억: 21%, 300억 초과: 24% (v2024 기준 근사)
 * + 지방소득세 10% 별도 가산
 */
export function calculateTaxKR(annualOperatingProfit: number): number {
  if (annualOperatingProfit <= 0) return 0;

  let tax = 0;
  let remaining = annualOperatingProfit;

  // 1단계: 2억 이하 (9%)
  const tier1 = Math.min(remaining, 200_000_000);
  tax += tier1 * 0.09;
  remaining -= tier1;

  if (remaining > 0) {
    // 2단계: 2억 ~ 200억 (19%)
    const tier2 = Math.min(remaining, 19_800_000_000);
    tax += tier2 * 0.19;
    remaining -= tier2;
  }

  if (remaining > 0) {
    // 3단계: 200억 ~ 3000억 (21%)
    const tier3 = Math.min(remaining, 280_000_000_000);
    tax += tier3 * 0.21;
    remaining -= tier3;
  }

  if (remaining > 0) {
    // 4단계: 3000억 초과 (24%)
    tax += remaining * 0.24;
  }

  // 지방소득세 (법인세의 10%) 가산
  return tax * 1.1;
}
