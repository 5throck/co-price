"use client";
import React, { useMemo } from "react";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from "chart.js";
import { TrendingUp, TrendingDown, Activity, Target, Percent, Zap } from "lucide-react";
import { SimulationState, MonthlyData } from "@/lib/types";
import { formatCurrencyShort, formatPercent, formatNumber } from "@/lib/i18n/currency";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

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
  const { currency, locale } = state;
  const fmt = (v: number) => formatCurrencyShort(v, currency, locale);
  const fmtPct = (v: number) => formatPercent(v, locale);

  const yearSummaries = useMemo(() => [1, 2, 3, 4, 5].map(yr => ({
    year: yr,
    revenue: sumYear(results, yr, "revenue"),
    cogs: sumYear(results, yr, "cogsMaterialVariable") + sumYear(results, yr, "cogsMaterialFixed") + sumYear(results, yr, "cogsLabor") + sumYear(results, yr, "cogsOverhead"),
    opProfit: sumYear(results, yr, "operatingProfit"),
    grossProfit: sumYear(results, yr, "grossProfit"),
    sgaTotal: sumYear(results, yr, "sgaLabor") + sumYear(results, yr, "sgaFixed") + sumYear(results, yr, "sgaVariable") + sumYear(results, yr, "sgaChannelCommission"),
    cm: sumYear(results, yr, "contributionMargin"),
    qty: sumYear(results, yr, "qty"),
    roas: results.filter(m => m.year === yr && m.roas > 0).reduce((s, m) => s + m.roas, 0) / (results.filter(m => m.year === yr && m.roas > 0).length || 1),
  })), [results]);

  const displayData = viewMode === "yearly" ? yearSummaries : results.map(m => ({
    year: m.year, revenue: m.revenue, cogs: m.cogsMaterialVariable + m.cogsMaterialFixed + m.cogsLabor + m.cogsOverhead,
    opProfit: m.operatingProfit, grossProfit: m.grossProfit, sgaTotal: m.sgaLabor + m.sgaFixed + m.sgaVariable + m.sgaChannelCommission,
    cm: m.contributionMargin, qty: m.qty, roas: m.roas, label: `${m.monthName} Y${m.year}`,
  }));

  const chartLabels = viewMode === "yearly" ? ["Year 1", "Year 2", "Year 3", "Year 4", "Year 5"] : results.map(m => `${m.monthName} Y${m.year}`);

  const chartData = {
    labels: chartLabels,
    datasets: [
      { label: "Revenue", data: (viewMode === "yearly" ? yearSummaries : results).map(d => (viewMode === "yearly" ? (d as typeof yearSummaries[0]).revenue : (d as MonthlyData).revenue) * currency.exchangeRate), borderColor: "#3b82f6", backgroundColor: "rgba(59,130,246,0.08)", fill: true, tension: 0.4, pointRadius: 3, borderWidth: 2 },
      { label: "Operating Profit", data: (viewMode === "yearly" ? yearSummaries : results).map(d => (viewMode === "yearly" ? (d as typeof yearSummaries[0]).opProfit : (d as MonthlyData).operatingProfit) * currency.exchangeRate), borderColor: "#10b981", backgroundColor: "rgba(16,185,129,0.06)", fill: true, tension: 0.4, pointRadius: 3, borderWidth: 2 },
    ],
  };

  const chartOptions = {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { labels: { color: "#6b7280", font: { size: 11, weight: 700 as const }, boxWidth: 12 } }, tooltip: { backgroundColor: "#1c1c1d", borderColor: "#3b82f6", borderWidth: 1 } },
    scales: {
      x: { ticks: { color: "#4b5563", font: { size: 10 } }, grid: { color: "rgba(255,255,255,0.03)" } },
      y: { ticks: { color: "#4b5563", font: { size: 10 }, callback: (v: number | string) => `${currency.symbol}${(typeof v === "number" ? v / 1_000_000 : 0).toFixed(1)}M` }, grid: { color: "rgba(255,255,255,0.03)" } },
    },
  };

  const y1 = yearSummaries[0];
  const opMargin = y1.revenue > 0 ? (y1.opProfit / y1.revenue) * 100 : 0;
  const grossMargin = y1.revenue > 0 ? (y1.grossProfit / y1.revenue) * 100 : 0;
  const cmRatio = y1.revenue > 0 ? (y1.cm / y1.revenue) * 100 : 0;

  const kpis = [
    { label: "Y1 Target Revenue", value: fmt(y1.revenue), sub: `${formatNumber(y1.qty, locale)} units`, icon: <Target size={18} />, color: "blue" },
    { label: "Gross Margin", value: fmtPct(grossMargin), sub: `GP: ${fmt(y1.grossProfit)}`, icon: <TrendingUp size={18} />, color: grossMargin > 20 ? "emerald" : "amber" },
    { label: "OP Margin", value: fmtPct(opMargin), sub: `OP: ${fmt(y1.opProfit)}`, icon: <Activity size={18} />, color: opMargin > 5 ? "emerald" : "red" },
    { label: "CM Ratio (Y1)", value: fmtPct(cmRatio), sub: `CM: ${fmt(y1.cm)}`, icon: <Percent size={18} />, color: "purple" },
    { label: "ROAS (Y1)", value: `${formatNumber(y1.roas, locale, 0)}%`, sub: "Return on Ad Spend", icon: <Zap size={18} />, color: "sky" },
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
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between animate-fade-in">
        <div>
          <h1 className="text-2xl font-black text-white uppercase tracking-tight text-gradient">Performance Analytics</h1>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">AIG Expert Insight Engine Active</p>
        </div>
        <div className="flex gap-2">
          {(["yearly", "monthly"] as const).map(m => (
            <button 
              key={m} 
              onClick={() => onViewModeChange(m)} 
              className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${
                viewMode === m 
                  ? "bg-primary text-white shadow-[0_0_20px_rgba(59,130,246,0.3)] border border-primary/50" 
                  : "text-gray-500 bg-white/4 hover:text-gray-300 border border-transparent hover:border-white/10"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>



      {/* Year Cards */}
      <div className="grid grid-cols-5 gap-4 animate-slide-up overflow-x-auto pb-2" style={{ animationDelay: '0.5s' }}>
        {yearSummaries.map(ys => (
          <div key={ys.year} className="card relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
              <TrendingUp size={80} />
            </div>
            <div className="flex items-center justify-between mb-6">
              <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Year {ys.year} Revenue Target</span>
              <span className="pricing-badge">Projected</span>
            </div>
            <p className="text-3xl font-black text-white mb-2 text-gradient">{fmt(ys.revenue)}</p>
            <p className="text-[10px] text-gray-500 font-bold tracking-widest uppercase mb-6">Est. {formatNumber(ys.qty, locale)} units</p>
            <div className="space-y-3 pt-4 border-t border-white/5">
              {[
                { label: "Gross Margin", value: ys.revenue > 0 ? (ys.grossProfit / ys.revenue) * 100 : 0, positive: true },
                { label: "OP Margin", value: ys.revenue > 0 ? (ys.opProfit / ys.revenue) * 100 : 0, positive: ys.opProfit > 0 },
                { label: "CM Ratio", value: ys.revenue > 0 ? (ys.cm / ys.revenue) * 100 : 0, positive: true },
              ].map(row => (
                <div key={row.label} className="flex justify-between items-center">
                  <span className="text-[10px] text-gray-500 font-black uppercase tracking-widest">{row.label}</span>
                  <span className={`text-sm font-black ${row.positive ? "text-emerald-400" : "text-red-400"}`}>{fmtPct(row.value)}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="glass card animate-fade-in" style={{ animationDelay: '0.8s' }}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xs font-black text-white uppercase tracking-widest">5-Year P&L Projection</h2>
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-[9px] text-gray-500 font-black uppercase tracking-widest">Revenue</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald" />
              <span className="text-[9px] text-gray-500 font-black uppercase tracking-widest">Op. Profit</span>
            </div>
          </div>
        </div>
        <div style={{ height: 220 }}>
          <Line data={chartData} options={chartOptions} />
        </div>
      </div>
    </div>
  );
}
