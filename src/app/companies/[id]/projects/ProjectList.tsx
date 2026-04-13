"use client";

import React, { useState, useTransition } from "react";
import { Plus, Rocket, Trash2, ArrowRight, FlaskConical, Factory, Cpu, ShoppingBag, Briefcase, Zap, ShieldCheck, Pencil, Check, X } from "lucide-react";
import { createProjectAction, deleteProjectAction, updateProjectNameAction } from "@/app/actions/management";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ConfirmationModal from "@/components/ConfirmationModal";
import { useI18n } from "@/lib/i18n/I18nContext";

const INDUSTRIES = [
  { id: "fashion", name: "Fashion & Apparel", icon: <ShoppingBag size={18} />, color: "text-rose-400" },
  { id: "ict", name: "ICT & Software", icon: <Cpu size={18} />, color: "text-blue-400" },
  { id: "manufacturing", name: "Manufacturing", icon: <Factory size={18} />, color: "text-amber-400" },
  { id: "biotech", name: "Biotech & Health", icon: <Zap size={18} />, color: "text-emerald-400" },
  { id: "consulting", name: "Professional Services", icon: <Briefcase size={18} />, color: "text-purple-400" },
];

export default function ProjectList({ companyId, initialProjects, defaultState }: { 
  companyId: string, 
  initialProjects: any[],
  defaultState: any 
}) {
  const [projects, setProjects] = useState(initialProjects);
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState("");
  const [industry, setIndustry] = useState("fashion");
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameName, setRenameName] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<any | null>(null);
  const { t } = useI18n();

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    startTransition(async () => {
      const res = await createProjectAction(companyId, name, industry, defaultState);
      if (res.success) {
        setProjects([res.project, ...projects]);
        setShowModal(false);
        setName("");
        // Optionally redirect to the new project immediately
        // router.push(`/?projectId=${res.project.id}`);
      }
    });
  };

  const startRename = (e: React.MouseEvent, project: any) => {
    e.preventDefault();
    e.stopPropagation();
    setRenamingId(project.id);
    setRenameName(project.name);
  };

  const cancelRename = (e: React.MouseEvent | React.KeyboardEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setRenamingId(null);
  };

  const saveRename = (e: React.MouseEvent | React.KeyboardEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (!renameName.trim()) return;
    startTransition(async () => {
      const res = await updateProjectNameAction(id, renameName.trim());
      if (res.success) {
        setProjects(projects.map(p => p.id === id ? { ...p, name: renameName.trim() } : p));
        setRenamingId(null);
      }
    });
  };

  const handleDelete = (e: React.MouseEvent, project: any) => {
    e.preventDefault();
    e.stopPropagation();
    setDeleteTarget(project);
  };

  const executeDelete = () => {
    if (!deleteTarget) return;
    
    startTransition(async () => {
      try {
        const res = await deleteProjectAction(deleteTarget.id);
        if (res.success) {
          setProjects(projects.filter(p => p.id !== deleteTarget.id));
          setDeleteTarget(null);
        } else {
          alert(`프로젝트 삭제에 실패했습니다: ${res.error}`);
        }
      } catch (err) {
        alert("프로젝트 삭제 중 예기치 않은 오류가 발생했습니다.");
        console.error(err);
      }
    });
  };

  return (
    <div className="space-y-8">
      {/* Action Header */}
      <div className="flex items-center justify-between mb-12">
         <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-600">Active Simulation Nodes</h2>
         <button 
           onClick={() => setShowModal(true)}
           className="flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 hover:bg-white/10 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] transition-all"
         >
            <Plus size={16} />
            Initialize Project
         </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {projects.map((project) => {
          const isRenaming = renamingId === project.id;
          return (
          <div 
            key={project.id} 
            className="group relative flex items-center justify-between p-8 bg-white/5 border border-white/10 rounded-[2rem] hover:bg-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-xl overflow-hidden"
          >
             <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-600/10 rounded-full blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

             <Link
               href={isRenaming ? "#" : `/?projectId=${project.id}`}
               onClick={isRenaming ? (e) => e.preventDefault() : undefined}
               className="flex items-center gap-8 relative z-10 flex-1 min-w-0"
             >
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 group-hover:bg-blue-600/20 group-hover:border-blue-500/30 transition-all duration-300 shrink-0">
                   {INDUSTRIES.find(i => i.id === project.industry)?.icon || <FlaskConical size={20} />}
                </div>
                <div className="flex-1 min-w-0">
                   {isRenaming ? (
                     <div onClick={e => e.stopPropagation()} className="flex items-center gap-3">
                       <input
                         autoFocus
                         value={renameName}
                         onChange={e => setRenameName(e.target.value)}
                         onKeyDown={e => {
                           if (e.key === "Enter") saveRename(e, project.id);
                           if (e.key === "Escape") cancelRename(e);
                         }}
                         className="bg-white/10 border border-blue-500/50 rounded-xl px-3 py-2 text-base font-black uppercase tracking-tight text-white outline-none w-64"
                       />
                       <button onClick={e => saveRename(e, project.id)} disabled={isPending || !renameName.trim()} className="flex items-center gap-1 px-3 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 rounded-lg text-[10px] font-black uppercase tracking-wider text-white transition-colors">
                         <Check size={12} /> 저장
                       </button>
                       <button onClick={cancelRename} className="flex items-center gap-1 px-3 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-[10px] font-black uppercase tracking-wider text-gray-400 transition-colors">
                         <X size={12} /> 취소
                       </button>
                     </div>
                   ) : (
                     <h3 className="text-xl font-black uppercase tracking-tight text-white mb-2 group-hover:text-blue-400 transition-colors truncate">
                       {project.name}
                     </h3>
                   )}
                   {!isRenaming && (
                     <div className="flex items-center gap-4 text-[9px] font-black uppercase tracking-widest text-gray-600">
                        <span className="flex items-center gap-2">
                           <span className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                           {project.industry}
                        </span>
                        <span className="text-gray-800">|</span>
                        <span>Created {new Date(project.createdAt).toLocaleDateString()}</span>
                     </div>
                   )}
                </div>
             </Link>

             {!isRenaming && (
               <div className="flex items-center gap-4 relative z-10 ml-4">
                  <button
                    onClick={(e) => startRename(e, project)}
                    className="p-3 text-gray-700 hover:text-blue-400 hover:bg-blue-500/10 rounded-xl transition-all opacity-0 group-hover:opacity-100"
                    title="프로젝트명 변경"
                  >
                     <Pencil size={16} />
                  </button>
                  <button
                    onClick={(e) => handleDelete(e, project)}
                    className="p-3 text-gray-700 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all opacity-0 group-hover:opacity-100"
                    title={t("btn_delete_project") || "프로젝트 삭제"}
                  >
                     <Trash2 size={16} />
                  </button>
                  <Link 
                    href={`/?projectId=${project.id}`}
                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-blue-600 group-hover:scale-110 transition-all shadow-xl"
                  >
                     <ArrowRight size={18} />
                  </Link>
               </div>
             )}
          </div>
          );
        })}

        {projects.length === 0 && (
          <div className="py-20 text-center border-2 border-dashed border-white/5 rounded-[2rem]">
             <p className="text-[10px] font-black text-gray-700 uppercase tracking-[0.5em]">No Simulation Nodes Found</p>
             <button onClick={() => setShowModal(true)} className="mt-4 text-blue-500 text-[10px] font-bold uppercase tracking-widest hover:underline">
               Start First Project
             </button>
          </div>
        )}
      </div>

      {/* Creation Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div 
            className="w-full max-w-2xl bg-[#0a0a0b] border border-white/10 rounded-[3rem] p-12 shadow-[0_0_100px_rgba(59,130,246,0.15)] relative overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-blue-600/10 rounded-full blur-[100px]" />
            
            <header className="mb-10 relative z-10">
              <h2 className="text-3xl font-black text-white uppercase tracking-tighter mb-2 leading-none">
                Initialize <br /> Simulation Node
              </h2>
              <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.4em]">Project Configuration Protocol</p>
            </header>

            <form onSubmit={handleCreate} className="space-y-10 relative z-10">
               <div>
                  <label className="block text-[10px] font-black text-white uppercase tracking-[0.2em] mb-4">Project Name</label>
                  <input 
                    autoFocus
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Q3 MARKET EXPANSION"
                    className="w-full bg-white/5 border border-white/10 focus:border-blue-500/50 rounded-2xl px-6 py-5 text-sm text-white font-bold tracking-tight outline-none placeholder:text-gray-800 transition-all"
                  />
               </div>

               <div>
                  <label className="block text-[10px] font-black text-white uppercase tracking-[0.2em] mb-4">Industrial Context</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                     {INDUSTRIES.map((ind) => (
                       <button
                        key={ind.id}
                        type="button"
                        onClick={() => setIndustry(ind.id)}
                        className={`flex flex-col items-center justify-center p-6 rounded-2xl border transition-all duration-500 group ${
                          industry === ind.id 
                          ? "bg-blue-600/20 border-blue-500 text-white shadow-[0_0_20px_rgba(59,130,246,0.2)]" 
                          : "bg-white/5 border-white/10 text-gray-600 hover:bg-white/10 hover:border-white/20"
                        }`}
                       >
                          <div className={`mb-3 transition-transform duration-500 ${industry === ind.id ? 'scale-110' : 'scale-100'}`}>
                             {ind.icon}
                          </div>
                          <span className="text-[9px] font-black uppercase tracking-widest">{ind.name}</span>
                       </button>
                     ))}
                  </div>
                  <p className="mt-6 flex items-start gap-2 p-4 bg-amber-500/5 border border-amber-500/10 rounded-2xl">
                     <ShieldCheck size={14} className="text-amber-500 shrink-0 mt-0.5" />
                     <span className="text-[9px] font-bold uppercase tracking-widest text-amber-500/60 leading-relaxed">
                        Notice: Changing the industrial sector requires initializing a parallel simulation node. Parameters are non-transferable across different contexts.
                     </span>
                  </p>
               </div>

               <div className="flex gap-4 pt-4">
                  <button 
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl py-5 text-[11px] font-black uppercase tracking-[0.3em] text-gray-500 transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    disabled={isPending || !name.trim()}
                    className="flex-[2] bg-white text-black hover:bg-blue-600 hover:text-white disabled:bg-gray-800 disabled:text-gray-600 rounded-2xl py-5 text-[11px] font-black uppercase tracking-[0.3em] transition-all flex items-center justify-center gap-3 group"
                  >
                    {isPending ? "Configuring..." : (
                      <>
                        Deploy Simulation
                        <Rocket size={18} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
               </div>
            </form>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      <ConfirmationModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={executeDelete}
        title={t("delete_project_confirm_title") !== "delete_project_confirm_title" ? t("delete_project_confirm_title") : "시뮬레이션 노드 삭제"}
        description={t("delete_project_confirm_desc") !== "delete_project_confirm_desc" ? t("delete_project_confirm_desc") : "이 프로젝트를 삭제하시겠습니까? 모든 시뮬레이션 설정과 재무 데이터가 소멸됩니다."}
        confirmText={t("btn_delete_project") !== "btn_delete_project" ? t("btn_delete_project") : "프로젝트 삭제"}
        isPending={isPending}
      />
    </div>
  );
}
