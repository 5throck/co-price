import React from "react";
import { getProjectsAction } from "@/app/actions/management";
import ProjectList from "./ProjectList";
import { DEFAULT_STATE } from "@/lib/constants";
import { redirect } from "next/navigation";
import { Building2, ArrowLeft, ShieldCheck, Globe } from "lucide-react";
import Link from "next/link";

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: companyId } = await params;
  const projects = await getProjectsAction(companyId);

  return (
    <div className="min-h-screen bg-background p-12 text-white font-sans relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-blue-600/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <header className="flex items-end justify-between mb-16 border-b border-white/5 pb-10">
          <div>
             <Link href="/companies" className="flex items-center gap-2 text-caption font-black uppercase tracking-[0.3em] text-gray-500 hover:text-blue-400 transition-colors mb-4">
                <ArrowLeft size={12} />
                Back to Universe
             </Link>
            <h1 className="text-5xl font-black uppercase tracking-tighter mb-4 leading-none">
              Simulation <br /> Nodes
            </h1>
            <p className="text-gray-500 text-small font-black uppercase tracking-[0.3em] flex items-center gap-2">
              <Building2 size={14} className="text-blue-500" />
              Entity: {companyId.slice(0, 8)}...
            </p>
          </div>

          <div className="hidden md:flex items-center gap-6">
             <div className="text-right">
                <p className="text-caption font-black text-gray-600 uppercase tracking-widest mb-1">Status</p>
                <div className="flex items-center gap-2 text-emerald-400 text-label font-black uppercase tracking-widest">
                   <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                   Nodes Online
                </div>
             </div>
          </div>
        </header>

        <ProjectList 
          companyId={companyId} 
          initialProjects={projects} 
          defaultState={DEFAULT_STATE} 
        />
        
        <footer className="mt-20 flex items-center justify-between border-t border-white/5 pt-10">
           <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center">
                 <ShieldCheck size={18} className="text-gray-600" />
              </div>
              <p className="text-caption font-bold text-gray-700 uppercase tracking-widest max-w-sm leading-relaxed">
                 Data persistence is guaranteed across simulation sessions. Each node operates within a sandboxed corporate environment.
              </p>
           </div>
           <div className="flex items-center gap-2 text-caption font-black text-gray-800 uppercase tracking-[0.5em]">
              AIG v3.0 // CO-NODE-{companyId.slice(0,4).toUpperCase()}
           </div>
        </footer>
      </div>
    </div>
  );
}
