"use client";
import React, { useState, useCallback } from "react";
import { 
  PlusCircle, Trash2, CreditCard, PieChart, TrendingUp, DollarSign, 
  FileJson, RotateCcw, AlertCircle, CheckCircle2, ChevronRight, 
  Layers, Minus, Plus, Lock, Users, Target, Settings, Info,
  Search, Filter, Activity, BarChart3, ChevronUp, ChevronDown
} from "lucide-react";
import { SimulationState, CostItem, ExpenseCategory, CostQuadrant, SgaCalcMethod, LaborFunction, LaborHierarchy } from "@/lib/types";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/i18n/currency";
import { DEFAULT_SGA_ITEMS } from "@/lib/constants/templates";
import { SGA_COST_PRESETS } from "@/lib/constants/costPresets";
import { useI18n } from "@/lib/i18n/I18nContext";
import NumericalInput from "@/components/common/NumericalInput";
import { moveItemInArray } from "@/lib/utils/array";

interface Props { state: SimulationState; onStateChange: (s: SimulationState) => void; }

const FUNCTIONS: LaborFunction[] = ["Sales", "Mfg", "Admin"];
const HIERARCHIES: LaborHierarchy[] = ["CEO", "Leader", "Member"];

export default function ExpensesTab({ state, onStateChange }: Props) {
  const { currency, locale: stateLocale, expenses } = state;
  const { t, locale } = useI18n();
  const [selectedYear, setSelectedYear] = useState(1);
  const addExpense = useCallback((template?: typeof DEFAULT_SGA_ITEMS[0]) => {
    const newE: CostItem = {
      id: `e${Date.now() + Math.random()}`, 
      name: template?.name || t("sales_add_btn"), 
      category: template?.category || "fixed_sga",
      isVariable: template?.isVariable || false, 
      calcMethod: template?.isVariable ? 'revenue_ratio' : 'direct_input',
      yearlyAmount: 10000 * currency.exchangeRate, // Default ~$10k scaled
      variableRatio: template?.isVariable ? 0.02 : undefined,
      perPersonAmount: 100 * currency.exchangeRate, // Default ~$100 scaled
      headcountFilter: { functions: ["Sales", "Admin"], hierarchies: ["Member"] },
      monthlyDistribution: Array(12).fill(1),
      monthlyAmounts: [],
      amountByYear: {},
      costQuadrant: template?.isVariable ? 'indirectVariable' : 'indirectFixed',
      useInflation: true,
      linkedChannelIds: state.config.channels.filter(c => c.enabled).map(c => c.id)
    };
    onStateChange({ ...state, expenses: [...expenses, newE] });
  }, [state, expenses, onStateChange, currency.exchangeRate]);

  const loadPresets = useCallback(() => {
    // Prevent duplicates by checking name
    const existingNames = new Set(expenses.map(e => e.name));
    const presetsToAdd = SGA_COST_PRESETS.filter(p => !existingNames.has(p.name));
    
    if (presetsToAdd.length === 0) return;

    const newItems: CostItem[] = presetsToAdd.map((p, i) => {
      const calcMethod = p.defaultCalcMethod || (p.quadrant.includes('Variable') ? 'revenue_ratio' : 'direct_input');
      return {
        id: `sp-${Date.now()}-${i}`,
        name: p.name,
        category: (p.defaultCategory as ExpenseCategory) || (p.quadrant.includes('Variable') ? 'variable_sga' : 'fixed_sga'),
        isVariable: calcMethod === 'revenue_ratio',
        calcMethod,
        yearlyAmount: calcMethod === 'direct_input' ? 10000 * currency.exchangeRate : 0,
        variableRatio: calcMethod === 'revenue_ratio' ? 0.02 : undefined,
        perPersonAmount: calcMethod === 'per_person' ? 100 * currency.exchangeRate : 0,
        monthlyDistribution: Array(12).fill(1),
        monthlyAmounts: [],
        amountByYear: {},
        costQuadrant: p.quadrant as CostQuadrant,
        useInflation: true,
        linkedChannelIds: state.config.channels.filter(c => c.enabled).map(c => c.id)
      };
    });
    onStateChange({ ...state, expenses: [...expenses, ...newItems] });
  }, [state, expenses, onStateChange, currency.exchangeRate]);

  const updateExpense = useCallback((id: string, patch: Partial<CostItem>) => {
    onStateChange({ ...state, expenses: expenses.map(e => e.id === id ? { ...e, ...patch } : e) });
  }, [state, expenses, onStateChange]);

  const removeExpense = useCallback((id: string) => {
    onStateChange({ ...state, expenses: expenses.filter(e => e.id !== id) });
  }, [state, expenses, onStateChange]);

  const moveExpense = useCallback((index: number, direction: 'up' | 'down') => {
    const nextExpenses = moveItemInArray(expenses, index, direction);
    onStateChange({ ...state, expenses: nextExpenses });
  }, [state, expenses, onStateChange]);

  const resetYearOverride = (id: string, year: number) => {
    const item = expenses.find(e => e.id === id);
    if (!item) return;
    const nextOverrides = { ...item.amountByYear };
    delete nextOverrides[year];
    updateExpense(id, { amountByYear: nextOverrides });
  };

  const toggleFilter = (id: string, type: 'functions' | 'hierarchies', value: string) => {
    const item = expenses.find(e => e.id === id);
    if (!item) return;
    const current = (item.headcountFilter?.[type] || []) as string[];
    const next = current.includes(value) 
      ? current.filter(v => v !== value) 
      : [...current, value];
    updateExpense(id, { 
      headcountFilter: { 
        ...item.headcountFilter, 
        [type]: next 
      } 
    });
  };

  const field = "text-caption font-black uppercase tracking-wider text-gray-500 mb-1.5 flex items-center gap-1.5";
  const inp = "w-full bg-white/4 border border-white/8 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500/50 transition-all";

  // Year Summaries (Total OpEx for the year)
  const years = state.config.simulationPeriodYears || 5;
  const yearSummaries = Array.from({ length: years }, (_, i) => i + 1).map(yr => {
    // Note: Accurate calculation would require the full simulation engine, 
    // but here we show a simplified "Manual Fixed Total" as a navigation aid.
    const totalSga = expenses.reduce((s, e) => {
       if (e.isLaborManaged) return s + (e.amountByYear?.[yr] ?? e.yearlyAmount ?? 0);
       if (e.calcMethod === 'direct_input') return s + (e.amountByYear?.[yr] ?? e.yearlyAmount ?? 0);
       return s;
    }, 0);
    return { yr, totalSga };
  });

  return (
    <div className="dashboard-container h-full overflow-auto no-scrollbar pt-12 pb-24 space-y-8 animate-fade-in text-white">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-black text-white uppercase tracking-[0.2em] text-gradient">{t("nav_cost_expenses")}</h3>
          <p className="text-label text-gray-500 uppercase font-bold tracking-widest mt-1.5">{t("exp_subtitle")}</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={loadPresets} className="px-5 py-2.5 rounded-xl text-label font-black uppercase tracking-wider text-gray-400 border border-white/10 hover:bg-white/5 transition-all flex items-center gap-2">
            <PieChart size={14} /> {t("exp_load_presets")}
          </button>
          <button onClick={() => addExpense()} className="btn-premium !bg-purple-600 !shadow-purple-600/20 hover:!bg-purple-500 !px-6 !py-2.5">
            <PlusCircle size={16} /> {t("exp_add_item")}
          </button>
        </div>
      </div>

      {/* Labor Notice */}
      {expenses.some(e => e.isLaborManaged) && (
        <div className="flex items-start gap-4 bg-blue-500/5 border border-blue-500/20 rounded-2xl p-4">
          <div className="w-8 h-8 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0">
            <Lock size={14} className="text-blue-400" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-small font-bold text-blue-400 uppercase tracking-tight">{t("exp_labor_managed_title")}</p>
            <p className="text-label text-gray-400 mt-0.5 leading-relaxed" dangerouslySetInnerHTML={{ __html: t("exp_labor_managed_desc") }} />
          </div>
        </div>
      )}

      {/* Year Selection */}
      <div className="flex bg-white/5 rounded-2xl p-1.5 border border-white/10 w-fit">
        {yearSummaries.map(ys => (
          <button 
            key={ys.yr} 
            onClick={() => setSelectedYear(ys.yr)} 
            className={`min-w-[130px] px-6 py-3.5 rounded-2xl transition-all relative ${
              selectedYear === ys.yr 
                ? "bg-purple-600 shadow-[0_4px_20px_rgba(147,51,234,0.4)]" 
                : "text-gray-500 hover:bg-white/5"
            }`}
          >
            <div className={`text-micro font-black uppercase tracking-widest mb-1 ${selectedYear === ys.yr ? "text-white/70" : "text-gray-600"}`}>Year {ys.yr}</div>
            <div className="text-xs font-black font-mono tracking-tight">{formatCurrency(ys.totalSga, currency, locale, true)}</div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4">
        {expenses.length === 0 && (
          <div className="card py-32 text-center flex flex-col items-center justify-center border-dashed border-2 border-white/5">
            <div className="w-20 h-20 rounded-3xl bg-white/2 flex items-center justify-center text-gray-700 mb-6 font-thin">
               <Layers size={48} strokeWidth={1} />
            </div>
            <p className="font-black uppercase tracking-[0.2em] text-xs text-gray-600">No Operating Expenses Defined</p>
            <button onClick={() => addExpense()} className="mt-8 text-label font-black text-purple-400 uppercase tracking-widest hover:text-purple-300 flex items-center gap-2">
              <Plus size={14} /> Get Started
            </button>
          </div>
        )}

        {expenses.map(e => {
          if (e.isLaborManaged) {
            const val = e.amountByYear?.[selectedYear] ?? (e.yearlyAmount || 0);
            return (
              <div key={e.id} className="card p-5 border-l-4 border-blue-500/40 bg-blue-500/2 animate-slide-up group">
                <div className="flex items-center gap-5">
                  <div className="w-11 h-11 rounded-2xl bg-blue-500/10 border border-blue-500/10 flex items-center justify-center shrink-0">
                    <Lock size={18} className="text-blue-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-black text-white/80 tracking-tight">{e.name}</p>
                    <div className="flex items-center gap-3 mt-1.5 font-black uppercase tracking-widest text-caption">
                       <span className="text-blue-400/80 decoration-blue-400/20 underline underline-offset-4">{t("exp_labor_lock_msg")}</span>
                    </div>
                  </div>
                  <div className="text-right px-4">
                    <p className="text-caption text-gray-600 font-black uppercase tracking-widest mb-1">Projected Y{selectedYear}</p>
                      {formatCurrency(val, currency, locale, true)}
                  </div>
                </div>
              </div>
            );
          }

          const calcMethod = e.calcMethod || (e.isVariable ? 'revenue_ratio' : 'direct_input');
          const isManual = e.amountByYear?.[selectedYear] !== undefined;
          const displayValue = e.amountByYear?.[selectedYear] ?? (e.yearlyAmount || 0);

          return (
            <div key={e.id} className="card p-6 border-l-4 border-purple-500/20 group hover:bg-white/2 transition-all animate-slide-up">
              <div className="flex items-start gap-8">
                {/* 1. Basic Name & Delete */}
                <div className="w-1/4">
                  <div className="flex items-center justify-between mb-3 px-1">
                    <p className={field}><Settings size={10} /> {t("exp_item_name")}</p>
                    <div className="flex items-center gap-2">
                       <div className="flex flex-col gap-0.5 opacity-0 group-hover:opacity-100 transition-all mr-1">
                          <button 
                            onClick={() => moveExpense(expenses.findIndex(x => x.id === e.id), 'up')}
                            disabled={expenses.findIndex(x => x.id === e.id) === 0}
                            className="p-1 text-gray-700 hover:text-purple-400 disabled:opacity-30 disabled:hover:text-gray-700"
                          >
                             <ChevronUp size={12} />
                          </button>
                          <button 
                            onClick={() => moveExpense(expenses.findIndex(x => x.id === e.id), 'down')}
                            disabled={expenses.findIndex(x => x.id === e.id) === expenses.length - 1}
                            className="p-1 text-gray-700 hover:text-purple-400 disabled:opacity-30 disabled:hover:text-gray-700"
                          >
                             <ChevronDown size={12} />
                          </button>
                       </div>
                       <button onClick={() => removeExpense(e.id)} className="text-gray-700 hover:text-red-400 transition-all">
                          <Trash2 size={13} />
                       </button>
                    </div>
                  </div>
                  <input className={inp} value={e.name} onChange={evt => updateExpense(e.id, { name: evt.target.value })} />
                </div>

                {/* 2. Method Selection (Advanced Tabs) */}
                <div className="w-1/3">
                  <p className={field}><BarChart3 size={10} /> {t("exp_calc_method_label")}</p>
                  <div className="grid grid-cols-3 gap-1 p-1 bg-white/4 rounded-xl border border-white/5 h-[46px]">
                    {[
                      { id: 'revenue_ratio', label: 'Rev %', icon: TrendingUp },
                      { id: 'per_person', label: 'Labor', icon: Users },
                      { id: 'direct_input', label: 'Manual', icon: RotateCcw }
                    ].map(m => (
                      <button
                        key={m.id}
                        onClick={() => updateExpense(e.id, { 
                          calcMethod: m.id as SgaCalcMethod,
                          isVariable: m.id === 'revenue_ratio' 
                        })}
                        className={`flex flex-col items-center justify-center rounded-lg transition-all ${
                          calcMethod === m.id 
                            ? "bg-purple-600 text-white shadow-lg" 
                            : "text-gray-500 hover:bg-white/5"
                        }`}
                      >
                        <m.icon size={12} className="mb-0.5" />
                        <span className="text-micro font-black uppercase tracking-tighter">{m.label}</span>
                      </button>
                    ))}
                  </div>

                  {/* Contextual Filter/Channel Selection */}
                  <div className="mt-5 space-y-4">
                     {calcMethod === 'per_person' && (
                       <div className="space-y-4 animate-in fade-in slide-in-from-top-1 duration-300">
                          <div>
                            <p className={field}>{t("exp_filter_functions")}</p>
                            <div className="flex gap-2">
                               {FUNCTIONS.map(fn => (
                                 <button 
                                   key={fn}
                                   onClick={() => toggleFilter(e.id, 'functions', fn)}
                                   className={`flex-1 py-1.5 rounded-lg text-caption font-black uppercase tracking-tight border transition-all ${
                                     (e.headcountFilter?.functions || []).includes(fn)
                                       ? "bg-purple-500/20 border-purple-500/50 text-purple-400"
                                       : "bg-white/2 border-white/5 text-gray-600"
                                   }`}
                                 >
                                   {fn}
                                 </button>
                               ))}
                            </div>
                          </div>
                          <div>
                            <p className={field}>{t("exp_filter_hierarchies")}</p>
                            <div className="flex gap-2">
                               {HIERARCHIES.map(h => (
                                 <button 
                                   key={h}
                                   onClick={() => toggleFilter(e.id, 'hierarchies', h)}
                                   className={`flex-1 py-1.5 rounded-lg text-caption font-black uppercase tracking-tight border transition-all ${
                                     (e.headcountFilter?.hierarchies || []).includes(h)
                                       ? "bg-purple-500/20 border-purple-500/50 text-purple-400"
                                       : "bg-white/2 border-white/5 text-gray-600"
                                   }`}
                                 >
                                   {h === "Leader" ? "LDR" : h === "Member" ? "MBR" : "CEO"}
                                 </button>
                               ))}
                            </div>
                          </div>
                       </div>
                     )}

                     {(calcMethod === 'revenue_ratio' || e.category === 'advertising') && (
                       <div className="animate-in fade-in slide-in-from-top-1 duration-300">
                          <p className={field}>
                             {e.category === 'advertising' ? t("exp_linked_channel_roas") : t("exp_linked_channel")}
                          </p>
                          <div className="flex flex-wrap gap-2.5 p-3.5 rounded-2xl bg-white/3 border border-white/5 min-h-[100px]">
                             {state.config.channels.map(ch => {
                               const isSelected = (e.linkedChannelIds || []).includes(ch.id);
                               return (
                                 <button
                                   key={ch.id}
                                   onClick={() => {
                                     let current = (e.linkedChannelIds || []).filter(id => id !== 'all');
                                     let next = current.includes(ch.id) 
                                       ? current.filter(id => id !== ch.id) 
                                       : [...current, ch.id];
                                     updateExpense(e.id, { linkedChannelIds: next });
                                   }}
                                   className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-small font-black uppercase tracking-tight transition-all border-2 ${
                                     isSelected
                                       ? "bg-purple-600/20 border-purple-600/60 text-purple-400 shadow-[0_0_15px_rgba(147,51,234,0.15)]"
                                       : "bg-white/2 border-white/5 text-gray-600 hover:border-white/10 hover:text-gray-500"
                                   }`}
                                 >
                                    <div className={`w-4 h-4 rounded-full flex items-center justify-center border transition-all ${
                                      isSelected ? "bg-purple-600 border-purple-400" : "bg-white/5 border-white/10"
                                    }`}>
                                       {isSelected && <CheckCircle2 size={10} className="text-white" />}
                                    </div>
                                    {ch.name}
                                 </button>
                               );
                             })}
                             {state.config.channels.length === 0 && (
                               <div className="w-full flex items-center justify-center py-4 text-label text-gray-700 font-bold uppercase tracking-widest italic">
                                  No Active Channels Defined
                               </div>
                             )}
                          </div>
                       </div>
                     )}

                     {calcMethod === 'direct_input' && (
                       <div className="flex items-center justify-between p-3 rounded-xl bg-purple-500/5 border border-purple-500/10 animate-in fade-in slide-in-from-top-1 duration-300">
                           <div className="flex items-center gap-2">
                              <TrendingUp size={12} className="text-purple-400" />
                              <span className="text-label font-bold text-gray-400">{t("exp_use_inflation")}</span>
                           </div>
                           <button 
                             onClick={() => updateExpense(e.id, { useInflation: !e.useInflation })}
                             className={`w-10 h-5 rounded-full relative transition-all duration-300 ${e.useInflation ? "bg-purple-600" : "bg-white/5 border border-white/10"}`}
                           >
                              <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-all duration-300 ${e.useInflation ? "left-6" : "left-1"}`} />
                           </button>
                       </div>
                     )}
                  </div>
                </div>

                {/* 3. Value Setup & Projection */}
                <div className="flex-1 bg-white/3 rounded-2xl p-5 border border-white/5 relative">
                  <div className="absolute -top-2.5 left-5 px-3 bg-background text-caption font-black text-purple-400 uppercase tracking-[0.2em]">{t("exp_calc_method_label")}</div>
                  
                  <div className="h-full flex flex-col justify-center gap-6">
                     {calcMethod === 'revenue_ratio' && (
                        <div className="animate-in zoom-in-95 duration-200">
                           <p className={field}>{t("exp_var_ratio")}</p>
                           <NumericalInput
                             value={(e.variableRatio ?? 0) * 100}
                             locale={locale}
                             min={0}
                             max={100}
                             onChange={(val) => updateExpense(e.id, { variableRatio: val / 100 })}
                             suffix="%"
                             className="!text-xl !font-black !py-4"
                             warningThreshold={50}
                             warningMessage={t("warning_high_ratio")}
                           />
                           <p className="mt-3 text-caption text-gray-600 font-bold uppercase italic tracking-[0.2em]">※ {t("exp_calc_revenue_ratio")} ACTIVE</p>
                        </div>
                     )}

                     {calcMethod === 'per_person' && (
                        <div className="animate-in zoom-in-95 duration-200">
                           <p className={field}>{t("exp_calc_per_person")} (Monthly)</p>
                           <NumericalInput
                             value={e.perPersonAmount || 0}
                             locale={locale}
                             min={0.01}
                             onChange={(val) => updateExpense(e.id, { perPersonAmount: val })}
                             prefix={currency.symbol}
                             className="!text-xl !font-black !py-4"
                           />
                           <div className="mt-4 p-3 rounded-xl bg-purple-500/5 border border-purple-500/10 flex items-center gap-3">
                              <Users size={16} className="text-purple-400 shrink-0" />
                              <p className="text-label text-gray-500 font-medium leading-tight italic">
                                 해당 월의 필터링된 인원수에 단가를 곱하여 산출됩니다.
                              </p>
                           </div>
                        </div>
                     )}

                     {calcMethod === 'direct_input' && (
                        <div className="animate-in zoom-in-95 duration-200">
                           <div className="flex items-center justify-between mb-2">
                              <p className={field}>{t("view_annual")} Amount</p>
                              {isManual && <AlertCircle size={11} className="text-purple-400 animate-pulse" />}
                           </div>
                           <div className="flex items-center gap-3">
                              <NumericalInput
                                value={displayValue}
                                locale={locale}
                                min={0.01}
                                onChange={(val) => updateExpense(e.id, { amountByYear: { ...e.amountByYear, [selectedYear]: val } })}
                                prefix={currency.symbol}
                                className={`!text-xl !font-black !py-4 ${isManual ? "shadow-[0_0_20px_rgba(147,51,234,0.1)] border-purple-500/30" : ""}`}
                              />
                              {isManual && (
                                <button 
                                  onClick={() => resetYearOverride(e.id, selectedYear)}
                                  className="w-12 h-14 flex items-center justify-center rounded-xl bg-purple-500/5 border border-purple-500/20 text-purple-400 hover:bg-purple-500/10 transition-all shrink-0"
                                >
                                  <RotateCcw size={16} />
                                </button>
                              )}
                           </div>
                           {!isManual && (
                              <div className="mt-3 flex items-center justify-between px-1">
                                 <p className="text-caption text-gray-600 font-black uppercase tracking-tight">{t("exp_y1_base_prefix")} {formatCurrency(e.yearlyAmount || 0, currency, locale, true)}</p>
                                 {e.useInflation && (
                                    <span className="text-caption text-purple-400 font-black uppercase tracking-widest flex items-center gap-1 animate-pulse">
                                       <Activity size={10} /> Inflation Synced
                                    </span>
                                 )}
                              </div>
                           )}
                        </div>
                     )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
