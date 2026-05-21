"use client";
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';
import { YearlyFinancials } from "@/app/actions/financials";
import { formatCurrency } from "@/lib/i18n/currency";

interface Props {
  data: YearlyFinancials[];
  currency: any;
  locale: any;
}

export default function BalanceSheetChart({ data, currency, locale }: Props) {
  // Map data to suitable format for stacked bar
  // We need two bars per year: Assets and Liab+Equity
  // To do this simply in Recharts with stacked bars side by side, we can combine them into one dataset but use different DataKeys
  
  const chartData = data.map(d => ({
    name: `Y${String(d.year).padStart(2, '0')}`,
    currentAssets: d.cash + d.ar + d.inventory,
    nonCurrentAssets: d.netFixedAssets,
    
    // We stack liabilities and equity
    liabilities: d.ap + (d.accruedExpenses ?? 0) + (d.shortTermDebt ?? 0),
    equity: d.totalEquity,
  }));

  const formatTick = (val: number) => {
    if (val === 0) return "0";
    if (val >= 1000000) return (val / 1000000).toFixed(1) + "M";
    if (val >= 1000) return (val / 1000).toFixed(1) + "k";
    return val.toString();
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-900 border border-white/10 p-4 rounded-xl shadow-2xl backdrop-blur-md">
          <p className="text-white font-bold mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex justify-between gap-4 text-xs">
              <span style={{ color: entry.color }}>{entry.name}</span>
              <span className="font-bold text-white tabular-nums">{formatCurrency(entry.value, currency, locale, true)}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-80 bg-white/5 rounded-2xl p-6 border border-white/10 mt-6">
      <h3 className="text-xs font-black uppercase tracking-widest text-white mb-6">Balance Sheet Structure (A = L + E)</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
          <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" tick={{ fontSize: 10 }} />
          <YAxis stroke="rgba(255,255,255,0.5)" tick={{ fontSize: 10 }} tickFormatter={formatTick} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: '10px' }} />
          
          {/* Asset Bar */}
          <Bar dataKey="currentAssets" name="Current Assets" stackId="a" fill="#60a5fa" radius={[0, 0, 4, 4]} barSize={40} />
          <Bar dataKey="nonCurrentAssets" name="Non-Current Assets" stackId="a" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          
          {/* L+E Bar */}
          <Bar dataKey="liabilities" name="Liabilities" stackId="b" fill="#f43f5e" radius={[0, 0, 4, 4]} barSize={40} />
          <Bar dataKey="equity" name="Equity" stackId="b" fill="#10b981" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
