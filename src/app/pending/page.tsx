"use client";

import { signOut, useSession } from "next-auth/react";
import { Clock, LogOut, ShieldAlert } from "lucide-react";
import React from "react";

export default function PendingPage() {
  const { data: session } = useSession();
  const status = (session?.user as any)?.status;

  const isRejected = status === "REJECTED";

  return (
    <div className="min-h-screen bg-[#0a0a0b] flex items-center justify-center p-6 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent font-sans">
      <div className="max-w-md w-full bg-white/5 border border-white/10 backdrop-blur-2xl rounded-[2.5rem] p-12 text-center shadow-2xl relative overflow-hidden transition-all duration-500">
        {/* Glow Effect */}
        <div className={`absolute -top-24 -left-24 w-48 h-48 ${isRejected ? 'bg-red-600/20' : 'bg-blue-600/20'} rounded-full blur-[80px]`} />
        
        <div className="relative z-10 flex flex-col items-center">
          <div className={`w-24 h-24 ${isRejected ? 'bg-red-500/10 border-red-500/20' : 'bg-amber-500/10 border-amber-500/20'} rounded-[2rem] flex items-center justify-center mb-10 border transition-all duration-500`}>
            {isRejected ? (
              <ShieldAlert size={48} className="text-red-500 animate-bounce" />
            ) : (
              <Clock size={48} className="text-amber-400 animate-pulse" />
            )}
          </div>

          <h1 className="text-3xl font-black text-white uppercase tracking-tighter mb-4">
            {isRejected ? "Access Denied" : "Approval Pending"}
          </h1>
          
          <p className="text-gray-400 text-[13px] leading-relaxed mb-10 px-4">
            {isRejected ? (
              <>Your account access has been <span className="text-red-500 font-bold">restricted</span> by the administrator. If you believe this is an error, please contact support.</>
            ) : (
              <>Hello, <span className="text-blue-400 font-bold">{session?.user?.name || session?.user?.email}</span>. Your account is currently awaiting administrative approval. Please wait for a confirmation email.</>
            )}
          </p>

          <div className="w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent mb-10" />

          <button
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="group flex items-center gap-4 px-10 py-5 bg-white/4 hover:bg-white/8 border border-white/10 hover:border-white/20 rounded-2xl transition-all duration-300 text-[11px] font-black uppercase tracking-[0.25em] text-gray-500 hover:text-white"
          >
            <LogOut size={18} className="group-hover:-translate-x-1 transition-transform" />
            Sign Out & Return
          </button>
        </div>
      </div>
      
      {/* Background Micro-details */}
      <div className="fixed bottom-10 left-10 text-[10px] font-black uppercase tracking-widest text-gray-800 pointer-events-none">
        AIG Security Systems v5.0
      </div>
    </div>
  );
}
