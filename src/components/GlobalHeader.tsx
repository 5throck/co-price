"use client";

import { signOut, useSession } from "next-auth/react";
import { LogOut } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/i18n/I18nContext";
import ConfirmationModal from "@/components/ConfirmationModal";
import { LearningModeToggle } from "@/components/common/LearningMode";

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
          className="group relative flex items-center gap-4 px-5 py-3 bg-background/80 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl transition-all duration-500 hover:border-blue-500/30 hover:bg-background"
        >
          {/* Learning Mode Toggle */}
          <LearningModeToggle />

          {/* User Info Section */}
          <div className="flex items-center gap-3 border-r border-white/5 pr-4 mr-1">
            <div className="relative">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center text-small font-black uppercase text-white shadow-lg">
                {session.user?.name?.[0] || session.user?.email?.[0] || "?"}
              </div>
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald-500 border-2 border-background rounded-full" />
            </div>
            <div className="hidden md:block">
              <p className="text-small font-black text-white uppercase tracking-tighter leading-none mb-1">
                {session.user?.name || "Authenticated User"}
              </p>
              <p className="text-label font-bold text-gray-500 uppercase tracking-widest leading-none">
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
            <span className="hidden md:block text-caption font-black uppercase tracking-widest transition-colors duration-300">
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
      <ConfirmationModal
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={() => signOut({ callbackUrl: "/login" })}
        title={t("msg_confirm_logout_title")}
        description={t("msg_confirm_logout_desc")}
        confirmText={t("nav_logout")}
        variant="warning"
      />
    </>
  );
}
