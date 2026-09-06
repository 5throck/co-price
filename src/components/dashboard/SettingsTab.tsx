"use client";
import React, { useCallback } from "react";
import { 
  Settings, Building2, Languages, Banknote, ShieldCheck, 
  Thermometer, Target, Clock, Wallet, Calculator, BarChart3,
  RefreshCcw, CheckCircle2, Download, Filter, AlertTriangle, Settings2
} from "lucide-react";
import { SimulationState } from "@/lib/types";
import { useI18n } from "@/lib/i18n/I18nContext";
import { SUPPORTED_CURRENCIES, formatCurrency } from "@/lib/i18n/currency";
import NumericalInput from "@/components/common/NumericalInput";
import { rebaseSimulationState } from "@/lib/i18n/rebase";

interface Props { 
  state: SimulationState; 
  onStateChange: (s: SimulationState) => void; 
}

const DEFAULT_MAPPINGS: Record<string, { region: string; currencyCode: string }> = {
  en: { region: "US", currencyCode: "USD" },
  ko: { region: "KR", currencyCode: "KRW" },
  de: { region: "DE", currencyCode: "EUR" },
  fr: { region: "FR", currencyCode: "EUR" },
  es: { region: "ES", currencyCode: "EUR" },
  it: { region: "IT", currencyCode: "EUR" },
  ar: { region: "SA", currencyCode: "SAR" },
  zh: { region: "CN", currencyCode: "CNY" },
  ja: { region: "JP", currencyCode: "JPY" },
  th: { region: "TH", currencyCode: "THB" },
  id: { region: "ID", currencyCode: "USD" },
  vi: { region: "VN", currencyCode: "USD" },
  pt: { region: "PT", currencyCode: "EUR" },
  ms: { region: "MY", currencyCode: "MYR" },
  zhtw: { region: "TW", currencyCode: "TWD" },
  ru: { region: "KR", currencyCode: "USD" },
};

