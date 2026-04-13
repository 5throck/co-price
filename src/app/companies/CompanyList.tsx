"use client";

import React, { useState, useTransition } from "react";
import { Building2, Plus, ArrowUpRight, FolderGit2, Globe, Pencil, Check, X, Trash2 } from "lucide-react";
import Link from "next/link";
import { updateCompanyAction, deleteCompanyAction } from "@/app/actions/management";
import ConfirmationModal from "@/components/ConfirmationModal";
import { useI18n } from "@/lib/i18n/I18nContext";

export default function CompanyList({ companies: initial }: { companies: any[] }) {
  const [companies, setCompanies] = useState(initial);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<any | null>(null);
  const [isPending, startTransition] = useTransition();
  const { t } = useI18n();

  const startEdit = (e: React.MouseEvent, company: any) => {
    e.preventDefault();
    e.stopPropagation();
    setEditingId(company.id);
    setEditName(company.name);
  };

  const cancelEdit = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setEditingId(null);
  };

  const saveEdit = (e: React.MouseEvent | React.KeyboardEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (!editName.trim()) return;
    startTransition(async () => {
      const res = await updateCompanyAction(id, editName.trim());
      if (res.success) {
        setCompanies(companies.map(c => c.id === id ? { ...c, name: editName.trim() } : c));
        setEditingId(null);
      }
    });
  };

  const executeDelete = () => {
    if (!deleteTarget) return;
    startTransition(async () => {
      const res = await deleteCompanyAction(deleteTarget.id);
      if (res.success) {
        setCompanies(companies.filter(c => c.id !== deleteTarget.id));
        setDeleteTarget(null);
      } else {
        alert(res.error || "삭제에 실패했습니다.");
      }
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {companies.map((company) => {
        const isEditing = editingId === company.id;
        return (
          <div key={company.id} className="relative group">
            <Link
              href={isEditing ? "#" : `/companies/${company.id}/projects`}
              onClick={isEditing ? (e) => e.preventDefault() : undefined}
              className="relative bg-white/5 border border-white/10 rounded-[2.5rem] p-10 backdrop-blur-2xl hover:bg-white/10 hover:border-white/20 transition-all duration-500 flex flex-col justify-between h-[340px] shadow-2xl overflow-hidden block"
            >
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-500/10 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative">
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-10 border border-white/10 group-hover:bg-blue-600 group-hover:border-blue-500 transition-all duration-500">
                  <Building2 size={24} className="text-gray-400 group-hover:text-white" />
                </div>

                {isEditing ? (
                  <div onClick={e => e.preventDefault()}>
                    <input
                      autoFocus
                      value={editName}
                      onChange={e => setEditName(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === "Enter") saveEdit(e, company.id);
                        if (e.key === "Escape") cancelEdit(e as any);
                      }}
                      className="w-full bg-white/10 border border-blue-500/50 rounded-xl px-3 py-2 text-xl font-black uppercase tracking-tight text-white outline-none mb-3"
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={e => saveEdit(e, company.id)}
                        disabled={isPending || !editName.trim()}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 rounded-lg text-[10px] font-black uppercase tracking-wider text-white transition-colors"
                      >
                        <Check size={12} /> 저장
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-lg text-[10px] font-black uppercase tracking-wider text-gray-400 transition-colors"
                      >
                        <X size={12} /> 취소
                      </button>
                    </div>
                  </div>
                ) : (
                  <h3 className="text-2xl font-black uppercase tracking-tight mb-2 group-hover:text-blue-400 transition-colors">
                    {company.name}
                  </h3>
                )}

                <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 mt-2">
                  <FolderGit2 size={12} />
                  {company._count.projects} Active Project{company._count.projects !== 1 ? "s" : ""}
                </div>
              </div>

              <div className="relative flex items-center justify-between border-t border-white/5 pt-8">
                <div className="flex items-center gap-2 text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                  <Globe size={12} />
                  Global Access
                </div>
                <div className="flex items-center gap-2">
                  {!isEditing && (
                    <>
                      <button
                        onClick={e => startEdit(e, company)}
                        className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all border border-white/10 hover:bg-blue-500/20 hover:border-blue-500/30"
                        title={t("btn_edit") || "회사명 변경"}
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        onClick={e => {
                          e.preventDefault();
                          e.stopPropagation();
                          setDeleteTarget(company);
                        }}
                        className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all border border-white/10 hover:bg-red-500/20 hover:border-red-500/30 text-gray-500 hover:text-red-400"
                        title={t("btn_delete_company") || "회사 삭제"}
                      >
                        <Trash2 size={14} />
                      </button>
                    </>
                  )}
                  {!isEditing && (
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0 border border-white/10">
                      <ArrowUpRight size={16} />
                    </div>
                  )}
                </div>
              </div>
            </Link>
          </div>
        );
      })}

      {companies.length < 3 && (
        <Link
          href="/onboarding"
          className="flex flex-col items-center justify-center border-2 border-dashed border-white/5 rounded-[2.5rem] h-[340px] hover:border-blue-500/30 hover:bg-blue-500/5 transition-all text-gray-700 hover:text-blue-400 group"
        >
          <div className="w-16 h-16 rounded-full border border-current flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Plus size={32} />
          </div>
          <p className="text-[10px] font-black uppercase tracking-[0.5em]">Expansion Unit</p>
        </Link>
      )}

      {/* Confirmation Modal */}
      <ConfirmationModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={executeDelete}
        title={t("delete_company_confirm_title") !== "delete_company_confirm_title" ? t("delete_company_confirm_title") : "엔터프라이즈 프로필 삭제"}
        description={t("delete_company_confirm_desc") !== "delete_company_confirm_desc" ? t("delete_company_confirm_desc") : "정말 이 회사를 삭제하시겠습니까? 관련된 모든 프로젝트와 시뮬레이션 데이터가 영구적으로 삭제됩니다."}
        confirmText={t("btn_delete_company") !== "btn_delete_company" ? t("btn_delete_company") : "회사 삭제"}
        isPending={isPending}
      />
    </div>
  );
}
