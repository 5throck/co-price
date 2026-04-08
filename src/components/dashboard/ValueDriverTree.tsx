"use client";
import React, { useState, useMemo, useRef, useEffect } from "react";
import { SimulationState, MonthlyData, VDTDriver } from "@/lib/types";
import { formatCurrencyShort } from "@/lib/i18n/currency";
import { GitFork, Maximize2, Minimize2, Plus, Minus, X, Divide, FileSpreadsheet, ChevronRight } from "lucide-react";

interface Props {
  state: SimulationState;
  results: MonthlyData[];
  drivers: VDTDriver[];
  onExportClick?: () => void;
}

// ── Color scheme by node type ──────────────────────────────────────────────
const NODE_STYLES = {
  profit:  { border: 'border-violet-500/35', header: 'bg-violet-900/25', label: 'text-violet-300' },
  revenue: { border: 'border-sky-500/30',    header: 'bg-sky-900/20',    label: 'text-sky-300'    },
  cost:    { border: 'border-amber-500/30',  header: 'bg-amber-900/20',  label: 'text-amber-300'  },
};

const IMPACT_BADGE = {
  high:   'bg-red-500/20 text-red-400 border-red-500/30',
  medium: 'bg-yellow-500/15 text-yellow-500 border-yellow-500/25',
  low:    'bg-gray-500/15 text-gray-500 border-gray-500/20',
};

