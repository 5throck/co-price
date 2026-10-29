"use client";
import React, { useMemo } from "react";
import { Users, TrendingUp, DollarSign, Zap, Clock, ShieldCheck, BarChart3, Briefcase, Factory, UserCheck, Plus, Settings2, Sparkles, LayoutGrid } from "lucide-react";
import { SimulationState, LaborHierarchy, LaborFunction, CostQuadrant, MonthlyData } from "@/lib/types";
import { formatCurrency, formatNumber } from "@/lib/i18n/currency";
import { useI18n } from "@/lib/i18n/I18nContext";
import NumericalInput from "@/components/common/NumericalInput";

interface Props {
  state: SimulationState;
  onStateChange: (s: SimulationState) => void;
  results: MonthlyData[];
}

const HIERARCHIES: LaborHierarchy[] = ['CEO', 'Leader', 'Member'];
const FUNCTIONS: LaborFunction[] = ['Sales', 'Mfg', 'Admin'];

export default function LaborTab({ state, onStateChange, results }: Props) {
  const { currency, locale: stateLocale, config } = state;
  const { t, locale } = useI18n();
  const scaling = config.laborScaling;

  const [selectedYear, setSelectedYear] = React.useState(1);

  // results props로부터 선택 연도 월별 데이터 추출 (D5)
  const selectedYearResults = useMemo(
    () => results.filter(r => r.year === selectedYear),
    [results, selectedYear]
  );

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

  const fieldLabel = "text-label font-black uppercase tracking-wider text-gray-500 mb-2 flex items-center gap-1.5";
  const cardTitle = "text-xs font-black uppercase tracking-widest text-white/90 mb-6 flex items-center gap-2";

  return (
    <div className="dashboard-container h-full overflow-auto no-scrollbar pt-12 pb-32 space-y-10 animate-fade-in">

      {/* ── P&L 자동 반영 안내 배너 ────────────────────────────── */}
      <div className="flex items-start gap-4 bg-blue-500/5 border border-blue-500/20 rounded-2xl p-5">
        <div className="shrink-0 mt-0.5 p-1.5 bg-blue-500/10 rounded-lg text-blue-400">
          <ShieldCheck size={16} />
        </div>
        <div>
          <p className="text-label font-black uppercase tracking-widest text-blue-400 mb-1.5">
            ✅ {t("labor_pnl_integration_title")}
          </p>
          <p className="text-small text-gray-400 leading-relaxed">
            {t("labor_pnl_integration_desc")}
          </p>
        </div>
      </div>

      {/* Header & Stats */}
      <div className="flex items-end justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-blue-500/10 text-blue-400 p-1.5 rounded-lg border border-blue-500/20 shadow-lg shadow-blue-500/10">
                <Sparkles size={16} />
              </div>
              <span className="text-label font-black text-blue-500 uppercase tracking-widest">{t("labor_engine_ver")}</span>
            </div>
            <h3 className="text-xl font-black text-white uppercase tracking-[0.2em] text-gradient">{t("labor_title")}</h3>
            <p className="text-label text-gray-500 uppercase font-black tracking-widest mt-2 flex items-center gap-2">
              <Clock size={12} /> {t("labor_subtitle")}
            </p>
          </div>

        <div className="flex gap-4">
          <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 flex flex-col items-center group hover:border-blue-500/30 transition-all">
            <span className="text-caption font-black text-gray-500 uppercase tracking-widest mb-1 group-hover:text-blue-400 transition-colors">{t("labor_global_inflation")}</span>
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
            <div key={fn} className={`card p-8 border-l-4 transition-all hover:bg-white/2 ${bgColor} ${isSales ? "border-l-primary" : isMfg ? "border-l-warning" : "border-l-purple-500"}`}>
              <div className={cardTitle}>
                <span className={color}>{icon}</span>
                {t("labor_org_rule", { fn })}
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className={fieldLabel}><Users size={12} /> {t("labor_initial_count")}</p>
                    <NumericalInput value={rule.initialCount} locale={locale} min={0} isInteger={true} onChange={v => updateRule(fn, { initialCount: v })} />
                  </div>
                  <div>
                    <p className={fieldLabel}><Clock size={12} /> {t("labor_hiring_lag")}</p>
                    <NumericalInput value={rule.hiringLag} locale={locale} min={0} isInteger={true} onChange={v => updateRule(fn, { hiringLag: v })} suffix="Mo" />
                  </div>
                </div>

                <div>
                  <p className={fieldLabel}><Zap size={12} /> {t("labor_trigger_type")}</p>
                    <div className="grid grid-cols-3 gap-2">
                    {['revenue', 'volume', 'fixed'].map(t_key => (
                      <button 
                        key={t_key}
                        onClick={() => updateRule(fn, { triggerType: t_key as any })}
                        className={`py-2 rounded-xl text-caption font-black uppercase tracking-widest border transition-all ${
                          rule.triggerType === t_key 
                            ? "bg-blue-600 border-blue-500 text-white shadow-[0_0_15px_rgba(37,99,235,0.3)]" 
                            : "bg-white/5 border-white/10 text-gray-500 hover:bg-white/10"
                        }`}
                      >
                        {t(`labor_trigger_${t_key}` as any)}
                      </button>
                    ))}
                  </div>
                </div>

                {rule.triggerType !== 'fixed' && (
                  <div className="animate-slide-up">
                    <p className={fieldLabel}><TrendingUp size={12} /> {t("labor_threshold", { type: rule.triggerType === 'revenue' ? t("table_revenue") : (rule.triggerType === 'volume' ? t("total_units_sold" as any) : t("qty_unit")) })}</p>
                    <NumericalInput 
                      value={rule.triggerThreshold} 
                      locale={locale} 
                      min={0.01}
                      onChange={v => updateRule(fn, { triggerThreshold: v })} 
                      prefix={rule.triggerType === 'revenue' ? currency.symbol : ""}
                      suffix={rule.triggerType === 'revenue' ? "" : "Qty"}
                    />
                    <p className="text-caption text-gray-500 mt-2 italic font-medium">
                      {t("labor_member_per", { val: rule.triggerType === 'revenue' ? formatCurrency(rule.triggerThreshold, currency, locale, true) : formatNumber(rule.triggerThreshold, locale), unit: rule.triggerType === 'revenue' ? "" : (t("qty_unit")) })}
                    </p>
                  </div>
                )}

                <div>
                  <p className={fieldLabel}><LayoutGrid size={12} /> {t("labor_span_control")}</p>
                  <NumericalInput value={rule.leaderSpan} locale={locale} min={1} isInteger={true} onChange={v => updateRule(fn, { leaderSpan: v })} suffix="HC" />
                  <p className="text-caption text-gray-500 mt-2 italic font-medium">
                    {t("labor_leader_per", { val: rule.leaderSpan })}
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
              {t("labor_salary_matrix_title")}
            </h2>
            <p className="text-label text-gray-500 uppercase tracking-widest mt-1">{t("labor_salary_matrix_desc")}</p>
          </div>
          <div className="flex items-center gap-2 text-label font-black text-emerald-500/80 bg-emerald-500/5 px-4 py-2 rounded-full border border-emerald-500/10">
            <ShieldCheck size={14} /> {t("labor_hr_policy_verified")}
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5">
                <th className="px-8 py-5 text-label font-black uppercase tracking-widest text-gray-500 border-b border-white/10">{t("labor_fn_hierarchy")}</th>
                {HIERARCHIES.map(h => (
                  <th key={h} className="px-8 py-5 text-label font-black uppercase tracking-widest text-gray-500 border-b border-white/10 text-center">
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
                    {fn} {t("labor_org_suffix")}
                  </td>
                  {HIERARCHIES.map(h => (
                    <td key={h} className="px-8 py-6">
                      {h === 'CEO' && fn !== 'Admin' ? (
                        <div className="text-label font-black uppercase tracking-widest text-gray-500 text-center opacity-50 py-4 bg-white/5 rounded-xl">
                          {t("labor_admin_only")}
                        </div>
                      ) : (
                        <div className="max-w-[200px] mx-auto scale-95 hover:scale-100 transition-transform">
                          <NumericalInput 
                            value={scaling.salaryMatrix[fn][h]} 
                            locale={locale} 
                            min={0.01}
                            onChange={v => updateSalary(fn, h, v)}
                            prefix={currency.symbol}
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

      {/* ── 월별 인원 & 비용 프리뷰 ──────────────────────────────── */}
      <div className="card p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-black text-white uppercase tracking-tight flex items-center gap-3">
              <div className="p-2 bg-blue-500/10 rounded-xl border border-blue-500/20 text-blue-400">
                <BarChart3 size={18} />
              </div>
              {t("labor_projection_title")}
            </h2>
            <p className="text-label text-gray-500 uppercase tracking-widest mt-1">
              {t("labor_projection_desc")}
            </p>
          </div>
          {/* 연도 선택 */}
          <div className="flex bg-white/5 rounded-xl p-1 border border-white/10">
            {Array.from({ length: config.simulationPeriodYears || 5 }, (_, i) => i + 1).map(yr => (
              <button
                key={yr}
                onClick={() => setSelectedYear(yr)}
                className={`px-4 py-1.5 rounded-lg text-caption font-black uppercase tracking-widest transition-all ${
                  selectedYear === yr ? "bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.3)]" : "text-gray-500 hover:text-white"
                }`}
              >
                Y{yr}
              </button>
            ))}
          </div>
        </div>

        {selectedYearResults.length === 0 ? (
          <div className="py-12 text-center text-gray-600 text-xs font-black uppercase tracking-widest">
            {t("labor_no_data")}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/3 border-b border-white/10">
                  <th className="px-4 py-3 text-caption font-black uppercase tracking-widest text-gray-500">{t("labor_table_month")}</th>
                  <th className="px-4 py-3 text-caption font-black uppercase tracking-widest text-blue-400 text-center" colSpan={2}>{t("labor_table_sales_hc")}</th>
                  <th className="px-4 py-3 text-caption font-black uppercase tracking-widest text-amber-400 text-center" colSpan={2}>{t("labor_table_mfg_hc")}</th>
                  <th className="px-4 py-3 text-caption font-black uppercase tracking-widest text-purple-400 text-center" colSpan={2}>{t("labor_table_admin_hc")}</th>
                  <th className="px-4 py-3 text-caption font-black uppercase tracking-widest text-gray-400 text-right">{t("labor_table_total_hc")}</th>
                  <th className="px-4 py-3 text-caption font-black uppercase tracking-widest text-gray-400 text-right">{t("labor_table_total_labor")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {selectedYearResults.map(row => {
                  const totalLaborCost = row.cogsLabor + row.sgaLabor;
                  const salesHC = row.headcount.Sales.total;
                  const mfgHC = row.headcount.Mfg.total;
                  const adminHC = row.headcount.Admin.total;
                  // 기능별 비용 근사 (headcount 비율 기반)
                  const salesAdminTotal = row.sgaLabor;
                  const salesAdminHC = salesHC + adminHC;
                  const salesCost = salesAdminHC > 0 ? salesAdminTotal * (salesHC / salesAdminHC) : 0;
                  const adminCost = salesAdminHC > 0 ? salesAdminTotal * (adminHC / salesAdminHC) : 0;
                  return (
                    <tr key={row.month} className="hover:bg-white/2 transition-colors">
                      <td className="px-4 py-3 text-small font-bold text-gray-400">{row.monthName}</td>
                      <td className="px-4 py-3 text-small text-blue-300 text-center font-mono font-black">{salesHC}</td>
                      <td className="px-4 py-3 text-label text-blue-400/70 text-right font-mono">{formatCurrency(salesCost, currency, locale, true)}</td>
                      <td className="px-4 py-3 text-small text-amber-300 text-center font-mono font-black">{mfgHC}</td>
                      <td className="px-4 py-3 text-label text-amber-400/70 text-right font-mono">{formatCurrency(row.cogsLabor, currency, locale, true)}</td>
                      <td className="px-4 py-3 text-small text-purple-300 text-center font-mono font-black">{adminHC}</td>
                      <td className="px-4 py-3 text-label text-purple-400/70 text-right font-mono">{formatCurrency(adminCost, currency, locale, true)}</td>
                      <td className="px-4 py-3 text-small font-black text-white text-right font-mono">{row.headcount.total}</td>
                      <td className="px-4 py-3 text-small font-black text-emerald-400 text-right font-mono">{formatCurrency(totalLaborCost, currency, locale, true)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Tips */}
        <div className="flex items-start gap-3 bg-white/2 border border-white/5 rounded-xl p-4 text-label text-gray-500 leading-relaxed">
          <Sparkles size={12} className="text-blue-400 shrink-0 mt-0.5" />
          <p>
            <span className="text-blue-400 font-black">{t("labor_tip_title")}</span>
            {t("labor_tip_desc")}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center py-10 opacity-40">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="w-16 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent rounded-full" />
          <p className="text-caption font-black uppercase tracking-[0.2em] text-gray-500">
            {t("labor_copyright")}
          </p>
        </div>
      </div>
    </div>
  );
}
