"use client";
import React, { useState, useCallback, useMemo, useEffect } from "react";
import { PlusCircle, Trash2, Package, TrendingUp, Globe, 
  ShoppingCart, LayoutGrid, BarChart3, Settings2, 
  AlertCircle, CheckCircle2, ChevronRight, Copy, Save,
  ArrowRightLeft, Layers, Percent, Hash, Plus, X,
  Activity, Zap, Banknote, Trash, Info, ShieldAlert
} from "lucide-react";
import { SimulationState, ProductInfo, ChannelConfig, MultiYearPlan } from "@/lib/types";
import { formatNumber, formatCurrency } from "@/lib/i18n/currency";
import { getYearlyQty, getChannelMSRP } from "@/lib/simulation";
import { useI18n } from "@/lib/i18n/I18nContext";
import NumericalInput from "@/components/common/NumericalInput";
/*
- `[x]` JSON I18N 데이터 마이그레이션
    - `[x]` src/locales/en.json 생성
    - `[x]` src/locales/ko.json 생성
    - `[x]` src/lib/i18n/translations.ts 리팩토링 (JSON 임포트 방식)
- `[/]` 프리미엄 NumericalInput 컴포넌트 개발
    - `[x]` 실시간 천단위 구분자(Comma) 마스킹 로직 구현
    - `[x]` 스핀 버튼 제거 및 모노스페이스 폰트 적용
    - `[x]` 전역 CSS (globals.css) 업데이트
- `[/]` UI 컴포넌트 전수 리팩토링 (한글화 및 포맷팅)
    - `[/]` SalesPlanTab 로컬라이징 및 입력 필드 교체
    - `[ ]` LaborTab 로컬라이징 및 입력 필드 교체
    - `[ ]` ExpensesTab 로컬라이징 및 입력 필드 교체
    - `[ ]` IntelligenceMatrix 및 기타 탭 검수
*/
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
  const { t } = useI18n();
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
          {t("view_annual")} 0{yr}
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
        launchYear: 1,
        discontinueYear: config.simulationPeriodYears || 5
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
    const currentMix = Object.values(localMix).reduce((s, r) => s + r, 0);
    
    // Explicitly block save if not 100% (with precision tolerance)
    if (Math.abs(currentMix - 1) > 0.001) {
      setShowValidationAlert(true);
      return;
    }

    const multiYearPlan = { ...(selectedProduct.multiYearPlan || {}) };
    const currentYearData = multiYearPlan[activeYear] || { channelMix: {}, channelMSRP: {}, channelPriceRatio: {} };
    multiYearPlan[activeYear] = { ...currentYearData, channelMix: localMix };

    updateProduct(selectedProduct.id, { multiYearPlan });
  };

  const updateLifecycle = (productId: string, patch: { launchYear?: number, discontinueYear?: number }) => {
    updateProduct(productId, patch);
  };

  const saveMSRPChange = (channelId: string, newPrice: number) => {
     if (!selectedProduct) return;
     
     // Calculate Reference Price for current year
     const baseMSRP = selectedProduct.msrp;
     const growthRate = selectedProduct.annualPriceGrowthRate || 0;
     const referencePrice = baseMSRP * Math.pow(1 + growthRate, activeYear - 1);
     
     // Calculate corresponding Ratio
     const newRatio = referencePrice > 0 ? newPrice / referencePrice : 0;
     
     const multiYearPlan = { ...(selectedProduct.multiYearPlan || {}) };
     const currentYearPlan = multiYearPlan[activeYear] || { channelMix: {}, channelMSRP: {}, channelPriceRatio: {} };
     
     // Save both for redundancy/clarity (Logic prioritizes MSRP but Ratio keeps it linked to growth)
     const newRatioMap = { ...(currentYearPlan.channelPriceRatio || {}), [channelId]: newRatio };
     const newMSRPMap = { ...(currentYearPlan.channelMSRP || {}), [channelId]: newPrice };
     
     multiYearPlan[activeYear] = { ...currentYearPlan, channelPriceRatio: newRatioMap, channelMSRP: newMSRPMap };
     updateProduct(selectedProduct.id, { multiYearPlan });
  };

  const saveRatioChange = (channelId: string, newRatio: number) => {
    if (!selectedProduct) return;
    
    // Calculate Reference Price for current year
    const baseMSRP = selectedProduct.msrp;
    const growthRate = selectedProduct.annualPriceGrowthRate || 0;
    const referencePrice = baseMSRP * Math.pow(1 + growthRate, activeYear - 1);
    
    // Calculate corresponding absolute Price
    const newPrice = referencePrice * newRatio;
    
    const multiYearPlan = { ...(selectedProduct.multiYearPlan || {}) };
    const currentYearPlan = multiYearPlan[activeYear] || { channelMix: {}, channelMSRP: {}, channelPriceRatio: {} };
    
    const newRatioMap = { ...(currentYearPlan.channelPriceRatio || {}), [channelId]: newRatio };
    const newMSRPMap = { ...(currentYearPlan.channelMSRP || {}), [channelId]: newPrice };
    
    multiYearPlan[activeYear] = { ...currentYearPlan, channelPriceRatio: newRatioMap, channelMSRP: newMSRPMap };
    updateProduct(selectedProduct.id, { multiYearPlan });
  };

  const saveReferenceOverride = (newRefPrice: number) => {
    if (!selectedProduct) return;
    const multiYearPlan = { ...(selectedProduct.multiYearPlan || {}) };
    const currentYearPlan = multiYearPlan[activeYear] || { channelMix: {}, channelMSRP: {}, channelPriceRatio: {} };
    
    multiYearPlan[activeYear] = { ...currentYearPlan, referencePriceOverride: newRefPrice };
    updateProduct(selectedProduct.id, { multiYearPlan });
  };

  const resetReferencePrice = () => {
    if (!selectedProduct) return;
    const multiYearPlan = { ...(selectedProduct.multiYearPlan || {}) };
    const currentYearPlan = multiYearPlan[activeYear] || { channelMix: {}, channelMSRP: {}, channelPriceRatio: {} };
    
    const { referencePriceOverride: _, ...rest } = currentYearPlan;
    multiYearPlan[activeYear] = rest;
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
              <h3 className="text-xs font-black text-white uppercase tracking-[0.3em]">{t("sales_title")}</h3>
              <p className="text-[9px] text-gray-500 uppercase font-bold tracking-widest mt-1">Lifecycle command & EoL management.</p>
           </div>
           <button onClick={addProduct} className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-full text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-blue-600/20">
              <Plus size={14} /> {t("sales_add_btn")}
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
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">{t("sales_lifecycle")}</p>
                 </div>
              </div>
              <button onClick={() => removeProduct(selectedProduct.id)} className="btn-secondary px-8 py-3 !text-[11px] !rounded-full opacity-50 hover:opacity-100 transition-all border-red-500/20 text-red-500 hover:bg-red-500/10 flex items-center justify-center">
                <Trash size={16} className="mr-2" /> {t("nav_logout") === "로그아웃" ? "제품 삭제" : "Delete Product"}
              </button>
            </div>

            <div className="p-8 bg-blue-600/5 rounded-[2.5rem] border border-blue-500/20 space-y-8">
              <div>
                 <p className="text-[10px] text-blue-400 font-black uppercase tracking-widest">{state.locale === 'ko' ? '제품 수명 주기 설정 (PLM)' : 'Active Horizon (Simulation Inclusion)'}</p>
                 <p className="text-[8px] text-gray-500 font-bold uppercase mt-1">{state.locale === 'ko' ? '시장에서 제품이 판매되는 시작 연도와 종료 연도를 지정하십시오.' : 'Specify the market entry and exit years for this product.'}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-10">
                <div className="space-y-3">
                  <div className="flex justify-between items-center px-1">
                    <label className="text-[10px] text-gray-500 font-black uppercase tracking-widest">{state.locale === 'ko' ? '출시 연도' : 'Launch Year'}</label>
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
                    <label className="text-[10px] text-gray-500 font-black uppercase tracking-widest">{state.locale === 'ko' ? '단종 연도' : 'Discontinue Year'}</label>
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

              <div className="flex items-center gap-1.5 pt-2">
                {yearsArray.map(y => {
                  const isActive = y >= selectedProduct.launchYear && y <= selectedProduct.discontinueYear;
                  return (
                    <div key={y} className={`flex-1 h-3 rounded-full transition-all duration-500 ${isActive ? "bg-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.4)]" : "bg-white/5"}`} />
                  );
                })}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-8">
               <div className="space-y-4">
                  <label className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Display Identity</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-sm text-white focus:border-blue-500/50" value={selectedProduct.name} onChange={(e) => updateProduct(selectedProduct.id, { name: e.target.value })} />
               </div>
                <div className="space-y-4">
                  <label className="text-[10px] text-gray-500 font-black uppercase tracking-widest">{t("sales_target_qty")}</label>
                  <NumericalInput
                    value={selectedProduct.yearlyTargetQty}
                    locale={locale}
                    onChange={(val) => updateProduct(selectedProduct.id, { yearlyTargetQty: val })}
                    suffix="QTY"
                    icon={<TrendingUp size={16} />}
                  />
                  <div className="flex items-center gap-3 mt-2">
                    <label className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">{t("view_annual")} {t("fin_yoy")}</label>
                    <div className="w-24">
                      <NumericalInput
                        value={(selectedProduct.volumeGrowth?.annualGrowthRate || 0) * 100}
                        locale={locale}
                        onChange={(val) => updateProduct(selectedProduct.id, { 
                          volumeGrowth: { ...selectedProduct.volumeGrowth, annualGrowthRate: val / 100 } 
                        })}
                        suffix="%"
                        className="!py-1.5 !text-[10px]"
                      />
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] text-gray-500 font-black uppercase tracking-widest">{t("sales_msrp")}</label>
                  <NumericalInput
                    value={Math.round(selectedProduct.msrp * currency.exchangeRate)}
                    locale={locale}
                    onChange={(val) => updateProduct(selectedProduct.id, { msrp: val / currency.exchangeRate })}
                    icon={<Banknote size={16} />}
                  />
                  <div className="flex items-center gap-3 mt-2">
                    <label className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">{t("view_annual")} {t("fin_yoy")}</label>
                    <div className="w-24">
                      <NumericalInput
                        value={(selectedProduct.annualPriceGrowthRate || 0) * 100}
                        locale={locale}
                        onChange={(val) => updateProduct(selectedProduct.id, { annualPriceGrowthRate: val / 100 })}
                        suffix="%"
                        className="!py-1.5 !text-[10px]"
                      />
                    </div>
                  </div>
                </div>
               <div className="space-y-4">
                  <label className="text-[10px] text-amber-500/70 font-black uppercase tracking-widest flex items-center gap-1.5"><Zap size={10} /> Min Production Target</label>
                  <NumericalInput
                    className="shadow-[0_0_15px_rgba(245,158,11,0.05)]"
                    value={selectedProduct.minProductionQty || 0}
                    locale={locale}
                    onChange={(val) => updateProduct(selectedProduct.id, { minProductionQty: val })}
                    suffix="MPQ"
                    icon={<Activity size={16} />}
                  />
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
              const isActive = activeYear >= p.launchYear && activeYear <= p.discontinueYear;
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
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">Strategic Architecture • {t("view_annual")} {activeYear}</p>
                  </div>
                </div>
                <button 
                  onClick={saveYearlyPlan} 
                  className={`btn-premium px-12 py-4 !text-[13px] !rounded-full shadow-2xl transition-all duration-300 flex items-center justify-center gap-3 ${Math.abs(Object.values(localMix).reduce((s, r) => s + r, 0) - 1) > 0.001 ? "bg-amber-600/20 text-amber-500 border border-amber-500/30 hover:bg-amber-600/30 shadow-amber-600/10" : "bg-blue-600 hover:bg-blue-500 shadow-blue-600/20"}`}
                >
                  {Math.abs(Object.values(localMix).reduce((s, r) => s + r, 0) - 1) > 0.001 ? <ShieldAlert size={18} /> : <CheckCircle2 size={18} />}
                  {t("btn_save")}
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
                <div className="flex items-center gap-4 px-8 py-3 bg-white/3 rounded-full border border-white/5">
                  <span className="flex-1 text-[11px] font-black text-gray-600 uppercase tracking-widest">Market Channel</span>
                  <span className="w-40 text-center text-[11px] font-black text-gray-600 uppercase tracking-widest">{t("qty_unit")}</span>
                  <span className="w-24 text-right text-[11px] font-black text-gray-600 uppercase tracking-widest">Share (%)</span>
                </div>
                <div className="space-y-2 pt-2">
                  {activeChannels.map(ch => (
                    <div key={ch.id} className="flex items-center gap-5 glass px-8 py-4 rounded-[2.5rem] border border-white/5 hover:border-blue-500/30 transition-all">
                      <div className="flex-1 overflow-hidden">
                        <label className="text-[13px] text-gray-200 font-black uppercase tracking-tight truncate">{ch.name}</label>
                      </div>
                      <div className={`w-40 transition-opacity ${allocationMode === "top-down" ? "opacity-40 pointer-events-none" : ""}`}>
                        <NumericalInput
                          value={localUnits[ch.id] || 0}
                          locale={locale}
                          onChange={(val) => handleUnitChange(ch.id, val)}
                          className="!text-center"
                        />
                      </div>
                      <div className={`w-28 transition-opacity ${allocationMode === "bottom-up" ? "opacity-30 pointer-events-none" : ""}`}>
                        <NumericalInput
                          value={Math.round((localMix[ch.id] || 0) * 100)}
                          locale={locale}
                          onChange={(val) => handleMixChange(ch.id, val / 100)}
                          suffix="%"
                        />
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

      {/* Premium Validation Modal */}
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
              className="w-full py-5 bg-white/5 hover:bg-white/10 text-white font-black uppercase tracking-[0.2em] text-[12px] rounded-[1.5rem] border border-white/10 transition-all duration-300"
            >
              {t("btn_close")}
            </button>
          </div>
        </div>
      )}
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
              const isActive = activeYear >= p.launchYear && activeYear <= p.discontinueYear;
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
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">Revenue Optimization Architecture • {t("view_annual")} {activeYear}</p>
                  </div>
                </div>
                <button 
                  onClick={saveYearlyPlan} 
                  className={`btn-premium px-12 py-4 !text-[13px] !rounded-full shadow-2xl transition-all duration-300 flex items-center justify-center gap-3 ${Math.abs(Object.values(localMix).reduce((s, r) => s + r, 0) - 1) > 0.001 ? "bg-amber-600/20 text-amber-500 border border-amber-500/30 hover:bg-amber-600/30 shadow-amber-600/10" : "bg-purple-600 hover:bg-purple-500 shadow-purple-600/20"}`}
                >
                  {Math.abs(Object.values(localMix).reduce((s, r) => s + r, 0) - 1) > 0.001 ? <ShieldAlert size={18} /> : <CheckCircle2 size={18} />}
                  {t("btn_save")}
                </button>
              </div>
              <div className="p-8 bg-purple-600/5 rounded-[2.5rem] border border-purple-500/20 mb-8 items-center justify-between shadow-2xl relative">
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 bg-purple-600/20 rounded-2xl flex items-center justify-center border border-purple-500/30 text-purple-400">
                        <TrendingUp size={22} />
                    </div>
                    <div>
                        <p className="text-[10px] text-purple-400 font-black uppercase tracking-widest leading-none mb-1">{t("price_reference")}</p>
                        {getPlan(selectedProduct, activeYear).referencePriceOverride !== undefined ? (
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 bg-amber-500/20 text-amber-500 text-[8px] font-black uppercase tracking-tighter rounded-full border border-amber-500/20 animate-pulse">{t("price_manual")}</span>
                            <button onClick={resetReferencePrice} className="text-[8px] text-gray-500 font-black uppercase tracking-widest hover:text-white transition-colors flex items-center gap-1">
                              <ArrowRightLeft size={10} /> {t("price_reset")}
                            </button>
                          </div>
                        ) : (
                          <p className="text-[8px] text-gray-500 font-bold uppercase tracking-widest">Grows @ {(selectedProduct.annualPriceGrowthRate || 0) * 100}% Annually</p>
                        )}
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="w-56">
                      <NumericalInput
                        value={Math.round((getPlan(selectedProduct, activeYear).referencePriceOverride ?? (selectedProduct.msrp * Math.pow(1 + (selectedProduct.annualPriceGrowthRate || 0), activeYear - 1))) * currency.exchangeRate)}
                        locale={locale}
                        onChange={(val) => saveReferenceOverride(val / currency.exchangeRate)}
                        icon={<Zap size={14} className={getPlan(selectedProduct, activeYear).referencePriceOverride !== undefined ? "text-amber-500" : "text-purple-400"} />}
                        className={`!py-3 !text-xl !font-mono !font-black !tracking-tighter !bg-transparent !border-0 !text-right ${getPlan(selectedProduct, activeYear).referencePriceOverride !== undefined ? "!text-amber-400" : "!text-white"}`}
                      />
                    </div>
                    <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest mt-0 pr-4">Base Seed: {formatCurrency(selectedProduct.msrp, currency, locale)}</p>
                  </div>
                </div>
                <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                   <div className={`h-full transition-all duration-1000 ${getPlan(selectedProduct, activeYear).referencePriceOverride !== undefined ? "bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]" : "bg-purple-600 shadow-[0_0_10px_rgba(147,51,234,0.5)]"}`} style={{ width: getPlan(selectedProduct, activeYear).referencePriceOverride ? '100%' : `${Math.min(100, Math.pow(1+(selectedProduct.annualPriceGrowthRate || 0), activeYear-1)*20)}%` }} />
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-12 gap-5 px-8 text-[10px] font-black text-gray-600 uppercase tracking-widest">
                  <div className="col-span-5">{t("view_channel")}</div>
                  <div className="col-span-3 text-center">{t("price_ratio")}</div>
                  <div className="col-span-4 text-right">{t("price_final")}</div>
                </div>
                
                {activeChannels.map(ch => {
                  const plan = getPlan(selectedProduct, activeYear);
                  
                  // Calculate Reference Price for active year (Respect Override)
                  const baseMSRP = selectedProduct.msrp;
                  const growthRate = selectedProduct.annualPriceGrowthRate || 0;
                  const referencePrice = plan.referencePriceOverride ?? (baseMSRP * Math.pow(1 + growthRate, activeYear - 1));
                  
                  // Priority: Plan Ratio > Plan MSRP > 1.0 (Default)
                  let currentRatio = 1.0;
                  if (plan.channelPriceRatio?.[ch.id] !== undefined) {
                    currentRatio = plan.channelPriceRatio[ch.id];
                  } else if (plan.channelMSRP?.[ch.id] !== undefined && referencePrice > 0) {
                    currentRatio = plan.channelMSRP[ch.id] / referencePrice;
                  }
                  
                  const currentPrice = referencePrice * currentRatio;

                  return (
                      <div key={ch.id} className="grid grid-cols-12 items-center gap-5 glass p-6 rounded-[2.2rem] border border-white/5 hover:border-purple-500/30 transition-all group">
                        <div className="col-span-5 overflow-hidden">
                          <label className="text-[13px] text-gray-300 font-black uppercase tracking-tight truncate block">{ch.name}</label>
                        </div>
                        
                        <div className="col-span-3">
                          <NumericalInput
                            value={Math.round(currentRatio * 100)}
                            locale={locale}
                            onChange={(val) => saveRatioChange(ch.id, val / 100)}
                            suffix="%"
                            className="!py-2 !text-center !text-sm"
                          />
                        </div>

                        <div className="col-span-4 pl-2">
                          <NumericalInput
                            value={Math.round(currentPrice * currency.exchangeRate)}
                            locale={locale}
                            onChange={(val) => saveMSRPChange(ch.id, val / currency.exchangeRate)}
                            icon={<Banknote size={14} />}
                            className="!py-2 !text-sm"
                          />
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
    <div className="dashboard-container h-full overflow-auto no-scrollbar pt-12 pb-24">
      {activeSubTab === "lifecycle" && renderProductLifecycle()}
      {activeSubTab === "channels" && renderChannelAllocation()}
      {activeSubTab === "pricing" && renderMonetizationStrategy()}
      {activeSubTab === "portfolio" && renderIntelligenceMatrix()}
    </div>
  );
}
