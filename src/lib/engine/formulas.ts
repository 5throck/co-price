/**
 * AIG Simulation Engine — Core Financial Formulas (v3.2)
 * Audited by: P&L Engine Auditor
 */
import { ProductInfo, SimulationState, ChannelConfig, SEASONALITY_PROFILES } from "../types";
import { fAdd, fMul, fPow, fDiv } from "./precision";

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
    const yearAdj = fPow(fAdd(1, annualIncrease), year - 1);
    return fAdd(sum, fMul(item.unitCost, yearAdj));
  }, 0);

  // 2. Fixed BOM (Depreciation per Unit)
  const fixedBOMTotal = (product.fixedBOM || []).reduce((sum, item) => {
    // Standard cost = Investment / Total capacity (PRD definition)
    const unitStdCost = item.totalProductionCapacity > 0
      ? fDiv(item.investmentAmount, item.totalProductionCapacity)
      : 0;
    return fAdd(sum, unitStdCost);
  }, 0);

  // 3. Mfg Labor Allocation (Estimated)
  // Note: Actual simulation uses dynamic headcount, but for pricing strategy, we use a snapshot or Y1 base.
  // Here we use a simplified allocation placeholder or base labor if available.
  const mfgLaborBase = 0; // In a real scenario, this would look up the salary matrix

  return fAdd(varBOMTotal, fAdd(fixedBOMTotal, mfgLaborBase));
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

  let baseMSRP = fMul(unitCost, multiplier);

  const plan = product.multiYearPlan?.[year];
  let msrp = plan?.referencePriceOverride !== undefined ? plan.referencePriceOverride : baseMSRP;

  // PRICE track injection (§9.2): per-year shelf factor from active plans,
  // applied AFTER the reference-price override so it shapes realized pricing
  // uniformly across channels. Absent ⇒ factor 1 (no-op invariant).
  const shelfFactor = state.config.shelfPathByProduct?.[product.id]?.[year - 1] ?? 1;
  return fMul(msrp, shelfFactor);
}

/**
 * 채널별 공급가 (Supply Price) 계산
 * Formula: MSRP × Supply Rate × (1 + Channel Adjustment)
 * v3.5: MSRP Override를 완벽하게 반영하며, 채널별 특수 조정값(priceAdjustment)을 포함합니다.
 */
export function getChannelSupplyPrice(product: ProductInfo, channel: ChannelConfig, year: number, state: SimulationState): number {
  // 1. Base MSRP fetching (handles unit cost, multiplier, and manual overrides)
  const msrp = getChannelMSRP(product, channel, year, state);

  // 2. Standard Channel Supply Price
  // Manufacturer receives a percentage of the MSRP defined by the supplyRate
  let supplyPrice = fMul(msrp, channel.supplyRate || 1.0);

  // 3. Product-Channel Specific Price Adjustment (from channelSales)
  // e.g. D2C might have 0.1 (+10%) premium adjustment
  const channelSaleConfig = product.channelSales?.[channel.id];
  if (channelSaleConfig?.priceAdjustment) {
    // Note: rebase logic ensures this is a ratio (0.1, -0.05 etc)
    const adj = channelSaleConfig.priceAdjustment[channel.id] ?? 0;
    supplyPrice = fMul(supplyPrice, fAdd(1, adj));
  }

  // 4. Multi-Year Strategy Adjustment (Manual fine-tuning per year)
  const plan = product.multiYearPlan?.[year];
  if (plan) {
    const planAdj = plan.channelSupplyAdjustment?.[channel.id] ?? 0;
    const planAdjMode = plan.channelSupplyAdjustmentMode?.[channel.id] ?? 'percent';

    if (planAdjMode === 'percent') {
      supplyPrice = fMul(supplyPrice, fAdd(1, planAdj));
    } else {
      // Currency context: absolute adjustment should be in the current local currency
      supplyPrice = fAdd(supplyPrice, planAdj);
    }
  }

  return supplyPrice;
}

/**
 * 채널별 월간 예상 판매 수량 계산 (L10N & PLM v3.5)
 * v3.5: 채널별 직접 수량 목표(channelSales)를 mixRatio보다 우선 순위로 적용합니다.
 */
export function getChannelMonthlyQty(
    product: ProductInfo, 
    channel: ChannelConfig, 
    year: number, 
    monthIdx: number,
    config: { channels: ChannelConfig[] }
  ): number {
    // 1. Determine Yearly Base Qty for this channel
    // Priority: channelSales.yearlyTargetQty > (global yearlyTargetQty * channel.mixRatio)
    let channelYearlyBase = 0;
    const channelSaleConfig = product.channelSales?.[channel.id];

    if (channelSaleConfig?.yearlyTargetQty !== undefined) {
      channelYearlyBase = channelSaleConfig.yearlyTargetQty;
    } else {
      const globalQty = product.yearlyTargetQty || 0;
      const mixRatio = channel.mixRatio || 0;
      channelYearlyBase = globalQty * mixRatio;
    }
    
    // 2. Growth Adjustment (Multi-year escalation)
    let growthFactor = 1.0;
    const growthMode = product.volumeGrowth?.mode || 'annual_rate';
    if (growthMode === 'annual_rate') {
      const rate = product.volumeGrowth?.annualGrowthRate || 0;
      growthFactor = Math.pow(1 + rate, year - 1);
    }
    
    // 3. Seasonality
    // Priority: channel-level preset > product-level preset
    const preset = channelSaleConfig?.seasonalityPreset || product.seasonalityPreset || 'uniform';
    const custom = channelSaleConfig?.customSeasonality || product.customSeasonality;
    const profile = preset === 'custom' && custom ? custom : SEASONALITY_PROFILES[preset];
    const totalWeight = profile.reduce((a, b) => a + b, 0);
    
    if (totalWeight <= 0) return 0;
  
    // 4. Lifecycle Filter (PLM)
    const monthNumber = (year - 1) * 12 + monthIdx + 1;
    const launchMonthVal = ((product.launchYear || 1) - 1) * 12 + (product.launchMonth || 1);
    const discontinueMonthVal = ((product.discontinueYear || 5) - 1) * 12 + (product.discontinueMonth || 12);
  
    if (monthNumber < launchMonthVal || monthNumber > discontinueMonthVal) {
      return 0;
    }
    
    const monthlyWeight = profile[monthIdx];
    return (channelYearlyBase * growthFactor) * (monthlyWeight / totalWeight);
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
