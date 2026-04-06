"use client";
import React, { useState, useCallback } from "react";
import { PlusCircle, Trash2, CreditCard, PieChart, TrendingUp, DollarSign, FileJson, RotateCcw, AlertCircle, CheckCircle2, ChevronRight, Layers, Minus, Plus } from "lucide-react";
import { SimulationState, CostItem, ExpenseCategory, CostQuadrant } from "@/lib/types";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/i18n/currency";
import { DEFAULT_SGA_ITEMS } from "@/lib/constants/templates";
import { SGA_COST_PRESETS } from "@/lib/constants/costPresets";
import { useI18n } from "@/lib/i18n/I18nContext";
import NumericalInput from "@/components/common/NumericalInput";

interface Props { state: SimulationState; onStateChange: (s: SimulationState) => void; }

const CATEGORIES: { value: ExpenseCategory; label: string }[] = [
  { value: "fixed_sga", label: "Fixed SG&A" },
  { value: "variable_sga", label: "Variable SG&A" },
  { value: "advertising", label: "Advertising & Marketing" },
  { value: "channel_commission", label: "Channel Commission" },
  { value: "mfg_overhead", label: "Mfg. Overhead" },
];

export default function ExpensesTab({ state, onStateChange }: Props) {
  const { currency, locale, expenses } = state;
  const { t } = useI18n();
  const [selectedYear, setSelectedYear] = useState(1);

  const addExpense = useCallback((template?: typeof DEFAULT_SGA_ITEMS[0]) => {
    const newE: CostItem = {
      id: `e${Date.now() + Math.random()}`, 
      name: template?.name || "New Expense", 
      category: template?.category || "fixed_sga",
      isVariable: template?.isVariable || false, 
      yearlyAmount: 1000000 / currency.exchangeRate,
      variableRatio: template?.isVariable ? 0.01 : undefined,
      monthlyDistribution: Array(12).fill(1),
      monthlyAmounts: [],
      amountByYear: {},
      costQuadrant: template?.isVariable ? 'indirectVariable' : 'indirectFixed',
    };
    onStateChange({ ...state, expenses: [...expenses, newE] });
  }, [state, expenses, onStateChange, currency.exchangeRate]);

  const loadTemplates = useCallback(() => {
    const newItems: CostItem[] = DEFAULT_SGA_ITEMS.map((t, i) => ({
      id: `et-${Date.now()}-${i}`,
      name: t.name,
      category: t.category,
      isVariable: t.isVariable,
      yearlyAmount: (t.isVariable ? 0 : 12000000) / currency.exchangeRate,
      variableRatio: t.isVariable ? 0.02 : undefined,
      monthlyDistribution: Array(12).fill(1),
      monthlyAmounts: [],
      amountByYear: {},
      costQuadrant: t.isVariable ? 'indirectVariable' : 'indirectFixed',
    }));
    onStateChange({ ...state, expenses: [...expenses, ...newItems] });
  }, [state, expenses, onStateChange, currency.exchangeRate]);

  const updateExpense = useCallback((id: string, patch: Partial<CostItem>) => {
    onStateChange({ ...state, expenses: expenses.map(e => e.id === id ? { ...e, ...patch } : e) });
  }, [state, expenses, onStateChange]);

  const removeExpense = useCallback((id: string) => {
    onStateChange({ ...state, expenses: expenses.filter(e => e.id !== id) });
  }, [state, expenses, onStateChange]);

  const resetYearOverride = (id: string, year: number) => {
    const item = expenses.find(e => e.id === id);
    if (!item) return;
    const nextOverrides = { ...item.amountByYear };
    delete nextOverrides[year];
    updateExpense(id, { amountByYear: nextOverrides });
  };

  const field = "text-[10px] font-black uppercase tracking-wider text-gray-500 mb-2";
  const inp = "w-full bg-white/4 border border-white/8 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500/50 transition-all";

  // Year Summaries
  const yearSummaries = Array.from({ length: state.config.simulationPeriodYears || 5 }, (_, i) => i + 1).map(yr => {
    const totalFixed = expenses.filter(e => !e.isVariable).reduce((s, e) => s + (e.amountByYear?.[yr] ?? e.yearlyAmount ?? 0), 0);
    return { yr, totalFixed };
  });

  return (
    <div className="dashboard-container h-full overflow-auto no-scrollbar pt-12 pb-24 space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white uppercase tracking-tight text-gradient">{t("nav_expenses")}</h1>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">Operational Excellence & Fixed/Variable Expense Management</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => {
              const newItems: CostItem[] = SGA_COST_PRESETS.map((p, i) => ({
                id: `sp-${Date.now()}-${i}`,
                name: p.name,
                category: p.quadrant.includes('Variable') ? 'variable_sga' : 'fixed_sga',
                isVariable: p.quadrant.includes('Variable'),
                yearlyAmount: p.quadrant.includes('Variable') ? 0 : 5000000 / currency.exchangeRate,
                variableRatio: p.quadrant.includes('Variable') ? 0.01 : undefined,
                monthlyDistribution: Array(12).fill(1),
                monthlyAmounts: [],
                amountByYear: {},
                costQuadrant: p.quadrant as CostQuadrant
              }));
              onStateChange({ ...state, expenses: [...expenses, ...newItems] });
            }} 
            className="px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-wider text-gray-400 border border-white/10 hover:bg-white/5 transition-all flex items-center gap-2"
          >
            <PieChart size={14} /> Load Presets
          </button>
          <button onClick={loadTemplates} className="px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-wider text-gray-400 border border-white/10 hover:bg-white/5 transition-all flex items-center gap-2">
            <FileJson size={14} /> Templates
          </button>
          <button onClick={() => addExpense()} className="btn-premium !bg-purple-600 !shadow-purple-600/20 hover:!bg-purple-500">
            <PlusCircle size={16} /> Add Item
          </button>
        </div>
      </div>

      {/* Global Year Navigation */}
      <div className="flex bg-white/5 rounded-2xl p-1.5 border border-white/10 w-fit">
        {yearSummaries.map(ys => (
          <button 
            key={ys.yr} 
            onClick={() => setSelectedYear(ys.yr)} 
            className={`min-w-[140px] px-8 py-4 rounded-2xl transition-all relative ${
              selectedYear === ys.yr 
                ? "bg-purple-600 text-white shadow-[0_0_20px_rgba(147,51,234,0.4)]" 
                : "text-gray-500 hover:bg-white/5 hover:text-gray-300"
            }`}
          >
            <div className="text-[9px] font-black uppercase tracking-widest opacity-60 mb-1">{t("view_annual")} {ys.yr}</div>
            <div className="text-sm font-black font-mono">{formatCurrency(ys.totalFixed, currency, locale)}</div>
            {selectedYear === ys.yr && (
               <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_10px_#fff]" />
            )}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4">
        {expenses.length === 0 && (
          <div className="card py-32 text-center flex flex-col items-center justify-center opacity-30">
            <Layers size={64} strokeWidth={1} />
            <p className="mt-4 font-black uppercase tracking-widest text-sm">Expense list is empty</p>
          </div>
        )}

        {expenses.map(e => {
          const isManual = e.amountByYear?.[selectedYear] !== undefined;
          const displayValue = e.amountByYear?.[selectedYear] ?? (e.yearlyAmount || 0);

          return (
            <div key={e.id} className="card p-6 border-l-4 border-purple-500/30 group transition-all hover:bg-white/2 animate-slide-up">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center justify-center shrink-0">
                  <CreditCard size={20} className="text-purple-400" />
                  <span className="text-[8px] font-black text-gray-600 mt-1">Y{selectedYear}</span>
                </div>

                <div className="flex-1 grid grid-cols-12 gap-6">
                  {/* Basic Info */}
                  <div className="col-span-3">
                    <p className={field}>Expense Name</p>
                    <input className={inp} value={e.name} onChange={evt => updateExpense(e.id, { name: evt.target.value })} />
                    <select className={`${inp} mt-2 text-[10px] font-bold`} value={e.category} onChange={evt => updateExpense(e.id, { category: evt.target.value as any })}>
                      {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                    </select>
                    <p className={`${field} mt-4`}>Cost Quadrant (Accounting)</p>
                    <select 
                      className={`${inp} text-[10px] font-bold text-purple-400 capitalize`} 
                      value={e.costQuadrant || (e.isVariable ? 'indirectVariable' : 'indirectFixed')} 
                      onChange={evt => updateExpense(e.id, { costQuadrant: evt.target.value as CostQuadrant })}
                    >
                      <option value="directVariable">Direct Variable</option>
                      <option value="directFixed">Direct Fixed</option>
                      <option value="indirectVariable">Indirect Variable (SGA)</option>
                      <option value="indirectFixed">Indirect Fixed (SGA)</option>
                    </select>
                  </div>

                  {/* Manual Override Zone (Year Specific) */}
                  <div className="col-span-4 bg-white/3 rounded-2xl p-4 border border-white/5 relative">
                    <div className="absolute -top-2 left-4 px-2 bg-[#0d0d0f] text-[9px] font-black text-purple-400 uppercase tracking-widest">Year {selectedYear} Configuration</div>
                    
                    <div className="space-y-4">
                      {e.isVariable ? (
                        <div className="flex gap-6">
                          <div className="flex-1">
                            <p className={field}>Variable Ratio (%)</p>
                            <NumericalInput
                              value={(e.variableRatio ?? 0) * 100}
                              locale={locale}
                              onChange={(val) => updateExpense(e.id, { variableRatio: val / 100 })}
                              suffix="%"
                            />
                          </div>
                          {e.category === 'channel_commission' && (
                             <div className="flex-1">
                               <p className={field}>Linked Channel</p>
                               <select className={inp} value={e.linkedChannelId || ''} onChange={evt => updateExpense(e.id, { linkedChannelId: evt.target.value })}>
                                 <option value="">All Channels</option>
                                 {state.config.channels.map(ch => <option key={ch.id} value={ch.id}>{ch.name}</option>)}
                               </select>
                             </div>
                          )}
                        </div>
                      ) : (
                        <div>
                          <div className="flex items-center justify-between mb-2 px-1">
                            <p className={field}>{t("view_annual")} {selectedYear} Amount</p>
                            {isManual && <AlertCircle size={10} className="text-purple-400 animate-pulse" />}
                          </div>
                          <div className="flex items-center gap-4">
                             <NumericalInput
                               value={Math.round(displayValue * currency.exchangeRate)}
                               locale={locale}
                               onChange={(val) => updateExpense(e.id, { amountByYear: { ...e.amountByYear, [selectedYear]: val / currency.exchangeRate } })}
                               className={isManual ? "shadow-[0_0_15px_rgba(147,51,234,0.15)]" : ""}
                             />
                             {isManual && (
                               <button 
                                 onClick={() => resetYearOverride(e.id, selectedYear)}
                                 className="shrink-0 w-12 h-12 flex items-center justify-center rounded-xl text-purple-400 hover:bg-purple-500/10 border border-purple-500/20"
                                 title="Reset to Y1 Default"
                               >
                                 <RotateCcw size={14} />
                               </button>
                             )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Parameters & Distribution */}
                  <div className="col-span-4">
                    <p className={field}>Monthly Weight Distribution</p>
                    <div className="flex gap-1 h-12 items-end">
                       {e.monthlyDistribution.map((w, i) => (
                         <div 
                           key={i} 
                           className="flex-1 bg-purple-500/20 rounded-t hover:bg-purple-500/40 transition-all cursor-pointer"
                           style={{ height: `${(w / Math.max(...e.monthlyDistribution, 1)) * 100}%` }}
                           onClick={() => {
                             const next = [...e.monthlyDistribution];
                             next[i] = (next[i] % 3) + 1; // Simple cycle for weight
                             updateExpense(e.id, { monthlyDistribution: next });
                           }}
                           title={`Month ${i+1}: Weight ${w}`}
                         />
                       ))}
                    </div>
                    {!e.isVariable && (
                      <div className="mt-2 text-[9px] text-gray-500 font-bold uppercase tracking-widest flex justify-between">
                         <span>Y1 Base: {formatCurrency(e.yearlyAmount || 0, currency, locale)}</span>
                         <span className="text-purple-400">Fixed Cost</span>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="col-span-1 flex items-center justify-end">
                    <button onClick={() => removeExpense(e.id)} className="text-gray-600 hover:text-red-400 transition-all p-2 hover:bg-red-500/5 rounded-lg">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Status Bar */}
              {!e.isVariable && (
                <div className="mt-4 flex items-center justify-between pl-18 py-2 border-t border-white/5">
                   <div className="text-[9px] font-black uppercase tracking-widest flex items-center gap-4">
                      <div className="text-gray-500">Avg Monthly: <span className="text-white">{formatCurrency(displayValue/12, currency, locale)}</span></div>
                      {isManual ? (
                        <div className="text-purple-400 flex items-center gap-1 bg-purple-500/5 px-2 py-0.5 rounded-full border border-purple-500/10">
                           <AlertCircle size={10} /> Year {selectedYear} Override Active
                        </div>
                      ) : (
                        <div className="text-gray-600 flex items-center gap-1">
                           <CheckCircle2 size={10} /> Using Y1 Default
                        </div>
                      )}
                   </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
