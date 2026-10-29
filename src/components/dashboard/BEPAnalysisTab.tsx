"use client";
import React, { useMemo } from "react";
import { BarChart3, TrendingUp, Factory, AlertTriangle, Calculator, DollarSign, Target, ArrowRight } from "lucide-react";
import { SimulationState, ProductInfo } from "@/lib/types";
import { formatCurrency, formatNumber } from "@/lib/i18n/currency";
import { calculateBEP, getYearlyQty, getChannelSupplyPrice } from "@/lib/simulation";
import { useI18n } from "@/lib/i18n/I18nContext";

interface Props { state: SimulationState; }

export default function BEPAnalysisTab({ state }: Props) {
  const { currency, locale: stateLocale, products, config } = state;
  const { t, locale } = useI18n();
  const [activeProductId, setActiveProductId] = React.useState<string | null>(products.length > 0 ? products[0].id : null);
  const [selectedYear, setSelectedYear] = React.useState(1);

  const p = useMemo(() => products.find(prod => prod.id === activeProductId), [products, activeProductId]);

  const field = "text-label font-black uppercase tracking-wider text-gray-500 mb-1";

  return (
    <div className="dashboard-container h-full overflow-auto no-scrollbar pt-12 pb-24 space-y-8 animate-fade-in">
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-white uppercase tracking-tight text-gradient">BEP Analysis</h1>
            <p className="text-label text-gray-500 uppercase tracking-widest mt-1">Break-Even Point & Profitability Simulation</p>
          </div>
          <div className="flex bg-white/5 rounded-2xl p-1.5 border border-white/10 w-fit">
            {[1, 2, 3, 4, 5].map(yr => (
              <button 
                key={yr} 
                onClick={() => setSelectedYear(yr)} 
                className={`px-6 py-2 rounded-xl text-label font-black uppercase tracking-widest transition-all ${selectedYear === yr ? "bg-primary text-white shadow-[0_0_20px_rgba(59,130,246,0.4)]" : "text-gray-500 hover:text-gray-300"}`}
              >
                Year {yr}
              </button>
            ))}
          </div>
        </div>

        {/* Product Selection */}
        {products.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-2 custom-scrollbar">
            {products.map(prod => (
              <button
                key={prod.id}
                onClick={() => setActiveProductId(prod.id)}
                className={`flex-shrink-0 px-5 py-2 rounded-xl text-label font-black uppercase tracking-widest transition-all border ${activeProductId === prod.id ? "bg-primary/20 text-primary border-primary/50 shadow-[0_0_15px_rgba(59,130,246,0.2)]" : "bg-white/5 text-gray-500 border-white/10 hover:bg-white/10 hover:text-gray-300"}`}
              >
                {prod.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {!p ? (
        <div className="card p-20 text-center flex flex-col items-center gap-4">
          <BarChart3 size={48} className="text-gray-700" />
          <p className="text-gray-500 font-bold uppercase tracking-widest text-label">Please select or create a product to analyze</p>
        </div>
      ) : (
        <div className="space-y-8 animate-slide-up">
           {(() => {
              const bepQty = calculateBEP(p, state);
              // FixedBOM 항목별 감가상각 합산 (v3.0, fallback 포함)
              const annualDepreciation = p.fixedBOM.length > 0
                ? p.fixedBOM.reduce((acc, fb) => acc + (fb.investmentAmount ?? 0) / Math.max(fb.depreciationYears, 1), 0)
                : (p.investment ?? 0) / Math.max(p.depreciationYears, 1);
              
              // Inflation applied unit cost for the selected year
              const unitVarCost = p.variableBOM.reduce((acc, v) => {
                 // Fallback logic for inflation
                 const rate = (v.annualIncreaseRate === 0.03 || v.annualIncreaseRate === undefined) ? (config.globalInflationRate ?? 0.03) : v.annualIncreaseRate;
                 const factor = Math.pow(1 + rate, selectedYear - 1);
                 return acc + (v.unitCost * factor);
              }, 0);

              const activeChannels = p.useGlobalChannels ? config.channels : (p.channels ?? config.channels);
              const effectiveChannels = activeChannels.filter(c => c.enabled);
              
              // Weighted Supply Price for the selected year — uses getChannelSupplyPrice() as single source of truth
              const totalMix = effectiveChannels.reduce((s, x) => s + x.mixRatio, 0) || 1;
              const weightedSupply = effectiveChannels.length > 0
                ? effectiveChannels.reduce((acc, c) => {
                    const supplyPrice = getChannelSupplyPrice(p, c, selectedYear, state);
                    return acc + (supplyPrice * (c.mixRatio / totalMix));
                  }, 0)
                : (p.msrp ?? 0);

              const yearlyQty = getYearlyQty(p, selectedYear);
              const maxCap = p.maxCapacity || 0;
              const fixedCostTotal = annualDepreciation; // BOM 항목 감가상각 합산값이 annualDepreciation에 포함됨
              
              const totalRevenue = weightedSupply * yearlyQty;
              const totalVariableCost = unitVarCost * yearlyQty;
              const contributionMargin = totalRevenue - totalVariableCost;
              const isProfitable = contributionMargin > fixedCostTotal;

              const chartDomain = Math.max(bepQty * 1.5, maxCap > 0 ? maxCap : bepQty * 2, yearlyQty * 1.2);
              const xMax = chartDomain || 10000;
              const maxCostAtXMax = fixedCostTotal + (unitVarCost * xMax);
              const maxRevAtXMax = weightedSupply * xMax;
              const yMax = Math.max(maxCostAtXMax, maxRevAtXMax) * 1.1;

              return (
                <>
                  {/* Top Summary Cards */}
                  <div className="grid grid-cols-4 gap-6">
                    <div className="card p-6 bg-primary/5 border-primary/10">
                      <p className={field}><Target size={12} className="inline mr-1" /> Break-Even Qty</p>
                      <p className="text-3xl font-black text-white font-mono">{formatNumber(bepQty, locale)}</p>
                      <p className="text-caption text-gray-500 font-bold uppercase mt-2">Units needed to cover costs</p>
                    </div>
                    <div className="card p-6">
                      <p className={field}><TrendingUp size={12} className="inline mr-1" /> Current Sales</p>
                      <p className="text-3xl font-black text-white font-mono">{formatNumber(yearlyQty, locale)}</p>
                      <div className={`mt-2 flex items-center gap-1 ${yearlyQty >= bepQty ? 'text-emerald-400' : 'text-red-400'}`}>
                         {yearlyQty >= bepQty ? <TrendingUp size={12} /> : <AlertTriangle size={12} />}
                         <span className="text-caption font-black uppercase tracking-wider">
                           {yearlyQty >= bepQty ? `${formatNumber(yearlyQty - bepQty, locale)} Above BEP` : `${formatNumber(bepQty - yearlyQty, locale)} Below BEP`}
                         </span>
                      </div>
                    </div>
                    <div className="card p-6">
                      <p className={field}><Calculator size={12} className="inline mr-1" /> CM / Unit</p>
                      <p className="text-3xl font-black text-primary font-mono">{formatCurrency(weightedSupply - unitVarCost, currency, locale, true)}</p>
                      <p className="text-caption text-gray-500 font-bold uppercase mt-2">Contribution Margin per unit</p>
                    </div>
                    <div className="card p-6">
                      <p className={field}><DollarSign size={12} className="inline mr-1" /> Fixed Charge</p>
                      <p className="text-3xl font-black text-amber-500 font-mono">{formatCurrency(fixedCostTotal, currency, locale, true)}</p>
                      <p className="text-caption text-gray-500 font-bold uppercase mt-2">Total Fixed Costs for Year {selectedYear}</p>
                    </div>
                  </div>

                  {/* Main Analysis Area */}
                  <div className="grid grid-cols-3 gap-8">
                    {/* Visual Chart */}
                    <div className="col-span-2 card p-8 space-y-8">
                      <div className="flex items-center justify-between">
                         <h3 className="text-small font-black text-white uppercase tracking-[0.2em] flex items-center gap-3">
                            <BarChart3 size={16} className="text-primary" /> Visual Break-Even Map
                         </h3>
                         <div className="flex gap-6 text-caption font-black text-gray-500 uppercase tracking-widest">
                            <div className="flex items-center gap-2"><div className="w-2 h-2 bg-emerald-500 rounded-full"/> Revenue</div>
                            <div className="flex items-center gap-2"><div className="w-2 h-2 bg-red-500 rounded-full"/> Total Cost</div>
                            <div className="flex items-center gap-2"><div className="w-2 h-2 bg-amber-500 rounded-full"/> Fixed Cost</div>
                         </div>
                      </div>

                      <div className="w-full h-80 relative border-l border-b border-white/10 mt-6">
                        <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none" preserveAspectRatio="none">
                           {/* Fixed Cost Line */}
                           <line x1="0" y1={`${100 - (fixedCostTotal / yMax) * 100}%`} x2="100%" y2={`${100 - (fixedCostTotal / yMax) * 100}%`} stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 4" opacity="0.5" />
                           {/* Total Cost Line */}
                           <line x1="0" y1={`${100 - (fixedCostTotal / yMax) * 100}%`} x2="100%" y2={`${100 - ((fixedCostTotal + unitVarCost * xMax) / yMax) * 100}%`} stroke="#ef4444" strokeWidth="2" />
                           {/* Revenue Line */}
                           <line x1="0" y1="100%" x2="100%" y2={`${100 - ((weightedSupply * xMax) / yMax) * 100}%`} stroke="#10b981" strokeWidth="2" />
                           
                           {/* BEP Point */}
                           {bepQty > 0 && bepQty <= xMax && (
                             <circle cx={`${(bepQty / xMax) * 100}%`} cy={`${100 - ((weightedSupply * bepQty) / yMax) * 100}%`} r="6" fill="#fff" className="drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]" />
                           )}

                           {/* Current Sales Marker */}
                           <line x1={`${(yearlyQty / xMax) * 100}%`} y1="0" x2={`${(yearlyQty / xMax) * 100}%`} y2="100%" stroke="#fff" strokeWidth="1" strokeDasharray="2 4" opacity="0.3" />
                        </svg>

                        <div className="absolute -bottom-8 w-full flex justify-between text-label text-gray-500 font-black font-mono">
                           <span>0</span>
                           <span className="absolute transform -translate-x-1/2" style={{ left: `${(bepQty / xMax) * 100}%` }}>BEP: {formatNumber(bepQty, locale)}</span>
                           <span className="absolute transform -translate-x-1/2 text-white bg-white/10 px-2 py-0.5 rounded border border-white/20" style={{ left: `${(yearlyQty / xMax) * 100}%` }}>CUR: {formatNumber(yearlyQty, locale)}</span>
                           <span>{formatNumber(xMax, locale)} units</span>
                        </div>
                      </div>
                    </div>

                    {/* Sensitivity & Metrics */}
                    <div className="space-y-6">
                      <div className="card p-6 space-y-4">
                        <h3 className="text-label font-black text-white uppercase tracking-widest border-b border-white/5 pb-3">Profitability Metrics</h3>
                        <div className="space-y-4">
                           <div className="flex justify-between items-end">
                              <p className="text-caption text-gray-500 font-black uppercase">Margin of Safety</p>
                              <p className={`text-sm font-black ${yearlyQty >= bepQty ? 'text-emerald-400' : 'text-red-400'}`}>
                                {yearlyQty >= bepQty ? (((yearlyQty - bepQty) / yearlyQty) * 100).toFixed(1) : '-'}{yearlyQty >= bepQty ? '%' : 'N/A'}
                              </p>
                           </div>
                           <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                              <div 
                                className={`h-full transition-all duration-1000 ${yearlyQty >= bepQty ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-red-500'}`}
                                style={{ width: `${Math.min(100, (yearlyQty / bepQty) * 100)}%` }}
                              />
                           </div>
                           <div className="flex justify-between items-center text-caption font-bold text-gray-600 uppercase">
                              <span>0%</span>
                              <span>Target BEP</span>
                              <span>200%</span>
                           </div>
                        </div>

                        <div className="pt-4 grid grid-cols-2 gap-4">
                           <div className="p-3 bg-white/2 rounded-xl border border-white/5">
                              <p className="text-micro text-gray-500 font-black uppercase mb-1">Target Revenue</p>
                              <p className="text-xs font-black text-white font-mono">{formatCurrency(totalRevenue, currency, locale, true)}</p>
                           </div>
                           <div className="p-3 bg-white/2 rounded-xl border border-white/5">
                              <p className="text-micro text-gray-500 font-black uppercase mb-1">CM after Fixed BOM</p>
                              <p className={`text-xs font-black font-mono ${isProfitable ? 'text-emerald-400' : 'text-red-400'}`}>
                                {formatCurrency(contributionMargin - fixedCostTotal, currency, locale, true)}
                              </p>
                           </div>
                        </div>
                      </div>

                      <div className="card p-6 bg-amber-500/5 border-amber-500/10">
                        <h3 className="text-label font-black text-amber-500 uppercase tracking-widest flex items-center gap-2 mb-4">
                           <AlertTriangle size={12} /> Strategic Insight
                        </h3>
                        <p className="text-small text-gray-400 leading-relaxed font-bold">
                          {yearlyQty >= bepQty
                            ? t("bep_insight_profitable")
                                .replace("{name}", p.name)
                                .replace("{profit}", formatCurrency(contributionMargin - fixedCostTotal, currency, locale))
                            : t("bep_insight_below_bep")
                                .replace("{gap}", formatNumber(bepQty - yearlyQty, locale))
                          }
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              );
           })()}
        </div>
      )}
    </div>
  );
}
