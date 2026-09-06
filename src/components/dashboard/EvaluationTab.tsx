"use client";

import React, { useEffect, useMemo, useState, useTransition } from "react";
import { Activity, AlertTriangle, BarChart3, CheckCircle2, Loader2, Scale, TrendingDown } from "lucide-react";
import { listSnapshotsAction } from "@/app/actions/snapshots";
import { evaluatePromotionAction, type PromotionInput } from "@/app/actions/evaluation";
import type { PromotionEvaluation, PromoOutcome } from "@/lib/engine/promotion-analytics";
import { sensitivityTornado, type TornadoRow } from "@/lib/engine/sensitivity";
import type { SimulationState } from "@/lib/types";

const OUTCOME_STYLE: Record<PromoOutcome, { label: string; cls: string }> = {
  true_incremental: { label: "True Incremental", cls: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30" },
  post_dip: { label: "Post-Promotion Dip", cls: "text-amber-400 bg-amber-500/10 border-amber-500/30" },
  forward_buying_suspected: { label: "Forward Buying Suspected", cls: "text-red-400 bg-red-500/10 border-red-500/30" },
  insufficient_data: { label: "Insufficient Data", cls: "text-gray-400 bg-white/5 border-white/15" },
};

const fmt = (n: number | null, pct = false) =>
  n === null
    ? "—"
    : pct
      ? `${n.toFixed(1)}%`
      : n.toLocaleString(undefined, { maximumFractionDigits: 0 });

function Card({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-white/8 bg-white/[0.03] backdrop-blur-sm overflow-hidden">
      <header className="flex items-center gap-2.5 px-6 py-4 border-b border-white/5">
        <span className="text-primary">{icon}</span>
        <h3 className="text-xs font-black uppercase tracking-[0.25em] text-white/80">{title}</h3>
      </header>
      <div className="p-6">{children}</div>
    </section>
  );
}

const inputCls =
  "w-full rounded-xl bg-black/40 border border-white/10 px-3 py-2 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-primary/60 transition-colors";

export default function EvaluationTab({
  projectId,
  state,
}: {
  projectId?: string;
  state: SimulationState;
}) {
  // ── Stage 8: Promotion ROI (snapshot-based) ─────────────────────────
  const [snaps, setSnaps] = useState<{ id: string; label: string }[]>([]);
  const [baselineId, setBaselineId] = useState("");
  const [promoId, setPromoId] = useState("");
  const [windowMonths, setWindowMonths] = useState("4,5");
  const [contributionRate, setContributionRate] = useState("0.35");
  const [spendTotal, setSpendTotal] = useState("0");
  const [evalResult, setEvalResult] = useState<PromotionEvaluation | null>(null);
  const [evalError, setEvalError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    if (!projectId || projectId.startsWith("p_init") || projectId.startsWith("acme") || projectId === "kbeauty") return;
    listSnapshotsAction(projectId)
      .then((rows) => {
        setSnaps(rows.map((r) => ({ id: r.id, label: r.label })));
        if (rows.length >= 2) {
          setBaselineId((v) => v || rows[1].id);
          setPromoId((v) => v || rows[0].id);
        }
      })
      .catch(() => setSnaps([]));
  }, [projectId]);

  const runEvaluation = () => {
    setEvalError(null);
    setEvalResult(null);
    if (!baselineId || !promoId) {
      setEvalError("Select both a baseline snapshot and a promotion snapshot (create them in the Scenario tab).");
      return;
    }
    const months = windowMonths
      .split(/[,\s]+/)
      .map((s) => parseInt(s, 10))
      .filter((n) => Number.isFinite(n) && n >= 1 && n <= 60);
    const input: PromotionInput = {
      windowMonths: months,
      contributionRate: parseFloat(contributionRate) || 0.35,
      spendByMonth: months.length ? { [Math.min(...months)]: parseFloat(spendTotal) || 0 } : {},
    };
    startTransition(async () => {
      try {
        setEvalResult(await evaluatePromotionAction(baselineId, promoId, input));
      } catch (e) {
        setEvalError(e instanceof Error ? e.message : "Evaluation failed");
      }
    });
  };

  // ── Cost-shock tornado (pure client-side from current state) ────────
  const [shockPct, setShockPct] = useState("15");
  const tornadoRows: TornadoRow[] = useMemo(() => {
    const pct = parseFloat(shockPct);
    if (!Number.isFinite(pct) || pct === 0) return [];
    const products = state.products.map((p) => {
      const variableUnit = p.variableBOM.reduce((s, b) => s + (b.unitCost || 0), 0);
      const fixedUnit = p.fixedBOM.reduce(
        (s, b) => s + (b.totalProductionCapacity > 0 ? b.investmentAmount / b.totalProductionCapacity : 0),
        0,
      );
      const enabled = (state.config.channels || []).filter((c) => c.enabled);
      const blendedSupply = enabled.length
        ? enabled.reduce((s, c) => s + c.supplyRate * c.mixRatio, 0)
        : 1;
      return {
        productName: p.name,
        unitCost: variableUnit + fixedUnit,
        supplyPrice: p.msrp * blendedSupply,
        qtyY1: p.yearlyTargetQty,
      };
    });
    return sensitivityTornado(products, pct / 100);
  }, [shockPct, state]);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-black text-white tracking-tight">Evaluation</h1>
        <p className="text-sm text-gray-500 mt-1">
          Stage 8 of the Commercial Operating Cycle — promotion netROI, outcome classification, and cost-shock sensitivity.
        </p>
      </div>

      <Card title="Promotion ROI — Snapshot Evaluation (netROI 8w)" icon={<Activity size={16} />}>
        {!projectId || projectId.startsWith("p_init") || projectId === "kbeauty" || projectId.startsWith("acme") ? (
          <p className="text-sm text-gray-500">
            Save this project and create two scenario snapshots (baseline vs. promotion) in the Scenario tab to run evaluation.
          </p>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Baseline snapshot (no promotion)</span>
                <select className={inputCls} value={baselineId} onChange={(e) => setBaselineId(e.target.value)}>
                  <option value="">— select —</option>
                  {snaps.map((s) => (
                    <option key={s.id} value={s.id}>{s.label}</option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Promotion snapshot</span>
                <select className={inputCls} value={promoId} onChange={(e) => setPromoId(e.target.value)}>
                  <option value="">— select —</option>
                  {snaps.map((s) => (
                    <option key={s.id} value={s.id}>{s.label}</option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Promotion window (global months 1–60, comma separated)</span>
                <input className={inputCls} value={windowMonths} onChange={(e) => setWindowMonths(e.target.value)} placeholder="4,5" />
              </label>
              <div className="grid grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Contribution rate (0–1)</span>
                  <input className={inputCls} value={contributionRate} onChange={(e) => setContributionRate(e.target.value)} />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Trade spend (total)</span>
                  <input className={inputCls} value={spendTotal} onChange={(e) => setSpendTotal(e.target.value)} />
                </label>
              </div>
            </div>
            <div>
              <button
                onClick={runEvaluation}
                disabled={pending}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest text-white bg-primary hover:bg-primary/85 disabled:opacity-50 transition-all"
              >
                {pending ? <Loader2 size={14} className="animate-spin" /> : <BarChart3 size={14} />}
                Evaluate
              </button>
            </div>

            {evalError && (
              <p className="flex items-center gap-2 text-sm text-red-400">
                <AlertTriangle size={14} /> {evalError}
              </p>
            )}

            {evalResult && (
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${OUTCOME_STYLE[evalResult.classification].cls}`}>
                    {OUTCOME_STYLE[evalResult.classification].label}
                  </span>
                  {evalResult.findings.map((f) => (
                    <span key={f.code} className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${f.severity === "warn" ? "text-amber-400 bg-amber-500/10 border-amber-500/30" : "text-gray-400 bg-white/5 border-white/15"}`}>
                      {f.code}
                    </span>
                  ))}
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: "Incremental Revenue", value: fmt(evalResult.window.incrementalRevenue), accent: "text-white" },
                    { label: "Lift", value: fmt(evalResult.window.liftPct, true), accent: "text-blue-400" },
                    { label: "Gross ROI", value: fmt(evalResult.grossROI), accent: "text-emerald-400" },
                    { label: "Net ROI (8w)", value: fmt(evalResult.netROI), accent: "text-emerald-400" },
                    { label: "ROMI", value: fmt(evalResult.romi), accent: "text-purple-400" },
                    { label: "Net Incremental Revenue", value: fmt(evalResult.netIncrementalRevenue), accent: "text-white" },
                    { label: "Post-Dip Deficit", value: fmt(evalResult.post?.deficit ?? null), accent: "text-amber-400" },
                    { label: "Trade Spend", value: fmt(evalResult.spendTotal), accent: "text-gray-300" },
                  ].map((m) => (
                    <div key={m.label} className="rounded-xl border border-white/8 bg-black/30 px-4 py-3">
                      <p className="text-[9px] font-black uppercase tracking-widest text-gray-500">{m.label}</p>
                      <p className={`text-lg font-black mt-1 ${m.accent}`}>{m.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </Card>

      <Card title="Cost-Shock Sensitivity — Tornado (§12)" icon={<TrendingDown size={16} />}>
        <div className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 max-w-xs">
            <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Uniform raw-material shock (%)</span>
            <input className={inputCls} value={shockPct} onChange={(e) => setShockPct(e.target.value)} />
          </label>
          {tornadoRows.length === 0 ? (
            <p className="text-sm text-gray-500">Enter a non-zero shock percentage and define products with BOM data to see the tornado ranking.</p>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-white/8">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-[9px] font-black uppercase tracking-widest text-gray-500 border-b border-white/8">
                    <th className="px-4 py-3">Product</th>
                    <th className="px-4 py-3 text-right">Base Unit Cost</th>
                    <th className="px-4 py-3 text-right">Shocked Unit Cost</th>
                    <th className="px-4 py-3 text-right">Y1 Profit Impact</th>
                  </tr>
                </thead>
                <tbody>
                  {tornadoRows.map((r) => (
                    <tr key={r.productName} className="border-b border-white/5 last:border-0">
                      <td className="px-4 py-3 font-bold text-white flex items-center gap-2">
                        <Scale size={13} className="text-primary" /> {r.productName}
                      </td>
                      <td className="px-4 py-3 text-right text-gray-400">{fmt(r.baseUnitCost)}</td>
                      <td className="px-4 py-3 text-right text-gray-400">{fmt(r.shockedUnitCost)}</td>
                      <td className={`px-4 py-3 text-right font-black ${r.deltaProfit < 0 ? "text-red-400" : "text-emerald-400"}`}>
                        {fmt(r.deltaProfit)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </Card>

      <p className="flex items-center gap-2 text-[10px] text-gray-600 uppercase tracking-widest">
        <CheckCircle2 size={12} className="text-emerald-500" />
        Stage-8 output feeds stages 0–2 of the next Commercial Operating Cycle
      </p>
    </div>
  );
}
