"use client";

/**
 * Market Data Tab (Phase 3-C) — VW/GG survey CSV imports, competitor price
 * manual entry + CSV, and current data counts. Persists via actions/market.
 */
import React, { useCallback, useEffect, useState } from "react";
import { FileUp, Loader2 } from "lucide-react";
import { useI18n } from "@/lib/i18n/I18nContext";
import {
  importCompetitorCsvAction,
  importGgCsvAction,
  importVwCsvAction,
  listMarketDataAction,
  saveCompetitorPriceAction,
} from "@/app/actions/market";

interface MarketDataTabProps {
  projectId?: string;
}

type Section = "vw" | "gg" | "comp";

export default function MarketDataTab({ projectId }: MarketDataTabProps) {
  const { t } = useI18n();
  const [counts, setCounts] = useState<{ vw: number; gg: number; comp: number } | null>(null);
  const [csv, setCsv] = useState<Record<Section, string>>({ vw: "", gg: "", comp: "" });
  const [msg, setMsg] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState<Section | null>(null);
  const [manual, setManual] = useState({ productName: "", channelName: "", region: "KR", price: "" });

  const refresh = useCallback(async () => {
    if (!projectId) return;
    try {
      const r = await listMarketDataAction(projectId);
      setCounts({ vw: r.vwCount, gg: r.ggCount, comp: r.compCount });
    } catch {
      /* silent — counts are informational */
    }
  }, [projectId]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const doImport = useCallback(
    async (section: Section) => {
      if (!projectId || busy) return;
      setBusy(section);
      setMsg((m) => ({ ...m, [section]: "" }));
      try {
        let r;
        if (section === "vw") r = await importVwCsvAction(projectId, csv.vw);
        else if (section === "gg") r = await importGgCsvAction(projectId, csv.gg);
        else r = await importCompetitorCsvAction(projectId, csv.comp);

        const parts = [t("mk_imported").replace("{n}", String(r.inserted))];
        if (r.errors.length > 0) {
          parts.push(
            `${t("mk_errors")} ${r.errors.length}: ` +
              r.errors.slice(0, 3).map((e) => `L${e.line} (${e.message})`).join(", "),
          );
        }
        setMsg((m) => ({ ...m, [section]: parts.join(" · ") }));
        if (section !== "comp") setCsv((c) => ({ ...c, [section]: "" }));
        await refresh();
      } catch (e) {
        setMsg((m) => ({ ...m, [section]: (e as Error).message }));
      } finally {
        setBusy(null);
      }
    },
    [projectId, busy, csv, refresh, t],
  );

  const saveManualCompetitor = useCallback(async () => {
    if (!projectId || busy) return;
    setBusy("comp");
    setMsg((m) => ({ ...m, manual: "" }));
    try {
      await saveCompetitorPriceAction(projectId, {
        productName: manual.productName,
        channelName: manual.channelName,
        region: manual.region,
        price: Number(manual.price),
      });
      setManual({ productName: "", channelName: "", region: manual.region, price: "" });
      setMsg((m) => ({ ...m, manual: t("mk_saved") }));
      await refresh();
    } catch (e) {
      setMsg((m) => ({ ...m, manual: (e as Error).message }));
    } finally {
      setBusy(null);
    }
  }, [projectId, busy, manual, refresh, t]);

  if (!projectId || projectId.startsWith("p_init") || projectId.startsWith("acme")) {
    return <p className="p-6 text-sm text-gray-400">{t("snap_requires_project")}</p>;
  }

  const card = (
    section: Section,
    titleKey: string,
    hint: string,
    rows: string,
  ) => (
    <div className="border border-white/10 rounded-lg p-4 space-y-2 bg-white/[0.02]">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-white">{t(titleKey)}</h3>
        {counts && (
          <span className="text-xs text-gray-500">
            {section === "vw" ? counts.vw : section === "gg" ? counts.gg : counts.comp}
          </span>
        )}
      </div>
      <p className="text-xs text-gray-500">{hint}</p>
      <pre className="text-[10px] text-gray-600 whitespace-pre-wrap">{rows}</pre>
      <textarea
        value={csv[section]}
        onChange={(e) => setCsv((c) => ({ ...c, [section]: e.target.value }))}
        rows={5}
        spellCheck={false}
        className="w-full bg-black/40 border border-white/15 rounded-md p-2 text-xs text-gray-200 font-mono"
      />
      {msg[section] && <p className="text-xs text-blue-300">{msg[section]}</p>}
      <button
        type="button"
        onClick={() => void doImport(section)}
        disabled={busy !== null || !csv[section].trim()}
        className="flex items-center gap-1 px-3 py-1.5 text-xs rounded-md bg-blue-600/70 hover:bg-blue-600 text-white disabled:opacity-40"
      >
        {busy === section ? <Loader2 size={12} className="animate-spin" /> : <FileUp size={12} />}
        {t("mk_import_btn")}
      </button>
    </div>
  );

  return (
    <div className="p-6 space-y-5 max-w-5xl">
      <h2 className="text-lg font-semibold text-white">{t("mk_title")}</h2>
      <p className="text-xs text-gray-500 -mt-3">{t("mk_subtitle")}</p>

      <div className="grid md:grid-cols-3 gap-4">
        {card("vw", "mk_vw_title", t("mk_vw_hint"), "respondent_id,too_cheap,bargain,expensive,too_expensive")}
        {card("gg", "mk_gg_title", t("mk_gg_hint"), "respondent_id,price_point,would_buy")}
        {card("comp", "mk_comp_title", t("mk_comp_hint"), "product_name,channel_name,region,price,currency,observed_at")}
      </div>

      {/* Manual competitor entry */}
      <div className="border border-white/10 rounded-lg p-4 space-y-2 bg-white/[0.02] max-w-xl">
        <h3 className="text-sm font-semibold text-white">{t("mk_manual_title")}</h3>
        <div className="grid grid-cols-2 gap-2">
          <input
            value={manual.productName}
            onChange={(e) => setManual((m) => ({ ...m, productName: e.target.value }))}
            placeholder={t("mk_ph_product")}
            className="bg-black/40 border border-white/15 rounded-md px-2 py-1.5 text-xs text-white"
          />
          <input
            value={manual.channelName}
            onChange={(e) => setManual((m) => ({ ...m, channelName: e.target.value }))}
            placeholder={t("mk_ph_channel")}
            className="bg-black/40 border border-white/15 rounded-md px-2 py-1.5 text-xs text-white"
          />
          <input
            value={manual.region}
            onChange={(e) => setManual((m) => ({ ...m, region: e.target.value }))}
            placeholder="KR"
            className="bg-black/40 border border-white/15 rounded-md px-2 py-1.5 text-xs text-white"
          />
          <input
            value={manual.price}
            onChange={(e) => setManual((m) => ({ ...m, price: e.target.value }))}
            placeholder={t("mk_ph_price")}
            inputMode="decimal"
            className="bg-black/40 border border-white/15 rounded-md px-2 py-1.5 text-xs text-white"
          />
        </div>
        {msg.manual && <p className="text-xs text-blue-300">{msg.manual}</p>}
        <button
          type="button"
          onClick={() => void saveManualCompetitor()}
          disabled={busy !== null || !manual.productName || !Number(manual.price)}
          className="px-3 py-1.5 text-xs rounded-md bg-emerald-700/60 hover:bg-emerald-600/70 text-white disabled:opacity-40"
        >
          {t("mk_save_btn")}
        </button>
      </div>
    </div>
  );
}
