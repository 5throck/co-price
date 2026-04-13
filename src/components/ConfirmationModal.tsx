"use client";

import React from "react";
import { X, AlertTriangle, Loader2 } from "lucide-react";
import { useI18n } from "@/lib/i18n/I18nContext";

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  isPending?: boolean;
  variant?: "danger" | "warning" | "info";
}

export default function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmText,
  cancelText,
  isPending = false,
  variant = "danger",
}: ConfirmationModalProps) {
  const { t } = useI18n();

  if (!isOpen) return null;

  const variantStyles = {
    danger: {
      icon: <AlertTriangle size={24} className="text-red-400" />,
      iconBg: "bg-red-500/10 border-red-500/20",
      btnBg: "bg-red-600 hover:bg-red-500 text-white shadow-[0_0_20px_rgba(239,68,68,0.2)]",
      border: "border-red-500/20",
    },
    warning: {
      icon: <AlertTriangle size={24} className="text-amber-400" />,
      iconBg: "bg-amber-500/10 border-amber-500/20",
      btnBg: "bg-amber-600 hover:bg-amber-500 text-white shadow-[0_0_20px_rgba(245,158,11,0.2)]",
      border: "border-amber-500/20",
    },
    info: {
      icon: <AlertTriangle size={24} className="text-blue-400" />,
      iconBg: "bg-blue-500/10 border-blue-500/20",
      btnBg: "bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_20px_rgba(59,130,246,0.2)]",
      border: "border-blue-500/20",
    },
  };

  const currentVariant = variantStyles[variant];

  return (
    <div
      className="modal-backdrop z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-300"
      onClick={(e) => { if (e.target === e.currentTarget && !isPending) onClose(); }}
    >
      <div
        className={`relative w-full max-w-md rounded-[2.5rem] border ${currentVariant.border} overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300`}
        style={{
          background: "linear-gradient(145deg, hsl(240,10%,8%) 0%, hsl(240,10%,6%) 100%)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Decorative Ambience */}
        <div className={`absolute -top-12 -left-12 w-48 h-48 rounded-full blur-[60px] opacity-20 ${variant === 'danger' ? 'bg-red-500' : 'bg-blue-500'}`} />

        {/* Content */}
        <div className="relative px-10 pt-12 pb-10">
          <div className="flex flex-col items-center text-center">
            <div className={`w-16 h-16 rounded-2xl border flex items-center justify-center mb-8 ${currentVariant.iconBg}`}>
              {currentVariant.icon}
            </div>

            <h2 className="text-2xl font-black text-white uppercase tracking-tighter mb-4 leading-tight">
              {title}
            </h2>
            
            <p className="text-[13px] text-gray-400 font-medium leading-relaxed mb-10 max-w-[280px]">
              {description}
            </p>

            <div className="flex flex-col w-full gap-3">
              <button
                onClick={onConfirm}
                disabled={isPending}
                className={`w-full py-5 rounded-2xl text-[11px] font-black uppercase tracking-[0.3em] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 ${currentVariant.btnBg}`}
              >
                {isPending ? (
                  <><Loader2 size={16} className="animate-spin" /> {t("sync_saving") || "Processing..."}</>
                ) : (
                  confirmText || t("btn_confirm")
                )}
              </button>
              
              <button
                onClick={onClose}
                disabled={isPending}
                className="w-full py-5 rounded-2xl text-[11px] font-black uppercase tracking-[0.3em] text-gray-500 hover:text-white hover:bg-white/5 transition-all"
              >
                {cancelText || t("btn_cancel")}
              </button>
            </div>
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          disabled={isPending}
          className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center rounded-xl text-gray-600 hover:text-white hover:bg-white/5 transition-all"
        >
          <X size={20} />
        </button>
      </div>
    </div>
  );
}
