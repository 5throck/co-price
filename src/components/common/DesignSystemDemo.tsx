"use client";

import React from 'react';
import { LayoutDashboard, TrendingUp, Users, Settings, Plus, ArrowUpRight, Download } from 'lucide-react';

export default function DesignSystemDemo() {
  const colors = [
    { name: 'Primary', h: 'var(--primary-h)', s: 'var(--primary-s)', l: 'var(--primary-l)', var: '--primary' },
    { name: 'Success', h: 'var(--success-h)', s: 'var(--success-s)', l: 'var(--success-l)', var: '--success' },
    { name: 'Warning', h: 'var(--warning-h)', s: 'var(--warning-s)', l: 'var(--warning-l)', var: '--warning' },
    { name: 'Danger', h: 'var(--danger-h)', s: 'var(--danger-s)', l: 'var(--danger-l)', var: '--danger' },
  ];

  return (
    <div className="flex flex-col gap-12 p-10 bg-background text-white min-h-screen">
      {/* Header */}
      <section className="border-b border-white/10 pb-8">
        <h1 className="text-4xl font-black uppercase tracking-tighter mb-2">AIG Onyx 2.0</h1>
        <p className="text-gray-500 text-sm tracking-widest uppercase font-bold">Strategic Financial Aesthetics (SFA) Design System</p>
      </section>

      {/* 1. Color System (HSL) */}
      <section className="space-y-6">
        <h2 className="text-xs font-black uppercase tracking-[0.4em] text-blue-500">01. Dynamic Color System (HSL)</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {colors.map((c) => (
            <div key={c.name} className="flex flex-col gap-3">
              <div 
                className="h-24 rounded-3xl border border-white/10 shadow-lg relative overflow-hidden"
                style={{ backgroundColor: `var(${c.var})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-widest">{c.name}</p>
                <p className="text-[10px] font-mono text-gray-500 mt-1">H:{c.h} S:{c.s} L:{c.l}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Typography */}
      <section className="space-y-6">
        <h2 className="text-xs font-black uppercase tracking-[0.4em] text-blue-500">02. Standard Typography</h2>
        <div className="space-y-8 glass p-8 rounded-[32px]">
          <div>
            <p className="text-xs text-gray-500 mb-2 uppercase tracking-widest">Headline (Inter / Black / Upper)</p>
            <h3 className="text-5xl font-black uppercase tracking-tighter">Strategic Insights</h3>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-2 uppercase tracking-widest">Financial Mono (JetBrains Mono / Tabular)</p>
            <p className="text-4xl font-mono font-bold text-emerald-400 tabular-nums">$1,245,678.00</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-2 uppercase tracking-widest">Body Text (Pretendard / Normal)</p>
            <p className="text-sm text-gray-300 leading-relaxed max-w-2xl">
              본 시스템은 21인치 모니터 환경에서 최적의 정보 밀도를 유지하도록 설계되었습니다. 
              재무 시뮬레이션의 특성상 숫자의 가독성이 가장 중요하며, 모든 수치 데이터는 한 치의 오차 없이 정렬됩니다.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Components */}
      <section className="space-y-6">
        <h2 className="text-xs font-black uppercase tracking-[0.4em] text-blue-500">03. Standard Components</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Strategic Data Card */}
          <div className="card group">
            <div className="flex items-center justify-between mb-6">
              <div className="p-2 bg-primary/10 rounded-xl text-primary">
                <TrendingUp size={20} />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-full">+12.4%</span>
            </div>
            <p className="text-xs font-black uppercase tracking-widest text-gray-500 mb-1">Estimated Net Revenue</p>
            <h4 className="text-3xl font-mono font-bold">$42.8M</h4>
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-12 bg-primary rounded-r-full scale-y-0 group-hover:scale-y-100 transition-transform origin-center" />
          </div>

          {/* Controls */}
          <div className="flex flex-col gap-4 p-8 glass rounded-[32px]">
            <p className="text-xs font-black uppercase tracking-widest text-gray-500 mb-2">Interface Controls</p>
            <button className="btn-premium w-full">
              <Plus size={14} />
              Create Scenario
            </button>
            <button className="flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-xs font-bold uppercase tracking-widest">
              <Download size={14} />
              Export Report
            </button>
            <input type="text" placeholder="Enter Parameter" className="input-field" />
          </div>

          {/* Interactive Stat */}
          <div className="p-8 border border-primary/20 bg-primary/5 rounded-[32px] relative overflow-hidden flex flex-col justify-between">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-400 mb-4">Market Share Trend</p>
              <div className="flex items-end gap-2">
                <div className="h-12 w-2 bg-primary/40 rounded-full" />
                <div className="h-20 w-2 bg-primary/60 rounded-full" />
                <div className="h-16 w-2 bg-primary/80 rounded-full" />
                <div className="h-28 w-2 bg-primary rounded-full shadow-[0_0_15px_var(--primary)]" />
              </div>
            </div>
            <ArrowUpRight className="absolute top-6 right-6 text-primary/40" size={32} />
          </div>

        </div>
      </section>
    </div>
  );
}
