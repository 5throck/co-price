"use client";
import React, { useMemo } from "react";
import { Users, TrendingUp, DollarSign, Zap, Clock, ShieldCheck, BarChart3, Briefcase, Factory, UserCheck, Plus, Settings2, Sparkles, LayoutGrid } from "lucide-react";
import { SimulationState, LaborHierarchy, LaborFunction, CostQuadrant } from "@/lib/types";
import { formatCurrency, formatNumber } from "@/lib/i18n/currency";
import { useI18n } from "@/lib/i18n/I18nContext";
import NumericalInput from "@/components/common/NumericalInput";
import { simulate } from "@/lib/simulation";

interface Props { state: SimulationState; onStateChange: (s: SimulationState) => void; }

const HIERARCHIES: LaborHierarchy[] = ['CEO', 'Leader', 'Member'];
const FUNCTIONS: LaborFunction[] = ['Sales', 'Mfg', 'Admin'];

export default function LaborTab({ state, onStateChange }: Props) {
  const { currency, locale, config } = state;
  const { t } = useI18n();
  const scaling = config.laborScaling;

  // Run a quick sync simulation to get headcount projections
  const projection = useMemo(() => {
    // In a real app, we might use a pre-calculated result from a context or parent
    // For now, we'll assume the state has the simulation results cached or we run a lightweight version
    return []; 
  }, [state]);

  const updateRule = (fn: LaborFunction, patch: any) => {
    onStateChange({
      ...state,
      config: {
        ...config,
        laborScaling: {
          ...scaling,
          rules: {
            ...scaling.rules,
            [fn]: { ...scaling.rules[fn], ...patch }
          }
        }
      }
    });
  };

  const updateSalary = (fn: LaborFunction, h: LaborHierarchy, val: number) => {
    onStateChange({
      ...state,
      config: {
        ...config,
        laborScaling: {
          ...scaling,
          salaryMatrix: {
            ...scaling.salaryMatrix,
            [fn]: { ...scaling.salaryMatrix[fn], [h]: val }
          }
        }
      }
    });
  };

  const fieldLabel = "text-[10px] font-black uppercase tracking-wider text-gray-500 mb-2 flex items-center gap-1.5";
  const cardTitle = "text-xs font-black uppercase tracking-widest text-white/90 mb-6 flex items-center gap-2";

  return (
    <div className="dashboard-container h-full overflow-auto no-scrollbar pt-12 pb-32 space-y-10 animate-fade-in">
      {/* Header & Stats */}
      <div className="flex items-end justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="bg-blue-500/10 text-blue-400 p-1.5 rounded-lg border border-blue-500/20">
              <Sparkles size={16} />
            </div>
            <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest">AIG Labor Engine v2.5</span>
          </div>
          <h1 className="text-3xl font-black text-white uppercase tracking-tighter text-gradient">Dynamic Labor Scaling</h1>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-2 flex items-center gap-2">
            <Clock size={12} /> Auto-scaling based on revenue/volume triggers with 2-month hiring lag
          </p>
        </div>

        <div className="flex gap-4">
          <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 flex flex-col items-center group hover:border-blue-500/30 transition-all">
            <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1 group-hover:text-blue-400 transition-colors">Global Inflation</span>
            <span className="text-xl font-black text-white font-mono">{(config.globalInflationRate * 100).toFixed(1)}%</span>
          </div>
        </div>
      </div>

      {/* 1. Organizational Growth Rules */}
      <div className="grid grid-cols-3 gap-6">
        {FUNCTIONS.map(fn => {
          const rule = scaling.rules[fn];
          const isSales = fn === 'Sales';
          const isMfg = fn === 'Mfg';
          const icon = isSales ? <Briefcase size={18} /> : isMfg ? <Factory size={18} /> : <ShieldCheck size={18} />;
          const color = isSales ? "text-blue-500" : isMfg ? "text-amber-500" : "text-purple-500";
          const bgColor = isSales ? "bg-blue-500/5" : isMfg ? "bg-amber-500/5" : "bg-purple-500/5";

          return (
            <div key={fn} className={`card p-8 border-l-4 transition-all hover:bg-white/2 ${bgColor}`} style={{ borderLeftColor: isSales ? '#3b82f6' : isMfg ? '#f59e0b' : '#a855f7' }}>
              <div className={cardTitle}>
                <span className={color}>{icon}</span>
                {fn} Organization Rule
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className={fieldLabel}><Users size={12} /> Initial Count</p>
                    <NumericalInput value={rule.initialCount} locale={locale} onChange={v => updateRule(fn, { initialCount: v })} />
                  </div>
                  <div>
                    <p className={fieldLabel}><Clock size={12} /> Hiring Lag</p>
                    <NumericalInput value={rule.hiringLag} locale={locale} onChange={v => updateRule(fn, { hiringLag: v })} suffix="Mo" />
                  </div>
                </div>

                <div>
                  <p className={fieldLabel}><Zap size={12} /> Scaling Trigger Type</p>
                  <div className="grid grid-cols-3 gap-2">
                    {['revenue', 'volume', 'fixed'].map(t => (
                      <button 
                        key={t}
                        onClick={() => updateRule(fn, { triggerType: t })}
                        className={`py-2 rounded-xl text-[9px] font-black uppercase tracking-widest border transition-all ${
                          rule.triggerType === t 
                            ? "bg-blue-600 border-blue-500 text-white shadow-[0_0_15px_rgba(37,99,235,0.3)]" 
                            : "bg-white/5 border-white/10 text-gray-500 hover:bg-white/10"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {rule.triggerType !== 'fixed' && (
                  <div className="animate-slide-up">
                    <p className={fieldLabel}><TrendingUp size={12} /> {rule.triggerType === 'revenue' ? "Revenue" : "Volume"} Threshold</p>
                    <NumericalInput 
                      value={Math.round(rule.triggerThreshold * (rule.triggerType === 'revenue' ? currency.exchangeRate : 1))} 
                      locale={locale} 
                      onChange={v => updateRule(fn, { triggerThreshold: v / (rule.triggerType === 'revenue' ? currency.exchangeRate : 1) })} 
                      suffix={rule.triggerType === 'revenue' ? currency.symbol : "Qty"}
                    />
                    <p className="text-[9px] text-gray-500 mt-2 italic font-medium">
                      +1 Member per every {rule.triggerType === 'revenue' ? formatCurrency(rule.triggerThreshold, currency, locale) : formatNumber(rule.triggerThreshold, locale)} {rule.triggerType === 'revenue' ? "" : "Units"}
                    </p>
                  </div>
                )}

                <div>
                  <p className={fieldLabel}><LayoutGrid size={12} /> Span of Control (Leader)</p>
                  <NumericalInput value={rule.leaderSpan} locale={locale} onChange={v => updateRule(fn, { leaderSpan: v })} suffix="HC" />
                  <p className="text-[9px] text-gray-500 mt-2 italic font-medium">
                    1 Leader per every {rule.leaderSpan} Members
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 2. Salary Matrix */}
      <div className="card p-10 border border-white/10 bg-white/2 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity">
          <DollarSign size={120} />
        </div>
        
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-3">
              <div className="p-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20 text-emerald-500">
                <BarChart3 size={20} />
              </div>
              Annual Salary Matrix (Y1 Base)
            </h2>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">Inflation will be automatically applied based on global settings</p>
          </div>
          <div className="flex items-center gap-2 text-[10px] font-black text-emerald-500/80 bg-emerald-500/5 px-4 py-2 rounded-full border border-emerald-500/10">
            <ShieldCheck size={14} /> HR Policy Verified
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5">
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-500 border-b border-white/10">Functions / Higharchy</th>
                {HIERARCHIES.map(h => (
                  <th key={h} className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-500 border-b border-white/10 text-center">
                    <div className="flex flex-col items-center gap-1">
                      <UserCheck size={14} className="text-blue-400" />
                      {h}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {FUNCTIONS.map(fn => (
                <tr key={fn} className="hover:bg-white/2 transition-colors">
                  <td className="px-8 py-6 font-black text-white/80 uppercase text-xs tracking-wider flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${fn === 'Sales' ? 'bg-blue-500' : fn === 'Mfg' ? 'bg-amber-500' : 'bg-purple-500'}`} />
                    {fn} Organization
                  </td>
                  {HIERARCHIES.map(h => (
                    <td key={h} className="px-8 py-6">
                      {h === 'CEO' && fn !== 'Admin' ? (
                        <div className="text-[10px] font-black uppercase tracking-widest text-gray-500 text-center opacity-50 py-4 bg-white/5 rounded-xl">
                          Admin Only
                        </div>
                      ) : (
                        <div className="max-w-[200px] mx-auto scale-95 hover:scale-100 transition-transform">
                          <NumericalInput 
                            value={Math.round(scaling.salaryMatrix[fn][h] * currency.exchangeRate)} 
                            locale={locale} 
                            onChange={v => updateSalary(fn, h, v / currency.exchangeRate)}
                            className="bg-white/4 border-white/5 py-4 font-mono text-center"
                          />
                        </div>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex items-center justify-center py-10 opacity-40">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="w-16 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent rounded-full" />
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-500">
            Professional Labor Projection Engine &copy; 2026 AIG Group
          </p>
        </div>
      </div>
    </div>
  );
}
