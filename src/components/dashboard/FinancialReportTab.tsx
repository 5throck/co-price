"use client";
import React, { useState, useEffect, useMemo } from "react";
import {
  FileText, TrendingUp, Landmark, Wallet,
  RefreshCcw, CheckCircle2, Download, Filter, AlertTriangle, Info
} from "lucide-react";
import { getTaxTip } from "@/lib/engine/taxTips";
import { SimulationState, Locale } from "@/lib/types";
import { formatCurrency, formatNumber } from "@/lib/i18n/currency";
import { recalculateAndSaveFinancialsAction, getFinancialsFromDbAction, YearlyFinancials } from "@/app/actions/financials";
import { useI18n } from "@/lib/i18n/I18nContext";
import BalanceSheetChart from "./BalanceSheetChart";
import CashFlowWaterfall from "./CashFlowWaterfall";

interface Props {
  state: SimulationState;
  type: 'IS' | 'BS' | 'CFS';
}

export default function FinancialReportTab({ state, type }: Props) {
  const { currency, locale: stateLocale, project } = state;
  const { t, locale } = useI18n();
  
  const [data, setData] = useState<YearlyFinancials[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [selectedWaterfallYear, setSelectedWaterfallYear] = useState<number>(1);

  useEffect(() => {
    if (data.length > 0) {
      setSelectedWaterfallYear(data[data.length - 1].year);
    }
  }, [data]);

  useEffect(() => {
    const autoSync = async () => {
      if (!project?.id) return;
      setSaving(true);
      try {
        const results = await recalculateAndSaveFinancialsAction(project.id, state);
        if (!('error' in results)) setData(results);
      } catch (err) {
        console.error("Auto-sync failed", err);
      } finally {
        setSaving(false);
        setLoading(false);
      }
    };
    autoSync();
  }, [project?.id, state]); // Re-calculate whenever state changes or project ID changes


  const titleMap = {
    IS: t("fin_is"),
    BS: t("fin_bs"),
    CFS: t("fin_cfs")
  };

  const iconMap = {
    IS: <TrendingUp size={18} className="text-blue-400" />,
    BS: <Landmark size={18} className="text-purple-400" />,
    CFS: <Wallet size={18} className="text-emerald-400" />
  };

  if (loading) {
    return (
      <div className="p-16 flex flex-col items-center justify-center space-y-4 opacity-50">
        <RefreshCcw className="animate-spin text-blue-500" size={32} />
        <p className="text-[10px] font-black uppercase tracking-[0.3em]">{t("fin_sync_db")}</p>
      </div>
    );
  }

  return (
    <div className="dashboard-container h-full overflow-auto no-scrollbar pt-12 pb-24 space-y-10 animate-fade-in">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 bg-white/5 rounded-xl border border-white/10">
              {iconMap[type]}
            </div>
            <h1 className="text-2xl font-black text-white uppercase tracking-tight">{titleMap[type]}</h1>
          </div>
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em]">
            {t("fin_subtitle", { type })}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {saving && (
            <div className="flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-[10px] font-black uppercase animate-pulse">
              <RefreshCcw size={14} className="animate-spin" /> {t("fin_recalculate")}...
            </div>
          )}
          {showSuccess && (
            <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-[10px] font-black uppercase animate-fade-in shadow-[0_0_15px_rgba(16,185,129,0.15)]">
              <CheckCircle2 size={14} /> {t("fin_update_success")}
            </div>
          )}
        </div>
      </div>

      {data.length === 0 ? (
        <div className="py-32 text-center bg-white/3 border-2 border-dashed border-white/10 rounded-[3rem]">
          <FileText size={48} className="mx-auto mb-6 text-gray-700" />
          <p className="text-xs font-black uppercase text-gray-500 tracking-widest">{t("fin_no_data")}</p>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="bg-white/3 border border-white/6 rounded-[2.5rem] overflow-hidden backdrop-blur-3xl shadow-2xl">
            <div className="overflow-x-auto no-scrollbar">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white/5 border-b border-white/10">
                    <th className="p-8 text-[11px] font-black text-gray-500 uppercase tracking-[0.25em]">{t("table_metric_column")}</th>
                    {data.map(d => (
                      <th key={d.year} className="p-8 text-center text-[11px] font-black text-white uppercase tracking-[0.2em] border-l border-white/5 bg-white/[0.02]">
                        {t("view_annual")} {d.year.toString().padStart(2, '0')}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {type === 'IS' && (
                    <>
                      <MetricRow label={t("table_revenue")} values={data.map(d => d.revenue)} growth={data.map(d => d.revenueGrowth)} currency={currency} locale={locale} isHeader materialityThreshold={0.10} />
                      <MetricRow label={t("fin_sales_volume")} values={data.map(d => d.totalQty)} growth={data.map(d => d.qtyGrowth)} locale={locale} isQty />

                      <tr className="bg-white/[0.01]"><td colSpan={data.length + 1} className="p-3 px-8 text-[9px] font-black text-gray-600 uppercase tracking-widest">{t("fin_cost_of_sales")}</td></tr>
                      <MetricRow label={t("fin_var_mfg_cost")} values={data.map(d => d.variableCogs)} currency={currency} locale={locale} isNegative />
                      <MetricRow label={t("fin_fixed_mfg_cost")} values={data.map(d => d.fixedCogs)} currency={currency} locale={locale} isNegative />
                      <MetricRow label={t("fin_cogs_total")} values={data.map(d => d.cogs)} growth={data.map(d => d.cogsGrowth)} currency={currency} locale={locale} isSubtotal isNegative materialityThreshold={0.15} />

                      <MetricRow label={t("fin_gross_profit")} values={data.map(d => d.grossProfit)} growth={data.map(d => d.grossProfitGrowth)} currency={currency} locale={locale} isHeader materialityThreshold={0.10} />
                      <MetricRow label={t("fin_gross_margin")} values={data.map(d => d.grossMargin * 100)} unit="%" locale={locale} isPercent />

                      <tr className="bg-white/[0.01]"><td colSpan={data.length + 1} className="p-3 px-8 text-[9px] font-black text-gray-600 uppercase tracking-widest">{t("fin_operating_expenses")}</td></tr>
                      <MetricRow label={t("fin_sga_total")} values={data.map(d => d.sga)} growth={data.map(d => d.sgaGrowth)} currency={currency} locale={locale} isNegative materialityThreshold={0.20} />

                      <MetricRow label={t("table_op")} values={data.map(d => d.operatingProfit)} growth={data.map(d => d.opGrowth)} currency={currency} locale={locale} isHeader materialityThreshold={0.10} />
                      <MetricRow label={t("fin_op_margin")} values={data.map(d => d.margin * 100)} unit="%" locale={locale} isPercent />
                      <MetricRow label={t("fin_ebitda")} values={data.map(d => d.ebitda)} growth={data.map(d => d.ebitdaGrowth)} currency={currency} locale={locale} isSubtotal materialityThreshold={0.10} />

                      <tr className="bg-white/[0.01]"><td colSpan={data.length + 1} className="p-3 px-8 text-[9px] font-black text-gray-600 uppercase tracking-widest">{t("fin_tax_net_position")}</td></tr>
                      <MetricRow 
                        label={t("fin_income_tax")} 
                        values={data.map(d => d.taxExpense)} 
                        currency={currency} 
                        locale={locale} 
                        isNegative 
                        tip={getTaxTip(state.region, locale)}
                      />
                      <MetricRow label={t("fin_net_income")} values={data.map(d => d.netIncome)} growth={data.map(d => d.niGrowth)} currency={currency} locale={locale} isTotal materialityThreshold={0.10} />
                      <MetricRow label={t("fin_net_margin")} values={data.map(d => d.netMargin * 100)} unit="%" locale={locale} isPercent />
                    </>
                  )}

                  {type === 'BS' && (
                    <>
                      <tr className="bg-white/2"><td colSpan={data.length + 1} className="p-4 px-8 text-[10px] font-black text-blue-400 uppercase tracking-widest">{t("fin_current_assets")}</td></tr>
                      <MetricRow label={t("fin_cash_equiv")} values={data.map(d => d.cash)} currency={currency} locale={locale} />
                      <MetricRow label={t("fin_ar")} values={data.map(d => d.ar)} currency={currency} locale={locale} />
                      <MetricRow label={t("fin_inventory")} values={data.map(d => d.inventory)} currency={currency} locale={locale} />

                      <tr className="bg-white/2"><td colSpan={data.length + 1} className="p-4 px-8 text-[10px] font-black text-amber-400 uppercase tracking-widest">{t("fin_non_current_assets")}</td></tr>
                      <MetricRow label={t("fin_ppe")} values={data.map(d => d.netFixedAssets)} currency={currency} locale={locale} />

                      <MetricRow label={t("fin_total_assets")} values={data.map(d => d.totalAssets)} growth={data.map(d => d.totalAssetsGrowth)} currency={currency} locale={locale} isHeader />

                      <tr className="bg-white/2"><td colSpan={data.length + 1} className="p-4 px-8 text-[10px] font-black text-purple-400 uppercase tracking-widest">{t("fin_liab_equity")}</td></tr>
                      <MetricRow label={t("fin_ap")} values={data.map(d => d.ap)} currency={currency} locale={locale} isNegative />
                      <MetricRow label={t("fin_accrued_expenses")} values={data.map(d => d.accruedExpenses ?? 0)} currency={currency} locale={locale} isNegative />
                      <MetricRow label={t("fin_total_liabilities")} values={data.map(d => d.totalLiabilities ?? (d.ap + (d.accruedExpenses ?? 0)))} currency={currency} locale={locale} isSubtotal />
                      <MetricRow label={t("fin_capital_stock")} values={data.map(d => d.capitalStock)} currency={currency} locale={locale} />
                      <MetricRow label={t("fin_retained_earnings")} values={data.map(d => d.retainedEarnings)} currency={currency} locale={locale} />
                      <MetricRow label={t("fin_total_equity")} values={data.map(d => d.totalEquity)} growth={data.map(d => d.totalEquityGrowth)} currency={currency} locale={locale} isSubtotal />
                      <MetricRow label={t("fin_total_liab_equity")} values={data.map(d => (d.totalLiabilities ?? (d.ap + (d.accruedExpenses ?? 0))) + d.totalEquity)} currency={currency} locale={locale} isTotal />
                    </>
                  )}

                  {type === 'CFS' && (
                    <>
                      <tr className="bg-white/2"><td colSpan={data.length + 1} className="p-4 px-8 text-[10px] font-black text-emerald-400 uppercase tracking-widest">{t("fin_operating_activities")}</td></tr>
                      <MetricRow label={t("fin_net_income")} values={data.map(d => d.netIncome)} currency={currency} locale={locale} />
                      <MetricRow label={t("fin_depreciation_addback")} values={data.map(d => d.depreciationAddback)} currency={currency} locale={locale} />
                      <MetricRow label={t("fin_wc_change")} values={data.map(d => d.workingCapitalDelta)} currency={currency} locale={locale} isWCDelta />
                      <MetricRow label={t("fin_cfo")} values={data.map(d => d.cfo)} currency={currency} locale={locale} isSubtotal />

                      <tr className="bg-white/2"><td colSpan={data.length + 1} className="p-4 px-8 text-[10px] font-black text-amber-500 uppercase tracking-widest">{t("fin_investing_activities")}</td></tr>
                      <MetricRow label={t("fin_capex")} values={data.map(d => d.capexSpend)} currency={currency} locale={locale} isNegative />
                      <MetricRow label={t("fin_cfi")} values={data.map(d => d.cfi)} currency={currency} locale={locale} isSubtotal isNegative />

                      <tr className="bg-white/2"><td colSpan={data.length + 1} className="p-4 px-8 text-[10px] font-black text-blue-500 uppercase tracking-widest">{t("fin_financing_activities")}</td></tr>
                      <MetricRow label={t("fin_cff")} values={data.map(d => d.cff)} currency={currency} locale={locale} isSubtotal />

                      <MetricRow label={t("fin_net_cash_change")} values={data.map(d => d.netCashFlow)} currency={currency} locale={locale} isHeader />
                      <MetricRow label={t("fin_ending_cash")} values={data.map(d => d.cash)} currency={currency} locale={locale} isTotal />
                    </>
                  )}
                </tbody>
              </table>
            </div>
          </div>
          
          {type === 'BS' && data.length > 0 && (
            <BalanceSheetChart data={data} currency={currency} locale={locale} />
          )}
          
          {type === 'CFS' && data.length > 0 && (
            <div className="space-y-4 mt-6">
              <div className="flex items-center gap-2 px-1">
                <span className="text-xs font-black uppercase text-gray-500">Select Year for Waterfall:</span>
                <select 
                  className="bg-white/10 border border-white/20 text-white text-xs font-bold rounded-lg px-2 py-1 outline-none focus:border-blue-500"
                  value={selectedWaterfallYear}
                  onChange={e => setSelectedWaterfallYear(Number(e.target.value))}
                >
                  {data.map(d => (
                    <option key={d.year} value={d.year} className="bg-gray-900 text-white">Y{String(d.year).padStart(2, '0')}</option>
                  ))}
                </select>
              </div>
              <CashFlowWaterfall data={data} currency={currency} locale={locale} year={selectedWaterfallYear} />
            </div>
          )}

          {type === 'IS' && data.length > 1 && (
            <VarianceSummary data={data} currency={currency} locale={locale} />
          )}

          <div className="flex items-center gap-4 text-[10px] font-bold text-gray-600 uppercase tracking-widest italic">
            <Filter size={12} /> {t("fin_disclaimer")}
          </div>
        </div>
      )}
    </div>
  );
}

function MetricRow({
  label,
  values,
  growth,
  currency,
  locale,
  isHeader = false,
  isNegative = false,
  isSubtotal = false,
  isTotal = false,
  isPercent = false,
  isQty = false,
  isWCDelta = false,
  unit = '',
  materialityThreshold,
  tip,
}: {
  label: string;
  values: number[];
  growth?: (number | undefined)[];
  currency?: any;
  locale: Locale;
  isHeader?: boolean;
  isNegative?: boolean;
  isSubtotal?: boolean;
  isTotal?: boolean;
  isPercent?: boolean;
  isQty?: boolean;
  isWCDelta?: boolean;
  unit?: string;
  materialityThreshold?: number;
  tip?: string;
}) {
  const { t } = useI18n();
  return (
    <tr className={`group transition-colors ${isHeader ? 'bg-white/5' : 'hover:bg-white/2'}`}>
      <td className={`p-6 px-8 text-sm font-bold tracking-tight ${isHeader ? 'text-white' : 'text-gray-400'} ${isTotal ? 'text-blue-400 underline decoration-blue-500/30 underline-offset-8' : ''}`}>
        <div className="flex items-center gap-2">
          {label}
          {tip && (
            <div className="group/tip relative flex items-center">
              <Info size={14} className="text-gray-600 hover:text-blue-400 cursor-help transition-colors" />
              <div className="absolute left-6 w-64 p-4 bg-gray-900/95 border border-white/10 rounded-2xl backdrop-blur-xl shadow-2xl opacity-0 invisible group-hover/tip:opacity-100 group-hover/tip:visible transition-all duration-300 z-50 pointer-events-none">
                <p className="text-[10px] font-black uppercase tracking-widest text-blue-400 mb-1">{t("fin_tax_logic_tip") || "Tax Calculation Logic"}</p>
                <p className="text-[11px] leading-relaxed text-gray-300 font-medium normal-case tracking-normal">
                  {tip}
                </p>
              </div>
            </div>
          )}
        </div>
      </td>
      {values.map((v, i) => {
        const g = growth?.[i];
        const isMaterial = materialityThreshold !== undefined && g !== undefined && Math.abs(g) >= materialityThreshold;
        const wcPositive = isWCDelta && v > 0;
        const wcNegative = isWCDelta && v < 0;
        return (
          <td key={i} className={`p-6 text-center text-sm font-black tabular-nums border-l border-white/5 ${isNegative && v > 0 ? 'text-red-400/80' : isHeader || isTotal ? 'text-white' : 'text-gray-300'} ${isPercent ? 'text-blue-300' : ''}`}>
            <div className="flex flex-col items-center gap-1">
              <span>
                {isNegative && v > 0 ? '(' : ''}
                {isPercent
                  ? v.toFixed(1) + unit
                  : isQty
                    ? formatNumber(v, locale)
                    : formatCurrency(v, currency, locale, true)}
                {isNegative && v > 0 ? ')' : ''}
              </span>
              {g !== undefined && (
                <span className={`text-[10px] font-bold ${g > 0 ? 'text-emerald-400' : g < 0 ? 'text-red-400' : 'text-gray-500'}`}>
                  {g > 0 ? '▲' : g < 0 ? '▼' : ''} {(g * 100).toFixed(1)}%
                  {isMaterial && (
                    <span className={`ml-1 px-1 py-0.5 rounded text-[8px] font-black uppercase ${g > 0 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'}`}>
                      !
                    </span>
                  )}
                </span>
              )}
              {isWCDelta && (
                <span className={`text-[9px] font-bold ${wcPositive ? 'text-emerald-500' : wcNegative ? 'text-amber-500' : 'text-gray-600'}`}>
                  {wcPositive ? t("fin_wc_released") : wcNegative ? t("fin_wc_consumed") : t("fin_neutral")}
                </span>
              )}
            </div>
          </td>
        );
      })}
    </tr>
  );
}

function VarianceSummary({ data, currency, locale }: { data: any[]; currency: any; locale: Locale }) {
  const { t } = useI18n();
  const THRESHOLD = 0.10;

  type Flag = { label: string; year: number; growth: number; value: number; favorable: boolean };
  const flags: Flag[] = [];

  const metrics: Array<{ key: keyof typeof data[0]; growthKey: string; labelKey: string; favorableWhenPositive: boolean }> = [
    { key: 'revenue', growthKey: 'revenueGrowth', labelKey: 'table_revenue', favorableWhenPositive: true },
    { key: 'cogs', growthKey: 'cogsGrowth', labelKey: 'fin_cogs_total', favorableWhenPositive: false },
    { key: 'grossProfit', growthKey: 'grossProfitGrowth', labelKey: 'fin_gross_profit', favorableWhenPositive: true },
    { key: 'sga', growthKey: 'sgaGrowth', labelKey: 'fin_sga_total', favorableWhenPositive: false },
    { key: 'ebitda', growthKey: 'ebitdaGrowth', labelKey: 'fin_ebitda', favorableWhenPositive: true },
    { key: 'operatingProfit', growthKey: 'opGrowth', labelKey: 'table_op', favorableWhenPositive: true },
    { key: 'netIncome', growthKey: 'niGrowth', labelKey: 'fin_net_income', favorableWhenPositive: true },
  ];

  data.forEach(d => {
    metrics.forEach(m => {
      const g = d[m.growthKey] as number | undefined;
      if (g !== undefined && Math.abs(g) >= THRESHOLD) {
        const favorable = m.favorableWhenPositive ? g > 0 : g < 0;
        flags.push({ label: t(m.labelKey as any), year: d.year, growth: g, value: d[m.key] as number, favorable });
      }
    });
  });

  if (flags.length === 0) return null;

  return (
    <div className="bg-white/3 border border-white/8 rounded-[2rem] p-8 space-y-4 backdrop-blur-xl">
      <div className="flex items-center gap-3 mb-2">
        <AlertTriangle size={16} className="text-amber-400" />
        <span className="text-[11px] font-black text-white uppercase tracking-[0.2em]">{t("fin_variance_summary")}</span>
        <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">{t("fin_materiality_threshold")}</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {flags.map((f, i) => (
          <div key={i} className={`flex items-center justify-between p-4 rounded-xl border ${f.favorable ? 'bg-emerald-500/5 border-emerald-500/20' : 'bg-red-500/5 border-red-500/20'}`}>
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-wider">{f.label} — Y{String(f.year).padStart(2, '0')}</p>
              <p className={`text-sm font-black tabular-nums ${f.favorable ? 'text-emerald-400' : 'text-red-400'}`}>
                {f.growth > 0 ? '▲' : '▼'} {(Math.abs(f.growth) * 100).toFixed(1)}%
              </p>
            </div>
            <div className={`text-[9px] font-black px-2 py-1 rounded-full uppercase ${f.favorable ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'}`}>
              {f.favorable ? t("fin_favorable") : t("fin_unfavorable")}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
