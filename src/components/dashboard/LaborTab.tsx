"use client";
import React, { useState, useCallback } from "react";
import { PlusCircle, Trash2, Users, TrendingUp, RotateCcw, AlertCircle, CheckCircle2, ChevronRight, FileJson } from "lucide-react";
import { SimulationState, LaborItem } from "@/lib/types";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/i18n/currency";
import { calculateLaborCostSync } from "@/lib/simulation";
import { INITIAL_LABOR_TEMPLATES } from "@/lib/constants/templates";

interface Props { state: SimulationState; onStateChange: (s: SimulationState) => void; }

const CATEGORIES: LaborItem["category"][] = ["Sales", "Admin", "Exec", "Mfg"];

export default function LaborTab({ state, onStateChange }: Props) {
  const { currency, locale, labor } = state;
  const [selectedYear, setSelectedYear] = useState(1);

  const addLabor = useCallback((template?: typeof INITIAL_LABOR_TEMPLATES[0]) => {
    const newL: LaborItem = {
      id: `l${Date.now() + Math.random()}`, 
      category: (template?.category as LaborItem["category"]) || "Sales", 
      title: template?.title || "New Role",
      count: 1, 
      baseSalary: 3000000 / currency.exchangeRate, 
      bonusRatio: 10,
      benefitsRatio: 9.5, 
      severanceRatio: 8.5, 
      annualIncreaseRate: 3,
      headcountByYear: {},
      salaryByYear: {},
    };
    onStateChange({ ...state, labor: [...labor, newL] });
  }, [state, onStateChange, labor, currency.exchangeRate]);

  const loadTemplates = useCallback(() => {
    const newItems: LaborItem[] = INITIAL_LABOR_TEMPLATES.map((t, i) => ({
      id: `lt-${Date.now()}-${i}`,
      category: t.category as LaborItem["category"],
      title: t.title,
      count: 1,
      baseSalary: 3500000 / currency.exchangeRate,
      bonusRatio: 10,
      benefitsRatio: 9.5,
      severanceRatio: 8.5,
      annualIncreaseRate: 3,
      headcountByYear: {},
      salaryByYear: {},
    }));
    onStateChange({ ...state, labor: [...labor, ...newItems] });
  }, [state, onStateChange, labor, currency.exchangeRate]);

  const updateLabor = useCallback((id: string, patch: Partial<LaborItem>) => {
    onStateChange({ ...state, labor: labor.map(l => l.id === id ? { ...l, ...patch } : l) });
  }, [state, labor, onStateChange]);

  const removeLabor = useCallback((id: string) => {
    onStateChange({ ...state, labor: labor.filter(l => l.id !== id) });
  }, [state, labor, onStateChange]);

  const resetYearOverride = (id: string, year: number) => {
    const item = labor.find(l => l.id === id);
    if (!item) return;
    
    const nextHeadcount = { ...item.headcountByYear };
    const nextSalary = { ...item.salaryByYear };
    delete nextHeadcount[year];
    delete nextSalary[year];
    
    updateLabor(id, { headcountByYear: nextHeadcount, salaryByYear: nextSalary });
  };

  const field = "text-[10px] font-black uppercase tracking-wider text-gray-500 mb-1";
  const inp = "w-full bg-white/4 border border-white/8 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-all";
  const num = "w-full bg-white/4 border border-white/8 rounded-lg px-3 py-2 text-sm text-white text-right focus:outline-none focus:border-blue-500/50 transition-all";

  // Year summaries
  const yearSummaries = Array.from({ length: state.config.simulationPeriodYears || 5 }, (_, i) => i + 1).map(yr => {
    const sgaLaborItems = labor.filter(l => l.category !== "Mfg");
    const mfgLaborItems = labor.filter(l => l.category === "Mfg");
    
    const sgaLabor = sgaLaborItems.reduce((s, l) => s + calculateLaborCostSync(l, yr) * 12, 0);
    const mfgLabor = mfgLaborItems.reduce((s, l) => s + calculateLaborCostSync(l, yr) * 12, 0);
    const headcount = labor.reduce((s, l) => s + (l.headcountByYear?.[yr] ?? l.count), 0);
    
    return { yr, sgaLabor, mfgLabor, total: sgaLabor + mfgLabor, headcount };
  });

  return (
    <div className="p-6 space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white uppercase tracking-tight text-gradient">Labor Cost & Org Structure</h1>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">
            Hybrid Calculation Engine: Multi-Year HC & Salary Optimization
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={loadTemplates} className="px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider text-gray-400 border border-white/10 hover:bg-white/5 transition-all flex items-center gap-2">
            <FileJson size={14} /> Load Templates
          </button>
          <button onClick={() => addLabor()} className="btn-premium">
            <PlusCircle size={16} /> Add Custom Role
          </button>
        </div>
      </div>

      {/* Global Year Navigation */}
      <div className="flex bg-white/5 rounded-2xl p-1.5 border border-white/10 w-fit">
        {yearSummaries.map(ys => (
          <button 
            key={ys.yr} 
            onClick={() => setSelectedYear(ys.yr)} 
            className={`min-w-[120px] px-6 py-3 rounded-xl transition-all relative ${
              selectedYear === ys.yr 
                ? "bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)]" 
                : "text-gray-500 hover:bg-white/5 hover:text-gray-300"
            }`}
          >
            <div className="text-[9px] font-black uppercase tracking-widest opacity-60 mb-1">Year {ys.yr}</div>
            <div className="text-sm font-black">{formatCurrency(ys.total, currency, locale)}</div>
            {selectedYear === ys.yr && (
               <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_10px_#fff]" />
            )}
          </button>
        ))}
      </div>

      {/* Overview Cards for Selected Year */}
      <div className="grid grid-cols-4 gap-4 animate-slide-up">
        {[
          { label: `Year ${selectedYear} Total HC`, value: `${yearSummaries[selectedYear-1].headcount} People`, color: "border-blue-500/30 bg-blue-500/5 text-blue-400" },
          { label: "SGA Labor (Annual)", value: formatCurrency(yearSummaries[selectedYear-1].sgaLabor, currency, locale), color: "border-purple-500/30 bg-purple-500/5 text-purple-400" },
          { label: "Mfg Labor (Annual)", value: formatCurrency(yearSummaries[selectedYear-1].mfgLabor, currency, locale), color: "border-amber-500/30 bg-amber-500/5 text-amber-400" },
          { label: "Avg. Cost / HC", value: formatCurrency(yearSummaries[selectedYear-1].total / (yearSummaries[selectedYear-1].headcount || 1), currency, locale), color: "border-emerald-500/30 bg-emerald-500/5 text-emerald-400" },
        ].map(k => (
          <div key={k.label} className={`rounded-2xl p-5 border ${k.color}`}>
            <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-2">{k.label}</p>
            <p className="text-2xl font-black">{k.value}</p>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        {labor.length === 0 && (
          <div className="card py-32 text-center flex flex-col items-center justify-center opacity-30">
            <Users size={64} strokeWidth={1} />
            <p className="mt-4 font-black uppercase tracking-widest text-sm">Organizational chart is empty</p>
          </div>
        )}

        {labor.map(l => {
          const isManualHC = l.headcountByYear?.[selectedYear] !== undefined;
          const isManualSalary = l.salaryByYear?.[selectedYear] !== undefined;
          const isMfg = l.category === "Mfg";
          const themeColor = isMfg ? "amber" : "blue";
          
          // Auto-calc values for reference
          const autoIncreaseFactor = Math.pow(1 + l.annualIncreaseRate / 100, selectedYear - 1);
          const autoSalaryAnnual = l.baseSalary * autoIncreaseFactor * 12 * (1 + l.bonusRatio / 100);
          
          return (
            <div key={l.id} className="card p-6 border-l-4 group transition-all hover:bg-white/2" style={{ borderColor: isMfg ? "#f59e0b50" : "#3b82f650" }}>
              <div className="flex items-start gap-6">
                {/* ID & Type Icon */}
                <div className={`w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center justify-center shrink-0`}>
                  <Users size={20} className={isMfg ? "text-amber-500" : "text-blue-500"} />
                  <span className="text-[8px] font-black text-gray-600 mt-1 uppercase">Y{selectedYear}</span>
                </div>

                <div className="flex-1 grid grid-cols-12 gap-6">
                  {/* Basic Info */}
                  <div className="col-span-3">
                    <p className={field}>Job Title & Function</p>
                    <input className={inp} value={l.title} onChange={e => updateLabor(l.id, { title: e.target.value })} />
                    <select className={`${inp} mt-2 text-[10px] font-bold`} value={l.category} onChange={e => updateLabor(l.id, { category: e.target.value as any })}>
                      {CATEGORIES.map(c => <option key={c} value={c}>{c} Organization</option>)}
                    </select>
                  </div>

                  {/* Year Specific Configuration (The "Override" Zone) */}
                  <div className="col-span-4 bg-white/3 rounded-2xl p-4 border border-white/5 relative">
                    <div className="absolute -top-2 left-4 px-2 bg-[#0d0d0f] text-[9px] font-black text-blue-400 uppercase tracking-widest">Year {selectedYear} Override</div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                           <p className={field}>Headcount</p>
                           {isManualHC && <AlertCircle size={10} className="text-blue-400 animate-pulse" />}
                        </div>
                        <input 
                          type="number" 
                          className={`${num} ${isManualHC ? "border-blue-500/50 bg-blue-500/10" : ""}`}
                          value={l.headcountByYear?.[selectedYear] ?? l.count}
                          onChange={e => updateLabor(l.id, { headcountByYear: { ...l.headcountByYear, [selectedYear]: +e.target.value } })}
                        />
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                           <p className={field}>Annual Base + Bonus</p>
                           {isManualSalary && <AlertCircle size={10} className="text-blue-400 animate-pulse" />}
                        </div>
                        <input 
                          type="number" 
                          className={`${num} ${isManualSalary ? "border-blue-500/50 bg-blue-500/10" : ""}`}
                          value={Math.round((l.salaryByYear?.[selectedYear] ?? (autoSalaryAnnual / currency.exchangeRate)) * currency.exchangeRate)}
                          onChange={e => updateLabor(l.id, { salaryByYear: { ...l.salaryByYear, [selectedYear]: +e.target.value / currency.exchangeRate } })}
                        />
                      </div>
                    </div>
                    
                    {(isManualHC || isManualSalary) && (
                      <button 
                        onClick={() => resetYearOverride(l.id, selectedYear)}
                        className="mt-3 w-full flex items-center justify-center gap-2 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest text-blue-400 hover:bg-blue-500/10 transition-all border border-blue-500/20"
                      >
                        <RotateCcw size={10} /> Reset to Auto-Calc
                      </button>
                    )}
                  </div>

                  {/* Static Logic Parameters (Always applied) */}
                  <div className="col-span-4 grid grid-cols-2 gap-x-6 gap-y-4">
                     <div>
                        <p className={field}>Benefits %</p>
                        <div className="flex items-center gap-1">
                          <input type="number" step="0.1" className={num} value={l.benefitsRatio} onChange={e => updateLabor(l.id, { benefitsRatio: +e.target.value })} />
                          <span className="text-gray-600 text-xs text-bold">%</span>
                        </div>
                     </div>
                     <div>
                        <p className={field}>Severance %</p>
                        <div className="flex items-center gap-1">
                          <input type="number" step="0.1" className={num} value={l.severanceRatio} onChange={e => updateLabor(l.id, { severanceRatio: +e.target.value })} />
                          <span className="text-gray-600 text-xs text-bold">%</span>
                        </div>
                     </div>
                     <div>
                       <p className={field}>Y1 Base Base Salary</p>
                       <input type="number" className={num} value={Math.round(l.baseSalary * currency.exchangeRate)} onChange={e => updateLabor(l.id, { baseSalary: +e.target.value / currency.exchangeRate })} />
                     </div>
                     <div>
                        <p className={field}>Annual Growth Rate %</p>
                        <div className="flex items-center gap-1">
                          <TrendingUp size={12} className="text-emerald-500/50" />
                          <input type="number" step="0.1" className={num} value={l.annualIncreaseRate} onChange={e => updateLabor(l.id, { annualIncreaseRate: +e.target.value })} />
                          <span className="text-gray-600 text-xs text-bold">%</span>
                        </div>
                     </div>
                  </div>

                  {/* Actions */}
                  <div className="col-span-1 flex flex-col items-center justify-center gap-4 border-l border-white/5 pl-4">
                     <button onClick={() => removeLabor(l.id)} className="text-gray-600 hover:text-red-400 transition-all p-2 rounded-lg hover:bg-red-500/5"><Trash2 size={20} /></button>
                  </div>
                </div>
              </div>

              {/* Real-time Result Summary */}
              <div className="mt-6 flex items-center justify-between pl-16 py-3 border-t border-white/5">
                 <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500">Monthly Avg / Person:</span>
                      <span className="text-white">{formatCurrency(calculateLaborCostSync(l, selectedYear) / (l.headcountByYear?.[selectedYear] ?? l.count), currency, locale)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500">Year {selectedYear} Total Cost:</span>
                      <span className="text-emerald-400">{formatCurrency(calculateLaborCostSync(l, selectedYear) * 12, currency, locale)}</span>
                    </div>
                 </div>
                 <div className="flex items-center gap-2">
                    {(!isManualHC && !isManualSalary) ? (
                      <div className="flex items-center gap-1.5 text-[9px] font-black text-emerald-500/60 uppercase tracking-widest bg-emerald-500/5 px-2 py-1 rounded-full border border-emerald-500/10">
                        <CheckCircle2 size={10} /> Auto-Calculating via Growth Rate
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 text-[9px] font-black text-blue-500/60 uppercase tracking-widest bg-blue-500/5 px-2 py-1 rounded-full border border-blue-500/10">
                        <AlertCircle size={10} /> Manual Mode: Overriding Year {selectedYear}
                      </div>
                    )}
                 </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
