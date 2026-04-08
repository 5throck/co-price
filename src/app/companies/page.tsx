import React from "react";
import { getCompaniesAction } from "@/app/actions/management";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Plus, ShieldCheck } from "lucide-react";
import CompanyList from "./CompanyList";

export default async function CompaniesPage() {
  const companies = await getCompaniesAction();

  if (companies.length === 0) {
    redirect("/onboarding");
  }

  return (
    <div className="min-h-screen bg-[#050506] p-12 text-white font-sans relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <header className="flex items-end justify-between mb-16 border-b border-white/5 pb-10">
          <div>
            <h1 className="text-5xl font-black uppercase tracking-tighter mb-4 leading-none">
              Client <br /> Universe
            </h1>
            <p className="text-gray-500 text-[11px] font-black uppercase tracking-[0.3em] flex items-center gap-2">
              <ShieldCheck size={14} className="text-blue-500" />
              Secure Multi-Tenant Gateway
            </p>
          </div>
          
          <Link 
            href="/onboarding" 
            className="flex items-center gap-3 px-8 py-4 bg-white text-black rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-1 shadow-xl"
          >
            <Plus size={16} />
            Register New Entity
          </Link>
        </header>

        <CompanyList companies={companies} />
      </div>

      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 text-[10px] font-black uppercase tracking-[0.6em] text-gray-800 opacity-50 mix-blend-difference pointer-events-none">
        AIG Multi-Tenant Grid System
      </div>
    </div>
  );
}
