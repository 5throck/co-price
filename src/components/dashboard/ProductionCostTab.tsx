"use client";
import React, { useMemo } from "react";
import { Factory, TrendingUp, DollarSign, Calendar, BarChart3, Calculator, ShoppingCart, Trash2, PlusCircle, AlertTriangle } from "lucide-react";
import { SimulationState, ProductInfo } from "@/lib/types";
import { formatCurrency, formatNumber } from "@/lib/i18n/currency";
import { calculateBEP, getWeightedSupplyPrice, getYearlyQty } from "@/lib/simulation";

interface Props { state: SimulationState; onStateChange: (s: SimulationState) => void; }

export default function ProductionCostTab({ state, onStateChange }: Props) {
  const { currency, locale, products } = state;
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

  const field = "text-[10px] font-black uppercase tracking-wider text-gray-500 mb-1";
  const label = "text-xs font-bold text-gray-400 block mb-2";
  const input = "w-full bg-white/4 border border-white/8 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-primary/50 transition-all";

  const p = products.find(prod => prod.id === activeProductId);

  return (
    <div className="p-6 space-y-8 animate-fade-in">
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-white uppercase tracking-tight text-gradient">Production Cost & BEP</h1>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">CAPEX, Depreciation, and Break-Even Volume Analysis</p>
          </div>
          <div className="flex bg-white/5 rounded-xl p-1 border border-white/10">
            {[1, 2, 3, 4, 5].map(yr => (
              <button key={yr} onClick={() => setSelectedYear(yr)} className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${selectedYear === yr ? "bg-primary text-white shadow-lg" : "text-gray-500 hover:text-gray-300"}`}>
                Year {yr}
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
            const bepQty = calculateBEP(p, state);
            const annualDepreciation = p.investment / Math.max(p.depreciationYears, 1);
            const unitVarCost = p.variableBOM.reduce((acc, v) => acc + v.unitCost, 0);
            const activeChannels = p.useGlobalChannels ? state.config.channels : (p.channels ?? state.config.channels);
            const weightedSupply = getWeightedSupplyPrice(p.msrp, activeChannels.filter(c => c.enabled));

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
            
            const chartDomain = Math.max(bepQty * 1.5, maxCap > 0 ? maxCap : bepQty * 2, totalSalesTarget * 1.2);
            const xMax = chartDomain || 10000;
            const yMax = (fixedCostTotal + (unitVarCost * xMax)) * 1.2;

            const totalUnitCost = bepQty > 0 ? ((fixedCostTotal / (totalSalesTarget || 1)) + unitVarCost) : 0;

            return (
              <div key={p.id} className="card p-6 space-y-6 border-l-4 border-amber-500/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                    <Factory size={20} className="text-amber-500" />
                  </div>
                  <div>
                    <h2 className="text-lg font-black text-white">{p.name}</h2>
                    <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Manufacturing & BOM Strategy</p>
                  </div>
                </div>
                {isOverCap && (
                  <div className="flex items-center gap-2 bg-red-500/10 text-red-400 border border-red-500/30 px-3 py-1.5 rounded-xl">
                    <AlertTriangle size={14} />
                    <span className="text-[10px] font-black uppercase tracking-wider">Warning: Sales Target ({formatNumber(totalSalesTarget, locale)}) exceeds Max Capacity ({formatNumber(maxCap, locale)})</span>
                  </div>
                )}
              </div>

              {/* BEP Chart Top Section */}
              <div className="glass p-5 rounded-2xl border border-white/5 space-y-4">
                 <div className="flex items-center justify-between">
                    <h3 className="text-[11px] font-black text-white uppercase tracking-widest flex items-center gap-2">
                       <BarChart3 size={14} className="text-amber-400" /> Break-Even Analysis Visulaization
                    </h3>
                    <div className="flex gap-4 text-[9px] font-bold text-gray-400 uppercase tracking-wider">
                       <div className="flex items-center gap-1"><div className="w-2 h-2 bg-emerald-500 rounded-full"/> Revenue</div>
                       <div className="flex items-center gap-1"><div className="w-2 h-2 bg-red-500 rounded-full"/> Total Cost</div>
                       <div className="flex items-center gap-1"><div className="w-2 h-2 bg-amber-500 rounded-full"/> Fixed Cost</div>
                    </div>
                 </div>

                 <div className="w-full h-48 relative border-l border-b border-white/10 mt-4">
                    {/* Y-Axis lines */}
                    <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-10">
                      {[1,2,3,4].map(i => <div key={i} className="w-full border-t border-white" />)}
                    </div>

                    <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none" preserveAspectRatio="none">
                       {/* Fixed Cost Line */}
                       <line x1="0" y1={`${100 - (fixedCostTotal / yMax) * 100}%`} x2="100%" y2={`${100 - (fixedCostTotal / yMax) * 100}%`} stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 4" />
                       
                       {/* Total Cost Line */}
                       <line x1="0" y1={`${100 - (fixedCostTotal / yMax) * 100}%`} x2="100%" y2={`${100 - ((fixedCostTotal + unitVarCost * xMax) / yMax) * 100}%`} stroke="#ef4444" strokeWidth="2" />
                       
                       {/* Revenue Line */}
                       <line x1="0" y1="100%" x2="100%" y2={`${100 - ((weightedSupply * xMax) / yMax) * 100}%`} stroke="#10b981" strokeWidth="2" />
                       
                       {/* BEP Intersection Point */}
                       {bepQty > 0 && bepQty <= xMax && (
                         <circle cx={`${(bepQty / xMax) * 100}%`} cy={`${100 - ((weightedSupply * bepQty) / yMax) * 100}%`} r="4" fill="#fff" />
                       )}
                       
                       {/* Current Sales Target Marker */}
                       <line x1={`${(totalSalesTarget / xMax) * 100}%`} y1="0" x2={`${(totalSalesTarget / xMax) * 100}%`} y2="100%" stroke="#fff" strokeWidth="1" strokeDasharray="2 4" opacity="0.3" />
                       
                       {/* Max Capacity Marker */}
                       {maxCap > 0 && (
                         <line x1={`${(maxCap / xMax) * 100}%`} y1="0" x2={`${(maxCap / xMax) * 100}%`} y2="100%" stroke="#ef4444" strokeWidth="1" strokeDasharray="2 2" opacity="0.5" />
                       )}
                    </svg>

                    <div className="absolute -bottom-6 w-full flex justify-between text-[8px] text-gray-500 font-bold">
                        <span>0 Vol</span>
                        <span className="absolute transform -translate-x-1/2" style={{ left: `${(bepQty / xMax) * 100}%` }}>BEP: {formatNumber(bepQty, locale)}</span>
                        <span className="absolute transform -translate-x-1/2 text-blue-400" style={{ left: `${(totalSalesTarget / xMax) * 100}%` }}>Target: {formatNumber(totalSalesTarget, locale)}</span>
                        <span>{formatNumber(xMax, locale)} Vol</span>
                    </div>
                 </div>
              </div>

              {/* Split Cost Forms */}
              <div className="grid grid-cols-2 gap-6 items-start">
                  
                  {/* Fixed Costs (Left) */}
                  <div className="space-y-4">
                     <h3 className="text-[11px] font-black text-amber-400 uppercase tracking-widest flex items-center gap-2 border-b border-amber-500/20 pb-2">
                        <DollarSign size={14} /> Fixed Manufacturing Costs
                     </h3>
                     <div className="space-y-4">
                        <div>
                          <p className={field}>Investment (설비 투자비 / CAPEX)</p>
                          <input type="number" className={input} value={Math.round(p.investment * currency.exchangeRate)} onChange={e => updateProduct(p.id, { investment: +e.target.value / currency.exchangeRate })} />
                        </div>
                        <div>
                          <p className={field}>Depreciation Period (감가상각 년수)</p>
                          <input type="number" className={input} value={p.depreciationYears} onChange={e => updateProduct(p.id, { depreciationYears: +e.target.value })} />
                        </div>
                        <div>
                          <p className={field}>Maximum Prod. Capacity (총가능 생산량)</p>
                          <div className="relative">
                            <input type="number" className={input} value={p.maxCapacity || 0} onChange={e => updateProduct(p.id, { maxCapacity: +e.target.value })} />
                            {isOverCap && <AlertTriangle size={14} className="absolute right-3 top-2.5 text-red-500" />}
                          </div>
                        </div>
                        <div className="bg-amber-500/5 p-3 rounded-xl border border-amber-500/10 flex justify-between items-center">
                           <p className="text-[10px] font-black uppercase text-amber-500/60 tracking-wider">Annual Depreciation</p>
                           <p className="text-sm font-black text-amber-400">{formatCurrency(annualDepreciation, currency, locale)}/yr</p>
                        </div>
                        
                        {/* Fixed BOM List */}
                        <div className="pt-4 space-y-3">
                           <div className="flex items-center justify-between border-b border-amber-500/10 pb-1">
                             <p className="text-[9px] font-black text-amber-500/50 uppercase tracking-widest">Fixed BOM Items (One-time Setup)</p>
                             <button onClick={() => updateProduct(p.id, { fixedBOM: [...p.fixedBOM, { id: `fb${Date.now()}`, name: "Setup Cost", amount: 0 }] })} className="text-[9px] font-bold text-amber-400 hover:text-amber-300 uppercase">+ Add Fixed</button>
                           </div>
                           <div className="space-y-2">
                             {p.fixedBOM.map(fb => (
                               <div key={fb.id} className="flex gap-2 items-center">
                                 <input className={`${input} flex-1`} value={fb.name} onChange={e => updateProduct(p.id, { fixedBOM: p.fixedBOM.map(x => x.id === fb.id ? { ...x, name: e.target.value } : x) })} />
                                 <input type="number" className={`${input} w-32`} value={Math.round(fb.amount * currency.exchangeRate)} onChange={e => updateProduct(p.id, { fixedBOM: p.fixedBOM.map(x => x.id === fb.id ? { ...x, amount: +e.target.value / currency.exchangeRate } : x) })} />
                                 <button onClick={() => updateProduct(p.id, { fixedBOM: p.fixedBOM.filter(x => x.id !== fb.id) })} className="text-gray-600 hover:text-red-400 py-1"><Trash2 size={12} /></button>
                               </div>
                             ))}
                           </div>
                        </div>
                     </div>
                  </div>

                  {/* Variable Costs (Right) */}
                  <div className="space-y-4">
                     <div className="flex items-center justify-between border-b border-primary/20 pb-2">
                         <h3 className="text-[11px] font-black text-primary uppercase tracking-widest flex items-center gap-2">
                            <ShoppingCart size={14} /> Variable BOM (Unit Materials)
                         </h3>
                         <button onClick={() => updateProduct(p.id, { variableBOM: [...p.variableBOM, { id: `vb${Date.now()}`, name: "New Material", unitCost: 0 }] })} className="text-[9px] font-black text-primary hover:text-blue-300 uppercase tracking-widest transition-colors">
                           + Add Item
                         </button>
                     </div>
                     <div className="space-y-2">
                        {p.variableBOM.map(v => (
                          <div key={v.id} className="flex gap-2 items-center">
                            <input className={`${input} flex-1`} value={v.name} onChange={e => updateProduct(p.id, { variableBOM: p.variableBOM.map(x => x.id === v.id ? { ...x, name: e.target.value } : x) })} />
                            <input type="number" className={`${input} w-32`} value={Math.round(v.unitCost * currency.exchangeRate)} onChange={e => updateProduct(p.id, { variableBOM: p.variableBOM.map(x => x.id === v.id ? { ...x, unitCost: +e.target.value / currency.exchangeRate } : x) })} />
                            <button onClick={() => updateProduct(p.id, { variableBOM: p.variableBOM.filter(x => x.id !== v.id) })} className="text-gray-600 hover:text-red-400 py-2"><Trash2 size={14} /></button>
                          </div>
                        ))}
                     </div>
                     <div className="bg-primary/5 p-3 rounded-xl border border-primary/10 flex justify-between items-center">
                        <p className="text-[10px] font-black uppercase text-primary/60 tracking-wider">Total Variable Unit Cost</p>
                        <p className="text-sm font-black text-primary">{formatCurrency(unitVarCost, currency, locale)}/unit</p>
                     </div>
                  </div>
              </div>

              {/* Unit Cost Footer Summary */}
              <div className="bg-white/2 border border-white/5 rounded-2xl p-5 mt-6 grid grid-cols-4 gap-6 items-center">
                  <div>
                    <p className={field}>Sales Target Plan</p>
                    <p className="text-lg font-black text-white">{formatNumber(totalSalesTarget, locale)} <span className="text-xs text-gray-500">units</span></p>
                  </div>
                  <div>
                    <p className={field}>Fixed Cost / Unit</p>
                    <p className="text-lg font-black text-amber-400">{formatCurrency(totalSalesTarget > 0 ? fixedCostTotal / totalSalesTarget : 0, currency, locale)}</p>
                  </div>
                  <div>
                    <p className={field}>Variable Cost / Unit</p>
                    <p className="text-lg font-black text-primary">{formatCurrency(unitVarCost, currency, locale)}</p>
                  </div>
                  <div className="border-l border-white/10 pl-6">
                    <p className="text-[10px] font-black uppercase tracking-wider text-emerald-400 mb-1">Total Unit Product Cost</p>
                    <p className="text-2xl font-black text-emerald-400">{formatCurrency(totalUnitCost, currency, locale)}</p>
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
