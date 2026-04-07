"use client";
import React, { useState, useMemo } from "react";
import { 
  BarChart3, Table as TableIcon, LayoutGrid, 
  ChevronDown, ArrowRightLeft, Package, Calendar, Globe
} from "lucide-react";
import { SimulationState, ProductInfo, ChannelConfig, MonthlyData } from "@/lib/types";
import { formatNumber, formatCurrency } from "@/lib/i18n/currency";
import { getYearlyQty, getChannelSupplyPrice } from "@/lib/simulation";
import { useI18n } from "@/lib/i18n/I18nContext";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip as RechartsTooltip, Legend, ResponsiveContainer 
} from 'recharts';

interface Props {
  state: SimulationState;
  selectedYears: number[];
  onYearsChange: (years: number[]) => void;
  results: MonthlyData[];
  yearsArray: number[];
}

type Dimension = "product" | "year" | "channel";
type TabType = "prod_chan" | "chan_year" | "prod_year";

export default function IntelligenceMatrix({ state, selectedYears, onYearsChange, results, yearsArray }: Props) {
  const { products, config, currency, locale } = state;
  const { t } = useI18n();
  const activeChannels = useMemo(() => config.channels.filter(c => c.enabled), [config.channels]);

  // --- Multi-Dimensional Filter State ---
  const [selectedProductIds, setSelectedProductIds] = useState<string[]>(products.map(p => p.id));
  const [selectedChannelIds, setSelectedChannelIds] = useState<string[]>(activeChannels.map(c => c.id));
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

  // --- Data Aggregation Engine (Optimized v3.0) ---
  const matrixData = useMemo(() => {
    const getItems = (dim: Dimension) => {
      if (dim === "product") {
         return products
           .filter(p => selectedProductIds.includes(p.id))
           .map(p => ({ id: p.id, label: p.name }));
      }
      if (dim === "year") {
         return yearsArray
           .filter(y => selectedYears.includes(y))
           .map(y => ({ id: y.toString(), label: `Y${y.toString().padStart(2,'0')}` }));
      }
      if (dim === "channel") {
         return activeChannels
           .filter(c => selectedChannelIds.includes(c.id))
           .map(c => ({ id: c.id, label: c.name }));
      }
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

    // Summing from pre-computed results loop
    results.forEach(m => {
      if (!selectedYears.includes(m.year)) return;
      const yrStr = m.year.toString();

      Object.keys(m.productChannelRevenue).forEach(pId => {
        if (!selectedProductIds.includes(pId)) return;
        
        Object.keys(m.productChannelRevenue[pId]).forEach(cId => {
          if (!selectedChannelIds.includes(cId)) return;
          
          const val = m.productChannelRevenue[pId][cId];

          const getVal = (dim: Dimension): string => {
            if (dim === "product") return pId;
            if (dim === "year") return yrStr;
            if (dim === "channel") return cId;
            return "";
          };

          const xVal = getVal(axisX);
          const yVal = getVal(axisY);

          if (data[yVal] && data[yVal][xVal] !== undefined) {
             data[yVal][xVal] += val;
          }
        });
      });
    });

    return { xItems, yItems, data };
  }, [products, activeChannels, yearsArray, axisX, axisY, selectedYears, selectedProductIds, selectedChannelIds, results, activeTab]);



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
      <div className="glass rounded-[1.8rem] border border-white/10 bg-white/[0.02] p-6 space-y-5 backdrop-blur-3xl shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/5 pb-4">
          <div className="flex items-center gap-3">
             <LayoutGrid size={18} className="text-purple-400" />
             <h3 className="text-xs font-black text-white uppercase tracking-[0.2em]">Matrix Analysis Scope</h3>
          </div>
          <div className="flex items-center gap-2">
             <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest mr-2">Dimensions Sync:</span>
             <div className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[8px] font-black uppercase">
               {selectedProductIds.length} Products
             </div>
             <div className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[8px] font-black uppercase">
               {selectedChannelIds.length} Channels
             </div>
             <div className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[8px] font-black uppercase">
               {selectedYears.length} Years
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Year Selector Group */}
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest flex items-center gap-2">
                <Calendar size={12} className="text-purple-500" /> Analysis Period
              </p>
              <button
                 onClick={() => onYearsChange(selectedYears.length === yearsArray.length ? [1] : [...yearsArray])}
                 className="text-[8px] font-black text-purple-400 uppercase hover:text-purple-300 transition-colors"
              >
                 {selectedYears.length === yearsArray.length ? "Custom Scope" : "Select All Years"}
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5 p-1.5 bg-white/3 border border-white/5 rounded-2xl">
               {yearsArray.map(yr => {
                 const isSelected = selectedYears.includes(yr);
                 return (
                   <button
                     key={yr}
                     onClick={() => {
                       if (isSelected) {
                         if (selectedYears.length > 1) onYearsChange(selectedYears.filter(y => y !== yr));
                       } else {
                         onYearsChange([...selectedYears, yr].sort((a, b) => a - b));
                       }
                     }}
                     className={`px-4 py-1.5 rounded-xl text-[9px] font-black transition-all ${
                       isSelected ? "bg-purple-600 text-white shadow-lg" : "bg-white/5 text-gray-600 border border-transparent hover:border-white/10"
                     }`}
                   >
                     Y{yr.toString().padStart(2, '0')}
                   </button>
                 );
               })}
            </div>
          </div>

          {/* Product Selector Group */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest flex items-center gap-2">
                <Package size={12} className="text-blue-500" /> Hardware Series
              </p>
              <button 
                onClick={() => setSelectedProductIds(selectedProductIds.length === products.length ? [products[0].id] : products.map(p => p.id))}
                className="text-[8px] text-blue-400 font-black uppercase hover:text-blue-300"
              >
                {selectedProductIds.length === products.length ? "Reset" : "Full Portfolio"}
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5 p-1.5 bg-white/3 border border-white/5 rounded-2xl min-h-[46px]">
              {products.map(p => {
                 const isSelected = selectedProductIds.includes(p.id);
                 return (
                   <button
                     key={p.id}
                     onClick={() => setSelectedProductIds(isSelected ? selectedProductIds.filter(id => id !== p.id) : [...selectedProductIds, p.id])}
                     className={`px-4 py-1.5 rounded-xl text-[9px] font-black transition-all ${isSelected ? "bg-blue-600 text-white shadow-md" : "bg-white/5 text-gray-600 border border-transparent hover:border-white/10"}`}
                   >
                     {p.name}
                   </button>
                 );
              })}
            </div>
          </div>

          {/* Channel Selector Group */}
          <div className="lg:col-span-3 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest flex items-center gap-2">
                <Globe size={12} className="text-emerald-500" /> Sales Channels
              </p>
              <button 
                onClick={() => setSelectedChannelIds(selectedChannelIds.length === activeChannels.length ? [activeChannels[0].id] : activeChannels.map(c => c.id))}
                className="text-[8px] text-emerald-400 font-black uppercase hover:text-emerald-300"
              >
                {selectedChannelIds.length === activeChannels.length ? "Reset" : "Global Channels"}
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5 p-1.5 bg-white/3 border border-white/5 rounded-2xl min-h-[46px]">
              {activeChannels.map(c => {
                 const isSelected = selectedChannelIds.includes(c.id);
                 return (
                   <button
                     key={c.id}
                     onClick={() => setSelectedChannelIds(isSelected ? selectedChannelIds.filter(id => id !== c.id) : [...selectedChannelIds, c.id])}
                     className={`px-4 py-1.5 rounded-xl text-[9px] font-black transition-all ${isSelected ? "bg-emerald-600 text-white shadow-md" : "bg-white/5 text-gray-600 border border-transparent hover:border-white/10"}`}
                   >
                     {c.name}
                   </button>
                 );
              })}
            </div>
          </div>
        </div>
      </div>


      {/* 3. Parallel Analysis Deck: Visualizer & Data Table */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 items-stretch min-h-[540px]">
        
        {/* Left: Revenue Distribution Visualizer (7/12) */}
        <div className="xl:col-span-7 card p-8 bg-white/[0.01] border border-white/10 rounded-[1.8rem] shadow-2xl flex flex-col backdrop-blur-md">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-6 bg-gradient-to-b from-purple-500 to-transparent rounded-full" />
              <h3 className="text-[11px] font-black text-white uppercase tracking-[0.25em]">Revenue Distribution Chart</h3>
            </div>
            <div className="flex items-center gap-1.5 text-[8px] text-gray-500 font-bold uppercase tracking-widest">
              Live Projection <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            </div>
          </div>
          
          <div className="w-full flex-1 min-h-[420px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{ top: 20, right: 10, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  tick={{fill: 'rgba(255,255,255,0.3)', fontSize: 9, fontWeight: 900}} 
                  axisLine={false} 
                  tickLine={false} 
                />
                <YAxis 
                  tick={{fill: 'rgba(255,255,255,0.3)', fontSize: 9, fontWeight: 900}} 
                  axisLine={false} 
                  tickLine={false}
                  tickFormatter={formatYAxis}
                />
                <RechartsTooltip 
                  cursor={{fill: 'rgba(255,255,255,0.02)'}}
                  contentStyle={{backgroundColor: '#0f0f12', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '1rem', color: '#fff', fontSize: '11px', fontWeight: 900, boxShadow: '0 20px 40px rgba(0,0,0,0.5)'}}
                  itemStyle={{paddingTop: '2px', paddingBottom: '2px'}}
                  formatter={(value: any) => formatCurrency(Number(value) || 0, currency, locale)}
                />
                <Legend 
                  verticalAlign="top"
                  align="right"
                  iconType="circle"
                  wrapperStyle={{fontSize: '9px', fontWeight: 900, textTransform: 'uppercase', paddingBottom: '30px', opacity: 0.6}}
                />
                {xItems.map((x, index) => (
                  <Bar key={x.id} dataKey={x.label} stackId="a" fill={colors[index % colors.length]} radius={[4, 4, 0, 0]} barSize={40} />
                ))}
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: Detailed Data Sheet (5/12) */}
        <div className="xl:col-span-5 flex flex-col card rounded-[1.8rem] border border-white/10 bg-black/40 shadow-2xl backdrop-blur-md overflow-hidden">
          <div className="p-8 border-b border-white/5 bg-white/[0.01] flex items-center justify-between">
             <div className="flex items-center gap-3">
               <div className="w-1.5 h-6 bg-gradient-to-b from-blue-500 to-transparent rounded-full" />
               <h3 className="text-[11px] font-black text-white uppercase tracking-[0.25em]">Detailed Data Sheet</h3>
             </div>
             <p className="text-[10px] font-black text-blue-400 font-mono">
               Σ {formatCurrency(Object.values(data).reduce((acc, row) => acc + Object.values(row).reduce((s, v) => s + v, 0), 0), currency, locale).split('.')[0]}
             </p>
          </div>
          
          <div className="flex-1 overflow-x-auto overflow-y-auto max-h-[500px] flex flex-col items-center justify-start py-4">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-white/5">
                  <th className="px-6 py-4 text-left border-b border-white/10 min-w-[120px]">
                    <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest">{t(`view_${axisY}`)}</p>
                  </th>
                  {xItems.map(x => (
                    <th key={x.id} className="px-6 py-4 text-right border-b border-white/10 border-r border-white/5 last:border-r-0">
                      <p className="text-[9px] font-black text-white uppercase tracking-wider">{x.label}</p>
                    </th>
                  ))}
                  <th className="px-6 py-4 text-right border-b border-blue-500/20 bg-blue-600/10 min-w-[140px]">
                    <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest text-shadow-sm">TOTAL</p>
                  </th>
                </tr>
              </thead>
              <tbody>
                {yItems.map(y => {
                  const rowSum = Object.values(data[y.id]).reduce((s, v) => s + v, 0);
                  const maxRowVal = Math.max(...Object.values(data[y.id]), 1);

                  return (
                    <tr key={y.id} className="hover:bg-white/[0.05] group transition-all duration-300 border-b border-white/5 last:border-b-0">
                      <td className="px-6 py-5">
                         <p className="text-[11px] font-black text-white uppercase tracking-tight group-hover:text-blue-400 transition-colors">{y.label}</p>
                      </td>
                      {xItems.map((x, xIdx) => {
                        const val = data[y.id][x.id];
                        const intensity = val / maxRowVal;
                        const channelColors = ["rgba(59,130,246,0.1)", "rgba(139,92,246,0.1)", "rgba(16,185,129,0.1)", "rgba(245,158,11,0.1)"];
                        const bgColor = axisX === "channel" ? channelColors[xIdx % channelColors.length].replace("0.1", (0.04 + intensity * 0.15).toString()) : `rgba(255,255,255,${0.01 + intensity * 0.05})`;

                        return (
                          <td 
                            key={x.id} 
                            className="px-6 py-5 text-right border-r border-white/5 last:border-r-0 font-mono transition-all duration-500 relative"
                            style={{ backgroundColor: intensity > 0.05 ? bgColor : undefined }}
                          >
                            <p className="text-[10px] font-black text-gray-300 relative z-10">{formatCurrency(val, currency, locale).replace(/(\.00|)$/, '')}</p>
                            {intensity > 0.7 && <div className="absolute inset-0 bg-white/[0.02] border-l-2 border-white/10" />}
                          </td>
                        );
                      })}
                      <td className="px-6 py-5 text-right bg-blue-600/[0.03] font-mono">
                         <p className="text-xs font-black text-blue-400">{formatCurrency(rowSum, currency, locale).replace(/(\.00|)$/, '')}</p>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              {yItems.length > 1 && (
                <tfoot>
                  <tr className="bg-white/5 font-black border-t-2 border-white/10">
                     <td className="px-6 py-5"><p className="text-[9px] font-black text-gray-500 uppercase tracking-widest">GRAND TOTAL</p></td>
                     {xItems.map(x => {
                       const colSum = yItems.reduce((s, y) => s + data[y.id][x.id], 0);
                       return (
                         <td key={x.id} className="px-6 py-5 text-right border-r border-white/5 last:border-r-0 font-mono">
                            <p className="text-[11px] text-white">{formatCurrency(colSum, currency, locale).replace(/(\.00|)$/, '')}</p>
                         </td>
                       );
                     })}
                     <td className="px-6 py-5 text-right bg-blue-600/15 font-mono">
                        <p className="text-xs text-white tracking-tighter">
                          {formatCurrency(Object.values(data).reduce((acc, row) => acc + Object.values(row).reduce((s, v) => s + v, 0), 0), currency, locale).replace(/(\.00|)$/, '')}
                        </p>
                     </td>
                  </tr>
                </tfoot>
              )}
            </table>
            {yItems.length === 0 && (
              <div className="flex flex-col items-center justify-center p-20 opacity-20">
                <LayoutGrid size={48} className="mb-4" />
                <p className="text-[10px] font-black uppercase tracking-widest">No dimension items selected</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
