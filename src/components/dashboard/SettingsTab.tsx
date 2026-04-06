"use client";
import React, { useCallback } from "react";
import { 
  Settings, Building2, AlignLeft, Calendar, Languages, Banknote, ShieldCheck, 
  Thermometer, Target, Clock, Wallet, Calculator, BarChart3, Plus, Trash2, 
  Settings2, Hash, Percent, ShoppingCart 
} from "lucide-react";
import { SimulationState, ChannelConfig } from "@/lib/types";
import { useI18n } from "@/lib/i18n/I18nContext";
import { SUPPORTED_CURRENCIES } from "@/lib/i18n/currency";
import NumericalInput from "@/components/common/NumericalInput";

interface Props { 
  state: SimulationState; 
  onStateChange: (s: SimulationState) => void; 
}

export default function SettingsTab({ state, onStateChange }: Props) {
  const { config, locale: stateLocale, currency, region } = state;
  const { locale, setLocale } = useI18n();

  const updateConfig = useCallback((patch: Partial<typeof config>) => {
    onStateChange({ ...state, config: { ...config, ...patch } });
  }, [state, onStateChange, config]);

  const field = "text-[10px] font-black uppercase tracking-wider text-gray-500 mb-1";
  const inp = "w-full bg-white/4 border border-white/8 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500/50";

  return (
    <div className="p-6 space-y-6 overflow-y-auto no-scrollbar max-h-full pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white uppercase tracking-tight text-gradient">Global Configuration</h1>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">Foundation for simulation logic & distribution architecture</p>
        </div>
        <div className="px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-[10px] font-black text-blue-400 uppercase tracking-widest">
          AIG Control Center v2.3
        </div>
      </div>

      <div className="bg-white/3 border border-white/6 rounded-2xl p-6 space-y-6">
        <h2 className="text-xs font-black text-white uppercase tracking-[0.2em] flex items-center gap-3">
          <Settings size={14} className="text-blue-500" /> General Context
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="space-y-4">
            <p className={field}><Languages size={10} className="inline mr-1" /> Language Context</p>
            <select
              value={locale}
              onChange={e => setLocale(e.target.value as "en" | "ko")}
              className={inp}
            >
              <option value="en">English (AIG Global)</option>
              <option value="ko">Korean (Regional)</option>
            </select>
          </div>
          <div className="space-y-4">
            <p className={field}><Building2 size={10} className="inline mr-1" /> Regulatory Region</p>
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
          <div className="space-y-4">
            <p className={field}><Banknote size={10} className="inline mr-1" /> Base Currency</p>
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
            <div className="col-start-3 space-y-4 pt-2">
              <p className={field}>Manual Rate (1 USD =)</p>
              <NumericalInput
                value={state.currency.exchangeRate}
                locale={locale}
                onChange={val => onStateChange({
                  ...state,
                  currency: { ...state.currency, exchangeRate: val || 1 }
                })}
              />
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Strategic Targets */}
        <div className="bg-white/3 border border-white/6 rounded-2xl p-6 space-y-6">
          <h2 className="text-xs font-black text-white uppercase tracking-[0.2em] flex items-center gap-3">
             <Target size={14} className="text-blue-500" /> Strategic Targets
          </h2>
          <div className="grid grid-cols-2 gap-6">
             <div className="space-y-3">
                <p className={field}><BarChart3 size={12} className="inline mr-2 text-emerald-400" /> Target Multiplier (MSRP)</p>
                <NumericalInput
                  value={config.targetMultiplier || 5.0}
                  locale={locale}
                  decimals={1}
                  onChange={(val) => updateConfig({ targetMultiplier: val })}
                  suffix="X"
                />
                <p className="text-[9px] text-gray-600 font-bold uppercase leading-relaxed">Default multiplier based on Cost to MSRP.</p>
             </div>
             <div className="space-y-3">
                <p className={field}><Clock size={12} className="inline mr-2 text-amber-400" /> Simulation Horizon</p>
                <div className="flex items-center gap-4 bg-black/20 p-4 rounded-xl border border-white/5 h-[46px]">
                  <input 
                    type="range" min="1" max="10" 
                    className="flex-1 accent-blue-600 h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer"
                    value={config.simulationPeriodYears || 5} 
                    onChange={e => updateConfig({ simulationPeriodYears: parseInt(e.target.value) })} 
                  />
                  <span className="text-sm font-black text-blue-400 min-w-[20px] text-right">{config.simulationPeriodYears || 5}Y</span>
                </div>
                <p className="text-[9px] text-gray-600 font-bold uppercase leading-relaxed">Total analysis period (1-10 years).</p>
             </div>
          </div>
        </div>

        {/* Financial Foundation */}
        <div className="bg-white/3 border border-white/6 rounded-2xl p-6 space-y-6">
          <h2 className="text-xs font-black text-white uppercase tracking-[0.2em] flex items-center gap-3">
             <Wallet size={14} className="text-blue-500" /> Financial Foundation
          </h2>
          <div className="grid grid-cols-2 gap-6">
             <div className="space-y-3">
                <p className={field}><Calculator size={12} className="inline mr-2 text-blue-400" /> Capital Stock</p>
                <NumericalInput
                  value={config.capitalStock || 0}
                  locale={locale}
                  onChange={(val) => updateConfig({ capitalStock: val })}
                  prefix={state.currency.symbol}
                />
                <p className="text-[9px] text-gray-600 font-bold uppercase leading-relaxed font-mono tracking-tight">Initial Equity Base.</p>
             </div>
             <div className="space-y-4">
                <p className={field}><Settings2 size={12} className="inline mr-2 text-purple-400" /> Working Capital Days</p>
                <div className="grid grid-cols-3 gap-2">
                   <div>
                      <p className="text-[8px] font-black text-gray-600 uppercase mb-1">AR</p>
                      <NumericalInput value={config.arDays} locale={locale} onChange={v => updateConfig({ arDays: v })} className="!p-1 !text-xs" />
                   </div>
                   <div>
                      <p className="text-[8px] font-black text-gray-600 uppercase mb-1">Inv</p>
                      <NumericalInput value={config.inventoryDays} locale={locale} onChange={v => updateConfig({ inventoryDays: v })} className="!p-1 !text-xs" />
                   </div>
                   <div>
                      <p className="text-[8px] font-black text-gray-600 uppercase mb-1">AP</p>
                      <NumericalInput value={config.apDays} locale={locale} onChange={v => updateConfig({ apDays: v })} className="!p-1 !text-xs" />
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Cost Assumptions */}
      <div className="bg-white/3 border border-white/6 rounded-2xl p-6 space-y-6">
        <h2 className="text-xs font-black text-white uppercase tracking-[0.2em] flex items-center gap-3">
          <ShieldCheck size={14} className="text-blue-500" /> Global Cost Assumptions
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div>
            <p className={field}><Thermometer size={10} className="inline mr-1" /> Global Inflation (%)</p>
            <NumericalInput
              value={(config.globalInflationRate ?? 0.03) * 100}
              locale={locale}
              onChange={val => updateConfig({ globalInflationRate: val / 100 })}
              suffix="%"
            />
            <p className="text-[9px] text-gray-600 font-bold uppercase mt-2 italic px-1">Default annual growth for BOM and generic costs.</p>
          </div>
          <div>
            <p className={field}>Benefits Ratio (%)</p>
            <NumericalInput
              value={config.defaultBenefitsRatio ?? 9.5}
              locale={locale}
              onChange={val => updateConfig({ defaultBenefitsRatio: val })}
              suffix="%"
            />
            <p className="text-[9px] text-gray-600 font-bold uppercase mt-2 italic px-1">Global 4대보험 fallback rate.</p>
          </div>
          <div>
            <p className={field}>Severance Ratio (%)</p>
            <NumericalInput
              value={config.defaultSeveranceRatio ?? 8.5}
              locale={locale}
              onChange={val => updateConfig({ defaultSeveranceRatio: val })}
              suffix="%"
            />
            <p className="text-[9px] text-gray-600 font-bold uppercase mt-2 italic px-1">Global 퇴직급여 fallback rate.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
