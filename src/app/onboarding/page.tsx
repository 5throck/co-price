"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createCompanyAction } from "@/app/actions/management";
import { Building2, ArrowRight, ShieldCheck, Globe, Rocket } from "lucide-react";

export default function OnboardingPage() {
  const [name, setName] = useState("");
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    startTransition(async () => {
      const res = await createCompanyAction(name);
      if (res.success) {
        router.push(`/companies/${res.company.id}/projects`);
      }
    });
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent font-sans">
      <div className="max-w-xl w-full grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5 border border-white/10 rounded-panel-lg overflow-hidden shadow-2xl backdrop-blur-3xl">
        
        {/* Left Side: Brand/Info */}
        <div className="p-12 bg-blue-600/5 flex flex-col justify-between relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_30%,_hsla(var(--primary-h), var(--primary-s), var(--primary-l),0.1),_transparent)] pointer-events-none" />
           <div className="relative z-10">
              <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mb-10 shadow-lg text-white">
                 <Rocket size={28} />
              </div>
              <h2 className="text-3xl font-black text-white uppercase tracking-tighter mb-4 leading-[0.9]">
                Genesis <br /> Setup
              </h2>
              <p className="text-gray-500 text-small font-bold uppercase tracking-widest leading-relaxed">
                Platform scale-up initialized. Please register your primary business entity to begin simulation protocols.
              </p>
           </div>
           
           <div className="relative z-10 pt-10">
              <div className="flex items-center gap-3 text-caption font-black uppercase text-blue-400 tracking-widest bg-blue-600/10 border border-blue-500/20 px-3 py-2 rounded-lg w-fit">
                 <ShieldCheck size={14} />
                 Multi-Tenant Ready
              </div>
           </div>
        </div>

        {/* Right Side: Form */}
        <div className="p-12 bg-white/[0.02]">
           <form onSubmit={handleSubmit} className="h-full flex flex-col justify-center">
              <p className="text-label font-black text-gray-500 uppercase tracking-[0.3em] mb-6">Entity Identification</p>
              
              <div className="space-y-6">
                 <div>
                    <label className="block text-caption font-black text-gray-400 uppercase tracking-widest mb-3 px-1">Corporate Name</label>
                    <div className="relative group">
                       <input 
                          type="text" 
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. ACME GLOBAL"
                          className="w-full bg-white/5 border border-white/10 group-focus-within:border-blue-500/50 rounded-2xl px-6 py-5 text-sm text-white font-bold tracking-tight outline-none transition-all placeholder:text-gray-800"
                       />
                       <Building2 size={18} className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-700 group-focus-within:text-blue-500 transition-colors" />
                    </div>
                 </div>

                 <button
                    type="submit"
                    disabled={isPending || !name.trim()}
                    className="w-full bg-white text-black hover:bg-blue-600 hover:text-white disabled:bg-gray-800 disabled:text-gray-600 rounded-2xl py-5 text-small font-black uppercase tracking-[0.3em] transition-all duration-500 flex items-center justify-center gap-3 group relative overflow-hidden"
                 >
                    {isPending ? "Initializing..." : (
                       <>
                          Deploy Entity
                          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                       </>
                    )}
                 </button>
              </div>

              <div className="mt-10 flex items-start gap-3">
                 <Globe size={14} className="text-gray-700 mt-0.5" />
                 <p className="text-caption font-medium text-gray-600 leading-relaxed uppercase tracking-wider">
                   All corporate entities are hosted on dedicated localized nodes with ISO-27001 grade encryption.
                 </p>
              </div>
           </form>
        </div>
      </div>
    </div>
  );
}
