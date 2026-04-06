"use client";
import React, { useMemo } from "react";
import { Factory, TrendingUp, DollarSign, Calendar, BarChart3, Calculator, ShoppingCart, Trash2, PlusCircle, AlertTriangle, Minus, Plus } from "lucide-react";
import { SimulationState, ProductInfo } from "@/lib/types";
import { formatCurrency, formatNumber } from "@/lib/i18n/currency";
import { calculateBEP, getWeightedSupplyPrice, getYearlyQty } from "@/lib/simulation";
import { useI18n } from "@/lib/i18n/I18nContext";
import NumericalInput from "@/components/common/NumericalInput";
import { PRODUCTION_COST_PRESETS } from "@/lib/constants/costPresets";
import { CostQuadrant } from "@/lib/types";

interface Props { state: SimulationState; onStateChange: (s: SimulationState) => void; }

export default function ProductionCostTab({ state, onStateChange }: Props) {
  const { currency, locale, products } = state;
  const { t } = useI18n();
  const [selectedYear, setSelectedYear] = React.useState(1);
  const [activeProductId, setActiveProductId] = React.useState<string | null>(products.length > 0 ? products[0].id : null);

  // Keep activeProductId in sync if products are deleted/added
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

  const field = "text-[10px] font-black uppercase tracking-wider text-gray-500 mb-2";
  
  const p = products.find(prod => prod.id === activeProductId);

  return (
    <div className="dashboard-container h-full overflow-auto no-scrollbar pt-12 pb-24 space-y-8 animate-fade-in">
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-white uppercase tracking-tight text-gradient">{t("nav_production")}</h1>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">CAPEX and BOM Structure Management</p>
          </div>
          <div className="flex bg-white/5 rounded-2xl p-1.5 border border-white/10 w-fit">
            {[1, 2, 3, 4, 5].map(yr => (
              <button key={yr} onClick={() => setSelectedYear(yr)} className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${selectedYear === yr ? "bg-amber-600 text-white shadow-[0_0_20px_rgba(245,158,11,0.4)]" : "text-gray-500 hover:text-gray-300"}`}>
                {t("view_annual")} {yr}
              </button>
            ))}
          </div>
        </div>

        {/* Product Sub-tabs Navigation */}
        {products.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-2 custom-scrollbar">
            {products.map(prod => (
              <button
                key={prod.id}
                onClick={() => setActiveProductId(prod.id)}
                className={`flex-shrink-0 px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${activeProductId === prod.id ? "bg-amber-600/20 text-amber-400 border-amber-500/50 shadow-[0_0_15px_rgba(245,158,11,0.2)]" : "bg-white/5 text-gray-500 border-white/10 hover:bg-white/10 hover:text-gray-300"}`}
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
          <p className="text-gray-500 font-bold">No products defined. Create a product in 'Sales Plan' first.</p>
        </div>
      )}

      {p && (
        <div className="space-y-6">
          {(() => {
            const annualDepreciation = p.investment / Math.max(p.depreciationYears, 1);
            const unitVarCost = p.variableBOM.reduce((acc, v) => {
              const inflationRate = (v.annualIncreaseRate === 0.03 || v.annualIncreaseRate === undefined) ? (state.config.globalInflationRate ?? 0.03) : v.annualIncreaseRate;
              const inflationFactor = Math.pow(1 + inflationRate, selectedYear - 1);
              return acc + (v.unitCost * inflationFactor);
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
            const fixedCostTotal = annualDepreciation + p.fixedBOM.reduce((sum, item) => sum + item.amount, 0);
            const totalUnitCost = totalSalesTarget > 0 ? ((fixedCostTotal / totalSalesTarget) + unitVarCost) : 0;

            return (
              <div key={p.id} className="card p-8 space-y-8 border-l-4 border-amber-500/50 animate-slide-up">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                      <Factory size={24} className="text-amber-500" />
                    </div>
                    <div>
                      <h2 className="text-xl font-black text-white uppercase tracking-tight">{p.name}</h2>
                      <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest">{t("mfg_bom_strategy")}</p>
                    </div>
                  </div>
                  {isOverCap && (
                    <div className="flex items-center gap-2 bg-red-500/10 text-red-500 border border-red-500/20 px-4 py-2 rounded-xl">
                      <AlertTriangle size={16} />
                      <span className="text-[10px] font-black uppercase tracking-wider">Warning: Sales Target exceeds Capacity</span>
                    </div>
                  )}
                </div>

                {/* BOM Control Panels */}
                <div className="grid grid-cols-2 gap-8 items-start">
                    <div className="space-y-6">
                       <h3 className="text-[11px] font-black text-amber-500 uppercase tracking-[0.2em] flex items-center gap-3 border-b border-white/5 pb-4">
                          <DollarSign size={16} /> {t("fixed_mfg_costs")}
                       </h3>
                       <div className="space-y-6">
                          <div className="space-y-2">
                            <p className={field}>Investment (CAPEX)</p>
                            <NumericalInput
                              value={Math.round(p.investment * currency.exchangeRate)}
                              locale={locale}
                              onChange={(val) => updateProduct(p.id, { investment: val / currency.exchangeRate })}
                              icon={<DollarSign size={16} />}
                            />
                          </div>
                          <div className="space-y-2">
                            <p className={field}>Depreciation Period (Years)</p>
                            <NumericalInput
                              value={p.depreciationYears}
                              locale={locale}
                              onChange={(val) => updateProduct(p.id, { depreciationYears: val })}
                              suffix="YRS"
                            />
                          </div>
                          <div className="space-y-2">
                            <p className={field}>Max Capacity</p>
                            <NumericalInput
                              value={p.maxCapacity || 0}
                              locale={locale}
                              onChange={(val) => updateProduct(p.id, { maxCapacity: val })}
                              suffix="QTY"
                              icon={isOverCap ? <AlertTriangle size={16} className="text-red-500" /> : undefined}
                            />
                          </div>
                          <div className="bg-amber-600/5 p-4 rounded-xl border border-amber-600/10 flex justify-between items-center">
                             <p className="text-[10px] font-black uppercase text-amber-500/50 tracking-[0.15em]">Annual Depreciation</p>
                             <p className="text-base font-black text-amber-400 font-mono">{formatCurrency(annualDepreciation, currency, locale)}/yr</p>
                          </div>
                          
                           <div className="pt-4 space-y-4">
                             <div className="flex items-center justify-between border-b border-white/5 pb-2">
                               <div className="flex flex-col">
                                 <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{t("fixed_bom_items")}</p>
                                 <p className="text-[8px] text-gray-600 uppercase font-black tracking-tighter">Direct Fixed / Indirect Fixed</p>
                               </div>
                               <div className="flex gap-2">
                                 <button 
                                   onClick={() => {
                                     const presets = PRODUCTION_COST_PRESETS.filter(p => p.quadrant.includes('Fixed'));
                                     updateProduct(p.id, { 
                                       fixedBOM: [
                                         ...p.fixedBOM, 
                                         ...presets.map(pre => ({ id: `fb${Date.now()}-${Math.random()}`, name: pre.name, amount: 0, costQuadrant: pre.quadrant }))
                                       ] 
                                     });
                                   }}
                                   className="text-[9px] font-black text-gray-500 hover:text-white uppercase border border-white/10 px-2 py-1 rounded-lg transition-all"
                                 >
                                    Load Presets
                                 </button>
                                 <button onClick={() => updateProduct(p.id, { fixedBOM: [...p.fixedBOM, { id: `fb${Date.now()}`, name: "New Fixed Item", amount: 0, costQuadrant: 'directFixed' }] })} className="text-[10px] font-black text-amber-500 hover:text-amber-400 uppercase tracking-tight transition-all flex items-center gap-1">
                                   <Plus size={14} /> {t("add_fixed")}
                                 </button>
                               </div>
                             </div>
                             <div className="space-y-4">
                               {p.fixedBOM.map(fb => (
                                 <div key={fb.id} className="flex gap-3 items-start bg-white/2 p-4 rounded-2xl border border-white/5 group transition-all hover:bg-white/4">
                                   <div className="flex-1 space-y-3">
                                      <div className="flex gap-3">
                                        <input 
                                          className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-[11px] text-white focus:outline-none focus:border-amber-500/50 transition-all font-bold" 
                                          placeholder="Item Name"
                                          value={fb.name} 
                                          onChange={e => updateProduct(p.id, { fixedBOM: p.fixedBOM.map(x => x.id === fb.id ? { ...x, name: e.target.value } : x) })} 
                                        />
                                        <select 
                                          className="bg-white/5 border border-white/10 rounded-xl px-2 py-2 text-[9px] text-gray-400 font-black uppercase tracking-tighter focus:outline-none focus:border-amber-500/50"
                                          value={fb.costQuadrant || 'directFixed'}
                                          onChange={e => updateProduct(p.id, { fixedBOM: p.fixedBOM.map(x => x.id === fb.id ? { ...x, costQuadrant: e.target.value as CostQuadrant } : x) })}
                                        >
                                          <option value="directFixed">Direct Fixed</option>
                                          <option value="indirectFixed">Indirect Fixed</option>
                                          <option value="directVariable">Direct Variable (Fixed Amt)</option>
                                        </select>
                                      </div>
                                      <NumericalInput
                                        value={Math.round(fb.amount * currency.exchangeRate)}
                                        locale={locale}
                                        onChange={(val) => updateProduct(p.id, { fixedBOM: p.fixedBOM.map(x => x.id === fb.id ? { ...x, amount: val / currency.exchangeRate } : x) })}
                                        className="w-full"
                                      />
                                   </div>
                                   <button onClick={() => updateProduct(p.id, { fixedBOM: p.fixedBOM.filter(x => x.id !== fb.id) })} className="shrink-0 w-8 h-8 flex items-center justify-center rounded-lg text-gray-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all">
                                      <Trash2 size={14} />
                                   </button>
                                 </div>
                               ))}
                             </div>
                           </div>
                       </div>
                    </div>

                    <div className="space-y-6">
                       <div className="flex items-center justify-between border-b border-white/5 pb-4">
                           <h3 className="text-[11px] font-black text-primary uppercase tracking-[0.2em] flex items-center gap-3">
                              <ShoppingCart size={16} /> {t("variable_bom")}
                           </h3>
                           <button 
                             onClick={() => {
                               const presets = PRODUCTION_COST_PRESETS.filter(p => p.quadrant.includes('Variable'));
                               updateProduct(p.id, { 
                                 variableBOM: [
                                   ...p.variableBOM, 
                                   ...presets.map(pre => ({ id: `vb${Date.now()}-${Math.random()}`, name: pre.name, unitCost: 0, annualIncreaseRate: 0.03, costQuadrant: pre.quadrant }))
                                 ] 
                               });
                             }}
                             className="text-[9px] font-black text-gray-500 hover:text-primary uppercase border border-dashed border-white/10 px-2 py-1 rounded-lg transition-all"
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
                                     className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-[11px] text-white focus:outline-none focus:border-primary/50 transition-all font-bold" 
                                     placeholder="Substance Name"
                                     value={v.name} 
                                     onChange={e => updateProduct(p.id, { variableBOM: p.variableBOM.map(x => x.id === v.id ? { ...x, name: e.target.value } : x) })} 
                                   />
                                   <select 
                                     className="bg-white/5 border border-white/10 rounded-xl px-2 py-2 text-[9px] text-gray-400 font-black uppercase tracking-tighter focus:outline-none focus:border-primary/50"
                                     value={v.costQuadrant || 'directVariable'}
                                     onChange={e => updateProduct(p.id, { variableBOM: p.variableBOM.map(x => x.id === v.id ? { ...x, costQuadrant: e.target.value as CostQuadrant } : x) })}
                                   >
                                     <option value="directVariable">Direct Variable</option>
                                     <option value="indirectVariable">Indirect Variable</option>
                                     <option value="directFixed">Direct Fixed (Unit Cost)</option>
                                   </select>
                                 </div>
                                 <div className="grid grid-cols-2 gap-3 mt-2">
                                   <div>
                                     <p className="text-[9px] text-gray-500 font-bold mb-1 uppercase">Base Unit Cost</p>
                                     <NumericalInput
                                       value={Math.round(v.unitCost * currency.exchangeRate)}
                                       locale={locale}
                                       onChange={(val) => updateProduct(p.id, { variableBOM: p.variableBOM.map(x => x.id === v.id ? { ...x, unitCost: val / currency.exchangeRate } : x) })}
                                       className="w-full"
                                     />
                                   </div>
                                   <div>
                                     <p className="text-[9px] text-gray-500 font-bold mb-1 uppercase">Inflation % / yr</p>
                                     <NumericalInput
                                       value={(v.annualIncreaseRate ?? 0) * 100}
                                       locale={locale}
                                       onChange={(val) => updateProduct(p.id, { variableBOM: p.variableBOM.map(x => x.id === v.id ? { ...x, annualIncreaseRate: val / 100 } : x) })}
                                       className="w-full"
                                       suffix="%"
                                     />
                                   </div>
                                 </div>
                              </div>
                              <button onClick={() => updateProduct(p.id, { variableBOM: p.variableBOM.filter(x => x.id !== v.id) })} className="shrink-0 w-8 h-8 flex items-center justify-center rounded-lg text-gray-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all">
                                 <Trash2 size={14} />
                              </button>
                            </div>
                          ))}
                          <button onClick={() => updateProduct(p.id, { variableBOM: [...p.variableBOM, { id: `vb${Date.now()}`, name: "New Substance", unitCost: 0, annualIncreaseRate: 0.03, costQuadrant: 'directVariable' }] })} className="w-full h-12 rounded-xl border border-dashed border-white/10 text-[10px] font-black text-gray-500 uppercase tracking-widest hover:border-primary/50 hover:text-primary transition-all flex items-center justify-center gap-2">
                             <Plus size={14} /> {t("add_item")}
                          </button>
                       </div>
                       <div className="bg-primary/5 p-4 rounded-xl border border-primary/10 flex justify-between items-center">
                          <p className="text-[10px] font-black uppercase text-primary/50 tracking-[0.15em]">{t("total_var_unit_cost")}</p>
                          <p className="text-base font-black text-primary font-mono">{formatCurrency(unitVarCost, currency, locale)}/{t("unit")}</p>
                       </div>
                    </div>
                </div>

                {/* Advanced Unit Analysis Footer */}
                <div className="bg-white/2 border border-white/5 rounded-2xl p-8 mt-8 grid grid-cols-4 gap-8 items-center backdrop-blur-md">
                    <div className="space-y-1">
                      <p className={field}>Sales Plan Vol.</p>
                      <p className="text-2xl font-black text-white font-mono">{formatNumber(totalSalesTarget, locale)} <span className="text-[10px] text-gray-600 uppercase">qty</span></p>
                    </div>
                    <div className="space-y-1">
                      <p className={field}>Fixed Cost / Unit</p>
                      <p className="text-2xl font-black text-amber-500 font-mono">{formatCurrency(totalSalesTarget > 0 ? fixedCostTotal / totalSalesTarget : 0, currency, locale)}</p>
                    </div>
                    <div className="space-y-1">
                      <p className={field}>Variable Cost / Unit</p>
                      <p className="text-2xl font-black text-primary font-mono">{formatCurrency(unitVarCost, currency, locale)}</p>
                    </div>
                    <div className="border-l border-white/10 pl-10 space-y-1">
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400 mb-2">Total Product Unit Cost</p>
                      <p className="text-4xl font-black text-emerald-400 font-mono tracking-tighter">{formatCurrency(totalUnitCost, currency, locale)}</p>
                    </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
}
