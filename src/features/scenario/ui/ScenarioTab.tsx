"use client";

/**
 * Scenario Tab (Phase 3-C) — snapshot list, freeze current state, and the
 * margin/revenue/volume tri-view comparison between two snapshots.
 */
import React, { useCallback, useEffect, useState } from "react";
import { GitCompare, Loader2, Plus, Trash2 } from "lucide-react";
import { useI18n } from "@/lib/i18n/I18nContext";
import {
  compareSnapshotsAction,
  createSnapshotAction,
  deleteSnapshotAction,
  listSnapshotsAction,
  type ComparisonResult,
} from "@/app/actions/snapshots";

interface SnapshotMeta {
  id: string;
  label: string;
  note: string | null;
  createdAt: string;
}

interface ScenarioTabProps {
  projectId?: string;
}

export default function ScenarioTab({ projectId }: ScenarioTabProps) {
  const { t } = useI18n();
  const [snaps, setSnaps] = useState<SnapshotMeta[]>([]);
  const [label, setLabel] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [result, setResult] = useState<ComparisonResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!projectId) return;
    try {
      setSnaps(await listSnapshotsAction(projectId));
    } catch {
      setError(t("snap_error"));
    }
  }, [projectId, t]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const create = useCallback(async () => {
    if (!projectId || !label.trim() || busy) return;
    setBusy(true);
    setError(null);
    try {
      await createSnapshotAction(projectId, label.trim());
      setLabel("");
      await refresh();
    } catch (e) {
      const msg = (e as Error).message;
      setError(msg === "NO_STATE_SAVED" ? t("snap_need_save") : t("snap_error"));
    } finally {
      setBusy(false);
    }
  }, [projectId, label, busy, refresh, t]);

  const remove = useCallback(
    async (id: string) => {
      setBusy(true);
      try {
        await deleteSnapshotAction(id);
        setSelected((prev) => prev.filter((s) => s !== id));
        await refresh();
        setResult(null);
      } catch {
        setError(t("snap_error"));
      } finally {
        setBusy(false);
      }
    },
    [refresh, t],
  );

  const toggleSelect = (id: string) => {
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((s) => s !== id);
      if (prev.length >= 2) return [prev[1], id];
      return [...prev, id];
    });
  };

  const compare = useCallback(async () => {
    if (selected.length !== 2 || busy) return;
    setBusy(true);
    setError(null);
    try {
      setResult(await compareSnapshotsAction(selected[0], selected[1]));
    } catch {
      setError(t("snap_error"));
    } finally {
      setBusy(false);
    }
  }, [selected, busy, t]);

  if (!projectId || projectId.startsWith("p_init") || projectId.startsWith("acme")) {
    return <p className="p-6 text-sm text-gray-400">{t("snap_requires_project")}</p>;
  }

  const labelOf = (id: string) => snaps.find((s) => s.id === id)?.label ?? id;

  return (
    <div className="p-6 space-y-6 max-w-5xl">
      <h2 className="text-lg font-semibold text-white">{t("snap_title")}</h2>

      {/* Freeze current */}
      <div className="flex gap-2 items-center">
        <input
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder={t("snap_label_placeholder")}
          maxLength={80}
          className="flex-1 max-w-sm bg-black/40 border border-white/15 rounded-md px-3 py-2 text-sm text-white"
        />
        <button
          type="button"
          onClick={() => void create()}
          disabled={busy || !label.trim()}
          className="flex items-center gap-1 px-3 py-2 text-sm rounded-md bg-blue-600/70 hover:bg-blue-600 text-white disabled:opacity-40"
        >
          {busy ? <Loader2 size={14} className="animate-spin" /> : <Plus size={14} />}
          {t("snap_freeze_btn")}
        </button>
      </div>
      {error && <p className="text-xs text-red-400">{error}</p>}

      {/* List + selection */}
      <div className="border border-white/10 rounded-lg divide-y divide-white/5 overflow-hidden">
        {snaps.length === 0 && <p className="p-4 text-sm text-gray-500">{t("snap_empty")}</p>}
        {snaps.map((s) => {
          const idx = selected.indexOf(s.id);
          return (
            <div key={s.id} className="flex items-center gap-3 px-4 py-2.5 bg-white/[0.02]">
              <button
                type="button"
                onClick={() => toggleSelect(s.id)}
                className={`w-5 h-5 rounded border text-[10px] flex items-center justify-center ${
                  idx >= 0 ? "bg-blue-600 border-blue-500 text-white" : "border-white/25 text-transparent"
                }`}
                aria-label={`${t("snap_select")} ${idx >= 0 ? idx + 1 : ""}`}
              >
                {idx >= 0 ? idx + 1 : ""}
              </button>
              <span className="text-sm text-white">{s.label}</span>
              <span className="text-xs text-gray-500">
                {new Date(s.createdAt).toLocaleString()}
              </span>
              <button
                type="button"
                onClick={() => void remove(s.id)}
                className="ml-auto text-gray-500 hover:text-red-400"
                aria-label="delete"
              >
                <Trash2 size={14} />
              </button>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => void compare()}
        disabled={selected.length !== 2 || busy}
        className="flex items-center gap-2 px-4 py-2 text-sm rounded-md bg-emerald-700/60 hover:bg-emerald-600/70 text-white disabled:opacity-40"
      >
        <GitCompare size={14} />
        {t("snap_compare_btn")}
      </button>

      {/* Tri-view table */}
      {result && (
        <div className="overflow-x-auto border border-white/10 rounded-lg">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-white/[0.04] text-gray-400">
                <th className="px-3 py-2 text-left font-medium">{t("view_year")}</th>
                <th className="px-3 py-2 text-right font-medium">
                  {t("snap_col_revenue")} · {result.labelA}
                </th>
                <th className="px-3 py-2 text-right font-medium">
                  {t("snap_col_revenue")} · {result.labelB}
                </th>
                <th className="px-3 py-2 text-right font-medium">Δ%</th>
                <th className="px-3 py-2 text-right font-medium">
                  {t("snap_col_opmargin")} A / B
                </th>
                <th className="px-3 py-2 text-right font-medium">
                  {t("snap_col_qty")} A / B
                </th>
              </tr>
            </thead>
            <tbody>
              {result.years.map((y) => {
                const fmt = (v: number) =>
                  v.toLocaleString(undefined, { maximumFractionDigits: 0 });
                return (
                  <tr key={y.year} className="border-t border-white/5">
                    <td className="px-3 py-2 text-white">Y{y.year}</td>
                    <td className="px-3 py-2 text-right text-gray-200">{fmt(y.a.revenue)}</td>
                    <td className="px-3 py-2 text-right text-gray-200">{fmt(y.b.revenue)}</td>
                    <td
                      className={`px-3 py-2 text-right ${
                        y.deltaRevenuePct === null
                          ? "text-gray-500"
                          : y.deltaRevenuePct >= 0
                            ? "text-emerald-400"
                            : "text-red-400"
                      }`}
                    >
                      {y.deltaRevenuePct === null ? "—" : `${y.deltaRevenuePct.toFixed(1)}%`}
                    </td>
                    <td className="px-3 py-2 text-right text-gray-300">
                      {y.a.opMarginPct.toFixed(1)}% / {y.b.opMarginPct.toFixed(1)}%
                    </td>
                    <td className="px-3 py-2 text-right text-gray-300">
                      {fmt(y.a.qty)} / {fmt(y.b.qty)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
