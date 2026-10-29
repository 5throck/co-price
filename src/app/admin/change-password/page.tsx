"use client";

import React, { useState, useTransition } from "react";
import { ShieldAlert, ArrowRight, Lock, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { updateAdminPasswordAction } from "@/app/actions/admin";
import { signOut } from "next-auth/react";

export default function ChangePasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    startTransition(async () => {
      const res = await updateAdminPasswordAction(password);
      if (res.success) {
        // Sign out to refresh the session and force a clean login with new password
        await signOut({ callbackUrl: "/login" });
      }
    });
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6 bg-[radial-gradient(circle_at_center,_hsla(var(--primary-h), var(--primary-s), var(--primary-l),0.05),_transparent)] font-sans">
      <div className="max-w-xl w-full bg-white/5 border border-white/10 rounded-[3rem] overflow-hidden shadow-[0_0_100px_rgba(59,130,246,0.1)] backdrop-blur-3xl">
        
        {/* Header Branding */}
        <div className="p-12 border-b border-white/5 text-center relative overflow-hidden">
           <div className="absolute inset-0 bg-blue-600/5 blur-3xl" />
           <div className="relative z-10 space-y-6">
              <div className="mx-auto w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg text-white">
                 <ShieldAlert size={32} />
              </div>
              <div>
                 <h2 className="text-3xl font-black text-white uppercase tracking-tighter mb-2">
                    Security <br /> Mandatory
                 </h2>
                 <p className="text-label font-black text-gray-500 uppercase tracking-[0.4em]">Credential Threshold Protocol</p>
              </div>
           </div>
        </div>

        {/* Content Form */}
        <div className="p-12 space-y-10">
           <div className="p-6 bg-amber-500/5 border border-amber-500/10 rounded-2xl">
              <p className="text-caption font-bold text-amber-500 uppercase tracking-widest leading-relaxed">
                 Administrative Policy: Initial credentials detected. To safeguard system accessibility and simulation data, a secure password update is required before proceeding to the AIG Command Center.
              </p>
           </div>

           <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-6">
                 {/* New Password */}
                 <div>
                    <label className="block text-caption font-black text-gray-400 uppercase tracking-widest mb-3 px-1">New Administrative Password</label>
                    <div className="relative group">
                       <input 
                          type={showPassword ? "text" : "password"} 
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full bg-white/5 border border-white/10 group-focus-within:border-blue-500/50 rounded-2xl px-6 py-5 text-sm text-white font-bold tracking-widest outline-none transition-all placeholder:text-gray-800"
                       />
                       <button 
                          type="button" 
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-700 hover:text-white transition-colors"
                        >
                          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                       </button>
                    </div>
                 </div>

                 {/* Confirm Password */}
                 <div>
                    <label className="block text-caption font-black text-gray-400 uppercase tracking-widest mb-3 px-1">Confirm Identity Key</label>
                    <div className="relative group">
                       <input 
                          type={showPassword ? "text" : "password"} 
                          required
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full bg-white/5 border border-white/10 group-focus-within:border-blue-500/50 rounded-2xl px-6 py-5 text-sm text-white font-bold tracking-widest outline-none transition-all placeholder:text-gray-800"
                       />
                       <Lock size={18} className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-700 pointer-events-none" />
                    </div>
                 </div>
              </div>

              {error && <p className="text-caption font-black text-red-500 uppercase tracking-widest text-center">{error}</p>}

              <button
                 type="submit"
                 disabled={isPending || !password || !confirmPassword}
                 className="w-full bg-white text-black hover:bg-blue-600 hover:text-white disabled:bg-gray-800 disabled:text-gray-600 rounded-2xl py-6 text-small font-black uppercase tracking-[0.3em] transition-all duration-500 flex items-center justify-center gap-3 group"
              >
                 {isPending ? "Validating & Syncing..." : (
                    <>
                       Confirm Security Key
                       <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </>
                 )}
              </button>
           </form>

           <div className="flex items-center justify-center gap-2 pt-6">
              <ShieldCheck size={14} className="text-gray-700" />
              <p className="text-micro font-black uppercase text-gray-800 tracking-[0.2em]">Validated by AES-256 Multi-Layer Auth</p>
           </div>
        </div>
      </div>
    </div>
  );
}
