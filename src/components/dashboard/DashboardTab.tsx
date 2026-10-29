"use client";
import React, { useMemo } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

import { TrendingUp, TrendingDown, Activity, Target, Percent, Zap } from "lucide-react";
import { SimulationState, MonthlyData } from "@/lib/types";
import { formatCurrencyShort, formatPercent, formatNumber, formatNumberShort } from "@/lib/i18n/currency";
import { useI18n } from "@/lib/i18n/I18nContext";
import EducationalTooltip from "@/components/common/EducationalTooltip";

interface Props {
  state: SimulationState;
  results: MonthlyData[];
  viewMode: "yearly" | "monthly";
  onViewModeChange: (m: "yearly" | "monthly") => void;
}

function sumYear(data: MonthlyData[], year: number, key: keyof MonthlyData): number {
  return data.filter(m => m.year === year).reduce((s, m) => s + (m[key] as number), 0);
}

export default function DashboardTab({ state, results, viewMode, onViewModeChange }: Props) {
  const { currency, locale: stateLocale } = state;
  const { t, direction, locale } = useI18n();
  const fmt = (v: number) => formatCurrencyShort(v, currency, locale, true);
  const fmtPct = (v: number) => formatPercent(v, locale);

  const yearSummaries = useMemo(() => [1, 2, 3, 4, 5].map(yr => ({
    year: yr,
    revenue: sumYear(results, yr, "revenue"),
    cogs: sumYear(results, yr, "variableCogs") + sumYear(results, yr, "fixedCogs"),
    opProfit: sumYear(results, yr, "operatingProfit"),
    grossProfit: sumYear(results, yr, "grossProfit"),
    sgaTotal: sumYear(results, yr, "sgaLabor") + sumYear(results, yr, "sgaFixed") + sumYear(results, yr, "sgaVariable") + sumYear(results, yr, "sgaChannelCommission"),
    cm: sumYear(results, yr, "contributionMargin"),
    qty: sumYear(results, yr, "qty"),
    roas: results.filter(m => m.year === yr && m.roas > 0).reduce((s, m) => s + m.roas, 0) / (results.filter(m => m.year === yr && m.roas > 0).length || 1),
  })), [results]);

  const displayData = viewMode === "yearly" ? yearSummaries : results.map(m => ({
    year: m.year, revenue: m.revenue, cogs: m.variableCogs + m.fixedCogs,
    opProfit: m.operatingProfit, grossProfit: m.grossProfit,
    sgaTotal: m.sgaLabor + m.sgaFixed + m.sgaVariable + m.sgaChannelCommission,
    cm: m.contributionMargin, qty: m.qty, roas: m.roas, label: `${m.monthName} Y${m.year}`,
  }));

  const chartLabels = viewMode === "yearly" ? [1, 2, 3, 4, 5].map(yr => `${t("view_annual")} ${yr}`) : results.map(m => `${m.monthName} Y${m.year}`);

  const chartRows = (viewMode === "yearly" ? yearSummaries : results).map((d, i) => ({
    label: chartLabels[i],
    revenue: viewMode === "yearly" ? (d as (typeof yearSummaries)[0]).revenue : (d as MonthlyData).revenue,
    opProfit: viewMode === "yearly" ? (d as (typeof yearSummaries)[0]).opProfit : (d as MonthlyData).operatingProfit,
  }));
  const y1 = yearSummaries[0];
  const opMargin = y1.revenue > 0 ? (y1.opProfit / y1.revenue) * 100 : 0;
  const grossMargin = y1.revenue > 0 ? (y1.grossProfit / y1.revenue) * 100 : 0;
  const cmRatio = y1.revenue > 0 ? (y1.cm / y1.revenue) * 100 : 0;

  const kpis = [
    { label: `${t("view_annual")} 1 ${t("table_revenue")}`, value: fmt(y1.revenue), sub: `${formatNumber(y1.qty, locale)} ${t("dash_units")}`, icon: <Target size={18} />, color: "blue", termKey: "revenue" },
    { label: t("view_gross_margin"), value: fmtPct(grossMargin), sub: `${t("dash_gp_prefix")}${fmt(y1.grossProfit)}`, icon: <TrendingUp size={18} />, color: grossMargin > 20 ? "emerald" : "amber", termKey: "gross_margin" },
    { label: t("view_op_margin"), value: fmtPct(opMargin), sub: `${t("dash_op_prefix")}${fmt(y1.opProfit)}`, icon: <Activity size={18} />, color: opMargin > 5 ? "emerald" : "red", termKey: "operating_profit" },
    { label: t("view_cm_ratio"), value: fmtPct(cmRatio), sub: `${t("dash_cm_prefix")}${fmt(y1.cm)}`, icon: <Percent size={18} />, color: "purple", termKey: "contribution_margin" },
    { label: t("dash_roas_y1"), value: y1.roas > 0 ? `${formatNumber(y1.roas, locale, 0)}%` : "N/A", sub: y1.roas > 0 ? t("dash_roas_sub") : t("dash_roas_no_config"), icon: <Zap size={18} />, color: "sky", termKey: "roas" },
  ];

  const colorMap: Record<string, string> = {
    blue: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    amber: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    red: "text-red-400 bg-red-500/10 border-red-500/20",
    purple: "text-purple-400 bg-purple-500/10 border-purple-500/20",
    sky: "text-sky-400 bg-sky-500/10 border-sky-500/20",
  };

  return (
    <div className="dashboard-container h-full overflow-auto no-scrollbar pt-12 pb-24 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between animate-fade-in">
        <div>
          <h1 className="text-2xl font-black text-white uppercase tracking-tight text-gradient">{t("nav_dashboard")}</h1>
          <p className="text-label text-gray-500 uppercase tracking-widest mt-1">{t("dash_insight_engine")}</p>
        </div>
        <div className="flex bg-white/5 rounded-2xl p-1.5 border border-white/10 w-fit">
          {(["yearly", "monthly"] as const).map(m => (
            <button 
              key={m} 
              onClick={() => onViewModeChange(m)} 
              className={`px-8 py-2 rounded-xl text-label font-black uppercase tracking-widest transition-all duration-300 ${
                viewMode === m 
                  ? "bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)]" 
                  : "text-gray-500 hover:text-gray-300"
              }`}
            >
              {t(`view_${m}`)}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-5 gap-4 animate-slide-up" style={{ animationDelay: '0.3s' }}>
        {kpis.map(kpi => (
          <div key={kpi.label} className={`p-4 rounded-xl border ${colorMap[kpi.color]} relative group`}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                {kpi.icon}
                <span className="text-label font-black uppercase tracking-widest">{kpi.label}</span>
              </div>
              <EducationalTooltip termKey={kpi.termKey} icon="info" />
            </div>
            <p className="text-2xl font-black text-white">{kpi.value}</p>
            <p className="text-label text-gray-500 mt-1">{kpi.sub}</p>
          </div>
        ))}
      </div>

      {/* Year Cards */}
      <div className="grid grid-cols-5 gap-5 animate-slide-up overflow-x-auto pb-4 custom-scrollbar" style={{ animationDelay: '0.5s' }}>
        {yearSummaries.map(ys => (
          <div key={ys.year} className="card p-6 relative overflow-hidden group border-l-4 border-l-primary/50 min-w-[220px]">
            <div className="absolute top-0 right-0 p-4 opacity-[0.03] pointer-events-none group-hover:opacity-10 transition-opacity">
              <TrendingUp size={120} />
            </div>
            <div className="flex items-center justify-between mb-8">
              <span className="text-label font-black text-gray-500 uppercase tracking-[0.2em]">{t("view_annual")} {ys.year} {t("revenue_target")}</span>
              <span className="px-2 py-0.5 bg-primary/10 border border-primary/20 rounded text-micro font-black text-primary uppercase tracking-widest">{t("dash_projected")}</span>
            </div>
            <p className="text-3xl font-black text-white mb-1.5 text-mono-val tracking-tighter">{fmt(ys.revenue)}</p>
            <p className="text-label text-gray-500 font-black tracking-[0.1em] uppercase mb-6">{t("dash_est_units", { qty: formatNumber(ys.qty, locale) })}</p>
            <div className="space-y-3 pt-5 border-t border-white/5">
              {[
                { label: t("view_gross_margin"), value: ys.revenue > 0 ? (ys.grossProfit / ys.revenue) * 100 : 0, positive: true },
                { label: t("view_op_margin"), value: ys.revenue > 0 ? (ys.opProfit / ys.revenue) * 100 : 0, positive: ys.opProfit > 0 },
                { label: t("view_cm_ratio"), value: ys.revenue > 0 ? (ys.cm / ys.revenue) * 100 : 0, positive: true },
              ].map(row => (
                <div key={row.label} className="flex justify-between items-center">
                  <span className="text-label text-gray-400 font-black uppercase tracking-widest">{row.label}</span>
                  <span className={`text-[13px] font-black text-mono-val ${row.positive ? "text-emerald-400" : "text-red-400"}`}>{fmtPct(row.value)}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="glass card animate-fade-in" style={{ animationDelay: '0.8s' }}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xs font-black text-white uppercase tracking-widest">{t("dash_projection_chart_title")}</h2>
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-caption text-gray-500 font-black uppercase tracking-widest">{t("dash_legend_revenue")}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald" />
              <span className="text-caption text-gray-500 font-black uppercase tracking-widest">{t("dash_legend_op")}</span>
            </div>
          </div>
        </div>
        <div style={{ height: 220 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartRows} margin={{ top: 6, right: 8, bottom: 0, left: 0 }}>
              <CartesianGrid stroke="rgba(255,255,255,0.03)" />
              <XAxis dataKey="label" reversed={direction === "rtl"} tick={{ fill: "#4b5563", fontSize: 10 }} />
              <YAxis
                orientation={direction === "rtl" ? "right" : "left"}
                tickFormatter={(v: number) => `${currency.symbol}${formatNumberShort(v, locale)}`}
                tick={{ fill: "#4b5563", fontSize: 10 }}
                width={72}
              />
              <Tooltip
                contentStyle={{ background: "var(--surface-2)", border: "1px solid var(--primary)", borderRadius: 8 }}
                labelStyle={{ color: "#e5e7eb" }}
              />
              <Legend wrapperStyle={{ color: "#6b7280", fontSize: 11 }} />
              <Line type="monotone" dataKey="revenue" name={t("dash_legend_revenue")} stroke="#3b82f6" strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="opProfit" name={t("dash_legend_op")} stroke="#10b981" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
