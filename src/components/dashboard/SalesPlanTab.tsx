"use client";
import React, { useState, useCallback, useMemo, useEffect } from "react";
import { 
  PlusCircle, Trash2, Package, TrendingUp, Globe, 
  ShoppingCart, LayoutGrid, BarChart3, Settings2, 
  AlertCircle, CheckCircle2, ChevronRight, Copy, Save,
  ArrowRightLeft, Layers, Percent, Hash, Plus, X,
  Activity, Zap, Banknote, Trash
} from "lucide-react";
import { SimulationState, ProductInfo, ChannelConfig, MultiYearPlan } from "@/lib/types";
import { formatNumber, formatCurrency } from "@/lib/i18n/currency";
import { getYearlyQty, getChannelMSRP } from "@/lib/simulation";
import IntelligenceMatrix from "./IntelligenceMatrix";

interface Props { 
  state: SimulationState; 
  onStateChange: (s: SimulationState) => void; 
  subTab?: SubTab;
}

type SubTab = "lifecycle" | "channels" | "pricing" | "portfolio";
type AllocationMode = "top-down" | "bottom-up";

export default function SalesPlanTab({ state, onStateChange, subTab }: Props) {
  const { currency, locale, products, config } = state;
  const [activeSubTab, setActiveSubTab] = useState<SubTab>(subTab || "lifecycle");
  const [activeYear, setActiveYear] = useState<number>(1);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(products[0]?.id || null);
  const [allocationMode, setAllocationMode] = useState<AllocationMode>("top-down");
  const [showValidationAlert, setShowValidationAlert] = useState(false);

  // Sync with prop if changed
  useEffect(() => {
    if (subTab) setActiveSubTab(subTab);
  }, [subTab]);

  // Local state for fluid editing before "Saving to Plan"
  const [localTotalQty, setLocalTotalQty] = useState<number>(0);
  const [localMix, setLocalMix] = useState<Record<string, number>>({});
  const [localUnits, setLocalUnits] = useState<Record<string, number>>({});

  const activeChannels = useMemo(() => config.channels.filter(c => c.enabled), [config.channels]);
  const selectedProduct = useMemo(() => products.find(p => p.id === selectedProductId), [products, selectedProductId]);

  const updateProduct = useCallback((id: string, patch: Partial<ProductInfo>) => {
    onStateChange({ ...state, products: products.map(p => p.id === id ? { ...p, ...patch } : p) });
  }, [state, products, onStateChange]);

  const getPlan = (p: ProductInfo, year: number) => p.multiYearPlan?.[year] || { channelMix: {}, channelMSRP: {} };

  // --- Multi-Year Dynamic Navigation ---
  const yearsArray = useMemo(() => 
    Array.from({ length: config.simulationPeriodYears || 5 }, (_, i) => i + 1),
    [config.simulationPeriodYears]
  );

  const YearSelector = () => (
    <div className="flex items-center gap-2 p-1.5 bg-white/5 border border-white/10 rounded-full w-fit shadow-lg mb-8">
      {yearsArray.map(yr => (
        <button
          key={yr}
          onClick={() => setActiveYear(yr)}
          className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-500 ${
            activeYear === yr 
            ? "bg-blue-600 text-white shadow-lg" 
            : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
          }`}
        >
          Year 0{yr}
        </button>
      ))}
    </div>
  );

  // --- Product Inventory Logic ---
  const addProduct = () => {
     const newId = `p${Date.now()}`;
     const newProduct: ProductInfo = {
        id: newId,
        name: `New Product ${products.length + 1}`,
        msrp: 100,
        yearlyTargetQty: 1000,
        volumeGrowth: { mode: "annual_rate", annualGrowthRate: 0.1 },
        seasonalityPreset: "fashion",
        customSeasonality: Array(12).fill(1),
        useGlobalChannels: true,
        investment: 0,
        depreciationYears: 5,
        maxCapacity: 10000,
        minProductionQty: 100,
        fixedBOM: [],
        variableBOM: [],
        multiYearPlan: {
           1: { channelMix: {}, channelMSRP: {} }
        },
        activeYears: Array.from({ length: config.simulationPeriodYears || 5 }, (_, i) => i + 1)
     };
     onStateChange({ ...state, products: [...products, newProduct] });
     setSelectedProductId(newId);
  };

  const removeProduct = (id: string) => {
     onStateChange({ ...state, products: products.filter(p => p.id !== id) });
     if (selectedProductId === id) setSelectedProductId(products[0]?.id || null);
  };

  // --- Allocation Logic ---
  useEffect(() => {
    if (selectedProduct) {
      const plan = getPlan(selectedProduct, activeYear);
      const total = getYearlyQty(selectedProduct, activeYear);
      const mix = { ...plan.channelMix };
      
      if (Object.keys(mix).length === 0) {
        activeChannels.forEach(c => {
          mix[c.id] = selectedProduct.useGlobalChannels ? c.mixRatio : (selectedProduct.channels?.find(x => x.id === c.id)?.mixRatio ?? 0);
        });
      }

      setLocalTotalQty(total);
      setLocalMix(mix);
      
      const units: Record<string, number> = {};
      activeChannels.forEach(c => {
        units[c.id] = Math.round(total * (mix[c.id] || 0));
      });
      setLocalUnits(units);
    }
  }, [selectedProductId, activeYear, activeChannels]);

  const handleMixChange = (channelId: string, ratio: number) => {
    const clampedRatio = Math.max(0, Math.min(1, ratio));
    const newMix = { ...localMix, [channelId]: clampedRatio };
    setLocalMix(newMix);
    const newUnits = { ...localUnits, [channelId]: Math.round(localTotalQty * clampedRatio) };
    setLocalUnits(newUnits);
  };

  const handleTotalQtyChange = (total: number) => {
    const validTotal = Math.max(0, total);
    setLocalTotalQty(validTotal);
    const newUnits: Record<string, number> = {};
    activeChannels.forEach(c => {
      newUnits[c.id] = Math.round(validTotal * (localMix[c.id] || 0));
    });
    setLocalUnits(newUnits);
  };

  const handleUnitChange = (channelId: string, units: number) => {
    const validUnits = Math.max(0, units);
    const newUnits = { ...localUnits, [channelId]: validUnits };
    setLocalUnits(newUnits);
    
    const newTotal = Object.values(newUnits).reduce((s, u) => s + u, 0);
    setLocalTotalQty(newTotal);

    const newMix: Record<string, number> = {};
    activeChannels.forEach(c => {
      newMix[c.id] = newTotal > 0 ? newUnits[c.id] / newTotal : 0;
    });
    setLocalMix(newMix);
  };

  const saveYearlyPlan = () => {
    if (!selectedProduct) return;
    const totalMix = Object.values(localMix).reduce((s, r) => s + r, 0);
    if (totalMix > 0.001 && Math.abs(totalMix - 1) > 0.001) {
      setShowValidationAlert(true);
      return;
    }

    const multiYearPlan = { ...(selectedProduct.multiYearPlan || {}) };
    multiYearPlan[activeYear] = { ...(multiYearPlan[activeYear] || {}), channelMix: localMix };

    updateProduct(selectedProduct.id, { multiYearPlan });
  };

  const toggleProductYear = (productId: string, year: number) => {
    const p = products.find(prod => prod.id === productId);
    if (!p) return;
    const currentActive = p.activeYears || Array.from({ length: config.simulationPeriodYears || 5 }, (_, i) => i + 1);
    const newActive = currentActive.includes(year) 
      ? currentActive.filter(y => y !== year)
      : [...currentActive, year].sort((a, b) => a - b);
    updateProduct(productId, { activeYears: newActive });
  };

  const saveMSRPChange = (channelId: string, newPrice: number) => {
     if (!selectedProduct) return;
     const multiYearPlan = { ...(selectedProduct.multiYearPlan || {}) };
     const currentYearPlan = multiYearPlan[activeYear] || { channelMix: {}, channelMSRP: {} };
     const newMSRPMap = { ...(currentYearPlan.channelMSRP || {}), [channelId]: newPrice };
     multiYearPlan[activeYear] = { ...currentYearPlan, channelMSRP: newMSRPMap };
     updateProduct(selectedProduct.id, { multiYearPlan });
  };

  const copyYearData = useCallback((fromYear: number, toYear: number) => {
    const updatedProducts = products.map(p => {
      const plan = p.multiYearPlan || {};
      if (plan[fromYear]) {
        return { ...p, multiYearPlan: { ...plan, [toYear]: JSON.parse(JSON.stringify(plan[fromYear])) } };
      }
      return p;
    });
    onStateChange({ ...state, products: updatedProducts });
  }, [products, state, onStateChange]);

  const renderProductLifecycle = () => (
    <div className="flex gap-12 h-full animate-fade-in items-start">
      <div className="w-[38%] space-y-6">
        <div className="flex items-center justify-between h-10 mb-2">
           <div>
              <h3 className="text-xs font-black text-white uppercase tracking-[0.3em]">Master Portfolio</h3>
              <p className="text-[9px] text-gray-500 uppercase font-bold tracking-widest mt-1">Lifecycle command & EoL management.</p>
           </div>
           <button onClick={addProduct} className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-full text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-blue-600/20">
              <Plus size={14} /> Add Product
           </button>
        </div>
        <div className="space-y-3">
          {products.map(p => {
            const isSelected = selectedProductId === p.id;
            return (
              <div key={p.id} onClick={() => setSelectedProductId(p.id)} className={`flex items-center justify-between p-6 rounded-[2.2rem] cursor-pointer transition-all duration-500 border-2 ${isSelected ? "border-blue-500/40 bg-blue-600/10 shadow-[0_0_30px_rgba(37,99,235,0.15)] scale-[1.02]" : "border-white/5 hover:bg-white/4"}`}>
                <div className="flex items-center gap-5">
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-colors duration-500 ${isSelected ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30" : "bg-white/5 text-gray-600"}`}>
                    <Package size={18} />
                  </div>
                  <div>
                    <p className={`text-sm font-black transition-colors ${isSelected ? "text-white" : "text-gray-400"}`}>{p.name}</p>
                    <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest mt-1">Ref: {p.id.slice(0, 8)}</p>
                  </div>
                </div>
                {isSelected && <Activity size={14} className="text-blue-400 animate-pulse" />}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex-1 card p-12 border-t-8 border-blue-500/50 bg-black/40 backdrop-blur-3xl h-fit min-h-[600px] shadow-2xl relative">
        {selectedProduct ? (
          <div className="space-y-10 animate-fade-in-up">
            <div className="flex items-center justify-between pb-8 border-b border-white/10 h-14">
              <div className="flex items-center gap-5">
                 <div className="w-14 h-14 bg-blue-600/10 rounded-3xl flex items-center justify-center border border-blue-500/20 text-blue-400 shadow-xl"><Package size={28} /></div>
                 <div>
                    <h4 className="text-xl font-black text-white uppercase tracking-tight">{selectedProduct.name}</h4>
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">Lifecycle Architecture & Simulation Inclusion</p>
                 </div>
              </div>
              <button onClick={() => removeProduct(selectedProduct.id)} className="btn-secondary px-8 py-3 !text-[11px] !rounded-full opacity-50 hover:opacity-100 transition-all border-red-500/20 text-red-500 hover:bg-red-500/10 flex items-center justify-center">
                <Trash size={16} className="mr-2" /> Delete Product
              </button>
            </div>

            <div className="p-8 bg-blue-600/5 rounded-[2.5rem] border border-blue-500/20 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                   <p className="text-[10px] text-blue-400 font-black uppercase tracking-widest">Active Horizon (Simulation Inclusion)</p>
                   <p className="text-[8px] text-gray-500 font-bold uppercase mt-1">Select the years when this product is manufactured and sold.</p>
                </div>
                <div className="flex items-center gap-2">
                   <div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div>
                   <span className="text-[9px] text-gray-400 font-black uppercase tracking-tighter">Active State</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-4">
                {yearsArray.map(y => {
                   const isActive = selectedProduct.activeYears?.includes(y) ?? true;
                   return (
                     <button key={y} onClick={() => toggleProductYear(selectedProduct.id, y)} className={`px-8 py-4 rounded-2xl text-xs font-black uppercase transition-all duration-500 border-2 ${isActive ? "bg-blue-600 text-white border-blue-400 shadow-lg shadow-blue-600/20" : "bg-white/5 text-gray-600 border-transparent hover:border-white/10"}`}>
                       Year {y.toString().padStart(2, '0')}
                     </button>
                   );
                })}
              </div>
            </div>
                <div className="grid grid-cols-2 gap-8">
                   <div className="space-y-2">
                      <label className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Display Identity</label>
                      <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-sm text-white focus:border-blue-500/50" value={selectedProduct.name} onChange={(e) => updateProduct(selectedProduct.id, { name: e.target.value })} />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Base Target (Y1)</label>
                      <div className="relative">
                         <input type="number" className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-sm text-white text-right font-bold pr-12 focus:border-blue-500/50" value={selectedProduct.yearlyTargetQty} onChange={(e) => updateProduct(selectedProduct.id, { yearlyTargetQty: parseInt(e.target.value) || 0 })} />
                         <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[9px] text-gray-600 font-black uppercase">Qty</span>
                      </div>
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Base MSRP ({currency.code})</label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[12px] font-black text-gray-700">{currency.symbol}</span>
                        <input type="number" className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-sm text-white text-right font-bold pl-10 focus:border-blue-500/50" value={Math.round(selectedProduct.msrp * currency.exchangeRate)} onChange={(e) => updateProduct(selectedProduct.id, { msrp: (parseInt(e.target.value) || 0) / currency.exchangeRate  })} />
                      </div>
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] text-amber-500/70 font-black uppercase tracking-widest flex items-center gap-1.5"><Zap size={10} /> Min Production Target</label>
                      <div className="relative">
                        <input type="number" className="w-full bg-white/5 border border-amber-500/20 rounded-2xl px-5 py-3 text-sm text-white text-right font-bold pr-12 focus:border-amber-500/50 shadow-[0_0_15px_rgba(245,158,11,0.05)]" value={selectedProduct.minProductionQty || 0} onChange={(e) => updateProduct(selectedProduct.id, { minProductionQty: parseInt(e.target.value) || 0 })} />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[9px] text-gray-600 font-black uppercase">MPQ</span>
                      </div>
                      <p className="text-[8px] text-gray-600 font-bold uppercase tracking-tight leading-relaxed">Minimum quantity required for fixed cost absorption efficiency.</p>
                   </div>
                </div>
             </div>
          ) : (
             <div className="py-32 text-center opacity-20"><Settings2 size={64} className="mx-auto mb-6" /><p className="text-[11px] font-black uppercase tracking-[0.2em]">Select from Active Portfolio</p></div>
          )}
       </div>
    </div>
  );

  const renderChannelAllocation = () => (
    <div className="flex flex-col h-full animate-fade-in">
      <YearSelector />
      <div className="flex gap-12 h-full items-start">
        <div className="w-[38%] space-y-6">
          <div className="flex items-center justify-between h-10 mb-2">
            <div>
              <h3 className="text-xs font-black text-white uppercase tracking-[0.3em]">Channel Allocation (Year {activeYear})</h3>
              <p className="text-[9px] text-gray-500 uppercase font-bold tracking-widest mt-1">Multi-channel volume distribution audit.</p>
            </div>
            <button onClick={() => activeYear > 1 && copyYearData(activeYear - 1, activeYear)} className="text-[9px] font-black uppercase text-gray-500 hover:text-blue-400 flex items-center gap-2 px-4 py-2 border border-white/10 rounded-2xl transition-all hover:bg-white/5">
              <Copy size={12} /> Sync Previous Year
            </button>
          </div>
          <div className="space-y-3">
            {products.map(p => {
              const isActive = p.activeYears?.includes(activeYear) ?? true;
              const plan = getPlan(p, activeYear);
              const mix = plan.channelMix || {};
              const totalMix = Object.values(mix).reduce((s, r) => s + r, 0) || (p.useGlobalChannels ? activeChannels.reduce((s, c) => s + c.mixRatio, 0) : 1);
              const yearlyQty = getYearlyQty(p, activeYear);
              const isSelected = selectedProductId === p.id;
              const belowMin = yearlyQty < (p.minProductionQty || 0);
              
              if (!isActive && !isSelected) return null;

              return (
                <div key={p.id} onClick={() => setSelectedProductId(p.id)} className={`flex items-center justify-between p-6 rounded-[2.2rem] cursor-pointer transition-all duration-500 border-2 ${isSelected ? "border-blue-500/40 bg-blue-600/10 shadow-[0_0_30px_rgba(37,99,235,0.15)] scale-[1.02]" : "border-white/5 hover:bg-white/4"} ${!isActive ? "opacity-30 grayscale" : ""}`}>
                  <div className="flex items-center gap-5">
                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-colors duration-500 ${isSelected ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30" : "bg-white/5 text-gray-600"}`}>
                      <Package size={18} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-3">
                        <p className={`text-sm font-black truncate transition-colors ${isSelected ? "text-white" : "text-gray-400"}`}>{p.name}</p>
                        {belowMin && isActive && <div className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-500 text-[8px] font-black uppercase tracking-tighter animate-pulse shadow-[0_0_10px_rgba(245,158,11,0.2)]">BELOW MPQ</div>}
                        {!isActive && <div className="px-2 py-0.5 rounded-full bg-gray-500/20 text-gray-400 text-[8px] font-black uppercase tracking-tighter">DISCONTINUED Y{activeYear}</div>}
                      </div>
                      <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest mt-1">Projected: {isActive ? formatNumber(yearlyQty, locale) : "0"} Units</p>
                    </div>
                  </div>
                  <div className={`px-4 py-1.5 rounded-full outline outline-1 text-[10px] font-black tracking-widest shadow-inner ${!isActive ? "outline-gray-500/10 text-gray-600" : (Math.abs(totalMix - 1) < 0.001 ? "outline-emerald-500/30 text-emerald-400 bg-emerald-500/5" : "outline-amber-500/30 text-amber-500 bg-amber-500/5")}`}>
                    {isActive ? (totalMix * 100).toFixed(0) + "%" : "Inactive"}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex-1 card p-12 border-t-8 border-blue-500/50 bg-black/40 backdrop-blur-3xl h-fit min-h-[600px] shadow-2xl relative">
          {selectedProduct ? (
            <div className="space-y-10 animate-fade-in-up">
              <div className="flex items-center justify-between pb-8 border-b border-white/10 h-14">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-blue-600/10 rounded-3xl flex items-center justify-center border border-blue-500/20 text-blue-400 shadow-xl"><Layers size={28} /></div>
                  <div>
                      <h4 className="text-xl font-black text-white uppercase tracking-tight">{selectedProduct.name}</h4>
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">Strategic Architecture • Year {activeYear}</p>
                  </div>
                </div>
                <button onClick={saveYearlyPlan} className="btn-premium px-12 py-4 !text-[13px] !rounded-full shadow-2xl shadow-blue-600/20">
                  <Save size={20} /> Save
                </button>
              </div>

              <div className="grid grid-cols-2 gap-8 items-end">
                <div className="space-y-3">
                  <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Allocation Protocol</p>
                  <div className="flex items-center gap-1.5 p-2 bg-white/5 rounded-[1.8rem] border border-white/10">
                    <button onClick={() => setAllocationMode("top-down")} className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-[1.5rem] text-[11px] font-black uppercase transition-all duration-500 ${allocationMode === "top-down" ? "bg-blue-600 text-white shadow-2xl" : "text-gray-500 hover:text-gray-300"}`}>
                      <Percent size={14} /> Top-Down
                    </button>
                    <button onClick={() => setAllocationMode("bottom-up")} className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-[1.5rem] text-[11px] font-black uppercase transition-all duration-500 ${allocationMode === "bottom-up" ? "bg-blue-600 text-white shadow-2xl" : "text-gray-500 hover:text-gray-300"}`}>
                      <Hash size={14} /> Bottom-Up
                    </button>
                  </div>
                </div>
                <div className={`space-y-3 transition-opacity ${allocationMode === "bottom-up" ? "opacity-30 pointer-events-none" : ""}`}>
                  <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest">System Yearly Target</p>
                  <div className="relative">
                    <input type="number" className="w-full bg-white/5 border border-white/10 rounded-3xl h-14 text-base font-black text-white pl-6 pr-16 focus:border-blue-500/50" value={Math.round(localTotalQty)} onChange={(e) => handleTotalQtyChange(parseInt(e.target.value) || 0)} />
                    <span className="absolute right-6 top-1/2 -translate-y-1/2 text-[10px] text-gray-700 font-black uppercase">Units</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-4 px-8 py-3 bg-white/3 rounded-full border border-white/5">
                  <span className="flex-1 text-[11px] font-black text-gray-600 uppercase tracking-widest">Market Channel</span>
                  <span className="w-36 text-center text-[11px] font-black text-gray-600 uppercase tracking-widest">Volume (Units)</span>
                  <span className="w-24 text-right text-[11px] font-black text-gray-600 uppercase tracking-widest">Share (%)</span>
                </div>
                <div className="space-y-2 pt-2">
                  {activeChannels.map(ch => (
                    <div key={ch.id} className="flex items-center gap-5 glass px-8 py-4 rounded-[2.5rem] border border-white/5 hover:border-blue-500/30 transition-all">
                      <div className="flex-1 overflow-hidden">
                        <label className="text-[13px] text-gray-200 font-black uppercase tracking-tight truncate">{ch.name}</label>
                      </div>
                      <div className={`w-36 transition-opacity ${allocationMode === "top-down" ? "opacity-40 pointer-events-none" : ""}`}>
                        <input type="number" className="w-full bg-white/4 border border-white/8 rounded-2xl px-4 py-2.5 text-sm text-white text-center font-black" value={localUnits[ch.id] || 0} onChange={(e) => handleUnitChange(ch.id, parseInt(e.target.value) || 0)} />
                      </div>
                      <div className={`w-24 transition-opacity ${allocationMode === "bottom-up" ? "opacity-30 pointer-events-none" : ""}`}>
                        <div className="relative">
                          <input type="number" className="w-full bg-white/4 border border-white/8 rounded-2xl px-3 py-2.5 text-sm text-white text-right font-black pr-8 focus:border-blue-500/50" value={Math.round((localMix[ch.id] || 0) * 100)} onChange={(e) => handleMixChange(ch.id, (parseInt(e.target.value) || 0) / 100)} />
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-gray-700 font-black">%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-10 border-t border-white/5">
                <div className="flex items-center justify-between mb-4 px-4 text-[12px] font-black uppercase tracking-widest">
                  <span className="text-gray-500">Global Strategy Logic Integrity</span>
                  <div className="flex items-center gap-8">
                    <span className="text-gray-600">{formatNumber(localTotalQty, locale)} Units Total</span>
                    <span className={`${Math.abs(Object.values(localMix).reduce((s, r) => s + r, 0) - 1) > 0.001 ? "text-amber-500" : "text-emerald-500"}`}>
                      {(Object.values(localMix).reduce((s, r) => s + r, 0) * 100).toFixed(0)}% Deployed
                    </span>
                  </div>
                </div>
                <div className="w-full bg-white/5 h-3.5 rounded-full overflow-hidden p-1 border border-white/5">
                  <div className={`h-full rounded-full transition-all duration-1000 shadow-[0_0_30px_rgba(37,99,235,0.3)] ${Math.abs(Object.values(localMix).reduce((s, r) => s + r, 0) - 1) > 0.001 ? "bg-amber-600" : "bg-emerald-600"}`} style={{ width: `${Math.min(100, (Object.values(localMix).reduce((s, r) => s + r, 0) || 0) * 100)}%` }} />
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-40 opacity-30"><Settings2 size={64} className="mb-8" /><p className="text-sm font-black uppercase tracking-[0.5em]">Simulation Protocol Active</p></div>
          )}
        </div>
      </div>
    </div>
  );

  const renderMonetizationStrategy = () => (
    <div className="flex flex-col h-full animate-fade-in">
      <YearSelector />
      <div className="flex gap-12 h-full items-start">
        <div className="w-[38%] space-y-6">
          <div className="flex items-center justify-between h-10 mb-2">
            <div>
              <h3 className="text-xs font-black text-white uppercase tracking-[0.3em]">Pricing Strategy (Year {activeYear})</h3>
              <p className="text-[9px] text-gray-500 uppercase font-bold tracking-widest mt-1">Supply-price override audits.</p>
            </div>
          </div>
          <div className="space-y-3">
            {products.map(p => {
              const isActive = p.activeYears?.includes(activeYear) ?? true;
              const plan = getPlan(p, activeYear);
              const isSelected = selectedProductId === p.id;
              const avgMSRP = activeChannels.length > 0 ? activeChannels.reduce((s, ch) => s + (plan.channelMSRP?.[ch.id] ?? p.msrp), 0) / activeChannels.length : p.msrp;
              
              if (!isActive && !isSelected) return null;

              return (
                <div key={p.id} onClick={() => setSelectedProductId(p.id)} className={`flex items-center justify-between p-6 rounded-[2.2rem] cursor-pointer transition-all duration-500 border-2 ${isSelected ? "border-purple-500/40 bg-purple-600/10 shadow-[0_0_30px_rgba(147,51,234,0.15)] scale-[1.02]" : "border-white/5 hover:bg-white/4"} ${!isActive ? "opacity-30 grey-scale" : ""}`}>
                  <div className="flex items-center gap-5">
                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-colors duration-500 ${isSelected ? "bg-purple-600 text-white shadow-lg shadow-purple-600/30" : "bg-white/5 text-gray-600"}`}>
                      <ShoppingCart size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className={`text-sm font-black truncate transition-colors ${isSelected ? "text-white" : "text-gray-400"}`}>{p.name}</p>
                      <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest mt-1">{isActive ? "Price Index: " + formatCurrency(avgMSRP, currency, locale) : "Discontinued"}</p>
                    </div>
                  </div>
                  <ChevronRight size={14} className={isSelected ? "text-purple-400" : "text-gray-700"} />
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex-1 card p-12 border-t-8 border-purple-500/50 bg-black/40 backdrop-blur-3xl h-fit min-h-[600px] shadow-2xl relative">
          {selectedProduct ? (
            <div className="space-y-10 animate-fade-in-up">
              <div className="flex items-center justify-between pb-8 border-b border-white/10 h-14">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-purple-600/10 rounded-3xl flex items-center justify-center border border-purple-500/20 text-purple-400 shadow-xl"><Banknote size={28} /></div>
                  <div>
                      <h4 className="text-xl font-black text-white uppercase tracking-tight">{selectedProduct.name}</h4>
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">Revenue Optimization Architecture • Year {activeYear}</p>
                  </div>
                </div>
                <button onClick={saveYearlyPlan} className="btn-premium px-12 py-4 !text-[13px] !rounded-full shadow-2xl shadow-purple-600/20 bg-purple-600 hover:bg-purple-500">
                  <CheckCircle2 size={20} className="mr-2" /> Commit Pricing
                </button>
              </div>
              <div className="space-y-4">
                {activeChannels.map(ch => {
                  const plan = getPlan(selectedProduct, activeYear);
                  const currentPrice = plan.channelMSRP?.[ch.id] ?? selectedProduct.msrp;
                  return (
                      <div key={ch.id} className="space-y-3 glass p-6 rounded-[2rem] border border-white/5 hover:border-purple-500/30 transition-all">
                        <div className="flex justify-between items-center px-2"><label className="text-[11px] text-gray-400 font-black uppercase tracking-widest">{ch.name}</label></div>
                        <div className="relative">
                          <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-700 text-[14px] font-black">{currency.symbol}</span>
                          <input type="number" className="w-full bg-white/5 border border-white/10 rounded-2xl h-14 text-lg font-black text-white pl-12 pr-6 focus:border-purple-500/50 font-inter" value={Math.round(currentPrice * currency.exchangeRate)} onChange={(e) => saveMSRPChange(ch.id, (parseInt(e.target.value) || 0) / currency.exchangeRate)} />
                        </div>
                      </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="text-center py-40 opacity-20"><ShoppingCart size={64} className="mx-auto mb-8" /><p className="text-xs font-black uppercase tracking-[0.4em]">Channel Audit Not Selected</p></div>
          )}
        </div>
      </div>
    </div>
  );

  const renderIntelligenceMatrix = () => (
    <IntelligenceMatrix 
      state={state} 
      activeYear={activeYear} 
      onYearChange={setActiveYear} 
      yearsArray={yearsArray}
    />
  );

  return (
    <div className="p-16 max-w-[1800px] mx-auto h-full overflow-auto no-scrollbar">
      {activeSubTab === "lifecycle" && renderProductLifecycle()}
      {activeSubTab === "channels" && renderChannelAllocation()}
      {activeSubTab === "pricing" && renderMonetizationStrategy()}
      {activeSubTab === "portfolio" && renderIntelligenceMatrix()}
    </div>
  );
}
