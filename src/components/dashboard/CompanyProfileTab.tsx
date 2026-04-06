"use client";
import React, { useCallback } from "react";
import { Building2, AlignLeft, Calendar, Building, Info, CheckCircle2, Target, BarChart3, Clock, Wallet, Calculator } from "lucide-react";
import { SimulationState } from "@/lib/types";
import { INDUSTRY_BENCHMARKS } from "@/lib/constants/benchmarks";
import { useI18n } from "@/lib/i18n/I18nContext";
import NumericalInput from "@/components/common/NumericalInput";

interface Props { 
  state: SimulationState; 
  onStateChange: (s: SimulationState) => void; 
}

export default function CompanyProfileTab({ state, onStateChange }: Props) {
  const { project, locale, config } = state;
  const { t } = useI18n();

  const updateProject = useCallback((patch: Partial<typeof project>) => {
    onStateChange({ 
      ...state, 
      project: { 
        id: project?.id || 'acme', 
        createdAt: project?.createdAt || new Date(), 
        name: project?.name || '', 
        industry: project?.industry || 'fashion', 
        ...patch 
      } 
    });
  }, [state, onStateChange, project]);

  const selectedBenchmark = INDUSTRY_BENCHMARKS[project?.industry || 'fashion'] || INDUSTRY_BENCHMARKS.fashion;

  const field = "text-[10px] font-black uppercase tracking-wider text-gray-500 mb-2";
  const sel = "w-full bg-white/4 border border-white/8 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500/50 appearance-none transition-all";

  return (
    <div className="dashboard-container h-full overflow-auto no-scrollbar pt-12 pb-24 space-y-6">
      <div>
        <h1 className="text-2xl font-black text-white uppercase tracking-tight text-gradient">System Configuration</h1>
        <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">Foundational settings & industry strategy guidelines</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-8 space-y-6 backdrop-blur-3xl">
            <h2 className="text-xs font-black text-white/90 uppercase tracking-[0.2em] flex items-center gap-3">
              <Building className="text-blue-500" size={16} /> Organization Profile
            </h2>
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-2">
                <p className={field}><Building2 size={12} className="inline mr-2 opacity-50" /> Project Title</p>
                <input 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-all" 
                  value={project?.name || ''} 
                  onChange={e => updateProject({ name: e.target.value })} 
                  placeholder="e.g. ACME Corp" 
                />
              </div>
              <div className="space-y-2">
                <p className={field}><AlignLeft size={12} className="inline mr-2 opacity-50" /> Industry Sector</p>
                <div className="relative">
                  <select 
                    className={sel}
                    value={project?.industry || 'fashion'}
                    onChange={e => {
                       const ind = e.target.value;
                       const bench = INDUSTRY_BENCHMARKS[ind] || INDUSTRY_BENCHMARKS.fashion;
                       onStateChange({ 
                        ...state, 
                        project: { ...project!, industry: ind },
                        config: { ...config, targetMultiplier: bench.defaultMultiplier }
                      });
                    }}
                  >
                    {Object.values(INDUSTRY_BENCHMARKS).map(b => (
                      <option key={b.id} value={b.id} className="bg-[#0a0a0b] text-white">{b.name}</option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-40 text-[10px]">▼</div>
                </div>
              </div>
              
              <div className="space-y-4 pt-4 border-t border-white/5">
                <p className={field}><Target size={12} className="inline mr-2 text-emerald-400" /> Strategic Target Multiplier</p>
                <NumericalInput
                  value={config.targetMultiplier || selectedBenchmark.defaultMultiplier}
                  locale={locale}
                  decimals={1}
                  onChange={(val) => onStateChange({ ...state, config: { ...config, targetMultiplier: val } })}
                  suffix="X"
                  icon={<BarChart3 size={16} />}
                />
              </div>

              <div className="space-y-4 pt-4 border-t border-white/5">
                <p className={field}><Clock size={12} className="inline mr-2 text-amber-400" /> Simulation Horizon</p>
                <NumericalInput
                  value={config.simulationPeriodYears}
                  locale={locale}
                  onChange={(val) => onStateChange({ ...state, config: { ...config, simulationPeriodYears: Math.max(1, Math.min(10, val)) } })}
                  suffix="YRS"
                />
              </div>

              {/* --- New Financial Foundation Section --- */}
              <div className="col-span-2 pt-8 border-t border-white/5">
                <h3 className="text-xs font-black text-white/80 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <Wallet className="text-blue-400" size={14} /> Financial Foundation
                </h3>
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <p className={field}><Target size={12} className="inline mr-2 text-blue-400" /> Capital Stock (자본금)</p>
                    <NumericalInput
                      value={config.capitalStock || 0}
                      locale={locale}
                      onChange={(val) => onStateChange({ ...state, config: { ...config, capitalStock: val } })}
                      prefix={state.currency.symbol}
                      icon={<Calculator size={14} />}
                    />
                    <p className="text-[10px] text-gray-600 font-medium leading-relaxed italic">Initial paid-in capital. Defines the starting cash and total equity for the simulation.</p>
                  </div>
                  <div className="space-y-6">
                    <p className={field}><BarChart3 size={12} className="inline mr-2 text-purple-400" /> Operational Cycle (Working Capital)</p>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="space-y-2">
                        <p className="text-[9px] font-bold text-gray-500 uppercase tracking-wider">AR Days</p>
                        <NumericalInput
                          value={config.arDays || 30}
                          locale={locale}
                          onChange={(val) => onStateChange({ ...state, config: { ...config, arDays: val } })}
                          suffix="d"
                        />
                      </div>
                      <div className="space-y-2">
                        <p className="text-[9px] font-bold text-gray-500 uppercase tracking-wider">Inv Days</p>
                        <NumericalInput
                          value={config.inventoryDays || 45}
                          locale={locale}
                          onChange={(val) => onStateChange({ ...state, config: { ...config, inventoryDays: val } })}
                          suffix="d"
                        />
                      </div>
                      <div className="space-y-2">
                        <p className="text-[9px] font-bold text-gray-500 uppercase tracking-wider">AP Days</p>
                        <NumericalInput
                          value={config.apDays || 30}
                          locale={locale}
                          onChange={(val) => onStateChange({ ...state, config: { ...config, apDays: val } })}
                          suffix="d"
                        />
                      </div>
                    </div>
                    <p className="text-[10px] text-gray-600 font-medium leading-relaxed">DSO/DIO/DPO settings to simulate liquidity and cash conversion cycles.</p>
                  </div>
                </div>
              </div>

              <div className="col-span-2 pt-6 border-t border-white/5 opacity-40">
                <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest leading-relaxed">System Initialization: {project?.createdAt?.toLocaleDateString(state.locale === 'ko' ? 'ko-KR' : 'en-US')}</p>
                <p className="text-[8px] text-gray-600 font-medium uppercase tracking-[0.1em] mt-1">Foundation for AIG P&L Architecture and Tax Matrix.</p>
              </div>
            </div>
          </div>

          {/* Industry Specific Benchmarking Guide */}
          <div className="card p-8 border-l-4 border-l-blue-500/50 bg-blue-600/5 space-y-5">
             <div className="flex items-center justify-between">
                <h2 className="text-xs font-black text-white/90 uppercase tracking-[0.2em] flex items-center gap-3">
                  <Info className="text-blue-400" size={16} /> Industry Strategy Guideline
                </h2>
                <div className="px-3 py-1 bg-blue-500/20 rounded-full border border-blue-500/30 text-[9px] font-black text-blue-300 uppercase tracking-widest">
                  Expert Insight
                </div>
             </div>
             <div>
                <p className="text-sm font-bold text-white/90 mb-1">{selectedBenchmark.name}</p>
                <p className="text-xs text-gray-400 leading-relaxed font-medium">{selectedBenchmark.description[locale]}</p>
             </div>
             <div className="grid grid-cols-2 gap-4 py-3">
                <div className="p-3 bg-white/4 border border-white/6 rounded-xl">
                   <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest mb-1">Target Multiplier</p>
                   <p className="text-lg font-black text-blue-400">{selectedBenchmark.defaultMultiplier}x</p>
                </div>
                <div className="p-3 bg-white/4 border border-white/6 rounded-xl">
                   <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest mb-1">Standard Range</p>
                   <p className="text-lg font-black text-gray-300">{selectedBenchmark.multiplierRange[0]} - {selectedBenchmark.multiplierRange[1]}x</p>
                </div>
             </div>
          </div>
        </div>

        {/* Tactical Tips Panel */}
        <div className="space-y-4">
           <div className="bg-white/3 border border-white/6 rounded-2xl p-6 h-full backdrop-blur-xl border-l-4 border-l-blue-500">
              <h3 className="text-xs font-black text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                <CheckCircle2 size={12} className="text-blue-500" /> Strategic Tips
              </h3>
              <div className="space-y-4">
                 {selectedBenchmark.tips[locale].map((tip, idx) => (
                    <div key={idx} className="group relative pl-4 border-l border-white/10 hover:border-blue-500/50 transition-colors">
                       <p className="text-xs font-medium text-gray-400 group-hover:text-gray-200 leading-relaxed transition-colors">
                          {tip}
                       </p>
                    </div>
                 ))}
              </div>
              <div className="mt-8 pt-6 border-t border-white/5 opacity-40">
                <p className="text-[9px] font-black uppercase text-gray-500 tracking-[0.2em]">Validated by AIG Strategic Agent</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
