import React from 'react';
import { getAdminStatsAction } from '@/app/actions/admin';
import { Users, Building2, GitFork, ShieldAlert, BarChart3, Activity } from 'lucide-react';

export default async function AdminDashboard() {
  const stats = await getAdminStatsAction();

  const cards = [
    { label: "Total Users", value: stats.userCount, icon: <Users size={24} />, color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20" },
    { label: "Pending Approvals", value: stats.pendingUsers, icon: <ShieldAlert size={24} />, color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20" },
    { label: "Total Companies", value: stats.companyCount, icon: <Building2 size={24} />, color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/20" },
    { label: "Active Projects", value: stats.projectCount, icon: <GitFork size={24} />, color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
  ];

  return (
    <div className="p-10 space-y-10">
      <header className="flex items-end justify-between">
        <div>
          <h1 className="text-4xl font-black text-white uppercase tracking-tighter mb-2">
            System Overview
          </h1>
          <p className="text-gray-500 text-sm font-medium tracking-wide">
            Platform-wide analytics and administrative management.
          </p>
        </div>
        <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl flex items-center gap-2">
          <Activity size={14} className="text-emerald-400 animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">
            System Operational
          </span>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, idx) => (
          <div key={idx} className={`bg-white/5 border ${card.border} rounded-[2rem] p-8 backdrop-blur-xl group hover:bg-white/8 transition-all duration-300 relative overflow-hidden`}>
            {/* Background Accent */}
            <div className={`absolute -bottom-10 -right-10 w-32 h-32 ${card.bg} rounded-full blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity`} />
            
            <div className="relative z-10">
              <div className={`w-14 h-14 ${card.bg} ${card.color} border ${card.border} rounded-2xl flex items-center justify-center mb-6`}>
                {card.icon}
              </div>
              <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">
                {card.label}
              </p>
              <p className="text-4xl font-black text-white tabular-nums tracking-tighter">
                {card.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* System Integrity & Rules Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-[2rem] p-10 backdrop-blur-xl">
          <div className="flex items-center gap-3 mb-8">
            <BarChart3 size={20} className="text-blue-400" />
            <h2 className="text-[10px] font-black uppercase tracking-widest text-white">
              Resource Allocation Trend
            </h2>
          </div>
          
          <div className="h-64 flex items-end justify-center gap-10 border border-white/5 rounded-[1.5rem] bg-black/20 px-10 py-6">
            {[
              { label: "Users", value: stats.userCount, cls: "bg-blue-500/60" },
              { label: "Companies", value: stats.companyCount, cls: "bg-purple-500/60" },
              { label: "Projects", value: stats.projectCount, cls: "bg-emerald-500/60" },
            ].map((bar) => {
              const max = Math.max(stats.userCount, stats.companyCount, stats.projectCount, 1);
              return (
                <div key={bar.label} className="flex flex-col items-center justify-end h-full gap-3">
                  <p className="text-sm font-black text-white tabular-nums">{bar.value}</p>
                  <div
                    className={`w-24 rounded-t-xl ${bar.cls}`}
                    style={{ height: `${Math.max((bar.value / max) * 100, 4)}%` }}
                  />
                  <p className="text-[9px] font-black uppercase tracking-widest text-gray-500">{bar.label}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-red-950/10 border border-red-900/20 rounded-[2rem] p-10 backdrop-blur-xl relative overflow-hidden">
          {/* Warning Icon Background */}
          <ShieldAlert size={120} className="absolute -bottom-10 -right-10 text-red-900/10 pointer-events-none" />
          
          <h2 className="text-[10px] font-black text-red-500 uppercase tracking-widest mb-6">
            Internal Control Compliance
          </h2>
          <p className="text-xs text-gray-400 leading-relaxed font-medium mb-6">
            In accordance with AG-74 protocols, administrative access is restricted to structural oversight only.
          </p>
          <ul className="space-y-3">
            {['No access to user simulation data', 'Manual approval required for new IDs', 'Immutable project logs enforced'].map((rule, idx) => (
              <li key={idx} className="flex items-center gap-2 text-[10px] font-bold text-gray-500 uppercase">
                <div className="w-1 h-1 bg-red-500 rounded-full" />
                {rule}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
