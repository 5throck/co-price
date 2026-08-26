"use client";

/**
 * What-If Interactive Learning Component
 * 대화형 학습 - 파라미터 변경 시 실시간 영향 분석
 */
import React, { useState, useMemo, useCallback } from "react";
import { 
  Sliders, TrendingUp, TrendingDown, ArrowRight, 
  RotateCcw, Play, Pause, HelpCircle 
} from "lucide-react";
import { useI18n } from "@/lib/i18n/I18nContext";
import { SimulationState, MonthlyData } from "@/lib/types";
import { formatCurrencyShort, formatPercent } from "@/lib/i18n/currency";

interface WhatIfPanelProps {
  state: SimulationState;
  results: MonthlyData[];
  onStateChange: (newState: Partial<SimulationState>) => void;
}

interface WhatIfParameter {
  id: string;
  label: string;
  labelKey: string;
  description: string;
  descriptionKey: string;
  min: number;
  max: number;
  step: number;
  unit: string;
  currentValue: number;
  impactDescription: string;
  impactDescriptionKey: string;
}

export default function WhatIfPanel({ state, results, onStateChange }: WhatIfPanelProps) {
  const { t, locale } = useI18n();
  const fmt = (v: number) => formatCurrencyShort(v, state.currency, locale, true);
  const fmtPct = (v: number) => formatPercent(v, locale);

  // What-If 파라미터 정의
  const parameters: WhatIfParameter[] = useMemo(() => [
    {
      id: "supply-price",
      label: "Supply Price",
      labelKey: "whatif_supply_price",
      description: "Manufacturing cost per unit",
      descriptionKey: "whatif_supply_price_desc",
      min: 0,
      max: 100,
      step: 5,
      unit: "%",
      currentValue: 100,
      impactDescription: "Changes unit cost and affects all margins",
      impactDescriptionKey: "whatif_supply_price_impact",
    },
    {
      id: "sales-volume",
      label: "Sales Volume",
      labelKey: "whatif_sales_volume",
      description: "Number of units sold",
      descriptionKey: "whatif_sales_volume_desc",
      min: 0,
      max: 200,
      step: 10,
      unit: "%",
      currentValue: 100,
      impactDescription: "Directly affects revenue and economies of scale",
      impactDescriptionKey: "whatif_sales_volume_impact",
    },
    {
      id: "channel-commission",
      label: "Channel Commission",
      labelKey: "whatif_channel_commission",
      description: "Commission rate for sales channels",
      descriptionKey: "whatif_channel_commission_desc",
      min: 0,
      max: 30,
      step: 1,
      unit: "%",
      currentValue: 0,
      impactDescription: "Higher commission reduces net margin",
      impactDescriptionKey: "whatif_channel_commission_impact",
    },
    {
      id: "discount-rate",
      label: "Discount Rate",
      labelKey: "whatif_discount_rate",
      description: "Average discount offered",
      descriptionKey: "whatif_discount_rate_desc",
      min: 0,
      max: 50,
      step: 5,
      unit: "%",
      currentValue: 0,
      impactDescription: "Discounts increase volume but reduce margin per unit",
      impactDescriptionKey: "whatif_discount_rate_impact",
    },
  ], []);

  const [activeParams, setActiveParams] = useState<Record<string, number>>(
    parameters.reduce((acc, p) => ({ ...acc, [p.id]: p.currentValue }), {} as Record<string, number>)
  );

  const [isAnimating, setIsAnimating] = useState(false);
  const [showExplanation, setShowExplanation] = useState<string | null>(null);

  // What-If 시뮬레이션 결과 계산
  const whatIfResults = useMemo(() => {
    const y1 = results.filter(m => m.year === 1);
    const baseRevenue = y1.reduce((s, m) => s + m.revenue, 0);
    const baseCogs = y1.reduce((s, m) => s + m.variableCogs + m.fixedCogs, 0);
    const baseProfit = y1.reduce((s, m) => s + m.operatingProfit, 0);

    // 파라미터 적용
    const supplyMultiplier = (activeParams["supply-price"] || 100) / 100;
    const volumeMultiplier = (activeParams["sales-volume"] || 100) / 100;
    const commissionRate = (activeParams["channel-commission"] || 0) / 100;
    const discountRate = (activeParams["discount-rate"] || 0) / 100;

    const newRevenue = baseRevenue * volumeMultiplier * (1 - discountRate);
    const newCogs = baseCogs * supplyMultiplier * volumeMultiplier;
    const commissionCost = newRevenue * commissionRate;
    const newProfit = newRevenue - newCogs - commissionCost;

    const revenueChange = ((newRevenue - baseRevenue) / baseRevenue) * 100;
    const profitChange = baseProfit !== 0 ? ((newProfit - baseProfit) / Math.abs(baseProfit)) * 100 : 0;
    const marginChange = baseRevenue !== 0 
      ? ((newProfit / newRevenue) - (baseProfit / baseRevenue)) * 100 
      : 0;

    return {
      baseRevenue,
      newRevenue,
      revenueChange,
      baseProfit,
      newProfit,
      profitChange,
      marginChange,
      baseMargin: baseRevenue !== 0 ? (baseProfit / baseRevenue) * 100 : 0,
      newMargin: newRevenue !== 0 ? (newProfit / newRevenue) * 100 : 0,
    };
  }, [results, activeParams]);

  const handleParamChange = useCallback((paramId: string, value: number) => {
    setActiveParams(prev => ({ ...prev, [paramId]: value }));
  }, []);

  const resetParams = useCallback(() => {
    setActiveParams(
      parameters.reduce((acc, p) => ({ ...acc, [p.id]: p.currentValue }), {} as Record<string, number>)
    );
  }, [parameters]);

  const toggleAnimation = useCallback(() => {
    setIsAnimating(prev => !prev);
  }, []);

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Sliders size={20} className="text-blue-400" />
            {t("whatif_title")}
          </h2>
          <p className="text-xs text-gray-500 mt-1">{t("whatif_subtitle")}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={resetParams}
            className="flex items-center gap-1 px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-[10px] text-gray-400 hover:text-white transition-colors"
          >
            <RotateCcw size={12} />
            Reset
          </button>
          <button
            onClick={toggleAnimation}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-[10px] font-bold transition-colors
              ${isAnimating 
                ? "bg-red-500/10 border border-red-500/30 text-red-400" 
                : "bg-blue-500/10 border border-blue-500/30 text-blue-400"
              }`}
          >
            {isAnimating ? <Pause size={12} /> : <Play size={12} />}
            {isAnimating ? "Stop" : "Animate"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* 파라미터 슬라이더 */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
            Parameters
          </h3>
          
          {parameters.map(param => (
            <div key={param.id} className="p-3 bg-white/[0.02] rounded-xl border border-white/5">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <label className="text-xs text-gray-300">{t(param.labelKey)}</label>
                  <button
                    onClick={() => setShowExplanation(showExplanation === param.id ? null : param.id)}
                    className="text-gray-500 hover:text-blue-400 transition-colors"
                  >
                    <HelpCircle size={12} />
                  </button>
                </div>
                <span className="text-sm font-bold text-white">
                  {activeParams[param.id]}{param.unit}
                </span>
              </div>
              
              <input
                type="range"
                min={param.min}
                max={param.max}
                step={param.step}
                value={activeParams[param.id]}
                onChange={(e) => handleParamChange(param.id, Number(e.target.value))}
                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer
                  [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3
                  [&::-webkit-slider-thumb]:bg-blue-500 [&::-webkit-slider-thumb]:rounded-full
                  [&::-webkit-slider-thumb]:hover:bg-blue-400 [&::-webkit-slider-thumb]:transition-colors"
              />
              
              <div className="flex justify-between mt-1">
                <span className="text-[9px] text-gray-500">{param.min}{param.unit}</span>
                <span className="text-[9px] text-gray-500">{param.max}{param.unit}</span>
              </div>

              {/* 설명 토글 */}
              {showExplanation === param.id && (
                <div className="mt-2 p-2 bg-blue-500/5 rounded-lg border border-blue-500/10">
                  <p className="text-[10px] text-gray-400">{t(param.descriptionKey)}</p>
                  <p className="text-[10px] text-blue-400 mt-1">
                    Impact: {t(param.impactDescriptionKey)}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* 결과 패널 */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
            Impact Analysis
          </h3>

          {/* 매출 영향 */}
          <div className="p-4 bg-white/[0.02] rounded-xl border border-white/5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-400">Revenue</span>
              <span className={`text-sm font-bold flex items-center gap-1 ${
                whatIfResults.revenueChange >= 0 ? "text-emerald-400" : "text-red-400"
              }`}>
                {whatIfResults.revenueChange >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                {whatIfResults.revenueChange >= 0 ? "+" : ""}{whatIfResults.revenueChange.toFixed(1)}%
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-white">{fmt(whatIfResults.newRevenue)}</span>
              <ArrowRight size={12} className="text-gray-500" />
              <span className="text-xs text-gray-500">{fmt(whatIfResults.baseRevenue)}</span>
            </div>
          </div>

          {/* 영업이익 영향 */}
          <div className="p-4 bg-white/[0.02] rounded-xl border border-white/5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-400">Operating Profit</span>
              <span className={`text-sm font-bold flex items-center gap-1 ${
                whatIfResults.profitChange >= 0 ? "text-emerald-400" : "text-red-400"
              }`}>
                {whatIfResults.profitChange >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                {whatIfResults.profitChange >= 0 ? "+" : ""}{whatIfResults.profitChange.toFixed(1)}%
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-lg font-bold ${
                whatIfResults.newProfit >= 0 ? "text-white" : "text-red-400"
              }`}>{fmt(whatIfResults.newProfit)}</span>
              <ArrowRight size={12} className="text-gray-500" />
              <span className="text-xs text-gray-500">{fmt(whatIfResults.baseProfit)}</span>
            </div>
          </div>

          {/* 마진 영향 */}
          <div className="p-4 bg-white/[0.02] rounded-xl border border-white/5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-400">Operating Margin</span>
              <span className={`text-sm font-bold flex items-center gap-1 ${
                whatIfResults.marginChange >= 0 ? "text-emerald-400" : "text-red-400"
              }`}>
                {whatIfResults.marginChange >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                {whatIfResults.marginChange >= 0 ? "+" : ""}{whatIfResults.marginChange.toFixed(1)}pp
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-white">{fmtPct(whatIfResults.newMargin)}</span>
              <ArrowRight size={12} className="text-gray-500" />
              <span className="text-xs text-gray-500">{fmtPct(whatIfResults.baseMargin)}</span>
            </div>
          </div>

          {/* 학습 안내 */}
          <div className="p-4 bg-blue-500/5 rounded-xl border border-blue-500/10">
            <h4 className="text-xs font-bold text-blue-400 mb-2 flex items-center gap-1">
              <HelpCircle size={12} />
              Learning Insight
            </h4>
            <p className="text-[10px] text-gray-400 leading-relaxed">
              {whatIfResults.revenueChange > 0 && whatIfResults.profitChange < 0 
                ? "Warning: Revenue increased but profit decreased. This indicates cost or commission impact."
                : whatIfResults.revenueChange < 0 && whatIfResults.profitChange > 0
                ? "Volume decreased but profitability improved. This could be a premium pricing strategy."
                : whatIfResults.revenueChange > 0 && whatIfResults.profitChange > 0
                ? "Both revenue and profit improved. This is the ideal outcome!"
                : "Both revenue and profit decreased. Review your parameter changes."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
