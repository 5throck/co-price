"use client";

/**
 * Pricing Policies Tab (cycle stage 4–5 authoring surface).
 * Two tracks: ConsumerPricePlan (PRICE shelf paths) and TradeTerm
 * (PRICING trade terms). v1 forms use JSON params; structured editors are roadmap.
 */
import React, { useCallback, useEffect, useState } from "react";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { useI18n } from "@/lib/i18n/I18nContext";
import {
  deletePricingConfigAction,
  listConsumerPricePlansAction,
  listTradeTermsAction,
  saveConsumerPricePlanAction,
  saveTradeTermAction,
  togglePricingConfigAction,
} from "@/app/actions/policies";

interface PricingPoliciesTabProps {
  projectId?: string;
}

type Track = "plan" | "term";

const PLAN_KINDS = ["edlp", "high_low", "markdown", "dynamic"] as const;
const TERM_KINDS = ["quantity_tier", "revenue_rebate", "promotion_allowance"] as const;

export default function PricingPoliciesTab({ projectId }: PricingPoliciesTabProps) {
  const { t } = useI18n();
  const [plans, setPlans] = useState<any[]>([]);
  const [terms, setTerms] = useState<any[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [planForm, setPlanForm] = useState({ kind: "edlp", effectiveFrom: "", params: "{}" });
  const [termForm, setTermForm] = useState({
    kind: "quantity_tier",
    settlement: "on_invoice",
    recognitionLagMonths: "0",
    effectiveFrom: "",
    params: "{}",
  });

  const refresh = useCallback(async () => {
    if (!projectId) return;
    try {
      const [p, tm] = await Promise.all([
        listConsumerPricePlansAction(projectId),
        listTradeTermsAction(projectId),
      ]);
      setPlans(p);
      setTerms(tm);
    } catch {
      setError(t("snap_error"));
    }
  }, [projectId, t]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const create = useCallback(
    async (track: Track) => {
      if (!projectId || busy) return;
      setBusy(true);
      setError(null);
      try {
        if (track === "plan") {
          await saveConsumerPricePlanAction(projectId, {
            kind: planForm.kind,
            scope: { all: true },
            params: JSON.parse(planForm.params || "{}"),
            ...(planForm.effectiveFrom ? { effectiveFrom: Number(planForm.effectiveFrom) } : {}),
          });
        } else {
          await saveTradeTermAction(projectId, {
            kind: termForm.kind,
            scope: { all: true },
            params: JSON.parse(termForm.params || "{}"),
            settlement: termForm.settlement,
            recognitionLagMonths: Number(termForm.recognitionLagMonths) || 0,
            ...(termForm.effectiveFrom ? { effectiveFrom: Number(termForm.effectiveFrom) } : {}),
          });
        }
        await refresh();
      } catch (e) {
        setError((e as Error).message);
      } finally {
        setBusy(false);
      }
    },
    [projectId, busy, planForm, termForm, refresh, t],
  );

  const remove = useCallback(
    async (track: Track, id: string) => {
      setBusy(true);
      try {
        await deletePricingConfigAction(track, id);
        await refresh();
      } catch {
        setError(t("snap_error"));
      } finally {
        setBusy(false);
      }
    },
    [refresh, t],
  );

  const toggle = useCallback(
    async (track: Track, id: string, active: boolean) => {
      try {
        await togglePricingConfigAction(track, id, active);
        await refresh();
      } catch {
        setError(t("snap_error"));
      }
    },
    [refresh, t],
  );

  if (!projectId || projectId.startsWith("p_init") || projectId.startsWith("acme")) {
    return <p className="p-6 text-sm text-gray-400">{t("snap_requires_project")}</p>;
  }

  const rows = (list: any[], track: Track) =>
    list.map((r) => (
      <div key={r.id} className="flex items-center gap-3 px-4 py-2 bg-white/[0.02] border-b border-white/5">
        <span className="text-sm text-white">{r.kind}</span>
        <span className="text-xs text-gray-500">
          {new Date(r.createdAt).toLocaleString()}
        </span>
        {!r.active && <span className="text-[10px] text-red-400">{t("snap_select")}: OFF</span>}
        <button
          type="button"
          onClick={() => void toggle(track, r.id, !r.active)}
          className="ml-auto text-xs text-blue-300 hover:text-blue-200"
        >
          {r.active ? "OFF" : "ON"}
        </button>
        <button
          type="button"
          onClick={() => void remove(track, r.id)}
          className="text-gray-500 hover:text-red-400"
          aria-label="delete"
        >
          <Trash2 size={14} />
        </button>
      </div>
    ));

  return (
    <div className="p-6 space-y-6 max-w-4xl">
      <h2 className="text-lg font-semibold text-white">{t("pol_title")}</h2>

      {/* PRICE track */}
      <section className="border border-white/10 rounded-lg p-4 space-y-3 bg-white/[0.02]">
        <h3 className="text-sm font-semibold text-white">{t("pol_plan_title")}</h3>
        <div className="grid grid-cols-3 gap-2">
          <select
            value={planForm.kind}
            onChange={(e) => setPlanForm((f) => ({ ...f, kind: e.target.value }))}
            className="bg-black/40 border border-white/15 rounded-md px-2 py-1.5 text-xs text-white"
          >
            {PLAN_KINDS.map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>
          <input
            value={planForm.effectiveFrom}
            onChange={(e) => setPlanForm((f) => ({ ...f, effectiveFrom: e.target.value }))}
            placeholder={t("pol_effective_from")}
            className="bg-black/40 border border-white/15 rounded-md px-2 py-1.5 text-xs text-white"
          />
        </div>
        <textarea
          value={planForm.params}
          onChange={(e) => setPlanForm((f) => ({ ...f, params: e.target.value }))}
          rows={3}
          spellCheck={false}
          placeholder='{"windows":[{"months":[2],"depthPct":0.2}]}'
          className="w-full bg-black/40 border border-white/15 rounded-md p-2 text-xs text-gray-200 font-mono"
        />
        <button
          type="button"
          onClick={() => void create("plan")}
          disabled={busy}
          className="flex items-center gap-1 px-3 py-1.5 text-xs rounded-md bg-blue-600/70 hover:bg-blue-600 text-white disabled:opacity-40"
        >
          {busy ? <Loader2 size={12} className="animate-spin" /> : <Plus size={12} />}
          {t("pol_add_btn")}
        </button>
        {rows(plans, "plan")}
      </section>

      {/* TERMS track */}
      <section className="border border-white/10 rounded-lg p-4 space-y-3 bg-white/[0.02]">
        <h3 className="text-sm font-semibold text-white">{t("pol_term_title")}</h3>
        <div className="grid grid-cols-4 gap-2">
          <select
            value={termForm.kind}
            onChange={(e) => setTermForm((f) => ({ ...f, kind: e.target.value }))}
            className="bg-black/40 border border-white/15 rounded-md px-2 py-1.5 text-xs text-white"
          >
            {TERM_KINDS.map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>
          <select
            value={termForm.settlement}
            onChange={(e) => setTermForm((f) => ({ ...f, settlement: e.target.value }))}
            className="bg-black/40 border border-white/15 rounded-md px-2 py-1.5 text-xs text-white"
          >
            <option value="on_invoice">on_invoice</option>
            <option value="bill_back">bill_back</option>
          </select>
          <input
            value={termForm.recognitionLagMonths}
            onChange={(e) => setTermForm((f) => ({ ...f, recognitionLagMonths: e.target.value }))}
            placeholder={t("pol_lag")}
            inputMode="numeric"
            className="bg-black/40 border border-white/15 rounded-md px-2 py-1.5 text-xs text-white"
          />
          <input
            value={termForm.effectiveFrom}
            onChange={(e) => setTermForm((f) => ({ ...f, effectiveFrom: e.target.value }))}
            placeholder={t("pol_effective_from")}
            inputMode="numeric"
            className="bg-black/40 border border-white/15 rounded-md px-2 py-1.5 text-xs text-white"
          />
        </div>
        <textarea
          value={termForm.params}
          onChange={(e) => setTermForm((f) => ({ ...f, params: e.target.value }))}
          rows={3}
          spellCheck={false}
          placeholder='{"tiers":[{"minQty":500,"pct":0.03}]}'
          className="w-full bg-black/40 border border-white/15 rounded-md p-2 text-xs text-gray-200 font-mono"
        />
        <button
          type="button"
          onClick={() => void create("term")}
          disabled={busy}
          className="flex items-center gap-1 px-3 py-1.5 text-xs rounded-md bg-emerald-700/60 hover:bg-emerald-600/70 text-white disabled:opacity-40"
        >
          {busy ? <Loader2 size={12} className="animate-spin" /> : <Plus size={12} />}
          {t("pol_add_btn")}
        </button>
        {rows(terms, "term")}
      </section>
    </div>
  );
}
