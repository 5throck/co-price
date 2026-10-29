"use client";

import React, { useState, useTransition } from "react";
import { Database, Plus, Trash2, Loader2 } from "lucide-react";
import {
  upsertExchangeRateAction,
  deleteExchangeRateAction,
  upsertMasterConfigAction,
  deleteMasterConfigAction,
} from "@/app/actions/masterData";

interface RateRow {
  id: string;
  code: string;
  rate: number;
  benchmarkDate: string;
  updatedAt: string;
}

interface ConfigRow {
  id: string;
  key: string;
  value: string;
  updatedAt: string;
}

const inputCls =
  "bg-transparent border border-white/10 rounded-xl px-3 py-2 text-xs text-white font-bold placeholder:text-gray-700 focus:outline-none focus:border-blue-500/50 transition-all";
const btnCls =
  "inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-caption font-black uppercase tracking-widest transition-all disabled:opacity-50";

export default function MasterDataEditor({
  initialRates,
  initialConfigs,
}: {
  initialRates: RateRow[];
  initialConfigs: ConfigRow[];
}) {
  const [rates, setRates] = useState(initialRates);
  const [configs, setConfigs] = useState(initialConfigs);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  // Exchange rate form
  const [rateCode, setRateCode] = useState("USD");
  const [rateValue, setRateValue] = useState("1");
  const [rateDate, setRateDate] = useState(new Date().toISOString().slice(0, 10));

  // Master config form
  const [cfgKey, setCfgKey] = useState("");
  const [cfgValue, setCfgValue] = useState("{}");

  const saveRate = () => {
    setError(null);
    startTransition(async () => {
      try {
        await upsertExchangeRateAction({
          code: rateCode,
          rate: parseFloat(rateValue),
          benchmarkDate: rateDate,
        });
        const now = new Date().toISOString();
        setRates((prev) => {
          const next = prev.filter((r) => r.code !== rateCode.toUpperCase());
          return [
            ...next,
            { id: `local-${rateCode}`, code: rateCode.toUpperCase(), rate: parseFloat(rateValue), benchmarkDate: rateDate, updatedAt: now },
          ].sort((a, b) => a.code.localeCompare(b.code));
        });
      } catch (e) {
        setError(e instanceof Error ? e.message : "Failed to save exchange rate");
      }
    });
  };

  const removeRate = (code: string) => {
    setError(null);
    startTransition(async () => {
      try {
        await deleteExchangeRateAction(code);
        setRates((prev) => prev.filter((r) => r.code !== code));
      } catch (e) {
        setError(e instanceof Error ? e.message : "Failed to delete exchange rate");
      }
    });
  };

  const saveConfig = () => {
    setError(null);
    startTransition(async () => {
      try {
        await upsertMasterConfigAction({ key: cfgKey, value: cfgValue });
        const now = new Date().toISOString();
        setConfigs((prev) => {
          const next = prev.filter((c) => c.key !== cfgKey.trim());
          return [...next, { id: `local-${cfgKey}`, key: cfgKey.trim(), value: cfgValue, updatedAt: now }].sort((a, b) =>
            a.key.localeCompare(b.key),
          );
        });
        setCfgKey("");
        setCfgValue("{}");
      } catch (e) {
        setError(e instanceof Error ? e.message : "Failed to save config (value must be valid JSON)");
      }
    });
  };

  const removeConfig = (key: string) => {
    setError(null);
    startTransition(async () => {
      try {
        await deleteMasterConfigAction(key);
        setConfigs((prev) => prev.filter((c) => c.key !== key));
      } catch (e) {
        setError(e instanceof Error ? e.message : "Failed to delete config");
      }
    });
  };

  return (
    <div className="space-y-8">
      {error && <p className="text-xs font-bold text-red-400">{error}</p>}

      {/* Exchange Rates */}
      <section className="bg-white/5 border border-white/10 rounded-[2rem] p-8 backdrop-blur-xl">
        <div className="flex items-center gap-3 mb-6">
          <Database size={18} className="text-blue-400" />
          <h2 className="text-label font-black uppercase tracking-widest text-white">
            Exchange Rates (base: KRW)
          </h2>
        </div>

        <div className="flex flex-wrap items-end gap-3 mb-6">
          <label className="flex flex-col gap-1.5">
            <span className="text-caption font-black uppercase tracking-widest text-gray-600">Code</span>
            <input className={`${inputCls} w-24 uppercase`} value={rateCode} onChange={(e) => setRateCode(e.target.value)} maxLength={3} />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-caption font-black uppercase tracking-widest text-gray-600">Rate</span>
            <input className={`${inputCls} w-28`} value={rateValue} onChange={(e) => setRateValue(e.target.value)} />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-caption font-black uppercase tracking-widest text-gray-600">Benchmark date</span>
            <input type="date" className={`${inputCls} w-40`} value={rateDate} onChange={(e) => setRateDate(e.target.value)} />
          </label>
          <button onClick={saveRate} disabled={isPending} className={`${btnCls} bg-blue-600/20 border border-blue-500/40 text-blue-300 hover:bg-blue-600/30`}>
            {isPending ? <Loader2 size={12} className="animate-spin" /> : <Plus size={12} />} Save
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5 text-caption font-black uppercase tracking-widest text-gray-600">
                <th className="py-3 pr-6">Code</th>
                <th className="py-3 pr-6">Rate</th>
                <th className="py-3 pr-6">Benchmark</th>
                <th className="py-3 pr-6">Updated</th>
                <th className="py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {rates.map((r) => (
                <tr key={r.code}>
                  <td className="py-3 pr-6 text-xs font-black text-white">{r.code}</td>
                  <td className="py-3 pr-6 text-xs text-gray-300 tabular-nums">{r.rate}</td>
                  <td className="py-3 pr-6 text-xs text-gray-500">{new Date(r.benchmarkDate).toLocaleDateString()}</td>
                  <td className="py-3 pr-6 text-xs text-gray-500">{new Date(r.updatedAt).toLocaleDateString()}</td>
                  <td className="py-3 text-right">
                    <button
                      onClick={() => removeRate(r.code)}
                      disabled={isPending}
                      className="p-2 text-gray-600 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
                    >
                      <Trash2 size={13} />
                    </button>
                  </td>
                </tr>
              ))}
              {rates.length === 0 && (
                <tr><td colSpan={5} className="py-6 text-center text-label font-black uppercase tracking-widest text-gray-700">No exchange rates configured</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Industry / Master Config */}
      <section className="bg-white/5 border border-white/10 rounded-[2rem] p-8 backdrop-blur-xl">
        <div className="flex items-center gap-3 mb-6">
          <Database size={18} className="text-purple-400" />
          <h2 className="text-label font-black uppercase tracking-widest text-white">
            Industry Defaults & Master Config (JSON)
          </h2>
        </div>
        <p className="text-label text-gray-500 mb-6 leading-relaxed">
          Key convention: <code className="text-blue-300">industry.&lt;sector&gt;.&lt;field&gt;</code> (e.g.
          <code className="text-blue-300"> industry.fashion.targetMultiplier = 7.0</code>). Users&rsquo; projects
          consume these as defaults; changing them does not alter already-saved simulations.
        </p>

        <div className="flex flex-wrap items-end gap-3 mb-6">
          <label className="flex flex-col gap-1.5">
            <span className="text-caption font-black uppercase tracking-widest text-gray-600">Key</span>
            <input className={`${inputCls} w-72`} value={cfgKey} onChange={(e) => setCfgKey(e.target.value)} placeholder="industry.fashion.targetMultiplier" />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-caption font-black uppercase tracking-widest text-gray-600">Value (JSON)</span>
            <input className={`${inputCls} w-48`} value={cfgValue} onChange={(e) => setCfgValue(e.target.value)} />
          </label>
          <button onClick={saveConfig} disabled={isPending || !cfgKey.trim()} className={`${btnCls} bg-purple-600/20 border border-purple-500/40 text-purple-300 hover:bg-purple-600/30`}>
            {isPending ? <Loader2 size={12} className="animate-spin" /> : <Plus size={12} />} Save
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5 text-caption font-black uppercase tracking-widest text-gray-600">
                <th className="py-3 pr-6">Key</th>
                <th className="py-3 pr-6">Value</th>
                <th className="py-3 pr-6">Updated</th>
                <th className="py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {configs.map((c) => (
                <tr key={c.key}>
                  <td className="py-3 pr-6 text-xs font-black text-white">{c.key}</td>
                  <td className="py-3 pr-6 text-xs text-gray-300 font-mono max-w-xs truncate">{c.value}</td>
                  <td className="py-3 pr-6 text-xs text-gray-500">{new Date(c.updatedAt).toLocaleDateString()}</td>
                  <td className="py-3 text-right">
                    <button
                      onClick={() => removeConfig(c.key)}
                      disabled={isPending}
                      className="p-2 text-gray-600 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
                    >
                      <Trash2 size={13} />
                    </button>
                  </td>
                </tr>
              ))}
              {configs.length === 0 && (
                <tr><td colSpan={4} className="py-6 text-center text-label font-black uppercase tracking-widest text-gray-700">No master config entries</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
