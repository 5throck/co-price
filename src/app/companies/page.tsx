import React from "react";
import { getCompaniesAction } from "@/app/actions/management";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Building2, Plus, ArrowUpRight, FolderGit2, BriefcaseBusiness, Globe, ShieldCheck } from "lucide-react";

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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {companies.map((company) => (
            <Link 
              key={company.id}
              href={`/companies/${company.id}/projects`}
              className="group relative bg-white/5 border border-white/10 rounded-[2.5rem] p-10 backdrop-blur-2xl hover:bg-white/10 hover:border-white/20 transition-all duration-500 flex flex-col justify-between h-[340px] shadow-2xl overflow-hidden"
            >
               {/* Internal Glow on Hover */}
               <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-500/10 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity" />
               
               <div className="relative">
                  <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-10 border border-white/10 group-hover:bg-blue-600 group-hover:border-blue-500 transition-all duration-500">
                     <Building2 size={24} className="text-gray-400 group-hover:text-white" />
                  </div>
                  <h3 className="text-2xl font-black uppercase tracking-tight mb-2 group-hover:text-blue-400 transition-colors">
                    {company.name}
                  </h3>
                  <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-gray-600">
                     <FolderGit2 size={12} />
                     {company._count.projects} Active Project{(company._count.projects !== 1) ? 's' : ''}
                  </div>
               </div>

               <div className="relative flex items-center justify-between border-t border-white/5 pt-8">
                  <div className="flex items-center gap-2 text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                     <Globe size={12} />
                     Global Access
                  </div>
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0 border border-white/10">
                     <ArrowUpRight size={16} />
                  </div>
               </div>
            </Link>
          ))}
          
          {/* Add Placeholder Card if few companies */}
          {companies.length < 3 && (
            <Link 
              href="/onboarding"
              className="flex flex-col items-center justify-center border-2 border-dashed border-white/5 rounded-[2.5rem] h-[340px] hover:border-blue-500/30 hover:bg-blue-500/5 transition-all text-gray-700 hover:text-blue-400 group"
            >
               <div className="w-16 h-16 rounded-full border border-current flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Plus size={32} />
               </div>
               <p className="text-[10px] font-black uppercase tracking-[0.5em]">
                 Expansion Unit
               </p>
            </Link>
          )}
        </div>
      </div>

      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 text-[10px] font-black uppercase tracking-[0.6em] text-gray-800 opacity-50 mix-blend-difference pointer-events-none">
        AIG Multi-Tenant Grid System
      </div>
    </div>
  );
}
