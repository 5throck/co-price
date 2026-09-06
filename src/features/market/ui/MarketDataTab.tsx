"use client";

/**
 * Market Data Tab (Phase 3-C) — VW/GG survey CSV imports, competitor price
 * manual entry + CSV, and current data counts. Persists via actions/market.
 */
import React, { useCallback, useEffect, useState } from "react";
import { ExternalLink, FileUp, Globe, Loader2, Search } from "lucide-react";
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
  const [recent, setRecent] = useState<
    { id: string; productName: string; channelName: string; region: string; price: number; currency: string; observedAt: Date; source: string }[]
  >([]);
  const [csv, setCsv] = useState<Record<Section, string>>({ vw: "", gg: "", comp: "" });
  const [msg, setMsg] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState<Section | null>(null);
  const [manual, setManual] = useState({
    productName: "",
    channelName: "",
    region: "KR",
    price: "",
    currency: "USD",
    sourceUrl: "",
  });

  const refresh = useCallback(async () => {
    if (!projectId) return;
    try {
      const r = await listMarketDataAction(projectId);
      setCounts({ vw: r.vwCount, gg: r.ggCount, comp: r.compCount });
      setRecent(r.recentCompetitor as typeof recent);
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
        currency: manual.currency,
        sourceUrl: manual.sourceUrl || undefined,
      });
      setManual({
        productName: "",
        channelName: "",
        region: manual.region,
        price: "",
        currency: manual.currency,
        sourceUrl: "",
      });
      setMsg((m) => ({ ...m, manual: t("mk_saved") }));
      await refresh();
    } catch (e) {
      setMsg((m) => ({ ...m, manual: (e as Error).message }));
    } finally {
      setBusy(null);
    }
  }, [projectId, busy, manual, refresh, t]);

  // Open external market-price searches for the entered product in new tabs.
  const openResearch = useCallback(
    (engine: "google" | "amazon" | "coupang") => {
      const q = encodeURIComponent(manual.productName || "");
      const region = (manual.region || "KR").toUpperCase();
      const urls: Record<typeof engine, string> = {
        google: `https://www.google.com/search?q=${q}&tbm=shop`,
        amazon: `https://www.amazon.com/s?k=${q}`,
        coupang: `https://www.coupang.com/np/search?q=${q}`,
      };
      if (q) window.open(urls[engine], "_blank", "noopener,noreferrer");
    },
    [manual.productName, manual.region],
  );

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

      {/* Manual competitor entry + web research launcher */}
      <div className="border border-white/10 rounded-lg p-4 space-y-2 bg-white/[0.02] max-w-xl">
        <h3 className="text-sm font-semibold text-white">{t("mk_manual_title")}</h3>
        <div className="flex flex-wrap items-center gap-2">
          <Globe size={13} className="text-blue-400" />
          <span className="text-[10px] uppercase tracking-widest text-gray-500">Research web prices:</span>
          {(["google", "amazon", "coupang"] as const).map((eng) => (
            <button
              key={eng}
              type="button"
              onClick={() => openResearch(eng)}
              disabled={!manual.productName}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] rounded-md bg-blue-700/40 hover:bg-blue-600/50 text-blue-200 disabled:opacity-30"
              title={`Open ${eng} search for "${manual.productName}"`}
            >
              <Search size={10} /> {eng}
            </button>
          ))}
        </div>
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
          <input
            value={manual.currency}
            onChange={(e) => setManual((m) => ({ ...m, currency: e.target.value.toUpperCase().slice(0, 3) }))}
            placeholder="USD"
            className="bg-black/40 border border-white/15 rounded-md px-2 py-1.5 text-xs text-white"
          />
          <input
            value={manual.sourceUrl}
            onChange={(e) => setManual((m) => ({ ...m, sourceUrl: e.target.value }))}
            placeholder="Source URL (https://…)"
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

      {/* Research log — latest recorded market prices */}
      {recent.length > 0 && (
        <div className="border border-white/10 rounded-lg p-4 bg-white/[0.02]">
          <h3 className="text-sm font-semibold text-white mb-3">
            {t("mk_comp_title")} · <span className="text-gray-500">{counts?.comp ?? recent.length}</span>
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="text-left text-[9px] font-black uppercase tracking-widest text-gray-500 border-b border-white/10">
                  <th className="py-2 pr-4">Product</th>
                  <th className="py-2 pr-4">Channel</th>
                  <th className="py-2 pr-4">Region</th>
                  <th className="py-2 pr-4 text-right">Price</th>
                  <th className="py-2 pr-4">Observed</th>
                  <th className="py-2">Source</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {recent.map((r) => {
                  const isUrl = /^https?:\/\//.test(r.source);
                  return (
                    <tr key={r.id}>
                      <td className="py-2 pr-4 text-white font-semibold">{r.productName}</td>
                      <td className="py-2 pr-4 text-gray-400">{r.channelName}</td>
                      <td className="py-2 pr-4 text-gray-500">{r.region}</td>
                      <td className="py-2 pr-4 text-right text-gray-200 tabular-nums">
                        {r.price.toLocaleString()} {r.currency}
                      </td>
                      <td className="py-2 pr-4 text-gray-500">
                        {new Date(r.observedAt).toLocaleDateString()}
                      </td>
                      <td className="py-2">
                        {isUrl ? (
                          <a
                            href={r.source}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300"
                          >
                            <ExternalLink size={10} /> link
                          </a>
                        ) : (
                          <span className="text-gray-600">{r.source}</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