export default function SettingsTab({ state, onStateChange }: Props) {
  const { config, locale: stateLocale, currency } = state;
  const { locale, setLocale, t } = useI18n();

  const updateConfig = useCallback((patch: Partial<typeof config>) => {
    onStateChange({ ...state, config: { ...config, ...patch } });
  }, [state, onStateChange, config]);

  const field = "text-[10px] font-black uppercase tracking-wider text-gray-500 mb-1";
  const inp = "w-full bg-[#1a1a1c] border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-all cursor-pointer";

  return (
    <div className="p-6 space-y-6 overflow-y-auto no-scrollbar max-h-full pb-20">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest">{t("settings_engine_ver")}</span>
          <h1 className="text-3xl font-black text-white uppercase tracking-tighter text-gradient">{t("settings_title")}</h1>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-2 flex items-center gap-2">
            <Clock size={12} /> {t("settings_audit_active")}
          </p>
        </div>
        <div className="px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-[10px] font-black text-blue-400 uppercase tracking-widest">
          {t("settings_engine_ver") || "AIG Control Center v2.3"}
        </div>
      </div>

      <div className="bg-white/3 border border-white/6 rounded-2xl p-6 space-y-6">
        <h2 className="text-xs font-black text-white uppercase tracking-[0.2em] flex items-center gap-3">
          <Settings size={14} className="text-blue-500" /> {t("settings_general_context")}
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="space-y-4">
            <p className={field}><Languages size={10} className="inline mr-1" /> {t("settings_language_context")}</p>
            <select 
              className={inp}
              value={locale}
              onChange={(e) => {
                const newLocale = e.target.value;
                setLocale(newLocale as any);
                
                // Auto-Sync & Rebase Logic
                const mapping = DEFAULT_MAPPINGS[newLocale];
                if (mapping) {
                  const newCurrency = SUPPORTED_CURRENCIES.find(c => c.code === mapping.currencyCode) || state.currency;
                  
                  // Calculate conversion ratio
                  const oldRate = state.currency.exchangeRate;
                  const newRate = newCurrency.exchangeRate;
                  const ratio = newRate / oldRate;

                  // Perform rebasing
                  const rebasedState = rebaseSimulationState(state, ratio, newCurrency.code);
                  
                  onStateChange({ 
                    ...rebasedState, 
                    locale: newLocale as any,
                    region: mapping.region as any,
                    currency: newCurrency
                  });
                } else {
                  onStateChange({ ...state, locale: newLocale as any });
                }
              }}
            >
              <option value="en">English</option>
              <option value="ko">한국어 (Korean)</option>
              <option value="de">Deutsch (German)</option>
              <option value="fr">Français (French)</option>
              <option value="es">Español (Spanish)</option>
              <option value="it">Italiano (Italian) </option>
              <option value="zh">简体中文 (Chinese)</option>
              <option value="zhtw">繁體中文 (Taiwan)</option>
              <option value="ja">日本語 (Japanese)</option>
              <option value="ar">العربية (Arabic)</option>
              <option value="pt">Português (Portuguese)</option>
              <option value="vi">Tiếng Việt (Vietnamese)</option>
              <option value="th">ไทย (Thai)</option>
              <option value="id">Bahasa Indonesia</option>
              <option value="ms">Bahasa Melayu</option>
              <option value="ru">Русский (Russian)</option>
            </select>
          </div>
          <div className="space-y-4">
            <p className={field}><Building2 size={10} className="inline mr-1" /> {t("settings_regulatory_region")}</p>
            <select 
              className={inp}
              value={state.region}
              onChange={(e) => {
                onStateChange({ ...state, region: e.target.value as any });
              }}
            >
              <optgroup label={t("settings_group_global") || "Global & Continental"}>
                <option value="GLOBAL">{t("country_global") || "Global Standards (IFRS)"}</option>
                <option value="NORTH_AMERICA">{t("region_north_america")}</option>
                <option value="SOUTH_AMERICA">{t("region_south_america")}</option>
                <option value="EUROPE">{t("region_europe")}</option>
                <option value="MIDDLE_EAST">{t("region_middle_east")}</option>
                <option value="EAST_ASIA">{t("region_east_asia")}</option>
                <option value="SOUTHEAST_ASIA">{t("region_southeast_asia")}</option>
                <option value="SOUTH_ASIA">{t("region_south_asia")}</option>
                <option value="OCEANIA">{t("region_oceania")}</option>
              </optgroup>
              <optgroup label={t("settings_group_countries") || "Countries/Specific Markets"}>
                <option value="US">{t("country_us")}</option>
                <option value="CA">{t("country_ca")}</option>
                <option value="UK">{t("country_uk")}</option>
                <option value="KR">{t("country_kr")}</option>
                <option value="JP">{t("country_jp")}</option>
                <option value="CN">{t("country_cn")}</option>
                <option value="TW">{t("country_tw")}</option>
                <option value="MY">{t("country_my")}</option>
                <option value="SG">{t("country_sg")}</option>
                <option value="TH">{t("country_th")}</option>
                <option value="VN">{t("country_vn")}</option>
                <option value="ID">{t("country_id")}</option>
                <option value="AU">{t("country_au")}</option>
                <option value="DE">{t("country_de")}</option>
                <option value="FR">{t("country_fr")}</option>
                <option value="ES">{t("country_es")}</option>
                <option value="IT">{t("country_it")}</option>
                <option value="PT">{t("country_pt")}</option>
                <option value="BR">{t("country_br")}</option>
                <option value="SA">{t("country_sa")}</option>
                <option value="AE">{t("country_ae")}</option>
                <option value="CH">{t("country_ch")}</option>
              </optgroup>
            </select>
          </div>
          <div className="space-y-4">
            <p className={field}><Banknote size={10} className="inline mr-1" /> {t("settings_base_currency")}</p>
            <select
              value={state.currency.code}
              onChange={e => {
                const c = SUPPORTED_CURRENCIES.find(curr => curr.code === e.target.value);
                if (c) {
                  const oldRate = state.currency.exchangeRate;
                  const newRate = c.exchangeRate;
                  const ratio = newRate / oldRate;
                  
                  // Atomic rebase and update
                  const rebasedState = rebaseSimulationState(state, ratio, c.code);
                  rebasedState.currency = c;
                  onStateChange(rebasedState);
                }
              }}
              className={inp}
            >
              {SUPPORTED_CURRENCIES.map(c => (
                <option key={c.code} value={c.code}>{c.code} ({c.symbol || '??'})</option>
              ))}
            </select>
          </div>
          {state.currency.code !== "USD" && (
            <div className="col-start-3 space-y-4 pt-2">
              <p className={field}>{t("settings_ex_rate")}</p>
              <NumericalInput
                value={state.currency.exchangeRate}
                locale={locale}
                min={0.0001}
                onChange={val => {
                  const oldRate = state.currency.exchangeRate;
                  const newRate = val || 0.0001; // Safety fallback
                  const ratio = newRate / oldRate;

                  // Update currency rate and rebase seeds
                  const rebasedState = rebaseSimulationState(state, ratio, state.currency.code);
                  rebasedState.currency.exchangeRate = newRate;
                  onStateChange(rebasedState);
                }}
              />
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Strategic Targets */}
        <div className="bg-white/3 border border-white/6 rounded-2xl p-6 space-y-6">
          <h2 className="text-xs font-black text-white uppercase tracking-[0.2em] flex items-center gap-3">
             <Target size={14} className="text-blue-500" /> {t("settings_strategic_targets")}
          </h2>
          <div className="grid grid-cols-2 gap-6">
             <div className="space-y-3">
                <p className={field}><BarChart3 size={12} className="inline mr-2 text-emerald-400" /> {t("settings_target_multiplier")}</p>
                <NumericalInput
                  value={config.targetMultiplier || 5.0}
                  locale={locale}
                  decimals={1}
                  onChange={(val) => updateConfig({ targetMultiplier: val })}
                  suffix="X"
                />
                <p className="text-[9px] text-gray-600 font-bold uppercase leading-relaxed">{t("sales_multiplier_hint")}</p>
             </div>
             <div className="space-y-3">
                <p className={field}><Clock size={12} className="inline mr-2 text-amber-400" /> {t("settings_sim_horizon")}</p>
                <div className="flex items-center gap-2 text-[10px] font-black text-blue-500/80 bg-blue-500/5 px-4 py-2 rounded-full border border-blue-500/10">
                  <ShieldCheck size={14} /> {t("settings_pro_audit_status")}
                </div>
                <div className="flex items-center gap-4 bg-black/20 p-4 rounded-xl border border-white/5 h-[46px]">
                  <input 
                    type="range" min="1" max="10" 
                    className="flex-1 accent-blue-600 h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer"
                    value={config.simulationPeriodYears || 5} 
                    onChange={e => updateConfig({ simulationPeriodYears: parseInt(e.target.value) })} 
                  />
                  <span className="text-sm font-black text-blue-400 min-w-[20px] text-right">{config.simulationPeriodYears || 5}Y</span>
                </div>
                <p className="text-[9px] text-gray-600 font-bold uppercase leading-relaxed">{t("settings_sim_period_hint")}</p>
             </div>
          </div>
        </div>

        {/* Financial Foundation */}
        <div className="bg-white/3 border border-white/6 rounded-2xl p-6 space-y-6">
          <h2 className="text-xs font-black text-white uppercase tracking-[0.2em] flex items-center gap-3">
             <Wallet size={14} className="text-blue-500" /> {t("settings_financial_foundation")}
          </h2>
          <div className="grid grid-cols-2 gap-6">
             <div className="space-y-3">
                <p className={field}><Calculator size={12} className="inline mr-2 text-blue-400" /> {t("settings_capital_stock")}</p>
                 <NumericalInput 
                  value={config.capitalStock} 
                  locale={locale}
                  min={1 / state.currency.exchangeRate}
                  max={10000000 / state.currency.exchangeRate}
                  maxMessage={t("settings_capital_stock_range") || `Allowable Range: $1 ~ $10,000,000 USD (Converted to local currency)`}
                  onChange={(val) => updateConfig({ capitalStock: val })}
                  prefix={state.currency.symbol}
                />
                <p className="text-[9px] text-gray-600 font-bold uppercase leading-relaxed font-mono tracking-tight">{t("settings_capital_stock_hint")}</p>
             </div>
             <div className="space-y-4">
                <p className={field}><Settings2 size={12} className="inline mr-2 text-purple-400" /> {t("settings_wc_days")}</p>
                <div className="grid grid-cols-3 gap-3">
                   <div className="space-y-1.5 flex flex-col">
                      <p className="text-[10px] font-black text-gray-500 uppercase tracking-tight min-h-[1.5rem] flex items-end pb-1 leading-tight">{t("settings_ar_days")}</p>
                      <NumericalInput 
                        value={config.arDays} 
                        locale={locale} 
                        onChange={v => updateConfig({ arDays: v })} 
                        className="!px-3 !py-2 !text-xs bg-black/30 border-white/5 mt-auto" 
                      />
                   </div>
                   <div className="space-y-1.5 flex flex-col">
                      <p className="text-[10px] font-black text-gray-500 uppercase tracking-tight min-h-[1.5rem] flex items-end pb-1 leading-tight">{t("settings_inv_days")}</p>
                      <NumericalInput 
                        value={config.inventoryDays} 
                        locale={locale} 
                        onChange={v => updateConfig({ inventoryDays: v })} 
                        className="!px-3 !py-2 !text-xs bg-black/30 border-white/5 mt-auto" 
                      />
                   </div>
                   <div className="space-y-1.5 flex flex-col">
                      <p className="text-[10px] font-black text-gray-500 uppercase tracking-tight min-h-[1.5rem] flex items-end pb-1 leading-tight">{t("settings_ap_days")}</p>
                      <NumericalInput 
                        value={config.apDays} 
                        locale={locale} 
                        onChange={v => updateConfig({ apDays: v })} 
                        className="!px-3 !py-2 !text-xs bg-black/30 border-white/5 mt-auto" 
                      />
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Cost Assumptions */}
      <div className="bg-white/3 border border-white/6 rounded-2xl p-6 space-y-6">
        <h2 className="text-xs font-black text-white uppercase tracking-[0.2em] flex items-center gap-3">
          <ShieldCheck size={14} className="text-blue-500" /> {t("settings_global_cost_assumptions")}
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div>
            <p className={field}><Thermometer size={10} className="inline mr-1" /> {t("settings_global_inflation")}</p>
            <NumericalInput
              value={(config.globalInflationRate ?? 0.03) * 100}
              locale={locale}
              onChange={val => updateConfig({ globalInflationRate: val / 100 })}
              suffix="%"
              warningThreshold={50}
              warningMessage={t("warning_high_ratio")}
            />
          </div>
          <div>
            <p className={field}>{t("settings_benefits_ratio")}</p>
            <NumericalInput
              value={(config.defaultBenefitsRatio ?? 0.095) * 100}
              locale={locale}
              onChange={val => updateConfig({ defaultBenefitsRatio: val / 100 })}
              suffix="%"
              warningThreshold={50}
              warningMessage={t("warning_high_ratio")}
            />
          </div>
          <div>
            <p className={field}>{t("settings_severance_ratio")}</p>
            <NumericalInput
              value={(config.defaultSeveranceRatio ?? 0.085) * 100}
              locale={locale}
              onChange={val => updateConfig({ defaultSeveranceRatio: val / 100 })}
              suffix="%"
              warningThreshold={50}
              warningMessage={t("warning_high_ratio")}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
