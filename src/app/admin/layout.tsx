"use client";

import React from "react";
import { useSession, signOut } from "next-auth/react";
import { LayoutDashboard, Users, LogOut, ShieldCheck, Activity, ChevronRight, Database } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ADMIN_NAV = [
  { id: "overview", label: "System Overview", icon: <LayoutDashboard size={18} />, href: "/admin/dashboard" },
  { id: "users", label: "User Directory", icon: <Users size={18} />, href: "/admin/users" },
  { id: "master-data", label: "Master Data", icon: <Database size={18} />, href: "/admin/master-data" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-background flex text-sans selection:bg-blue-500/30">
      {/* ── Admin Sidebar ────────────────────────────────── */}
      <aside className="w-72 shrink-0 border-r border-white/5 flex flex-col bg-background/50 backdrop-blur-3xl sticky top-0 h-screen">
        {/* Branding */}
        <div className="p-8 border-b border-white/5">
          <div className="flex items-center gap-4 group">
            <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-transform group-hover:scale-105 duration-500">
              <ShieldCheck size={24} className="text-white" />
            </div>
            <div>
              <p className="text-xs font-black text-white uppercase tracking-tighter">AIG Command</p>
              <p className="text-label font-black text-blue-500/60 uppercase tracking-[0.3em]">Root Authority</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-6 space-y-2">
          <p className="text-caption font-black text-gray-500 uppercase tracking-[0.4em] mb-6 px-2">Management Protocol</p>
          {ADMIN_NAV.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`w-full flex items-center justify-between px-4 py-4 rounded-2xl transition-all duration-300 group border ${
                  isActive 
                    ? "bg-[var(--admin-active-bg)] border-blue-500/30 text-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.1)]" 
                    : "text-gray-400 hover:text-white hover:bg-[var(--admin-hover-bg)] border-transparent"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`${isActive ? "text-blue-400" : "text-gray-600 group-hover:text-gray-400"} transition-colors`}>
                    {item.icon}
                  </div>
                  <span className="text-small font-black uppercase tracking-widest">{item.label}</span>
                </div>
                {isActive && <ChevronRight size={14} className="text-blue-500/40" />}
              </Link>
            );
          })}
        </nav>

        {/* User Status Footer */}
        <div className="p-6 border-t border-white/5 space-y-6">
          <div className="flex items-center gap-4 px-2">
             <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
             <div>
                <p className="text-label font-black text-white uppercase tracking-tight truncate max-w-[160px]">{session?.user?.email}</p>
                <p className="text-micro font-bold text-gray-600 uppercase tracking-widest">Active Session</p>
             </div>
          </div>
          
          <button
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="w-full flex items-center gap-4 px-4 py-4 rounded-2xl text-label font-black uppercase tracking-widest text-red-500 bg-red-500/5 border border-red-500/10 hover:bg-red-500/10 transition-all duration-300"
          >
            <LogOut size={16} />
            Termination Signal
          </button>
        </div>
      </aside>

      {/* ── Main Canvas ─────────────────────────────────── */}
      <main className="flex-1 overflow-auto bg-[radial-gradient(circle_at_top_right,_hsla(var(--primary-h), var(--primary-s), var(--primary-l),0.03),_transparent)]">
        {children}
      </main>
    </div>
  );
}
