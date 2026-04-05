"use client";
import React, { useCallback } from "react";
import { Building2, AlignLeft, Calendar, Building } from "lucide-react";
import { SimulationState } from "@/lib/types";

interface Props { 
  state: SimulationState; 
  onStateChange: (s: SimulationState) => void; 
}

export default function CompanyProfileTab({ state, onStateChange }: Props) {
  const { project } = state;

  const updateProject = useCallback((patch: Partial<typeof project>) => {
    onStateChange({ 
      ...state, 
      project: { 
        id: project?.id || 'acme', 
        createdAt: project?.createdAt || new Date(), 
        name: project?.name || '', 
        industry: project?.industry || '', 
        ...patch 
      } 
    });
  }, [state, onStateChange, project]);

  const field = "text-[10px] font-black uppercase tracking-wider text-gray-500 mb-1";
  const inp = "w-full bg-white/4 border border-white/8 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500/50";

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-xl font-black text-white uppercase tracking-tight">Company Profile</h1>
        <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">General company and project metadata</p>
      </div>

      <div className="bg-white/3 border border-white/6 rounded-2xl p-5 space-y-4">
        <h2 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
          <Building className="text-primary" size={14} /> Organization Details
        </h2>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <p className={field}><Building2 size={10} className="inline mr-1" /> Company / Project Name</p>
            <input 
               className={inp} 
               value={project?.name || ''} 
               onChange={e => updateProject({ name: e.target.value })} 
               placeholder="e.g. ACME Corp" 
            />
          </div>
          <div>
             <p className={field}><AlignLeft size={10} className="inline mr-1" /> Industry Sector</p>
             <input 
                className={inp} 
                value={project?.industry || ''} 
                onChange={e => updateProject({ industry: e.target.value })} 
                placeholder="e.g. SaaS, Manufacturing" 
             />
          </div>
          <div className="col-span-2 pt-4 border-t border-white/5">
             <p className={field}><Calendar size={10} className="inline mr-1" /> Project Initialization</p>
             <p className="text-sm text-gray-400 font-medium">Created: {project?.createdAt?.toLocaleDateString(state.locale === 'ko' ? 'ko-KR' : 'en-US')}</p>
             <p className="text-sm text-gray-400 font-medium opacity-60">This data represents the core entity configured during initial onboarding onboarding.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
