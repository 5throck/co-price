"use client";
import React, { useCallback } from "react";
import { Settings, Building2, AlignLeft, Calendar, Languages, Banknote } from "lucide-react";
import { SimulationState } from "@/lib/types";
import { useI18n } from "@/lib/i18n/I18nContext";
import { SUPPORTED_CURRENCIES } from "@/lib/i18n/currency";

interface Props { state: SimulationState; onStateChange: (s: SimulationState) => void; }

export default function SettingsTab({ state, onStateChange }: Props) {
  const { project } = state;
  const { locale, setLocale } = useI18n();

  const updateProject = useCallback((patch: Partial<typeof project>) => {
    onStateChange({ ...state, project: { ...project, id: project?.id || 'acme', createdAt: project?.createdAt || new Date(), name: project?.name || '', industry: project?.industry || '', ...patch } });
  }, [state, onStateChange, project]);

  const field = "text-[10px] font-black uppercase tracking-wider text-gray-500 mb-1";
  const inp = "w-full bg-white/4 border border-white/8 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500/50";

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-xl font-black text-white uppercase tracking-tight">Configuration</h1>
        <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">Global parameters and settings</p>
      </div>


       <div className="bg-white/3 border border-white/6 rounded-2xl p-5 space-y-4">
        <h2 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
          <Settings size={14} className="text-primary" /> Global Parameters
        </h2>
        <div className="grid grid-cols-3 gap-6">
          <div>
            <p className={field}><Languages size={10} className="inline mr-1" /> Language</p>
            <select
              value={locale}
              onChange={e => setLocale(e.target.value as "en" | "ko")}
              className={inp}
            >
              <option value="en">English (AIG Global)</option>
              <option value="ko">Korean (Legacy)</option>
            </select>
          </div>
          <div>
            <p className={field}><Building2 size={10} className="inline mr-1" /> Region</p>
            <select
              value={state.region}
              onChange={e => onStateChange({ ...state, region: e.target.value as any })}
              className={inp}
            >
              <option value="GLOBAL">Global Standards</option>
              <option value="KR">South Korea (Regional)</option>
              <option value="US">United States (FASB)</option>
            </select>
          </div>
          <div>
            <p className={field}><Banknote size={10} className="inline mr-1" /> Currency</p>
            <select
              value={state.currency.code}
              onChange={e => {
                const c = SUPPORTED_CURRENCIES.find(curr => curr.code === e.target.value);
                if (c) onStateChange({ ...state, currency: c });
              }}
              className={inp}
            >
              {SUPPORTED_CURRENCIES.map(c => (
                <option key={c.code} value={c.code}>{c.code} ({c.symbol})</option>
              ))}
            </select>
          </div>
          {state.currency.code !== "USD" && (
            <div className="col-start-3">
              <p className={field}>Rate (1 USD =)</p>
              <input
                type="number"
                value={state.currency.exchangeRate}
                onChange={e => onStateChange({
                  ...state,
                  currency: { ...state.currency, exchangeRate: parseFloat(e.target.value) || 1 }
                })}
                className={inp}
              />
            </div>
          )}
        </div>
      </div>
      <div className="bg-white/3 border border-white/6 rounded-2xl p-5 space-y-4">
        <h2 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
          <Calendar size={14} className="text-primary" /> Simulation Timeline
        </h2>
        <div className="grid grid-cols-2 gap-6">
          <div>
             <p className={field}><Calendar size={10} className="inline mr-1" /> Simulation Horizon (명시적 기간 설정)</p>
             <div className="flex items-center gap-4 bg-black/20 p-4 rounded-xl border border-white/5">
                <input 
                   type="range" min="1" max="10" 
                   className="flex-1 accent-blue-600 h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer"
                   value={state.config.simulationPeriodYears || 5} 
                   onChange={e => onStateChange({ ...state, config: { ...state.config, simulationPeriodYears: parseInt(e.target.value) } })} 
                />
                <div className="flex flex-col items-end">
                   <span className="text-xl font-black text-blue-400">
                      {state.config.simulationPeriodYears || 5}
                   </span>
                   <span className="text-[10px] font-black uppercase text-gray-600 tracking-widest">Years</span>
                </div>
             </div>
             <p className="text-[9px] text-gray-600 font-bold uppercase mt-2 px-1">시뮬레이션 전체 분석 기간을 1년에서 10년 사이로 조절합니다.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
