"use client";
import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { YearlyFinancials } from "@/app/actions/financials";
import { formatCurrency } from "@/lib/i18n/currency";

interface Props {
  data: YearlyFinancials[];
  currency: any;
  locale: any;
  year: number; // View a specific year's waterfall
}

export default function CashFlowWaterfall({ data, currency, locale, year }: Props) {
  
  const chartData = useMemo(() => {
    const d = data.find(item => item.year === year);
    if (!d) return [];

    // Find previous year cash or 0 if year 1
    const prevYear = data.find(item => item.year === year - 1);
    const begCash = prevYear ? prevYear.cash : 0;
    
    // For a simple waterfall in Recharts, we can use an array [bottom, top] for Y-axis ranges
    // Step 1: Beginning Cash
    let currentTotal = begCash;
    
    const steps = [
      { name: "Beg. Cash", value: begCash, range: [0, begCash], isTotal: true },
      { name: "Operating", value: d.cfo, range: [currentTotal, currentTotal + d.cfo], isTotal: false },
    ];
    currentTotal += d.cfo;
    
    steps.push({ name: "Investing", value: d.cfi, range: [currentTotal, currentTotal + d.cfi], isTotal: false });
    currentTotal += d.cfi;
    
    steps.push({ name: "Financing", value: d.cff, range: [currentTotal, currentTotal + d.cff], isTotal: false });
    currentTotal += d.cff;
    
    steps.push({ name: "End. Cash", value: currentTotal, range: [0, currentTotal], isTotal: true });

    return steps;
  }, [data, year]);

  const formatTick = (val: number) => {
    if (val === 0) return "0";
    if (val >= 1000000) return (val / 1000000).toFixed(1) + "M";
    if (val >= 1000) return (val / 1000).toFixed(1) + "k";
    return val.toString();
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      const val = data.value;
      const isPos = val >= 0;
      return (
        <div className="bg-gray-900 border border-white/10 p-4 rounded-xl shadow-2xl backdrop-blur-md text-center">
          <p className="text-white font-bold mb-1 text-xs uppercase tracking-widest">{label}</p>
          <p className={`text-lg font-black tabular-nums ${data.isTotal ? 'text-blue-400' : isPos ? 'text-emerald-400' : 'text-red-400'}`}>
            {formatCurrency(val, currency, locale, true)}
          </p>
        </div>
      );
    }
    return null;
  };

  if (!chartData.length) return null;

  return (
    <div className="w-full h-80 bg-white/5 rounded-2xl p-6 border border-white/10 mt-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xs font-black uppercase tracking-widest text-white">Cash Flow Waterfall (Y{String(year).padStart(2, '0')})</h3>
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
          <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" tick={{ fontSize: 10 }} />
          <YAxis stroke="rgba(255,255,255,0.5)" tick={{ fontSize: 10 }} tickFormatter={formatTick} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
          
          <Bar dataKey="range" barSize={50} radius={4}>
            {chartData.map((entry, index) => {
              let fill = "#3b82f6"; // blue for totals
              if (!entry.isTotal) {
                fill = entry.value >= 0 ? "#10b981" : "#f43f5e"; // green/red for delta
              }
              return <Cell key={`cell-${index}`} fill={fill} />;
            })}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
