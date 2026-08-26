"use client";
import React, { useState, useCallback, useMemo, useEffect } from "react";
import { 
  PlusCircle, Trash2, Package, TrendingUp, Globe, 
  ShoppingCart, LayoutGrid, BarChart3, Settings2, 
  AlertCircle, CheckCircle2, ChevronRight, Copy, Save,
  ArrowRightLeft, Layers, Percent, Hash, Plus, X,
  Activity, Zap, Banknote, Trash, Info, ShieldAlert,
  Settings, Building2, AlignLeft, Calendar, ShieldCheck, Thermometer, Target, Clock, Wallet, Calculator,
  ChevronUp, ChevronDown
} from "lucide-react";
import { SimulationState, ProductInfo, ChannelConfig, MultiYearPlan, MonthlyData } from "@/lib/types";
import { formatNumber, formatCurrency, formatCurrencyShort } from "@/lib/i18n/currency";
import { getYearlyQty, getChannelMonthlyQty, getChannelMSRP, getChannelSupplyPrice, calculateAnnualUnitCost } from "@/lib/simulation";
import { useI18n } from "@/lib/i18n/I18nContext";
import NumericalInput from "@/components/common/NumericalInput";
import { moveItemInArray } from "@/lib/utils/array";
import EducationalTooltip from "@/components/common/EducationalTooltip";

import IntelligenceMatrix from "./IntelligenceMatrix";

interface Props { 
  state: SimulationState; 
  onStateChange: (s: SimulationState) => void; 
  subTab?: SubTab;
  results: MonthlyData[];
}

type SubTab = "lifecycle" | "policy" | "channels" | "pricing" | "portfolio";
type AllocationMode = "top-down" | "bottom-up";

