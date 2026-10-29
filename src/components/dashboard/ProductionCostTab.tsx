"use client";
import React, { useMemo } from "react";
import { Factory, DollarSign, BarChart3, Calculator, ShoppingCart, Trash2, Plus, AlertTriangle, Lightbulb, Lock, ChevronUp, ChevronDown } from "lucide-react";
import { SimulationState, ProductInfo, FixedBOMItem, CostQuadrant } from "@/lib/types";
import { formatCurrency, formatNumber } from "@/lib/i18n/currency";
import { calculateBEP, getYearlyQty } from "@/lib/simulation";
import { useI18n } from "@/lib/i18n/I18nContext";
import NumericalInput from "@/components/common/NumericalInput";
import { PRODUCTION_COST_PRESETS } from "@/lib/constants/costPresets";
import { moveItemInArray } from "@/lib/utils/array";
import EducationalTooltip from "@/components/common/EducationalTooltip";

interface Props { state: SimulationState; onStateChange: (s: SimulationState) => void; }

export default function ProductionCostTab({ state, onStateChange }: Props) {
  const { currency, locale: stateLocale, products } = state;
  const { t, locale } = useI18n();
  const [selectedYear, setSelectedYear] = React.useState(1);
  const [activeProductId, setActiveProductId] = React.useState<string | null>(products.length > 0 ? products[0].id : null);

  React.useEffect(() => {
    if (products.length > 0 && (!activeProductId || !products.find(p => p.id === activeProductId))) {
      setActiveProductId(products[0].id);
    } else if (products.length === 0) {
      setActiveProductId(null);
    }
  }, [products, activeProductId]);

  const updateProduct = (id: string, patch: Partial<ProductInfo>) => {
    onStateChange({ ...state, products: products.map(p => p.id === id ? { ...p, ...patch } : p) });
  };

  const moveFixedBOM = (productId: string, index: number, direction: 'up' | 'down') => {
    const prod = products.find(p => p.id === productId);
    if (!prod) return;
    const nextBOM = moveItemInArray(prod.fixedBOM, index, direction);
    updateProduct(productId, { fixedBOM: nextBOM });
  };

  const moveVariableBOM = (productId: string, index: number, direction: 'up' | 'down') => {
    const prod = products.find(p => p.id === productId);
    if (!prod) return;
    const nextBOM = moveItemInArray(prod.variableBOM, index, direction);
    updateProduct(productId, { variableBOM: nextBOM });
  };

  const field = "text-label font-black uppercase tracking-wider text-gray-500 mb-2";
  const p = products.find(prod => prod.id === activeProductId);

  return (
    <div className="dashboard-container h-full overflow-auto no-scrollbar pt-12 pb-24 space-y-8 animate-fade-in">
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-black text-white uppercase tracking-[0.2em] text-gradient">{t("nav_production")}</h3>
            <p className="text-label text-gray-500 uppercase font-bold tracking-widest mt-1.5">
              {t("cost_desc")}
            </p>
          </div>
          <div className="flex bg-white/5 rounded-2xl p-1.5 border border-white/10 w-fit">
            {[1, 2, 3, 4, 5].map(yr => (
              <button key={yr} onClick={() => setSelectedYear(yr)} className={`px-6 py-2 rounded-xl text-label font-black uppercase tracking-widest transition-all ${selectedYear === yr ? "bg-primary text-white shadow-[0_0_20px_hsla(var(--primary-h),var(--primary-s),var(--primary-l),0.4)]" : "text-gray-500 hover:text-gray-300"}`}>
                {t("view_annual")} {yr}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-start gap-3 bg-amber-500/5 border border-amber-500/15 rounded-xl p-4">
          <Lock size={12} className="text-amber-400 shrink-0 mt-0.5" />
          <p className="text-label text-gray-400 leading-relaxed">
            <span className="text-amber-400 font-black">{t("cost_labor_warning_title")}:</span> {t("cost_labor_warning_desc")}
          </p>
        </div>

        {products.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-2 custom-scrollbar">
            {products.map(prod => (
              <button
                key={prod.id}
                onClick={() => setActiveProductId(prod.id)}
                className={`flex-shrink-0 px-5 py-2 rounded-xl text-label font-black uppercase tracking-widest transition-all border ${activeProductId === prod.id ? "bg-amber-600/20 text-amber-400 border-amber-500/50 shadow-[0_0_15px_rgba(245,158,11,0.2)]" : "bg-white/5 text-gray-500 border-white/10 hover:bg-white/10 hover:text-gray-300"}`}
              >
                {prod.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {products.length === 0 && (
        <div className="card p-20 text-center flex flex-col items-center gap-4">
          <Factory size={48} className="text-gray-700" />
          <p className="text-gray-500 font-bold">{t("cost_no_products")}</p>
        </div>
      )}

      {p && (() => {
        const fixedBOMTotalDepreciation = p.fixedBOM.reduce((sum, fb) =>
          sum + ((fb.investmentAmount ?? 0) / Math.max(fb.depreciationYears, 1)), 0);
        const unitFixedBOMCost = p.fixedBOM.reduce((sum, fb) =>
          sum + ((fb.totalProductionCapacity ?? 0) > 0 ? (fb.investmentAmount ?? 0) / fb.totalProductionCapacity : 0), 0);
        const unitVarCost = p.variableBOM.reduce((acc, v) => {
          const inflationRate = v.annualIncreaseRate ?? state.config.globalInflationRate ?? 0.03;
          return acc + (v.unitCost * Math.pow(1 + inflationRate, selectedYear - 1));
        }, 0);
        const activeChannels = p.useGlobalChannels ? state.config.channels : (p.channels ?? state.config.channels);
        const totalSalesTarget = activeChannels.reduce((sum, c) => {
          if (p.channelSales?.[c.id]) {
            const growthFactor = p.volumeGrowth.mode === 'annual_rate' ? Math.pow(1 + (p.volumeGrowth.annualGrowthRate ?? 0), selectedYear - 1) : 1;
            return sum + (p.channelSales[c.id].yearlyTargetQty * growthFactor);
          }
          return sum + (getYearlyQty(p, selectedYear) * (c.mixRatio / (activeChannels.reduce((s, x) => s + x.mixRatio, 0) || 1)));
        }, 0);
        const maxCap = p.maxCapacity || 0;
        const isOverCap = maxCap > 0 && totalSalesTarget > maxCap;
        const totalUnitCost = unitFixedBOMCost + unitVarCost;

        return (
          <div key={p.id} className="space-y-6 animate-slide-up pb-32">
            <div className="glass bg-white/[0.02] backdrop-blur-3xl p-7 space-y-7 border-white/10 rounded-[2.5rem] shadow-2xl border-l-8 border-l-amber-500/50 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                    <Factory size={24} className="text-amber-500" />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-white uppercase tracking-tight">{p.name}</h2>
                    <p className="text-label text-gray-500 uppercase font-black tracking-widest">{t("cost_section_a_title")}</p>
                  </div>
                </div>
                {isOverCap && (
                  <div className="flex items-center gap-2 bg-red-500/10 text-red-500 border border-red-500/20 px-4 py-2 rounded-xl">
                    <AlertTriangle size={16} />
                    <span className="text-label font-black uppercase tracking-wider">{t("cost_over_cap_warning")}</span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-6 items-start">
                <div className="space-y-5">
                  <div className="flex items-center justify-between border-b border-white/5 pb-4">
                    <div>
                      <h3 className="text-small font-black text-amber-500 uppercase tracking-[0.2em] flex items-center gap-2">
                        <DollarSign size={14} /> {t("fixed_cost_bom")}
                        <EducationalTooltip termKey="fixed_cost" icon="info" />
                      </h3>
                      <p className="text-caption text-gray-600 uppercase font-black tracking-tighter mt-0.5">{t("cost_fixed_items_desc")}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          const existingNames = new Set(p.fixedBOM.map(fb => fb.name));
                          const presets = PRODUCTION_COST_PRESETS.filter(pr => pr.quadrant.includes('Fixed') && !existingNames.has(pr.name));
                          
                          if (presets.length === 0) return;

                          updateProduct(p.id, {
                            fixedBOM: [
                              ...p.fixedBOM,
                              ...presets.map(pre => ({
                                id: `fb${Date.now()}-${Math.random()}`,
                                name: pre.name,
                                costQuadrant: pre.quadrant as CostQuadrant,
                                investmentAmount: 0,
                                totalProductionCapacity: 0,
                                depreciationYears: 5,
                              } as FixedBOMItem))
                            ]
                          });
                        }}
                        className="text-caption font-black text-gray-500 hover:text-white uppercase border border-white/10 px-2 py-1 rounded-lg transition-all"
                      >
                        Presets
                      </button>
                      <button
                        onClick={() => updateProduct(p.id, {
                          fixedBOM: [...p.fixedBOM, {
                            id: `fb${Date.now()}`,
                            name: "New Fixed Item",
                            costQuadrant: 'directFixed',
                            investmentAmount: 0,
                            totalProductionCapacity: 0,
                            depreciationYears: 5,
                          }]
                        })}
                        className="text-caption font-black text-gray-500 hover:text-white uppercase border border-white/10 px-2 py-1 rounded-lg transition-all"
                      >
                        <Plus size={14} className="inline mr-1" /> {t("cost_add_fixed_item")}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start gap-2 bg-amber-500/5 border border-amber-500/10 rounded-xl p-3">
                    <Lightbulb size={11} className="text-amber-400 shrink-0 mt-0.5" />
                    <div className="text-caption text-gray-500 leading-relaxed">
                      <span className="text-amber-400 font-black">{t("cost_fixed_guide_title")}</span>
                      {t("cost_fixed_guide_desc")}
                      <br />• <span className="text-amber-300">{t("cost_fixed_def")}</span>
                      <br />• <span className="text-blue-300">{t("cost_variable_def")}</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {p.fixedBOM.map(fb => (
                      <div key={fb.id} className="bg-white/2 p-5 rounded-2xl border border-white/5 group transition-all hover:bg-white/4 space-y-4">
                        <div className="flex gap-3 items-center">
                          <input
                            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-small text-white focus:outline-none focus:border-amber-500/50 transition-all font-bold"
                            placeholder={t("cost_item_name_placeholder")}
                            value={fb.name}
                            onChange={e => updateProduct(p.id, { fixedBOM: p.fixedBOM.map(x => x.id === fb.id ? { ...x, name: e.target.value } : x) })}
                          />
                          <select
                            className="bg-surface-2 border border-white/10 rounded-xl px-2 py-2 text-caption text-gray-400 font-black uppercase tracking-tighter focus:outline-none focus:border-amber-500/50 transition-all cursor-pointer"
                            value={fb.costQuadrant || 'directFixed'}
                            onChange={e => updateProduct(p.id, { fixedBOM: p.fixedBOM.map(x => x.id === fb.id ? { ...x, costQuadrant: e.target.value as CostQuadrant } : x) })}
                          >
                            <option value="directFixed">Direct Fixed</option>
                            <option value="indirectFixed">Indirect Fixed</option>
                          </select>
                          <div className="flex flex-col gap-0.5 opacity-0 group-hover:opacity-100 transition-all">
                             <button
                               onClick={() => moveFixedBOM(p.id, p.fixedBOM.findIndex(x => x.id === fb.id), 'up')}
                               disabled={p.fixedBOM.findIndex(x => x.id === fb.id) === 0}
                               className="p-1 text-gray-700 hover:text-amber-400 disabled:opacity-30 disabled:hover:text-gray-700"
                             >
                                <ChevronUp size={12} />
                             </button>
                             <button
                               onClick={() => moveFixedBOM(p.id, p.fixedBOM.findIndex(x => x.id === fb.id), 'down')}
                               disabled={p.fixedBOM.findIndex(x => x.id === fb.id) === p.fixedBOM.length - 1}
                               className="p-1 text-gray-700 hover:text-amber-400 disabled:opacity-30 disabled:hover:text-gray-700"
                             >
                                <ChevronDown size={12} />
                             </button>
                          </div>
                          <button
                            onClick={() => updateProduct(p.id, { fixedBOM: p.fixedBOM.filter(x => x.id !== fb.id) })}
                            className="text-gray-600 hover:text-red-400"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <div className="grid grid-cols-3 gap-3">
                          <div>
                            <p className="text-caption text-gray-500 font-black uppercase mb-1.5">{t("cost_investment_amount")}</p>
                            <NumericalInput
                              value={fb.investmentAmount ?? 0}
                              locale={locale}
                              min={0.01}
                              onChange={val => updateProduct(p.id, { fixedBOM: p.fixedBOM.map(x => x.id === fb.id ? { ...x, investmentAmount: val } : x) })}
                              prefix={currency.symbol}
                            />
                          </div>
                          <div>
                            <p className="text-caption text-gray-500 font-black uppercase mb-1.5">{t("cost_total_capacity")}</p>
                            <NumericalInput
                              value={fb.totalProductionCapacity ?? 0}
                              locale={locale}
                              min={1}
                              isInteger={true}
                              onChange={val => updateProduct(p.id, { fixedBOM: p.fixedBOM.map(x => x.id === fb.id ? { ...x, totalProductionCapacity: val } : x) })}
                              suffix={t("qty_unit")}
                            />
                          </div>
                          <div>
                            <p className="text-caption text-gray-500 font-black uppercase mb-1.5">{t("cost_depreciation_years")}</p>
                            <NumericalInput
                              value={fb.depreciationYears ?? 5}
                              locale={locale}
                              min={1}
                              isInteger={true}
                              onChange={val => updateProduct(p.id, { fixedBOM: p.fixedBOM.map(x => x.id === fb.id ? { ...x, depreciationYears: val } : x) })}
                              suffix="YRS"
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="bg-amber-600/5 p-3 rounded-xl border border-amber-600/10">
                            <p className="text-caption font-black uppercase text-amber-500/60 tracking-widest mb-1">{t("cost_unit_std_cost")}</p>
                            <p className="text-sm font-black text-amber-400 font-mono">
                              {(fb.totalProductionCapacity ?? 0) > 0
                                ? `${formatCurrency((fb.investmentAmount ?? 0) / fb.totalProductionCapacity, currency, locale, true)} / UNIT`
                                : `— (${t("sales_target_qty")} ${t("input_required")})`}
                            </p>
                          </div>
                          <div className="bg-amber-600/5 p-3 rounded-xl border border-amber-600/10">
                            <p className="text-caption font-black uppercase text-amber-500/60 tracking-widest mb-1">{t("cost_annual_depreciation")}</p>
                            <p className="text-sm font-black text-amber-400 font-mono">
                              {(fb.depreciationYears ?? 0) > 0
                                ? `${formatCurrency((fb.investmentAmount ?? 0) / fb.depreciationYears, currency, locale, true)} / YR`
                                : `— (${t("cost_depreciation_years")} ${t("input_required")})`}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                    {p.fixedBOM.length === 0 && (
                      <div className="py-8 text-center text-gray-600 text-label font-black uppercase tracking-widest border border-dashed border-white/10 rounded-xl">
                        {t("cost_no_fixed_items")}
                      </div>
                    )}
                  </div>

                  <div className="pt-2 space-y-2">
                    <p className={field}>{t("cost_max_capacity")}</p>
                    <NumericalInput
                      value={p.maxCapacity || 0}
                      locale={locale}
                      min={1}
                      isInteger={true}
                      onChange={(val) => updateProduct(p.id, { maxCapacity: val })}
                      suffix={t("qty_unit")}
                      icon={isOverCap ? <AlertTriangle size={16} className="text-red-500" /> : undefined}
                    />
                  </div>
                </div>

                <div className="space-y-5">
                  <div className="flex items-center justify-between border-b border-white/5 pb-4">
                    <div>
                      <h3 className="text-small font-black text-blue-400 uppercase tracking-[0.2em] flex items-center gap-2">
                        <ShoppingCart size={14} /> {t("variable_bom")}
                        <EducationalTooltip termKey="variable_cost" icon="info" />
                      </h3>
                      <p className="text-caption text-gray-600 uppercase font-black tracking-tighter mt-0.5">{t("cost_variable_items_desc")}</p>
                    </div>
                    <button
                      onClick={() => {
                        const existingNames = new Set(p.variableBOM.map(vb => vb.name));
                        const presets = PRODUCTION_COST_PRESETS.filter(pr => pr.quadrant.includes('Variable') && !existingNames.has(pr.name));
                        
                        if (presets.length === 0) return;

                        updateProduct(p.id, {
                          variableBOM: [
                            ...p.variableBOM,
                            ...presets.map(pre => ({ id: `vb${Date.now()}-${Math.random()}`, name: pre.name, unitCost: 0, annualIncreaseRate: 0.03, costQuadrant: pre.quadrant as CostQuadrant }))
                          ]
                        });
                      }}
                      className="text-caption font-black text-gray-500 hover:text-blue-400 uppercase border border-dashed border-white/10 px-2 py-1 rounded-lg transition-all"
                    >
                      Load Presets
                    </button>
                  </div>

                  <div className="space-y-4">
                    {p.variableBOM.map(v => (
                      <div key={v.id} className="flex gap-3 items-start bg-white/2 p-4 rounded-2xl border border-white/5 group transition-all hover:bg-white/4">
                        <div className="flex-1 space-y-3">
                          <div className="flex gap-3">
                            <input
                              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-small text-white focus:outline-none focus:border-blue-500/50 transition-all font-bold"
                              placeholder={t("cost_material_name_placeholder")}
                              value={v.name}
                              onChange={e => updateProduct(p.id, { variableBOM: p.variableBOM.map(x => x.id === v.id ? { ...x, name: e.target.value } : x) })}
                            />
                            <div>
                              <p className="text-caption text-gray-500 font-bold mb-1 uppercase">{t("cost_base_unit_cost")}</p>
                              <NumericalInput
                                value={v.unitCost}
                                locale={locale}
                                min={0.01}
                                onChange={(val) => updateProduct(p.id, { variableBOM: p.variableBOM.map(x => x.id === v.id ? { ...x, unitCost: val } : x) })}
                                prefix={currency.symbol}
                              />
                            </div>
                            <div>
                              <p className="text-caption text-gray-500 font-bold mb-1 uppercase">{t("cost_annual_increase")}</p>
                              <NumericalInput
                                value={(v.annualIncreaseRate ?? 0) * 100}
                                locale={locale}
                                onChange={(val) => updateProduct(p.id, { variableBOM: p.variableBOM.map(x => x.id === v.id ? { ...x, annualIncreaseRate: val / 100 } : x) })}
                                suffix="%"
                                warningThreshold={50}
                                warningMessage={t("warning_high_ratio")}
                              />
                            </div>
                          </div>
                        </div>
                         <div className="flex flex-col gap-0.5 opacity-0 group-hover:opacity-100 transition-all self-center mr-1">
                             <button
                               onClick={() => moveVariableBOM(p.id, p.variableBOM.findIndex(x => x.id === v.id), 'up')}
                               disabled={p.variableBOM.findIndex(x => x.id === v.id) === 0}
                               className="p-1 text-gray-700 hover:text-blue-400 disabled:opacity-30 disabled:hover:text-gray-700"
                             >
                                <ChevronUp size={12} />
                             </button>
                             <button
                               onClick={() => moveVariableBOM(p.id, p.variableBOM.findIndex(x => x.id === v.id), 'down')}
                               disabled={p.variableBOM.findIndex(x => x.id === v.id) === p.variableBOM.length - 1}
                               className="p-1 text-gray-700 hover:text-blue-400 disabled:opacity-30 disabled:hover:text-gray-700"
                             >
                                <ChevronDown size={12} />
                             </button>
                          </div>
                        <button
                          onClick={() => updateProduct(p.id, { variableBOM: p.variableBOM.filter(x => x.id !== v.id) })}
                          className="shrink-0 w-8 h-8 flex items-center justify-center rounded-lg text-gray-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                    <button
                      onClick={() => updateProduct(p.id, { variableBOM: [...p.variableBOM, { id: `vb${Date.now()}`, name: "New Item", unitCost: 0, annualIncreaseRate: 0.03, costQuadrant: 'directVariable' }] })}
                      className="w-full min-h-14 rounded-xl border border-dashed border-white/10 text-label font-black text-gray-500 uppercase tracking-widest hover:border-blue-500/50 hover:text-blue-400 transition-all flex items-center justify-center gap-2 py-4"
                    >
                      <Plus size={14} /> {t("add_item")}
                    </button>
                  </div>
                  <div className="bg-blue-500/5 p-4 rounded-xl border border-blue-500/10 flex justify-between items-center">
                    <p className="text-label font-black uppercase text-blue-400/70 tracking-[0.15em]">{t("total_var_unit_cost")}</p>
                    <p className="text-base font-black text-blue-400 font-mono">{formatCurrency(unitVarCost, currency, locale, true)}/{t("unit")}</p>
                  </div>
                </div>
              </div>
            </div>

            {p.fixedBOM.length > 0 && (
              <div className="card p-8 space-y-6 border-l-4 border-white/10">
                <div>
                  <h2 className="text-lg font-black text-white uppercase tracking-tight flex items-center gap-3">
                    <div className="p-2 bg-amber-500/10 rounded-xl border border-amber-500/20 text-amber-500">
                      <BarChart3 size={18} />
                    </div>
                    {t("cost_section_b_title")}
                  </h2>
                  <p className="text-label text-gray-500 uppercase tracking-widest mt-1">
                    {t("cost_fixed_summary_desc")}
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-white/3 border-b border-white/10">
                        <th className="px-4 py-3 text-caption font-black uppercase tracking-widest text-gray-500">{t("cost_table_item")}</th>
                        <th className="px-4 py-3 text-caption font-black uppercase tracking-widest text-gray-500">{t("cost_table_category")}</th>
                        <th className="px-4 py-3 text-caption font-black uppercase tracking-widest text-gray-500 text-right">{t("cost_table_total_investment")}</th>
                        <th className="px-4 py-3 text-caption font-black uppercase tracking-widest text-amber-400 text-right">{t("cost_annual_depreciation")}</th>
                        <th className="px-4 py-3 text-caption font-black uppercase tracking-widest text-emerald-400 text-right">{t("cost_unit_std_cost")}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {p.fixedBOM.map(fb => (
                        <tr key={fb.id} className="hover:bg-white/2 transition-colors">
                          <td className="px-4 py-3 text-small text-white font-bold">{fb.name}</td>
                          <td className="px-4 py-3">
                            <span className={`text-caption font-black uppercase tracking-widest px-2 py-1 rounded-lg ${fb.costQuadrant === 'directFixed' ? 'bg-amber-500/10 text-amber-400' : 'bg-purple-500/10 text-purple-400'}`}>
                              {fb.costQuadrant === 'directFixed' ? t("cost_direct_fixed") : t("cost_indirect_fixed")}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-small text-gray-300 font-mono text-right">
                            {formatCurrency(fb.investmentAmount ?? 0, currency, locale, true)}
                          </td>
                          <td className="px-4 py-3 text-small text-amber-400 font-mono text-right">
                            {(fb.depreciationYears ?? 0) > 0
                              ? `${formatCurrency((fb.investmentAmount ?? 0) / fb.depreciationYears, currency, locale, true)} /yr`
                              : '—'}
                          </td>
                          <td className="px-4 py-3 text-small text-emerald-400 font-mono text-right">
                            {(fb.totalProductionCapacity ?? 0) > 0
                              ? `${formatCurrency((fb.investmentAmount ?? 0) / fb.totalProductionCapacity, currency, locale)} /unit`
                              : '—'}
                          </td>
                        </tr>
                      ))}
                      <tr className="border-t-2 border-white/20">
                        <td className="px-4 pt-4 pb-3 text-label font-black text-white uppercase tracking-widest" colSpan={2}>TOTAL</td>
                        <td className="px-4 pt-4 pb-3 text-right font-black text-amber-400 font-mono text-sm">
                          {formatCurrency(p.fixedBOM.reduce((s, fb) => s + (fb.investmentAmount ?? 0), 0), currency, locale)}
                        </td>
                        <td className="px-4 pt-4 pb-3 text-right font-black text-amber-400 font-mono text-sm">
                          {formatCurrency(fixedBOMTotalDepreciation, currency, locale)} /yr
                        </td>
                        <td className="px-4 pt-4 pb-3 text-right font-black text-emerald-400 font-mono text-sm">
                          {formatCurrency(unitFixedBOMCost, currency, locale)} /unit
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <div className="bg-white/2 border border-white/5 rounded-2xl p-8 grid grid-cols-4 gap-8 items-center backdrop-blur-md">
              <div className="space-y-1">
                <p className={field}>{t("cost_sales_plan_qty")}</p>
                <p className="text-2xl font-black text-white font-mono">{formatNumber(totalSalesTarget, locale)} <span className="text-label text-gray-600 uppercase">{t("qty_unit")}</span></p>
              </div>
              <div className="space-y-1">
                <p className={field}>{t("cost_fixed_unit_cost_std")}</p>
                <p className="text-2xl font-black text-amber-500 font-mono">{formatCurrency(unitFixedBOMCost, currency, locale)}</p>
              </div>
              <div className="space-y-1">
                <p className={field}>{t("cost_variable_unit_cost_yr", { year: selectedYear.toString() })}</p>
                <p className="text-2xl font-black text-blue-400 font-mono">{formatCurrency(unitVarCost, currency, locale)}</p>
              </div>
              <div className="border-l border-white/10 pl-10 space-y-1">
                <p className="text-label font-black uppercase tracking-[0.2em] text-emerald-400 mb-2">{t("cost_material_unit_cost")}</p>
                <p className="text-4xl font-black text-emerald-400 font-mono tracking-tighter">{formatCurrency(totalUnitCost, currency, locale)}</p>
                <p className="text-caption text-gray-600 mt-1">{t("cost_labor_excluded_note")}</p>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
