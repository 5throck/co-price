/**
 * AIG Simulation Engine — Core Financial Formulas (v3.2)
 * Audited by: P&L Engine Auditor
 */
import { ProductInfo, SimulationState, ChannelConfig, SEASONALITY_PROFILES } from "../types";

/**
 * MSRP 산출을 위한 기준 단위 원가 계산 (BOM + 인건비 + 배부 경비)
 * v3.2: CM 산정에 Mfg 인건비는 제외되지만, "가격 책정(Cost-Plus)" 기준이 되는 원가에는 포함됩니다.
 */
export function calculateAnnualUnitCost(product: ProductInfo, state: SimulationState, year: number): number {
  if (!product.yearlyTargetQty) return 0;
  
  // 1. Variable BOM
  // annualIncreaseRate 미설정 시 globalInflationRate 사용 (simulation.ts와 동일 기준)
  const globalInflation = state.config?.globalInflationRate ?? 0.03;
  const varBOMTotal = (product.variableBOM || []).reduce((sum, item) => {
    const annualIncrease = item.annualIncreaseRate ?? globalInflation;
    const yearAdj = Math.pow(1 + annualIncrease, year - 1);
    return sum + (item.unitCost * yearAdj);
  }, 0);

  // 2. Fixed BOM (Depreciation per Unit)
  const fixedBOMTotal = (product.fixedBOM || []).reduce((sum, item) => {
    // Standard cost = Investment / Total capacity (PRD definition)
    const unitStdCost = item.totalProductionCapacity > 0 
      ? item.investmentAmount / item.totalProductionCapacity 
      : 0;
    return sum + unitStdCost;
  }, 0);

  // 3. Mfg Labor Allocation (Estimated)
  // Note: Actual simulation uses dynamic headcount, but for pricing strategy, we use a snapshot or Y1 base.
  // Here we use a simplified allocation placeholder or base labor if available.
  const mfgLaborBase = 0; // In a real scenario, this would look up the salary matrix

  return varBOMTotal + fixedBOMTotal + mfgLaborBase;
}

/**
 * 채널 MSRP 계산 (Unit Cost × Multiplier, 채널 supplyRate 미적용)
 * 가격 전략 화면에서 Base MSRP 표시 및 multiplier 조정에 사용
 */
export function getChannelMSRP(product: ProductInfo, channel: ChannelConfig, year: number, state: SimulationState): number {
  const unitCost = calculateAnnualUnitCost(product, state, year);
  const multiplier = product.multiYearPlan?.[year]?.targetMultiplierOverride
    ?? state.config.targetMultiplier
    ?? 5.0;

  const baseMSRP = unitCost * multiplier;
  const plan = product.multiYearPlan?.[year];
  if (plan?.referencePriceOverride !== undefined) {
    return plan.referencePriceOverride;
  }
  return baseMSRP;
}

/**
 * 채널별 공급가 (Supply Price) 계산
 * Formula: Unit Cost × Multiplier × Supply Rate (± Adjustment)
 */
export function getChannelSupplyPrice(product: ProductInfo, channel: ChannelConfig, year: number, state: SimulationState): number {
  const unitCost = calculateAnnualUnitCost(product, state, year);
  // MSRP와 동일한 multiplier 기준 사용 — 기본값 5.0 (getChannelMSRP와 일치)
  const multiplier = product.multiYearPlan?.[year]?.targetMultiplierOverride
    ?? state.config.targetMultiplier
    ?? 5.0;

  const standardSupplyPrice = unitCost * multiplier * (channel.supplyRate || 1.0);

  const plan = product.multiYearPlan?.[year];
  if (!plan) return standardSupplyPrice;

  const adjValue = plan.channelSupplyAdjustment?.[channel.id] ?? 0;
  const adjMode = plan.channelSupplyAdjustmentMode?.[channel.id] ?? 'percent';

  if (adjMode === 'percent') {
    return standardSupplyPrice * (1 + adjValue);
  } else {
    return standardSupplyPrice + adjValue;
  }
}

/**
 * 채널별 월간 예상 판매 수량 계산 (L10N & PLM v3.2)
 */
export function getChannelMonthlyQty(
    product: ProductInfo, 
    channel: ChannelConfig, 
    year: number, 
    monthIdx: number,
    config: { channels: ChannelConfig[] } // Pass config for mix ratio if needed
  ): number {
    const yearlyQty = product.yearlyTargetQty || 0;
    
    // Growth Adjustment
    let growthFactor = 1.0;
    const growthMode = product.volumeGrowth?.mode || 'annual_rate';
    if (growthMode === 'annual_rate') {
      const rate = product.volumeGrowth?.annualGrowthRate || 0;
      growthFactor = Math.pow(1 + rate, year - 1);
    }
    
    // Channel Mix (Product level mix ratio or legacy global mix)
    const mixRatio = channel.mixRatio || 0;
    
    // Seasonality
    const preset = product.seasonalityPreset || 'uniform';
    const custom = product.customSeasonality;
    const profile = preset === 'custom' && custom ? custom : SEASONALITY_PROFILES[preset];
    const totalWeight = profile.reduce((a, b) => a + b, 0);
    
    if (totalWeight <= 0) return 0;
  
    // [PLM v3.2] Lifecycle Filter
    const monthNumber = (year - 1) * 12 + monthIdx + 1;
    const launchMonthVal = ((product.launchYear || 1) - 1) * 12 + (product.launchMonth || 1);
    const discontinueMonthVal = ((product.discontinueYear || 5) - 1) * 12 + (product.discontinueMonth || 12);
  
    if (monthNumber < launchMonthVal || monthNumber > discontinueMonthVal) {
      return 0;
    }
    
    const monthlyWeight = profile[monthIdx];
    return (yearlyQty * growthFactor * mixRatio) * (monthlyWeight / totalWeight);
  }

/**
 * 전년도 seed 기반 특정 연도의 연간 목표 수량 산출
 */
export function getYearlyQty(product: ProductInfo, year: number): number {
  const baseQty = product.yearlyTargetQty || 0;
  const growthMode = product.volumeGrowth?.mode || 'annual_rate';
  
  if (growthMode === 'annual_rate') {
    const rate = product.volumeGrowth?.annualGrowthRate || 0;
    return Math.round(baseQty * Math.pow(1 + rate, year - 1));
  } else if (growthMode === 'annual_absolute') {
    const targets = product.volumeGrowth?.yearlyTargets || {};
    const key = `y${year}` as keyof typeof targets;
    return Math.round((targets as any)[key] ?? baseQty);
  }
  
  return baseQty;
}
