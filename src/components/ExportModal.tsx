"use client";

import React, { useState } from "react";
import { X, FileSpreadsheet, CheckCircle2, Loader2, ChevronRight } from "lucide-react";
import { exportToExcel } from "@/lib/export";
import { SimulationState, MonthlyData } from "@/lib/types";
import { useI18n } from "@/lib/i18n/I18nContext";

interface ExportModalProps {
  state: SimulationState;
  results: MonthlyData[];
  onClose: () => void;
}

type ExportStatus = "idle" | "processing" | "done" | "error";

export default function ExportModal({ state, results, onClose }: ExportModalProps) {
  const { t } = useI18n();
  const [excelStatus, setExcelStatus] = useState<ExportStatus>("idle");

  const hasData = results.length > 0;
  const projectName = state.project?.name || "Report";

  const handleExcelExport = async () => {
    if (excelStatus === "processing") return;
    setExcelStatus("processing");
    try {
      await new Promise(resolve => setTimeout(resolve, 80));
      exportToExcel(state, results);
      setExcelStatus("done");
      setTimeout(() => setExcelStatus("idle"), 3000);
    } catch {
      setExcelStatus("error");
      setTimeout(() => setExcelStatus("idle"), 3000);
    }
  };

  const EXCEL_SHEETS = [
    t("export_sheet_overview"),
    t("export_sheet_monthly"),
    t("export_sheet_annual"),
    t("export_sheet_channel"),
    t("export_sheet_product"),
  ];

  return (
    <div
      className="modal-backdrop z-[100] flex items-center justify-center p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-white/8 overflow-hidden"
        style={{
          background: "linear-gradient(145deg, hsl(240,10%,8%) 0%, hsl(240,10%,6%) 100%)",
          boxShadow: "0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.06)",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/6">
          <div>
            <h2 className="text-sm font-black text-white uppercase tracking-widest">
              {t("export_title")}
            </h2>
            <p className="text-[10px] text-gray-500 mt-0.5 font-mono">
              {projectName} · AIG Pricing Simulation v3.0
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:text-white hover:bg-white/8 transition-all"
          >
            <X size={16} />
          </button>
        </div>

        {/* No data warning */}
        {!hasData && (
          <div className="mx-6 mt-5 px-4 py-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
            <p className="text-[11px] text-amber-400 font-semibold">
              {t("export_no_data_warning")}
            </p>
          </div>
        )}

        {/* Excel Card */}
        <div className="p-6">
          <div className="rounded-xl border border-white/8 overflow-hidden"
               style={{ background: "rgba(255,255,255,0.025)" }}>
            <div className="px-5 pt-5 pb-4 border-b border-white/5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/12 border border-emerald-500/20 flex items-center justify-center">
                  <FileSpreadsheet size={20} className="text-emerald-400" />
                </div>
                <div>
                  <p className="text-[11px] font-black text-white uppercase tracking-widest">Excel</p>
                  <p className="text-[9px] text-gray-500 uppercase tracking-wider">.xlsx</p>
                </div>
              </div>
              <p className="text-[10px] text-gray-400 leading-relaxed">
                {t("export_excel_desc")}
              </p>
            </div>

            <div className="px-5 py-4 space-y-1.5">
              {EXCEL_SHEETS.map((sheet, i) => (
                <div key={i} className="flex items-center gap-2">
                  <ChevronRight size={10} className="text-emerald-500/60 shrink-0" />
                  <span className="text-[10px] text-gray-400">{sheet}</span>
                </div>
              ))}
            </div>

            <div className="px-5 pb-5">
              <button
                onClick={handleExcelExport}
                disabled={!hasData || excelStatus === "processing"}
                className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-200 ${
                  excelStatus === "done"
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                    : excelStatus === "error"
                    ? "bg-red-500/20 text-red-400 border border-red-500/30"
                    : !hasData
                    ? "bg-white/4 text-gray-600 border border-white/5 cursor-not-allowed"
                    : "bg-emerald-500/12 text-emerald-400 border border-emerald-500/25 hover:bg-emerald-500/22 hover:border-emerald-500/40"
                }`}
              >
                {excelStatus === "processing" ? (
                  <><Loader2 size={13} className="animate-spin" />{t("export_processing")}</>
                ) : excelStatus === "done" ? (
                  <><CheckCircle2 size={13} />{t("export_done")}</>
                ) : (
                  <><FileSpreadsheet size={13} />{t("export_excel_btn")}</>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