export default function SalesPlanTab({ state, onStateChange, subTab, results }: Props) {
  const { currency, locale: stateLocale, products, config } = state;
  const { t, locale } = useI18n();
  const [activeSubTab, setActiveSubTab] = useState<SubTab>(subTab || "lifecycle");
  const [activeYear, setActiveYear] = useState<number>(1);
  const [selectedMatrixYears, setSelectedMatrixYears] = useState<number[]>([1]);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(products[0]?.id || null);
  const [allocationMode, setAllocationMode] = useState<AllocationMode>("top-down");
  const [showValidationAlert, setShowValidationAlert] = useState(false);

  useEffect(() => {
    if (subTab) setActiveSubTab(subTab);
  }, [subTab]);

  const [localTotalQty, setLocalTotalQty] = useState<number>(0);
  const [localMix, setLocalMix] = useState<Record<string, number>>({});
  const [localUnits, setLocalUnits] = useState<Record<string, number>>({});

  const activeChannels = useMemo(() => config.channels.filter(c => c.enabled), [config.channels]);
  const selectedProduct = useMemo(() => products.find(p => p.id === selectedProductId), [products, selectedProductId]);

  const updateProduct = useCallback((id: string, patch: Partial<ProductInfo>) => {
    onStateChange({ ...state, products: products.map(p => p.id === id ? { ...p, ...patch } : p) });
  }, [state, products, onStateChange]);

  const getPlan = (p: ProductInfo, year: number) => p.multiYearPlan?.[year] || { channelMix: {}, channelMSRP: {} };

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
          {t("view_year")} 0{yr}
        </button>
      ))}
    </div>
  );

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
        fixedBOM: [],
        variableBOM: [],
        multiYearPlan: {
           1: { channelMix: {}, channelMSRP: {} }
        },
        launchYear: 1,
        launchMonth: 1,
        discontinueYear: config.simulationPeriodYears || 5,
        discontinueMonth: 12
     };
     onStateChange({ ...state, products: [...products, newProduct] });
     setSelectedProductId(newId);
  };

  const removeProduct = (id: string) => {
     onStateChange({ ...state, products: products.filter(p => p.id !== id) });
     if (selectedProductId === id) setSelectedProductId(products[0]?.id || null);
  };

  const moveProduct = (index: number, direction: 'up' | 'down') => {
    const nextProducts = moveItemInArray(products, index, direction);
    onStateChange({ ...state, products: nextProducts });
  };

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

  useEffect(() => {
    if (!selectedProduct) return;
    
    const currentSum = Object.values(localMix).reduce((s, r) => s + r, 0);
    const isValid = Math.abs(currentSum - 1) <= 0.001;
    
    if (isValid) {
      const plan = getPlan(selectedProduct, activeYear);
      const isDifferent = JSON.stringify(plan.channelMix) !== JSON.stringify(localMix);
      
      if (isDifferent) {
        const multiYearPlan = { ...(selectedProduct.multiYearPlan || {}) };
        const currentYearData = multiYearPlan[activeYear] || { channelMix: {}, channelMSRP: {}, channelPriceRatio: {} };
        multiYearPlan[activeYear] = { ...currentYearData, channelMix: localMix };
        updateProduct(selectedProduct.id, { multiYearPlan });
      }
    }
  }, [localMix, selectedProduct, activeYear, updateProduct]);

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

    if (activeYear === 1 && selectedProduct) {
      updateProduct(selectedProduct.id, { yearlyTargetQty: validTotal });
    }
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

  const updateLifecycle = (productId: string, patch: { launchYear?: number, discontinueYear?: number, launchMonth?: number, discontinueMonth?: number }) => {
    updateProduct(productId, patch);
  };

  const saveMultiplierChange = (newMult: number) => {
    if (!selectedProduct) return;
    const multiYearPlan = { ...(selectedProduct.multiYearPlan || {}) };
    const currentYearPlan = multiYearPlan[activeYear] || { channelMix: {}, channelMSRP: {}, channelPriceRatio: {}, channelAdjustment: {} };
    multiYearPlan[activeYear] = { ...currentYearPlan, targetMultiplierOverride: newMult };
    updateProduct(selectedProduct.id, { multiYearPlan });
  };

  const saveAdjustmentChange = (channelId: string, newVal: number) => {
    if (!selectedProduct) return;
    const multiYearPlan = { ...(selectedProduct.multiYearPlan || {}) };
    const currentYearPlan = multiYearPlan[activeYear] || { channelMix: {} };
    const channelSupplyAdjustment = { ...(currentYearPlan.channelSupplyAdjustment || {}), [channelId]: newVal };
    multiYearPlan[activeYear] = { ...currentYearPlan, channelSupplyAdjustment };
    updateProduct(selectedProduct.id, { multiYearPlan });
  };

  const saveAdjustmentModeChange = (channelId: string, mode: 'percent' | 'absolute') => {
    if (!selectedProduct) return;
    const multiYearPlan = { ...(selectedProduct.multiYearPlan || {}) };
    const currentYearPlan = multiYearPlan[activeYear] || { channelMix: {} };
    const channelSupplyAdjustmentMode = { ...(currentYearPlan.channelSupplyAdjustmentMode || {}), [channelId]: mode };
    multiYearPlan[activeYear] = { ...currentYearPlan, channelSupplyAdjustmentMode };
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

  const updateGlobalConfig = useCallback((patch: Partial<typeof config>) => {
    onStateChange({ ...state, config: { ...config, ...patch } });
  }, [state, onStateChange, config]);

  const updateGlobalChannel = (id: string, patch: Partial<ChannelConfig>) => {
    const channels = config.channels.map(ch => ch.id === id ? { ...ch, ...patch } : ch);
    updateGlobalConfig({ channels });
  };

  const addGlobalChannel = () => {
    const newId = `ch-${Date.now()}`;
    const newChannel: ChannelConfig = {
      id: newId,
      name: "New Channel",
      supplyRate: 0.5,
      commissionRate: 0.1,
      mixRatio: 0,
      enabled: true
    };
    updateGlobalConfig({ channels: [...config.channels, newChannel] });
  };

  const moveGlobalChannel = (index: number, direction: 'up' | 'down') => {
    const nextChannels = moveItemInArray(config.channels, index, direction);
    updateGlobalConfig({ channels: nextChannels });
  };

  const deleteGlobalChannel = (id: string) => {
    const newChannels = config.channels.filter(ch => ch.id !== id);
    const updatedProducts = products.map(p => {
      const newPlan = { ...(p.multiYearPlan || {}) };
      Object.keys(newPlan).forEach(yStr => {
        const y = parseInt(yStr);
        const yearPlan = { ...newPlan[y] };
        if (yearPlan.channelMix && yearPlan.channelMix[id] !== undefined) {
          const { [id]: removedRatio, ...remainingMix } = yearPlan.channelMix;
          const remainingSum = Object.values(remainingMix).reduce((s, r) => s + r, 0);
          const normalizedMix: Record<string, number> = {};
          if (remainingSum > 0) {
            Object.entries(remainingMix).forEach(([cid, ratio]) => {
              normalizedMix[cid] = ratio / remainingSum;
            });
          }
          newPlan[y] = { ...yearPlan, channelMix: normalizedMix };
        }
      });
      return { ...p, multiYearPlan: newPlan };
    });

    onStateChange({ 
      ...state, 
      config: { ...config, channels: newChannels },
      products: updatedProducts 
    });
  };

  const renderProductLifecycle = () => (
    <div className="flex h-full animate-fade-in items-start gap-6">
      <div className="w-96 shrink-0 space-y-5">
        <div className="flex items-center justify-between mb-2">
            <div>
               <h3 className="text-xs font-black text-white uppercase tracking-[0.3em]">{t("sales_strategic_architecture")}</h3>
               <p className="text-[9px] text-gray-500 uppercase font-bold tracking-widest mt-1">{t("sales_lifecycle_desc")}</p>
            </div>
            <button onClick={addProduct} className="btn-premium !px-6 !py-2.5">
               <Plus size={14} /> {t("sales_add_btn")}
            </button>
        </div>
        <div className="space-y-3">
          {products.map(p => {
            const isSelected = selectedProductId === p.id;
            return (
              <div key={p.id} onClick={() => setSelectedProductId(p.id)} className={`flex items-center justify-between p-6 rounded-3xl cursor-pointer transition-all duration-500 border-2 ${isSelected ? "border-primary/40 bg-primary/10 shadow-[0_0_30px_hsla(var(--primary-h),var(--primary-s),var(--primary-l),0.15)] scale-[1.02]" : "border-white/5 hover:bg-white/4"}`}>
                <div className="flex items-center gap-5">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-500 ${isSelected ? "bg-primary text-white shadow-lg shadow-primary/30" : "bg-white/5 text-gray-600"}`}>
                    <Package size={18} />
                  </div>
                  <div>
                    <p className={`text-sm font-black transition-colors ${isSelected ? "text-white" : "text-gray-400"}`}>{p.name}</p>
                    <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest mt-1">Ref: {p.id.slice(0, 8)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                   <div className="flex flex-col gap-0.5 opacity-0 group-hover:opacity-100 transition-all">
                      <button 
                        onClick={(e) => { e.stopPropagation(); moveProduct(products.findIndex(x => x.id === p.id), 'up'); }}
                        disabled={products.findIndex(x => x.id === p.id) === 0}
                        className="p-1 text-gray-700 hover:text-blue-400 disabled:opacity-30 disabled:hover:text-gray-700"
                      >
                         <ChevronUp size={12} />
                      </button>
                      <button 
                        onClick={(e) => { e.stopPropagation(); moveProduct(products.findIndex(x => x.id === p.id), 'down'); }}
                        disabled={products.findIndex(x => x.id === p.id) === products.length - 1}
                        className="p-1 text-gray-700 hover:text-blue-400 disabled:opacity-30 disabled:hover:text-gray-700"
                      >
                         <ChevronDown size={12} />
                      </button>
                   </div>
                   {isSelected && <Activity size={14} className="text-blue-400 animate-pulse" />}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex-1 card p-7 border-t-8 border-primary/50 bg-surface/40 backdrop-blur-3xl h-fit min-h-[600px] shadow-2xl relative">
        {selectedProduct ? (
          <div className="space-y-6 animate-fade-in-up">
            <div className="flex items-center justify-between pb-6 border-b border-white/5 min-h-16">
              <div className="flex items-center gap-5">
                 <div className="w-14 h-14 bg-primary/10 rounded-3xl flex items-center justify-center border border-primary/20 text-primary shadow-xl"><Package size={28} /></div>
                 <div>
                    <h4 className="text-xl font-black text-white uppercase tracking-tight">{selectedProduct.name}</h4>
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">{t("sales_lifecycle")}</p>
                 </div>
              </div>
              <button onClick={() => removeProduct(selectedProduct.id)} className="px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all border border-danger/20 text-danger hover:bg-danger/10 flex items-center justify-center">
                <Trash size={16} className="mr-2" /> {t("btn_delete_product")}
              </button>
            </div>

            <div className="p-8 bg-primary/5 rounded-3xl border border-primary/20 space-y-8">
              <div>
                 <p className="text-[10px] text-blue-400 font-black uppercase tracking-widest">{t("sales_lifecycle")}</p>
                 <p className="text-[8px] text-gray-500 font-bold uppercase mt-1">{t("sales_lifecycle_desc")}</p>
              </div>

              {/* Year sliders */}
              <div className="grid grid-cols-2 gap-10">
                <div className="space-y-3">
                  <div className="flex justify-between items-center px-1">
                    <label className="text-[10px] text-gray-500 font-black uppercase tracking-widest">{t("sales_launch")}</label>
                    <span className="text-xs font-black text-blue-400">Y{selectedProduct.launchYear}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max={config.simulationPeriodYears}
                    step="1"
                    className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    value={selectedProduct.launchYear}
                    onChange={(e) => {
                      const val = parseInt(e.target.value);
                      updateLifecycle(selectedProduct.id, {
                        launchYear: val,
                        discontinueYear: Math.max(val, selectedProduct.discontinueYear)
                      });
                    }}
                  />
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center px-1">
                    <label className="text-[10px] text-gray-500 font-black uppercase tracking-widest">{t("sales_discontinue")}</label>
                    <span className="text-xs font-black text-blue-400">Y{selectedProduct.discontinueYear}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max={config.simulationPeriodYears}
                    step="1"
                    className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    value={selectedProduct.discontinueYear}
                    onChange={(e) => {
                      const val = parseInt(e.target.value);
                      updateLifecycle(selectedProduct.id, {
                        discontinueYear: val,
                        launchYear: Math.min(val, selectedProduct.launchYear)
                      });
                    }}
                  />
                </div>
              </div>

              {/* Month dropdowns */}
              <div className="grid grid-cols-2 gap-10">
                <div className="space-y-3">
                  <div className="flex justify-between items-center px-1">
                    <label className="text-[10px] text-gray-500 font-black uppercase tracking-widest">{t("sales_launch_month")}</label>
                    <span className="text-xs font-black text-blue-400">M{selectedProduct.launchMonth ?? 1}</span>
                  </div>
                  <select
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:border-blue-500/50 appearance-none cursor-pointer"
                    value={selectedProduct.launchMonth ?? 1}
                    onChange={(e) => {
                      const val = parseInt(e.target.value);
                      const sameYear = selectedProduct.launchYear === selectedProduct.discontinueYear;
                      updateLifecycle(selectedProduct.id, {
                        launchMonth: val,
                        discontinueMonth: sameYear ? Math.max(val, selectedProduct.discontinueMonth ?? 12) : (selectedProduct.discontinueMonth ?? 12)
                      });
                    }}
                  >
                    {Array.from({ length: 12 }, (_, i) => i + 1).map(m => (
                      <option key={m} value={m} className="bg-gray-900">{m}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center px-1">
                    <label className="text-[10px] text-gray-500 font-black uppercase tracking-widest">{t("sales_discontinue_month")}</label>
                    <span className="text-xs font-black text-blue-400">M{selectedProduct.discontinueMonth ?? 12}</span>
                  </div>
                  <select
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:border-blue-500/50 appearance-none cursor-pointer"
                    value={selectedProduct.discontinueMonth ?? 12}
                    onChange={(e) => {
                      const val = parseInt(e.target.value);
                      const sameYear = selectedProduct.launchYear === selectedProduct.discontinueYear;
                      updateLifecycle(selectedProduct.id, {
                        discontinueMonth: val,
                        launchMonth: sameYear ? Math.min(val, selectedProduct.launchMonth ?? 1) : (selectedProduct.launchMonth ?? 1)
                      });
                    }}
                  >
                    {Array.from({ length: 12 }, (_, i) => i + 1).map(m => (
                      <option key={m} value={m} className="bg-gray-900">{m}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Monthly granularity visual bar */}
              <div className="space-y-2 pt-1">
                <div className="flex items-end gap-0.5">
                  {yearsArray.map(y => {
                    const launchYear = selectedProduct.launchYear;
                    const discYear = selectedProduct.discontinueYear;
                    const launchMo = selectedProduct.launchMonth ?? 1;
                    const discMo = selectedProduct.discontinueMonth ?? 12;
                    return Array.from({ length: 12 }, (_, mi) => {
                      const m = mi + 1;
                      const afterLaunch = y > launchYear || (y === launchYear && m >= launchMo);
                      const beforeEol = y < discYear || (y === discYear && m <= discMo);
                      const isActive = afterLaunch && beforeEol;
                      return (
                        <div
                          key={`${y}-${m}`}
                          className={`flex-1 h-3 rounded-sm transition-all duration-300 ${isActive ? "bg-blue-500 shadow-[0_0_6px_rgba(59,130,246,0.4)]" : "bg-white/5"}`}
                        />
                      );
                    });
                  })}
                </div>
                <div className="flex items-center">
                  {yearsArray.map(y => (
                    <div key={y} className="flex-1 text-center text-[8px] text-gray-600 font-bold">Y{y}</div>
                  ))}
                </div>
              </div>
            </div>

            {/* Product identity & volume */}
            <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-[10px] text-gray-500 font-black uppercase tracking-widest">{t("sales_display_identity")}</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-sm text-white focus:border-blue-500/50" value={selectedProduct.name} onChange={(e) => updateProduct(selectedProduct.id, { name: e.target.value })} />
               </div>
                <div className="space-y-4">
                  <label className="text-[10px] text-gray-500 font-black uppercase tracking-widest">{t("sales_target_qty")}</label>
                  <div className="grid grid-cols-5 gap-3 items-center">
                    <div className="col-span-3">
                      <NumericalInput
                        value={selectedProduct.yearlyTargetQty}
                        locale={locale}
                        onChange={(val) => updateProduct(selectedProduct.id, { yearlyTargetQty: val })}
                        suffix={t("qty_unit")}
                        icon={<TrendingUp size={16} />}
                      />
                    </div>
                    <div className="col-span-2 space-y-1">
                      <p className="text-[8px] text-gray-600 font-bold uppercase tracking-tighter">{t("view_annual")} {t("fin_yoy")}</p>
                      <NumericalInput
                        value={(selectedProduct.volumeGrowth?.annualGrowthRate || 0) * 100}
                        locale={locale}
                        onChange={(val) => updateProduct(selectedProduct.id, {
                          volumeGrowth: { ...selectedProduct.volumeGrowth, annualGrowthRate: val / 100 }
                        })}
                        suffix="%"
                        className="!py-2 !text-[11px]"
                        warningThreshold={100}
                        warningMessage={t("warning_high_ratio")}
                      />
                    </div>
                  </div>
                </div>
            </div>

            {/* Price growth & capacity */}
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="text-[10px] text-gray-500 font-black uppercase tracking-widest">{t("sales_annual_price_growth")}</label>
                <NumericalInput
                  value={(selectedProduct.annualPriceGrowthRate ?? 0) * 100}
                  locale={locale}
                  onChange={(val) => updateProduct(selectedProduct.id, { annualPriceGrowthRate: val / 100 })}
                  suffix="%"
                  icon={<TrendingUp size={16} />}
                  warningThreshold={50}
                  warningMessage={t("warning_high_ratio")}
                />
              </div>
              <div className="space-y-4">
                <label className="text-[10px] text-gray-500 font-black uppercase tracking-widest">{t("sales_max_capacity")}</label>
                <div className="relative">
                  <NumericalInput
                    value={selectedProduct.maxCapacity ?? 0}
                    locale={locale}
                    onChange={(val) => updateProduct(selectedProduct.id, { maxCapacity: val > 0 ? val : undefined })}
                    suffix={t("qty_unit")}
                    icon={<Package size={16} />}
                  />
                  {!selectedProduct.maxCapacity && (
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[9px] text-gray-600 font-bold uppercase pointer-events-none">{t("sales_max_capacity_unlimited")}</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="py-32 text-center opacity-20"><Settings2 size={64} className="mx-auto mb-6" /><p className="text-[11px] font-black uppercase tracking-[0.2em]">{t("sales_portfolio_selection_tip")}</p></div>
        )}
       </div>
    </div>
  );

  const renderSalesChannelPolicy = () => (
    <div className="space-y-8 animate-fade-in-up pb-32">
        <div className="flex items-center justify-between">
          <div>
             <h3 className="text-xl font-black text-white uppercase tracking-[0.2em] text-gradient">{t("sales_channel_policy_title")}</h3>
             <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mt-1.5">{t("sales_channel_policy_desc")}</p>
          </div>
          <button 
            onClick={addGlobalChannel}
            className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-full text-[11px] font-black uppercase tracking-widest flex items-center gap-3 transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-blue-600/30"
          >
            <PlusCircle size={18} /> {t("sales_add_master_channel")}
          </button>
       </div>

        <div className="grid grid-cols-12 gap-6 px-10 text-[10px] font-black text-gray-600 uppercase tracking-widest">
          <div className="col-span-4 flex items-center gap-1">
            {t("sales_channel_identity")}
            <EducationalTooltip termKey="channel_mix" icon="info" />
          </div>
          <div className="col-span-1 text-center">{t("sales_status")}</div>
          <div className="col-span-3 flex items-center gap-1">
            {t("sales_supply_rate_strategy")}
            <EducationalTooltip termKey="supply_rate" icon="info" />
          </div>
          <div className="col-span-3 flex items-center gap-1">
            {t("sales_commission_policy")}
            <EducationalTooltip termKey="commission" icon="info" />
          </div>
          <div className="col-span-1 text-right">{t("sales_actions")}</div>
       </div>

       <div className="space-y-3">
          {config.channels.map(ch => (
             <div key={ch.id} className={`grid grid-cols-12 gap-6 items-center glass px-10 py-6 rounded-3xl border transition-all duration-500 group ${ch.enabled ? "border-white/5 hover:border-blue-500/30 hover:bg-white/6" : "opacity-40 grayscale border-white/5"}`}>
                <div className="col-span-4 flex items-center gap-5">
                   <div className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-all duration-500 ${ch.enabled ? "bg-blue-600/10 border-blue-500/20 text-blue-400 group-hover:scale-110" : "bg-white/5 border-white/10 text-gray-600"}`}>
                      <Globe size={20} />
                   </div>
                   <div className="flex-1 min-w-0">
                      <input 
                         className="bg-transparent border-none text-base font-black text-white focus:outline-none w-full"
                         value={ch.name}
                         onChange={(e) => updateGlobalChannel(ch.id, { name: e.target.value })}
                      />
                      <p className="text-[9px] text-gray-600 font-bold uppercase tracking-tighter mt-1 font-mono">ID: {ch.id}</p>
                   </div>
                </div>

                <div className="col-span-1 flex justify-center">
                   <button 
                     onClick={() => updateGlobalChannel(ch.id, { enabled: !ch.enabled })}
                     className={`w-10 h-5 rounded-full relative transition-all duration-500 ${ch.enabled ? "bg-blue-600 shadow-lg shadow-blue-600/20" : "bg-white/10"}`}
                   >
                     <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-all duration-500 ${ch.enabled ? "right-1" : "left-1"}`} />
                   </button>
                </div>

                <div className="col-span-3 space-y-3">
                   <div className="flex items-center gap-4">
                      <div className="flex-1">
                         <NumericalInput 
                            value={ch.supplyRate * 100} 
                            locale={locale} 
                            onChange={v => updateGlobalChannel(ch.id, { supplyRate: v / 100 })}
                            suffix="%"
                            className="!py-2.5 !text-sm"
                            warningThreshold={100}
                         />
                      </div>
                      <div className="w-16 h-1.5 bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/5 shrink-0">
                         <div className="h-full bg-blue-500/40 rounded-full transition-all duration-1000" style={{ width: `${ch.supplyRate * 100}%` }} />
                      </div>
                   </div>
                   <p className="text-[8px] text-gray-600 font-bold uppercase tracking-tighter italic">{t("sales_yield_per_unit")}</p>
                </div>

                <div className="col-span-3 space-y-3">
                   <NumericalInput 
                      value={ch.commissionRate * 100} 
                      locale={locale} 
                      onChange={v => updateGlobalChannel(ch.id, { commissionRate: v / 100 })}
                      suffix="%"
                      className="!py-2.5 !text-sm"
                      warningThreshold={80}
                   />
                   <p className="text-[8px] text-gray-600 font-bold uppercase tracking-tighter italic">{t("sales_commission_policy_desc")}</p>
                </div>

                <div className="col-span-1 flex justify-end items-center gap-2">
                    <div className="flex flex-col gap-0.5 opacity-0 group-hover:opacity-100 transition-all">
                       <button 
                         onClick={() => moveGlobalChannel(config.channels.findIndex(x => x.id === ch.id), 'up')}
                         disabled={config.channels.findIndex(x => x.id === ch.id) === 0}
                         className="p-1 text-gray-700 hover:text-blue-400 disabled:opacity-30 disabled:hover:text-gray-700"
                       >
                          <ChevronUp size={12} />
                       </button>
                       <button 
                         onClick={() => moveGlobalChannel(config.channels.findIndex(x => x.id === ch.id), 'down')}
                         disabled={config.channels.findIndex(x => x.id === ch.id) === config.channels.length - 1}
                         className="p-1 text-gray-700 hover:text-blue-400 disabled:opacity-30 disabled:hover:text-gray-700"
                       >
                          <ChevronDown size={12} />
                       </button>
                    </div>
                    <button onClick={() => deleteGlobalChannel(ch.id)} className="p-3 text-gray-600 hover:text-red-500 hover:bg-red-500/10 rounded-2xl transition-all opacity-0 group-hover:opacity-100">
                       <Trash2 size={16} />
                    </button>
                 </div>
             </div>
          ))}
       </div>

       <div className="glass p-8 rounded-3xl border border-white/5 bg-blue-600/3 flex items-start gap-6">
          <div className="w-12 h-12 bg-blue-600/10 rounded-xl flex items-center justify-center border border-blue-500/20 text-blue-400 shrink-0">
             <Info size={24} />
          </div>
          <div className="space-y-4 text-[11px] text-gray-500 uppercase font-medium leading-relaxed tracking-widest">
            <p className="border-b border-white/5 pb-3">{t("sales_supply_rate_info")}</p>
            <p>{t("sales_commission_info")}</p>
          </div>
       </div>
    </div>
  );

  const renderChannelAllocation = () => (
    <div className="flex flex-col h-full animate-fade-in space-y-6 pb-32">
      <YearSelector />
      <div className="flex gap-6 h-full items-start">
        <div className="w-96 shrink-0 space-y-5">
          <div className="flex items-center justify-between mb-2">
            <div>
             <h3 className="text-xl font-black text-white uppercase tracking-[0.2em] text-gradient">{t("sales_channel_allocation_title")}</h3>
             <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mt-1.5">{t("sales_channel_allocation_desc")}</p>
          </div>
            <button onClick={() => activeYear > 1 && copyYearData(activeYear - 1, activeYear)} className="text-[9px] font-black uppercase text-gray-500 hover:text-blue-400 flex items-center gap-2 px-4 py-2 border border-white/10 rounded-2xl transition-all hover:bg-white/5">
              <Copy size={12} /> {t("sales_sync_prev_year")}
            </button>
          </div>
          <div className="space-y-3">
            {products.map(p => {
              const isActive = activeYear >= p.launchYear && activeYear <= p.discontinueYear;
              const plan = getPlan(p, activeYear);
              const mix = plan.channelMix || {};
              const totalMix = Object.values(mix).reduce((s, r) => s + r, 0) || (p.useGlobalChannels ? activeChannels.reduce((s, c) => s + c.mixRatio, 0) : 1);
              const yearlyQty = getYearlyQty(p, activeYear);
              const isSelected = selectedProductId === p.id;
              
              if (!isActive && !isSelected) return null;

              return (
                <div key={p.id} onClick={() => setSelectedProductId(p.id)} className={`flex items-center justify-between p-6 rounded-3xl cursor-pointer transition-all duration-500 border-2 ${isSelected ? "border-primary/40 bg-primary/10 shadow-[0_0_30px_hsla(var(--primary-h),var(--primary-s),var(--primary-l),0.15)] scale-[1.02]" : "border-white/5 hover:bg-white/4"} ${!isActive ? "opacity-30 grayscale" : ""}`}>
                  <div className="flex items-center gap-5">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-500 ${isSelected ? "bg-primary text-white shadow-lg shadow-primary/30" : "bg-white/5 text-gray-600"}`}>
                      <Package size={18} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-3">
                        <p className={`text-sm font-black truncate transition-colors ${isSelected ? "text-white" : "text-gray-400"}`}>{p.name}</p>
                        {!isActive && <div className="px-2 py-0.5 rounded-full bg-gray-500/20 text-gray-400 text-[8px] font-black uppercase tracking-tighter">{t("view_discontinued")} Y{activeYear}</div>}
                      </div>
                      <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest mt-1">{t("view_projected")}: {isActive ? formatNumber(yearlyQty, locale) : "0"} {t("qty_unit")}</p>
                    </div>
                  </div>
                  <div className={`px-4 py-1.5 rounded-full outline outline-1 text-[10px] font-black tracking-widest shadow-inner ${!isActive ? "outline-gray-500/10 text-gray-600" : (Math.abs(totalMix - 1) < 0.001 ? "outline-emerald-500/30 text-emerald-400 bg-emerald-500/5" : "outline-amber-500/30 text-amber-500 bg-amber-500/5")}`}>
                    {isActive ? (totalMix * 100).toFixed(0) + "%" : t("view_inactive")}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex-1 card p-7 border-t-8 border-primary/50 bg-surface/40 backdrop-blur-3xl h-fit min-h-[600px] shadow-2xl relative">
          {selectedProduct ? (
            <div className="space-y-10 animate-fade-in-up">
              <div className="flex items-center justify-between pb-6 border-b border-white/5 min-h-16">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-primary/10 rounded-3xl flex items-center justify-center border border-primary/20 text-primary shadow-xl"><Layers size={28} /></div>
                  <div>
                      <h4 className="text-xl font-black text-white uppercase tracking-tight">{selectedProduct.name}</h4>
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">{t("sales_strategic_architecture")} • {t("view_annual")} {activeYear}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8 items-end">
                <div className="space-y-3">
                  <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest">{t("sales_allocation_protocol")}</p>
                  <div className="flex items-center gap-1.5 p-2 bg-white/5 rounded-3xl border border-white/10">
                    <button onClick={() => setAllocationMode("top-down")} className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl text-[11px] font-black uppercase transition-all duration-500 ${allocationMode === "top-down" ? "bg-primary text-white shadow-2xl" : "text-gray-500 hover:text-gray-300"}`}>
                      <Percent size={14} /> Top-Down
                    </button>
                    <button onClick={() => setAllocationMode("bottom-up")} className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl text-[11px] font-black uppercase transition-all duration-500 ${allocationMode === "bottom-up" ? "bg-primary text-white shadow-2xl" : "text-gray-500 hover:text-gray-300"}`}>
                      <Hash size={14} /> Bottom-Up
                    </button>
                  </div>
                </div>
                <div className={`space-y-3 transition-opacity ${allocationMode === "bottom-up" ? "opacity-30 pointer-events-none" : ""}`}>
                  <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest">{t("sales_target_qty")}</p>
                  <NumericalInput
                    value={Math.round(localTotalQty)}
                    locale={locale}
                    onChange={(val) => handleTotalQtyChange(val)}
                    suffix={t("qty_unit")}
                  />
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="grid grid-cols-12 gap-6 px-10 py-3 bg-white/3 rounded-full border border-white/5">
                  <span className="col-span-5 text-[11px] font-black text-gray-600 uppercase tracking-widest">{t("sales_market_channel")}</span>
                  <span className="col-span-4 text-center text-[11px] font-black text-gray-600 uppercase tracking-widest">{t("qty_unit")}</span>
                  <span className="col-span-3 text-right text-[11px] font-black text-gray-600 uppercase tracking-widest">{t("sales_share")}</span>
                </div>
                <div className="space-y-2 pt-2">
                  {activeChannels.map(ch => (
                    <div key={ch.id} className="grid grid-cols-12 gap-6 items-center glass px-10 py-4 rounded-3xl border border-white/5 hover:border-blue-500/30 transition-all">
                      <div className="col-span-5 overflow-hidden">
                        <label className="text-[13px] text-gray-200 font-black uppercase tracking-tight truncate">{ch.name}</label>
                      </div>
                      <div className={`col-span-4 transition-opacity ${allocationMode === "top-down" ? "opacity-40 pointer-events-none" : ""}`}>
                        <NumericalInput
                          value={localUnits[ch.id] || 0}
                          locale={locale}
                          onChange={(val) => handleUnitChange(ch.id, val)}
                          className="!text-center !py-3"
                        />
                      </div>
                      <div className={`col-span-3 transition-opacity ${allocationMode === "bottom-up" ? "opacity-30 pointer-events-none" : ""}`}>
                        <NumericalInput
                          value={Math.round((localMix[ch.id] || 0) * 100)}
                          locale={locale}
                          onChange={(val) => handleMixChange(ch.id, val / 100)}
                          suffix="%"
                          className="!py-3"
                          warningThreshold={100}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-10 pb-6 border-t border-white/5">
                <div className="flex items-center justify-between mb-4 px-4 text-[12px] font-black uppercase tracking-widest">
                  <span className="text-gray-500">{t("sales_strategy_logic_integrity")}</span>
                  <div className="flex items-center gap-8">
                    <span className="text-gray-600 font-mono">{formatNumber(localTotalQty, locale)} {t("sales_units_total")}</span>
                    <span className={`${Math.abs(Object.values(localMix).reduce((s, r) => s + r, 0) - 1) > 0.001 ? "text-amber-500" : "text-emerald-500"}`}>
                      {(Object.values(localMix).reduce((s, r) => s + r, 0) * 100).toFixed(0)}% {t("sales_deployed")}
                    </span>
                  </div>
                </div>
                <div className="w-full bg-white/5 h-3.5 rounded-full overflow-hidden p-1 border border-white/5">
                  <div className={`h-full rounded-full transition-all duration-1000 shadow-[0_0_30px_rgba(37,99,235,0.3)] ${Math.abs(Object.values(localMix).reduce((s, r) => s + r, 0) - 1) > 0.001 ? "bg-amber-600" : "bg-emerald-600"}`} style={{ width: `${Math.min(100, (Object.values(localMix).reduce((s, r) => s + r, 0) || 0) * 100)}%` }} />
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-40 opacity-30"><Settings2 size={64} className="mb-8" /><p className="text-sm font-black uppercase tracking-[0.5em]">{t("sales_protocol_active_tip")}</p></div>
          )}
        </div>
      </div>

      {showValidationAlert && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-6 animate-fade-in">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setShowValidationAlert(false)} />
          <div className="relative w-full max-w-md glass p-10 rounded-[3rem] border border-white/10 shadow-[0_0_100px_rgba(37,99,235,0.2)] animate-scale-in">
            <div className="w-20 h-20 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-8 border border-amber-500/30 text-amber-500 shadow-lg shadow-amber-500/20">
              <ShieldAlert size={40} />
            </div>
            <h3 className="text-xl font-black text-white text-center uppercase tracking-tight mb-4">{t("alert_invalid_allocation")}</h3>
            <p className="text-sm text-gray-400 text-center leading-relaxed mb-10">
              {t("alert_sum_must_be_100").replace("{sum}", (Object.values(localMix).reduce((s, r) => s + r, 0) * 100).toFixed(0))}
            </p>
            <button 
              onClick={() => setShowValidationAlert(false)}
              className="w-full py-5 bg-white/5 hover:bg-white/10 text-white font-black uppercase tracking-[0.2em] text-[12px] rounded-2xl border border-white/10 transition-all duration-300"
            >
              Confirm
            </button>
          </div>
        </div>
      )}
    </div>
  );

  const renderPortfolioStatus = () => (
    <div className="animate-fade-in-up">
       <IntelligenceMatrix 
         state={state} 
         selectedYears={selectedMatrixYears} 
         onYearsChange={setSelectedMatrixYears} 
         results={results} 
         yearsArray={yearsArray} 
       />
    </div>
  );

  const renderPricingStrategy = () => (
    <div className="flex flex-col h-full animate-fade-in">
      <YearSelector />
      <div className="flex gap-12 h-full items-start">
        {/* Product Selector */}
        <div className="w-[38%] space-y-6">
          <div className="flex items-center justify-between h-10 mb-2">
            <div>
              <h3 className="text-xs font-black text-white uppercase tracking-[0.3em]">{t("sales_pricing_strategy_title")} ({t("view_year")} {activeYear})</h3>
              <p className="text-[9px] text-gray-500 uppercase font-bold tracking-widest mt-1">{t("sales_pricing_strategy_desc")}</p>
            </div>
          </div>
          <div className="space-y-3">
            {products.map(p => {
              const isActive = activeYear >= p.launchYear && activeYear <= p.discontinueYear;
              const isSelected = selectedProductId === p.id;
              if (!isActive && !isSelected) return null;
              return (
                <div key={p.id} onClick={() => setSelectedProductId(p.id)} className={`flex items-center justify-between p-6 rounded-[2.2rem] cursor-pointer transition-all duration-500 border-2 ${isSelected ? "border-purple-500/40 bg-purple-600/10 shadow-[0_0_30px_rgba(147,51,234,0.15)] scale-[1.02]" : "border-white/5 hover:bg-white/4"} ${!isActive ? "opacity-30 grayscale" : ""}`}>
                  <div className="flex items-center gap-5">
                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-colors duration-500 ${isSelected ? "bg-purple-600 text-white shadow-lg shadow-purple-600/30" : "bg-white/5 text-gray-600"}`}>
                      <ShoppingCart size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className={`text-sm font-black truncate transition-colors ${isSelected ? "text-white" : "text-gray-400"}`}>{p.name}</p>
                      <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest mt-1">{isActive ? "Unit Cost Plus Multiplier" : "Discontinued"}</p>
                    </div>
                  </div>
                  <ChevronRight size={14} className={isSelected ? "text-purple-400" : "text-gray-700"} />
                </div>
              );
            })}
          </div>
        </div>

        {/* Pricing Detail Panel */}
        <div className="flex-1 card p-12 border-t-8 border-purple-500/50 bg-black/40 backdrop-blur-3xl h-fit min-h-[600px] shadow-2xl relative">
          {selectedProduct ? (
            <div className="space-y-10 animate-fade-in-up">
              {/* Header */}
              <div className="flex items-center justify-between pb-8 border-b border-white/10 h-14">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-purple-600/10 rounded-3xl flex items-center justify-center border border-purple-500/20 text-purple-400 shadow-xl"><Banknote size={28} /></div>
                  <div>
                    <h4 className="text-xl font-black text-white uppercase tracking-tight">{selectedProduct.name}</h4>
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">Revenue Optimization Architecture • {t("view_annual")} {activeYear}</p>
                  </div>
                </div>
              </div>

              {/* Unit Cost & MSRP */}
              <div className="p-8 bg-purple-600/5 rounded-[2.5rem] border border-purple-500/20 mb-8 shadow-2xl relative overflow-hidden">
                <div className="grid grid-cols-2 gap-12 relative z-10">
                  <div className="space-y-4">
                    <p className="text-[10px] text-purple-400 font-black uppercase tracking-widest flex items-center gap-2">
                      <Zap size={14} /> {t("sales_est_unit_cost")} (Y{activeYear})
                    </p>
                    <p className="text-3xl font-black font-mono text-white tracking-tighter">
                      {formatCurrency(calculateAnnualUnitCost(selectedProduct, state, activeYear), currency, locale, true)}
                    </p>
                    <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">{t("sales_cost_includes")}</p>
                  </div>
                  <div className="space-y-4 border-l border-white/10 pl-12 relative">
                    <div className="flex items-center justify-between">
                      <p className="text-[10px] text-amber-500 font-black uppercase tracking-widest flex items-center gap-2">
                        <Banknote size={14} /> {t("sales_base_msrp_target")}
                      </p>
                      <div className="px-2 py-0.5 bg-emerald-500/10 text-emerald-500 text-[8px] font-black uppercase tracking-tighter rounded-full border border-emerald-500/20">
                        Multiplier: {(getPlan(selectedProduct, activeYear).targetMultiplierOverride ?? state.config.targetMultiplier ?? 5).toFixed(1)}x
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <p className="text-3xl font-black font-mono text-amber-400 tracking-tighter">
                        {formatCurrency(getChannelMSRP(selectedProduct, activeChannels[0] || state.config.channels[0], activeYear, state), currency, locale, true)}
                      </p>
                      <div className="w-24">
                        <NumericalInput
                          value={getPlan(selectedProduct, activeYear).targetMultiplierOverride ?? state.config.targetMultiplier ?? 5}
                          locale={locale}
                          onChange={(val) => saveMultiplierChange(val)}
                          suffix="x"
                          className="!py-1.5 !text-xs !bg-amber-500/5 !border-amber-500/20 !text-amber-400"
                        />
                      </div>
                    </div>
                    <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">{t("sales_calculated_base")}</p>
                  </div>
                </div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/5 rounded-full blur-3xl -mr-32 -mt-32" />
              </div>

              {/* Channel Rows */}
              <div className="space-y-4">
                <div className="grid grid-cols-12 gap-5 px-8 text-[10px] font-black text-gray-600 uppercase tracking-widest">
                  <div className="col-span-3">{t("view_channel")}</div>
                  <div className="col-span-2 text-center">{t("sales_mode")}</div>
                  <div className="col-span-2 text-center">{t("sales_adjustment")}</div>
                  <div className="col-span-3 text-right">{t("sales_supply_price_qty")}</div>
                  <div className="col-span-2 text-right">{t("sales_est_revenue")}</div>
                </div>

                {activeChannels.map(ch => {
                  const plan = getPlan(selectedProduct, activeYear);
                  const standardSupply = calculateAnnualUnitCost(selectedProduct, state, activeYear) * (state.config.targetMultiplier || 5.0) * (ch.supplyRate || 0.5);
                  const finalSupply = getChannelSupplyPrice(selectedProduct, ch, activeYear, state);
                  const adjMode = plan.channelSupplyAdjustmentMode?.[ch.id] || "percent";
                  const adjustment = plan.channelSupplyAdjustment?.[ch.id] || 0;
                  const yearlyQty = getYearlyQty(selectedProduct, activeYear);
                  const channelMixRatio = plan.channelMix?.[ch.id] ?? (selectedProduct.useGlobalChannels ? ch.mixRatio : (selectedProduct.channels?.find(c => c.id === ch.id)?.mixRatio || 0));
                  const channelQty = yearlyQty * channelMixRatio;
                  const estRevenue = finalSupply * channelQty;
                  const displayAdjustment = adjMode === "percent" ? Math.round(adjustment * 100) : adjustment;

                  return (
                    <div key={ch.id} className="grid grid-cols-12 items-center gap-5 glass p-6 rounded-[2.2rem] border border-white/5 hover:border-purple-500/30 transition-all group">
                      <div className="col-span-3 overflow-hidden">
                        <label className="text-[13px] text-gray-300 font-black uppercase tracking-tight truncate block">{ch.name}</label>
                        <div className="flex items-center gap-2 mt-1">
                          <p className="text-[8px] text-gray-600 font-bold uppercase">Base: {formatCurrency(standardSupply, currency, locale, true)}</p>
                          <span className="text-[8px] text-gray-800">|</span>
                          <p className="text-[8px] text-gray-600 font-bold uppercase">Rate: {(ch.supplyRate * 100).toFixed(0)}%</p>
                        </div>
                      </div>

                      <div className="col-span-2 flex justify-center">
                        <div className="inline-flex bg-white/5 p-1 rounded-xl border border-white/10">
                          <button onClick={() => saveAdjustmentModeChange(ch.id, "percent")} className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase transition-all ${adjMode === "percent" ? "bg-purple-600 text-white shadow-lg" : "text-gray-500 hover:text-gray-300"}`}>%</button>
                          <button onClick={() => saveAdjustmentModeChange(ch.id, "absolute")} className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase transition-all ${adjMode === "absolute" ? "bg-purple-600 text-white shadow-lg" : "text-gray-500 hover:text-gray-300"}`}>$</button>
                        </div>
                      </div>

                      <div className="col-span-2">
                        <NumericalInput
                          value={displayAdjustment}
                          locale={locale}
                          onChange={(val) => saveAdjustmentChange(ch.id, adjMode === "percent" ? val / 100 : val)}
                          suffix={adjMode === "percent" ? "%" : ""}
                          className={`!py-2 !text-center !text-sm ${adjustment > 0 ? "text-blue-400" : adjustment < 0 ? "text-red-400" : ""}`}
                        />
                      </div>

                      <div className="col-span-3">
                        <div className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-right relative group/price">
                          <span className="text-sm font-mono font-black text-white">{formatCurrency(finalSupply, currency, locale, true)}</span>
                          <div className="flex items-center justify-end gap-1.5 mt-1">
                            <span className="text-[8px] text-purple-400/70 font-black uppercase tracking-tighter">×</span>
                            <span className="text-[9px] text-purple-300/80 font-black font-mono">{formatNumber(Math.round(channelQty), locale)}</span>
                            <span className="text-[8px] text-gray-600 font-bold uppercase tracking-tighter">units</span>
                          </div>
                          <div className="absolute -top-2 -right-2 px-1.5 py-0.5 bg-purple-500 text-white text-[7px] font-black rounded-md opacity-0 group-hover/price:opacity-100 transition-opacity">
                            {(finalSupply / Math.max(calculateAnnualUnitCost(selectedProduct, state, activeYear), 1)).toFixed(2)}x Cost
                          </div>
                        </div>
                      </div>

                      <div className="col-span-2">
                        <div className="w-full bg-purple-500/5 border border-purple-500/10 rounded-xl px-4 py-3 text-right">
                          <span className="text-sm font-mono font-black text-purple-400 leading-tight block">{formatCurrency(estRevenue, currency, locale, true)}</span>
                        </div>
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

  return (
    <div className="min-h-[600px]">
      {activeSubTab === "lifecycle" && renderProductLifecycle()}
      {activeSubTab === "policy" && renderSalesChannelPolicy()}
      {activeSubTab === "channels" && renderChannelAllocation()}
      {activeSubTab === "pricing" && renderPricingStrategy()}
      {activeSubTab === "portfolio" && renderPortfolioStatus()}
    </div>
  );
}
