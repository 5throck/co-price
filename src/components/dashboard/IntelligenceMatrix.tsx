"use client";
import React, { useState, useMemo } from "react";
import { 
  BarChart3, Table as TableIcon, LayoutGrid, 
  ChevronDown, ArrowRightLeft, Package, Calendar, Globe
} from "lucide-react";
import { SimulationState, ProductInfo, ChannelConfig } from "@/lib/types";
import { formatNumber, formatCurrency } from "@/lib/i18n/currency";
import { getYearlyQty, getChannelSupplyPrice } from "@/lib/simulation";
import { useI18n } from "@/lib/i18n/I18nContext";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip as RechartsTooltip, Legend, ResponsiveContainer 
} from 'recharts';

interface Props {
  state: SimulationState;
  activeYear: number;       // Provided by parent, though we might aggregate across all years
  onYearChange: (y: number) => void;
  yearsArray: number[];
}

type Dimension = "product" | "year" | "channel";
type TabType = "prod_chan" | "chan_year" | "prod_year";

export default function IntelligenceMatrix({ state, activeYear, onYearChange, yearsArray }: Props) {
  const { products, config, currency, locale } = state;
  const { t } = useI18n();
  const activeChannels = useMemo(() => config.channels.filter(c => c.enabled), [config.channels]);

  const [activeTab, setActiveTab] = useState<TabType>("prod_chan");

  // Determine X and Y axes based on selected tab
  const axes = useMemo<{ y: Dimension, x: Dimension }>(() => {
    switch (activeTab) {
      case "prod_chan": return { y: "product", x: "channel" };
      case "chan_year": return { y: "channel", x: "year" };
      case "prod_year": return { y: "product", x: "year" };
    }
  }, [activeTab]);

  const axisY = axes.y;
  const axisX = axes.x;

  // --- Data Aggregation Engine ---
  const matrixData = useMemo(() => {
    const getItems = (dim: Dimension) => {
      if (dim === "product") return products.map(p => ({ id: p.id, label: p.name }));
      if (dim === "year") return yearsArray.map(y => ({ id: y.toString(), label: `${t("view_annual")} ${y.toString().padStart(2,'0')}` }));
      if (dim === "channel") return activeChannels.map(c => ({ id: c.id, label: c.name }));
      return [];
    };

    const xItems = getItems(axisX);
    const yItems = getItems(axisY);

    const data: Record<string, Record<string, number>> = {};
    
    yItems.forEach(y => {
      data[y.id] = {};
      xItems.forEach(x => {
        data[y.id][x.id] = 0;
      });
    });

    // Calculate all permutations and aggregate
    products.forEach(p => {
      yearsArray.forEach(yr => {
        const isActive = yr >= p.launchYear && yr <= p.discontinueYear;
        if (!isActive) return;

        const yearQty = getYearlyQty(p, yr);
        const plan = p.multiYearPlan?.[yr] || { channelMix: {}, channelMSRP: {} };

        activeChannels.forEach(ch => {
          const mix = plan.channelMix?.[ch.id] ?? (p.useGlobalChannels ? ch.mixRatio : 0);
          const supplyPrice = getChannelSupplyPrice(p, ch, yr, state);
          const channelQty = yearQty * mix;
          const revenue = channelQty * supplyPrice;

          // Map to axes
          const getVal = (dim: Dimension): string => {
            if (dim === "product") return p.id;
            if (dim === "year") return yr.toString();
            if (dim === "channel") return ch.id;
            return "";
          };

          const xVal = getVal(axisX);
          const yVal = getVal(axisY);

          if (data[yVal] && data[yVal][xVal] !== undefined) {
             data[yVal][xVal] += revenue;
          }
        });
      });
    });

    return { xItems, yItems, data };
  }, [products, activeChannels, yearsArray, axisX, axisY, state]);

  // --- Y축: 현재 선택 연도 기준 채널별 매출 (Pricing Strategy와 1:1 비교용) ---
  const yearlyChannelRevenue = useMemo(() => {
    const result: Record<string, { revenue: number; qty: number; supplyPrice: number }> = {};
    activeChannels.forEach(ch => { result[ch.id] = { revenue: 0, qty: 0, supplyPrice: 0 }; });

    products.forEach(p => {
      const isActive = activeYear >= p.launchYear && activeYear <= p.discontinueYear;
      if (!isActive) return;
      const yearQty = getYearlyQty(p, activeYear);
      const plan = p.multiYearPlan?.[activeYear] || { channelMix: {}, channelMSRP: {} };

      activeChannels.forEach(ch => {
        const mix = plan.channelMix?.[ch.id] ?? (p.useGlobalChannels ? ch.mixRatio : 0);
        const supplyPrice = getChannelSupplyPrice(p, ch, activeYear, state);
        const channelQty = yearQty * mix;
        const revenue = channelQty * supplyPrice;
        result[ch.id].revenue += revenue;
        result[ch.id].qty += channelQty;
        result[ch.id].supplyPrice = supplyPrice; // 마지막 제품 기준 (단일 제품일 경우 정확)
      });
    });

    return result;
  }, [products, activeChannels, activeYear, state]);


  const { xItems, yItems, data } = matrixData;

  // Prepare data format for Recharts
  const chartData = useMemo(() => {
    return yItems.map(y => {
      const row: any = { name: y.label };
      xItems.forEach(x => {
        row[x.label] = data[y.id][x.id]; // Value for each X category
      });
      return row;
    });
  }, [data, xItems, yItems]);

  // Color palette for Recharts stacked bars
  const colors = ["#3b82f6", "#8b5cf6", "#10b981", "#f59e0b", "#ec4899", "#06b6d4"];

  const formatYAxis = (tickItem: any) => {
    return formatCurrency(tickItem, currency, locale).replace(/(\.\d+|)$/, ''); // Strip decimals for axis
  };

  return (
    <div className="space-y-12 animate-fade-in">
      {/* 1. Tab Selection Header */}
      <div className="flex items-center justify-between p-2.5 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-2xl">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setActiveTab("prod_chan")}
            className={`px-8 py-4 rounded-2xl text-[11px] font-black uppercase flex items-center gap-3 transition-all duration-300 ${activeTab === "prod_chan" ? "bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.35)]" : "text-gray-500 hover:text-gray-300 hover:bg-white/5"}`}
          >
            <Package size={16} /> {t("view_product")} × {t("view_channel")}
          </button>
          
          <button 
            onClick={() => setActiveTab("chan_year")}
            className={`px-8 py-4 rounded-2xl text-[11px] font-black uppercase flex items-center gap-3 transition-all duration-300 ${activeTab === "chan_year" ? "bg-purple-600 text-white shadow-[0_0_20px_rgba(147,51,234,0.35)]" : "text-gray-500 hover:text-gray-300 hover:bg-white/5"}`}
          >
            <Globe size={16} /> {t("view_channel")} × {t("view_annual")}
          </button>
 
          <button 
            onClick={() => setActiveTab("prod_year")}
            className={`px-8 py-4 rounded-2xl text-[11px] font-black uppercase flex items-center gap-3 transition-all duration-300 ${activeTab === "prod_year" ? "bg-emerald-600 text-white shadow-[0_0_20px_rgba(5,150,105,0.35)]" : "text-gray-500 hover:text-gray-300 hover:bg-white/5"}`}
          >
            <Calendar size={16} /> {t("view_product")} × {t("view_annual")}
          </button>
        </div>
        
        <div className="pr-8 text-right">
           <h2 className="text-xl font-black text-white uppercase tracking-tight text-gradient">Intelligence Matrix</h2>
           <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest mt-1">Cross-Dimensional Revenue Analysis Engine</p>
        </div>
      </div>

      {/* 2. Pricing Strategy 연동: 연도별 채널 매출 요약 (단일 연도 기준) */}
      <div className="glass rounded-[2.5rem] border border-purple-500/20 bg-purple-600/5 p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-black text-purple-400 uppercase tracking-widest">
              📊 Pricing Strategy 연동 — 연도별 채널 매출 검증
            </p>
            <p className="text-[8px] text-gray-500 font-bold uppercase tracking-widest mt-1">
              Pricing Strategy의 Est. Revenue와 동일한 기준 · getChannelSupplyPrice() × channelQty
            </p>
          </div>
          {/* 연도 선택기 */}
          <div className="flex items-center gap-1.5 p-1.5 bg-white/5 border border-white/10 rounded-full">
            {yearsArray.map(yr => (
              <button
                key={yr}
                onClick={() => onYearChange(yr)}
                className={`px-5 py-2 rounded-full text-[9px] font-black uppercase tracking-widest transition-all duration-300 ${
                  activeYear === yr
                    ? "bg-purple-600 text-white shadow-lg shadow-purple-600/30"
                    : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
                }`}
              >
                {t("view_annual")} {yr.toString().padStart(2, '0')}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${activeChannels.length}, 1fr)` }}>
          {activeChannels.map((ch, idx) => {
            const chData = yearlyChannelRevenue[ch.id] || { revenue: 0, qty: 0 };
            const totalRevenue = Object.values(yearlyChannelRevenue).reduce((s, d) => s + d.revenue, 0);
            const share = totalRevenue > 0 ? (chData.revenue / totalRevenue) * 100 : 0;
            const borderColors = ["border-blue-500/30", "border-purple-500/30", "border-emerald-500/30", "border-amber-500/30", "border-pink-500/30", "border-cyan-500/30"];
            const textColors = ["text-blue-400", "text-purple-400", "text-emerald-400", "text-amber-400", "text-pink-400", "text-cyan-400"];
            const bgColors = ["bg-blue-600/5", "bg-purple-600/5", "bg-emerald-600/5", "bg-amber-600/5", "bg-pink-600/5", "bg-cyan-600/5"];
            return (
              <div key={ch.id} className={`rounded-[2rem] border p-6 space-y-3 ${borderColors[idx % borderColors.length]} ${bgColors[idx % bgColors.length]}`}>
                <p className={`text-[10px] font-black uppercase tracking-widest ${textColors[idx % textColors.length]}`}>{ch.name}</p>
                <div>
                  <p className={`text-xl font-black font-mono tracking-tighter ${textColors[idx % textColors.length]}`}>
                    {formatCurrency(chData.revenue, currency, locale)}
                  </p>
                  <p className="text-[8px] text-gray-500 font-bold uppercase tracking-tighter mt-1">
                    × {formatNumber(Math.round(chData.qty), locale)} units · {share.toFixed(1)}% share
                  </p>
                </div>
                <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ${textColors[idx % textColors.length].replace('text-', 'bg-')}`}
                    style={{ width: `${share}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-white/5">
          <p className="text-[9px] text-gray-600 font-bold uppercase tracking-widest">
            {t("view_annual")} {activeYear.toString().padStart(2, '0')} 전체 제품 합산 매출 (공급가 기준)
          </p>
          <p className="text-lg font-black text-white font-mono">
            {formatCurrency(Object.values(yearlyChannelRevenue).reduce((s, d) => s + d.revenue, 0), currency, locale)}
          </p>
        </div>
      </div>


      <div className="card p-12 bg-black/40 border border-white/5 rounded-[3.5rem] shadow-3xl">
        <div className="flex items-center gap-4 mb-10">
          <BarChart3 className="text-white" size={24} />
          <h3 className="text-sm font-black text-white uppercase tracking-widest">Revenue Distribution Visualizer</h3>
        </div>
        
        <div className="w-full h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
              <XAxis 
                dataKey="name" 
                tick={{fill: 'rgba(255,255,255,0.5)', fontSize: 10, fontWeight: 900}} 
                axisLine={false} 
                tickLine={false} 
              />
              <YAxis 
                tick={{fill: 'rgba(255,255,255,0.5)', fontSize: 10, fontWeight: 900}} 
                axisLine={false} 
                tickLine={false}
                tickFormatter={formatYAxis}
              />
              <RechartsTooltip 
                cursor={{fill: 'rgba(255,255,255,0.05)'}}
                contentStyle={{backgroundColor: '#1e1e24', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '1rem', color: '#fff', fontSize: '12px', fontWeight: 900}}
                formatter={(value: any) => formatCurrency(Number(value) || 0, currency, locale)}
              />
              <Legend 
                wrapperStyle={{fontSize: '10px', fontWeight: 900, textTransform: 'uppercase'}}
              />
              {xItems.map((x, index) => (
                <Bar key={x.id} dataKey={x.label} stackId="a" fill={colors[index % colors.length]} radius={[2, 2, 0, 0]} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 3. Detailed Data Table */}
      <div className="overflow-x-auto card rounded-[2.5rem] border border-white/10 bg-black/60 shadow-3xl">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-white/5">
              <th className="p-8 text-left border-b border-white/10 min-w-[200px]">
                <div className="flex items-center gap-3">
                   <TableIcon size={16} className="text-gray-500" />
                   <p className="text-[12px] font-black text-gray-500 uppercase tracking-widest leading-none">{t(`view_${axisY}`)} \ {t(`view_${axisX}`)}</p>
                </div>
              </th>
              {xItems.map(x => (
                <th key={x.id} className="p-8 text-right border-b border-white/10 border-r border-white/5 last:border-r-0">
                  <p className="text-[11px] font-black text-white uppercase tracking-[0.15em]">{x.label}</p>
                </th>
              ))}
              <th className="p-8 text-right border-b border-blue-500/20 bg-blue-600/5 min-w-[180px]">
                <p className="text-[11px] font-black text-blue-400 uppercase tracking-widest">Total Revenue</p>
              </th>
            </tr>
          </thead>
          <tbody>
            {yItems.map(y => {
              const rowSum = Object.values(data[y.id]).reduce((s, v) => s + v, 0);
              return (
                <tr key={y.id} className="hover:bg-white/[0.03] group transition-all duration-300 border-b border-white/5 last:border-b-0">
                  <td className="p-8">
                     <p className="text-sm font-black text-white uppercase tracking-tight group-hover:text-blue-400 transition-colors">{y.label}</p>
                  </td>
                  {xItems.map(x => (
                    <td key={x.id} className="p-8 text-right border-r border-white/5 last:border-r-0 font-mono">
                      <p className="text-sm font-black text-gray-300">{formatCurrency(data[y.id][x.id], currency, locale)}</p>
                    </td>
                  ))}
                  <td className="p-8 text-right bg-blue-600/[0.02] font-mono">
                     <p className="text-lg font-black text-blue-400">{formatCurrency(rowSum, currency, locale)}</p>
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="bg-white/5">
               <td className="p-8"><p className="text-[11px] font-black text-gray-500 uppercase tracking-widest leading-none">Grand Total</p></td>
               {xItems.map(x => {
                 const colSum = yItems.reduce((s, y) => s + data[y.id][x.id], 0);
                 return (
                   <td key={x.id} className="p-8 text-right border-r border-white/5 last:border-r-0 font-mono">
                      <p className="text-[14px] font-black text-white">{formatCurrency(colSum, currency, locale)}</p>
                   </td>
                 );
               })}
               <td className="p-8 text-right bg-blue-600/10 font-mono">
                  <p className="text-xl font-black text-white tracking-tighter">
                    {formatCurrency(Object.values(data).reduce((acc, row) => acc + Object.values(row).reduce((s, v) => s + v, 0), 0), currency, locale)}
                  </p>
               </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