const OP_BADGE = {
  '+': { icon: <Plus size={8} strokeWidth={3} />, cls: 'bg-sky-500/20 text-sky-400 border-sky-500/30' },
  '-': { icon: <Minus size={8} strokeWidth={3} />, cls: 'bg-amber-500/20 text-amber-400 border-amber-500/30' },
  'x': { icon: <X size={8} strokeWidth={3} />, cls: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
  '/': { icon: <Divide size={8} strokeWidth={3} />, cls: 'bg-gray-500/20 text-gray-400 border-gray-500/20' },
};

// ── KPI Summary bar ────────────────────────────────────────────────────────
function KPICard({
  label, v1, v2, fmt, fmtDelta, color, single
}: {
  label: string;
  v1: number; v2?: number;
  fmt: (v: number) => string;
  fmtDelta?: (d: number) => string;
  color: 'violet' | 'sky' | 'emerald' | 'amber';
  single?: boolean;
}) {
  const colors = {
    violet: { border: 'border-violet-500/20 bg-violet-500/5', text: 'text-violet-300' },
    sky:    { border: 'border-sky-500/20 bg-sky-500/5',       text: 'text-sky-300'    },
    emerald:{ border: 'border-emerald-500/20 bg-emerald-500/5',text: 'text-emerald-300'},
    amber:  { border: 'border-amber-500/20 bg-amber-500/5',   text: 'text-amber-300'  },
  };
  const c = colors[color];
  const delta = v2 !== undefined ? v2 - v1 : 0;
  const isGood = delta >= 0;

  return (
    <div className={`rounded-lg border px-3 py-2 ${c.border}`}>
      <p className="text-[8px] font-black uppercase tracking-widest text-gray-600 mb-1 truncate">{label}</p>
      {single ? (
        <p className={`text-sm font-black ${c.text}`}>{fmt(v1)}</p>
      ) : (
        <div className="flex items-end justify-between gap-1">
          <div>
            <p className="text-[8px] text-gray-700">Y1 {fmt(v1)}</p>
            <p className={`text-sm font-black leading-tight ${c.text}`}>{v2 !== undefined ? fmt(v2) : '—'}</p>
          </div>
          {v2 !== undefined && fmtDelta && (
            <span className={`text-[8px] font-black px-1 py-0.5 rounded border shrink-0 mb-0.5 ${isGood ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25' : 'bg-red-500/15 text-red-400 border-red-500/25'}`}>
              {fmtDelta(delta)}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────
export default function ValueDriverTree({ state, results, drivers, onExportClick }: Props) {
  const { currency, locale } = state;
  const [expandAll, setExpandAll] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to vertically center the tree on mount
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const mid = (el.scrollHeight - el.clientHeight) / 2;
    el.scrollTop = mid;
  }, [drivers]);

  const kpis = useMemo(() => {
    if (!results.length) return null;
    const maxYear = Math.max(...results.map(r => r.year));
    const y1 = results.filter(r => r.year === 1);
    const yN = results.filter(r => r.year === maxYear);
    const sum = (arr: MonthlyData[], k: keyof MonthlyData) =>
      arr.reduce((a, m) => a + (((m[k] as number)) || 0), 0);

    const revY1 = sum(y1, 'revenue'), revYN = sum(yN, 'revenue');
    const opY1  = sum(y1, 'operatingProfit'), opYN = sum(yN, 'operatingProfit');
    const gmY1  = sum(y1, 'grossProfit'), gmYN = sum(yN, 'grossProfit');
    const vcY1  = sum(y1, 'cogsMaterialVariable') + sum(y1, 'sgaVariable') + sum(y1, 'sgaChannelCommission');
    const vcYN  = sum(yN, 'cogsMaterialVariable') + sum(yN, 'sgaVariable') + sum(yN, 'sgaChannelCommission');
    const cmY1  = revY1 - vcY1;
    const cmYN  = revYN - vcYN;
    const revCagr = maxYear > 1 && revY1 > 0 ? Math.pow(revYN / revY1, 1 / (maxYear - 1)) - 1 : 0;
    return {
      maxYear,
      opY1, opYN,
      opMarginY1: revY1 > 0 ? opY1 / revY1 : 0,
      opMarginYN: revYN > 0 ? opYN / revYN : 0,
      gmPctY1: revY1 > 0 ? gmY1 / revY1 : 0,
      gmPctYN: revYN > 0 ? gmYN / revYN : 0,
      cmRatioY1: revY1 > 0 ? cmY1 / revY1 : 0,
      cmRatioYN: revYN > 0 ? cmYN / revYN : 0,
      revCagr,
    };
  }, [results]);

  if (results.length === 0 || drivers.length === 0) {
    return (
      <div className="p-6 flex flex-col items-center justify-center min-h-96 opacity-30 text-center">
        <GitFork size={48} strokeWidth={1} className="text-gray-600 mb-4" />
        <p className="font-black uppercase tracking-widest text-gray-400">No Intelligence Data Available</p>
        <p className="text-[10px] text-gray-600 mt-2">Run the simulation to generate the Value Drivers Tree</p>
      </div>
    );
  }

  const pctAbs = (v: number) => `${(v * 100).toFixed(1)}%`;
  const ppDelta = (d: number) => `${d >= 0 ? '+' : ''}${(d * 100).toFixed(1)}pp`;
  const shortFmt = (v: number) => formatCurrencyShort(v, currency, locale);

  return (
    <div className="p-6 flex flex-col overflow-hidden" style={{ height: 'calc(100vh - 3.5rem)' }}>
      {/* ── Header ── */}
      <div className="flex items-center justify-between shrink-0 mb-3">
        <div>
          <h1 className="text-lg font-black text-white uppercase tracking-tight text-gradient leading-none">
            Value Drivers Tree
          </h1>
          <p className="text-[9px] text-gray-600 uppercase tracking-widest mt-0.5">
            Y1 Baseline → Y{kpis?.maxYear ?? 5} Target · Sensitivity Analysis
          </p>
        </div>
        <div className="flex items-center gap-2">
          {/* Legend */}
          <div className="flex items-center gap-3 px-3 py-1.5 rounded-lg bg-white/3 border border-white/8">
            <span className="text-[8px] font-black uppercase text-gray-600">Legend</span>
            {[['violet','Profit'],['sky','Revenue'],['amber','Cost']].map(([c,l]) => (
              <div key={c} className="flex items-center gap-1">
                <div className={`w-2 h-2 rounded-sm bg-${c}-500/30 border border-${c}-500/50`} />
                <span className="text-[8px] text-gray-500">{l}</span>
              </div>
            ))}
          </div>
          <button
            onClick={() => setExpandAll(v => !v)}
            className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[9px] font-black uppercase text-white hover:bg-white/10 transition-all flex items-center gap-1.5"
          >
            {expandAll ? <Minimize2 size={11} /> : <Maximize2 size={11} />}
            {expandAll ? 'Collapse' : 'Expand'}
          </button>
          {onExportClick && (
            <button
              onClick={onExportClick}
              className="px-3 py-1.5 rounded-lg bg-emerald-500/12 border border-emerald-500/25 text-[9px] font-black uppercase text-emerald-400 hover:bg-emerald-500/22 active:scale-95 transition-all flex items-center gap-1.5"
            >
              <FileSpreadsheet size={11} />
              Excel
            </button>
          )}
        </div>
      </div>

      {/* ── KPI Summary Bar ── */}
      {kpis && (
        <div className="shrink-0 grid grid-cols-5 gap-2 mb-3">
          <KPICard
            label="Operating Profit"
            v1={kpis.opY1} v2={kpis.opYN}
            fmt={shortFmt}
            fmtDelta={d => `${d >= 0 ? '▲' : '▼'} ${shortFmt(Math.abs(d))}`}
            color="violet"
          />
          <KPICard
            label="OP Margin"
            v1={kpis.opMarginY1} v2={kpis.opMarginYN}
            fmt={pctAbs} fmtDelta={ppDelta}
            color="violet"
          />
          <KPICard
            label="Gross Margin %"
            v1={kpis.gmPctY1} v2={kpis.gmPctYN}
            fmt={pctAbs} fmtDelta={ppDelta}
            color="sky"
          />
          <KPICard
            label="CM Ratio"
            v1={kpis.cmRatioY1} v2={kpis.cmRatioYN}
            fmt={pctAbs} fmtDelta={ppDelta}
            color="sky"
          />
          <KPICard
            label={`Rev CAGR (Y1→Y${kpis.maxYear})`}
            v1={kpis.revCagr}
            fmt={pctAbs}
            color="emerald"
            single
          />
        </div>
      )}

      {/* ── Tree ── */}
      <div ref={scrollRef} className="flex-1 overflow-auto custom-scrollbar p-6 bg-black/40 rounded-2xl border border-white/5 shadow-inner">
        <div className="w-max min-h-max">
          {drivers.map(root => (
            <TreeNode
              key={root.key}
              node={root}
              currency={currency}
              locale={locale}
              globalExpand={expandAll}
              depth={0}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Recursive Node ─────────────────────────────────────────────────────────
function TreeNode({
  node, currency, locale, globalExpand, depth,
}: {
  node: VDTDriver;
  currency: SimulationState['currency'];
  locale: SimulationState['locale'];
  globalExpand: boolean;
  depth: number;
}) {
  const [open, setOpen] = useState(true);
  React.useEffect(() => { setOpen(globalExpand); }, [globalExpand]);

  const hasChildren = (node.children?.length ?? 0) > 0;
  const style = NODE_STYLES[node.nodeType ?? 'revenue'];

  const fmt = (v: number, unit: string) => {
    if (unit === 'units') {
      if (v >= 10000) return `${(v / 10000).toFixed(1)}만`;
      return v.toLocaleString();
    }
    if (v >= 100_000_000 && currency?.code === 'KRW') return `₩${(v / 100_000_000).toFixed(1)}억`;
    return formatCurrencyShort(v, currency, locale);
  };

  const deltaInfo = (curr: number, tgt?: number) => {
    if (tgt === undefined || curr === 0) return null;
    const pct = ((tgt - curr) / Math.abs(curr)) * 100;
    const favorable = node.nodeType === 'cost' ? tgt < curr : tgt > curr;
    return { pct, favorable };
  };

  const delta = deltaInfo(node.currentValue, node.targetValue);
  const isLeaf = !hasChildren;
  const opInfo = node.operator ? OP_BADGE[node.operator] : null;

  return (
    <div className="flex items-center">
      {/* ── Node Card ── */}
      <div
        className={`relative z-10 w-52 rounded-xl border overflow-hidden flex flex-col shadow-2xl transition-all duration-200 hover:scale-[1.02] ${style.border} ${hasChildren ? 'cursor-pointer' : ''}`}
        onClick={() => hasChildren && setOpen(v => !v)}
      >
        {/* Header */}
        <div className={`px-3.5 py-2 border-b border-white/5 flex items-center justify-between gap-2 ${style.header}`}>
          <div className="flex items-center gap-1.5 min-w-0">
            {opInfo && (
              <span className={`shrink-0 w-4 h-4 rounded-full border flex items-center justify-center ${opInfo.cls}`}>
                {opInfo.icon}
              </span>
            )}
            <p className={`text-[9px] font-black uppercase tracking-widest truncate ${style.label}`}>
              {node.label}
            </p>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            {node.sensitivityPct > 0 && (
              <span className={`text-[7px] font-black px-1 py-0.5 rounded border ${IMPACT_BADGE[node.impactLevel]}`}>
                {node.impactLevel.toUpperCase()}
              </span>
            )}
            {hasChildren && (
              <span className="text-gray-600">
                {open ? <Minimize2 size={9} /> : <Maximize2 size={9} />}
              </span>
            )}
          </div>
        </div>

        {/* Values */}
        <div className="bg-[#0e0e12] flex flex-col">
          {/* Y1 Baseline */}
          <div className="px-3.5 py-1.5 flex items-center justify-between border-b border-white/4">
            <span className="text-[8px] font-black uppercase tracking-widest text-gray-700">Y1</span>
            <span className="text-[11px] font-black text-gray-500">
              {fmt(node.currentValue, node.unit)}
            </span>
          </div>
          {/* YN Target */}
          <div className="px-3.5 py-1.5 flex items-center justify-between bg-[#f8f9fa]">
            <span className="text-[8px] font-black uppercase tracking-widest text-gray-400">TGT</span>
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-black text-black">
                {fmt(node.targetValue ?? 0, node.unit)}
              </span>
              {delta && (
                <span className={`text-[7px] font-black px-1 py-0.5 rounded ${delta.favorable ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                  {delta.favorable ? '▲' : '▼'}{Math.abs(delta.pct).toFixed(0)}%
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Sensitivity footer (leaves only) */}
        {isLeaf && node.sensitivityDeltaOP !== 0 && (
          <div className="px-3.5 py-1.5 bg-[#0a0a0e] border-t border-white/4 flex items-center justify-between">
            <span className="text-[7px] font-black uppercase tracking-wider text-gray-700">Sens 1%</span>
            <span className="text-[8px] font-black text-gray-500">
              {node.sensitivityDeltaOP >= 0 ? '+' : ''}
              {formatCurrencyShort(Math.abs(node.sensitivityDeltaOP), { code: 'KRW', symbol: '₩', locale: 'ko-KR' } as SimulationState['currency'], null as unknown as SimulationState['locale'])}
              &nbsp;OP
            </span>
          </div>
        )}
      </div>

      {/* ── Children ── */}
      {hasChildren && open && (
        <div className="flex items-center">
          {/* Horizontal connector from parent */}
          <div className="w-8 h-[2px] bg-white/8" />

          {/* Vertical stack of children */}
          <div className="flex flex-col relative">
            {/* Vertical line behind children */}
            <div
              className="absolute left-0 top-8 bottom-8 w-[2px] bg-white/8"
              style={{ display: node.children!.length > 1 ? 'block' : 'none' }}
            />
            {node.children!.map(child => (
              <div key={child.key} className="flex items-center py-3 relative">
                {/* Horizontal connector to child */}
                <div className="w-8 h-[2px] bg-white/8" />
                <TreeNode
                  node={child}
                  currency={currency}
                  locale={locale}
                  globalExpand={globalExpand}
                  depth={depth + 1}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
