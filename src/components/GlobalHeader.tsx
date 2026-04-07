"use client";

import { signOut, useSession } from "next-auth/react";
import { LogOut, User, Activity } from "lucide-react";
import { useState } from "react";

export default function GlobalHeader() {
  const { data: session } = useSession();
  const [isHovered, setIsHovered] = useState(false);

  if (!session) return null;

  return (
    <div className="fixed top-6 right-8 z-50">
      <div 
        className="group relative flex items-center gap-4 px-5 py-3 bg-[#0a0a0c]/80 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl transition-all duration-500 hover:border-blue-500/30 hover:bg-[#0a0a0c]"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* User Info Section */}
        <div className="flex items-center gap-3 border-r border-white/5 pr-4 mr-1">
          <div className="relative">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center text-[11px] font-black uppercase text-white shadow-lg">
              {session.user?.name?.[0] || session.user?.email?.[0] || "?"}
            </div>
            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald-500 border-2 border-[#0a0a0c] rounded-full" />
          </div>
          <div className="hidden md:block">
            <p className="text-[10px] font-black text-white uppercase tracking-tighter leading-none mb-1">
              {session.user?.name || "Authenticated User"}
            </p>
            <p className="text-[8px] font-bold text-gray-500 uppercase tracking-widest leading-none">
              {session.user?.email}
            </p>
          </div>
        </div>

        {/* Logout Trigger */}
        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="flex items-center gap-2 text-gray-500 hover:text-red-400 transition-all duration-300 group/btn"
        >
          <span className="hidden md:block text-[9px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity translate-x-2 group-hover:translate-x-0">
            Secure Logout
          </span>
          <div className="p-2 bg-white/5 border border-white/10 rounded-xl group-hover/btn:bg-red-500/10 group-hover/btn:border-red-500/20 transition-all">
            <LogOut size={14} className="group-hover/btn:scale-110 transition-transform" />
          </div>
        </button>

        {/* Subtle Status Line */}
        <div className="absolute -bottom-[1px] left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </div>
  );
}
