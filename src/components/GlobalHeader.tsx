"use client";

import { signOut, useSession } from "next-auth/react";
import { LogOut } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/i18n/I18nContext";

export default function GlobalHeader() {
  const { data: session } = useSession();
  const { t } = useI18n();
  const [showConfirm, setShowConfirm] = useState(false);
  const pathname = usePathname();

  // 루트 경로(시뮬레이션 대시보드)는 자체 헤더에 유저 정보 포함 → GlobalHeader 숨김
  if (!session || pathname === "/") return null;

  return (
    <>
      <div className="fixed top-6 right-8 z-[60]">
        <div
          className="group relative flex items-center gap-4 px-5 py-3 bg-[#0a0a0c]/80 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl transition-all duration-500 hover:border-blue-500/30 hover:bg-[#0a0a0c]"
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
              <p className="text-[11px] font-black text-white uppercase tracking-tighter leading-none mb-1">
                {session.user?.name || "Authenticated User"}
              </p>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none">
                {session.user?.email}
              </p>
            </div>
          </div>

          {/* Logout Trigger */}
          <button
            onClick={() => setShowConfirm(true)}
            className="flex items-center gap-2 text-gray-500 hover:text-red-400 transition-all duration-300 group/btn min-w-[44px] min-h-[44px] justify-center"
            aria-label={t("nav_logout")}
          >
            <span className="hidden md:block text-[9px] font-black uppercase tracking-widest transition-colors duration-300">
              {t("nav_logout")}
            </span>
            <div className="p-2 bg-white/5 border border-white/10 rounded-xl group-hover/btn:bg-red-500/10 group-hover/btn:border-red-500/20 transition-all">
              <LogOut size={14} className="group-hover/btn:scale-110 transition-transform" />
            </div>
          </button>

          {/* Subtle Status Line */}
          <div className="absolute -bottom-[1px] left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
            onClick={() => setShowConfirm(false)}
          />
          <div className="relative w-full max-w-sm mx-4 bg-[#0f0f12] border border-white/10 rounded-2xl shadow-2xl p-6 animate-fade-in">
            {/* Icon */}
            <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 bg-red-500/10 border border-red-500/20 rounded-xl">
              <LogOut size={20} className="text-red-400" />
            </div>

            {/* Title & Description */}
            <h2 className="text-[13px] font-black text-white uppercase tracking-widest text-center mb-2">
              {t("logout_confirm_title")}
            </h2>
            <p className="text-[11px] text-gray-500 text-center tracking-wide mb-6 uppercase leading-relaxed">
              {t("logout_confirm_desc")}
            </p>

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 py-2.5 text-[10px] font-black uppercase tracking-widest text-gray-400 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:text-white transition-all duration-200"
              >
                {t("btn_cancel")}
              </button>
              <button
                onClick={() => signOut({ callbackUrl: "/login" })}
                className="flex-1 py-2.5 text-[10px] font-black uppercase tracking-widest text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl hover:bg-red-500/20 hover:text-red-300 transition-all duration-200"
              >
                {t("nav_logout")}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
