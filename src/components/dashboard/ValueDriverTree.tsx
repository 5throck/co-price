"use client";
import React, { useState } from "react";
import { SimulationState, MonthlyData, VDTDriver } from "@/lib/types";
import { formatCurrencyShort, formatNumber } from "@/lib/i18n/currency";
import { GitFork, Maximize2, Minimize2, Plus, Minus, X, Divide } from "lucide-react";

interface Props {
  state: SimulationState;
  results: MonthlyData[];
  drivers: VDTDriver[];
}

export default function ValueDriverTree({ state, results, drivers }: Props) {
  const { currency, locale } = state;
  const [expandAll, setExpandAll] = useState(true);

  if (results.length === 0 || drivers.length === 0) {
    return (
      <div className="p-6 flex flex-col items-center justify-center min-h-96 opacity-30 text-center">
        <GitFork size={48} strokeWidth={1} className="text-gray-600 mb-4" />
        <p className="font-black uppercase tracking-widest text-gray-400">No Intelligence Data available</p>
      </div>
    );
  }

  const toggleGlobalExpand = () => setExpandAll(!expandAll);

  return (
    <div className="p-6 flex flex-col h-[calc(100vh-6rem)] overflow-hidden">
      <div className="flex items-center justify-between shrink-0 mb-6">
        <div>
          <h1 className="text-2xl font-black text-white uppercase tracking-tight text-gradient">Value Drivers Tree</h1>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">
            Horizontal Analytical Model · Y1 (Baseline) vs Y5 (Target)
          </p>
        </div>
        <div className="flex gap-4">
           {/* Legend */}
          <div className="card p-2 px-4 border border-white/10 flex items-center gap-6">
            <span className="text-[9px] font-black uppercase text-gray-500">Legend</span>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-white/5 border border-white/10 rounded-sm" />
              <span className="text-[9px] font-black uppercase text-gray-400">Baseline (Y1)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-white border border-white rounded-sm" />
              <span className="text-[9px] font-black uppercase text-gray-800">Target (Y5)</span>
            </div>
          </div>
          <button 
             onClick={toggleGlobalExpand} 
             className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-[10px] font-black uppercase text-white hover:bg-white/10 transition-all flex items-center gap-2"
          >
             {expandAll ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
             {expandAll ? "Collapse" : "Expand All"}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto custom-scrollbar p-10 bg-black/40 rounded-[3rem] border border-white/5 shadow-inner">
        <div className="w-max min-h-max scale-95 transform-origin-top-left">
           {drivers.map(root => (
             <TreeNode 
               key={root.key} 
               node={root} 
               currency={currency} 
               locale={locale} 
               globalExpand={expandAll} 
             />
           ))}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------
// Recursive Node Component
// ---------------------------------------------------------
function TreeNode({ 
  node, currency, locale, globalExpand 
}: { 
  node: VDTDriver; currency: any; locale: any; globalExpand: boolean; 
}) {
  const [localExpand, setLocalExpand] = useState(true);
  
  // Sync with global toggle
  React.useEffect(() => { setLocalExpand(globalExpand); }, [globalExpand]);

  const hasChildren = node.children && node.children.length > 0;
  const isExpanded = localExpand;

  const fmt = (v: number) => {
    if (v >= 100000000 && currency.code === 'KRW') {
      return `₩${(v / 100000000).toFixed(1)}억`;
    }
    return formatCurrencyShort(v, currency, locale);
  };

  const getOperatorIcon = (op?: string) => {
    switch (op) {
      case '+': return <Plus size={10} strokeWidth={4} />;
      case '-': return <Minus size={10} strokeWidth={4} />;
      case 'x': return <X size={10} strokeWidth={4} />;
      case '/': return <Divide size={10} strokeWidth={4} />;
      default: return null;
    }
  };

  return (
    <div className="flex items-center">
      
      {/* Current Node Box */}
      <div 
        className={`relative z-10 w-44 rounded-xl border border-white/10 overflow-hidden flex flex-col shadow-2xl transition-transform hover:scale-105 cursor-pointer ${hasChildren ? 'hover:border-blue-500/50' : ''}`}
        onClick={() => hasChildren && setLocalExpand(!localExpand)}
      >
        <div className="bg-[#1a1a20] px-4 py-2 border-b border-white/5 flex items-center justify-between">
          <p className="text-[10px] font-black uppercase text-gray-300 truncate w-full tracking-widest">{node.label}</p>
          {hasChildren && (
            <div className="text-gray-600">
               {isExpanded ? <Minimize2 size={10} /> : <Maximize2 size={10} />}
            </div>
          )}
        </div>
        <div className="flex flex-col bg-[#111115]">
          <div className="px-4 py-2 flex items-center justify-between border-b border-white/5">
             <span className="text-[8px] font-black uppercase tracking-widest text-gray-600">BASE</span>
             <span className="text-xs font-black text-gray-400">{fmt(node.currentValue)}</span>
          </div>
          <div className="px-4 py-2 flex items-center justify-between bg-[#f8f9fa]">
             <span className="text-[8px] font-black uppercase tracking-widest text-gray-400">TGT</span>
             <span className="text-xs font-black text-black">{fmt(node.targetValue || 0)}</span>
          </div>
        </div>
      </div>

      {/* Children connection rendering */}
      {hasChildren && isExpanded && (
        <div className="flex items-center">
          
          {/* Horizontal line from parent */}
          <div className="w-8 h-[2px] bg-white/10 relative">
             {/* Render Math Operator of the primary branching logic (e.g., Gross Margin - Fixed Costs)
                 We usually put the operator conceptually between children, but the UI diagram places
                 it exactly at the junction. I'll put the first child's operator at the junction if exists. */}
             {node.children![1]?.operator && (
                <div className="absolute top-1/2 -translate-y-1/2 -right-3 w-6 h-6 rounded-full bg-[#1e1e24] border-2 border-white/10 flex items-center justify-center text-white z-20 shadow-xl">
                   {getOperatorIcon(node.children![1].operator)}
                </div>
             )}
          </div>

          {/* Children Vertical Stack */}
          <div className="flex flex-col relative py-4">
             {/* Vertical joining line behind children */}
             <div className="absolute left-0 top-10 bottom-10 w-[2px] bg-white/10" />

             {node.children!.map((child, index) => (
               <div key={child.key} className="flex items-center relative py-3">
                 {/* Horizontal line entering child */}
                 <div className="w-8 h-[2px] bg-white/10" />
                 <TreeNode 
                   node={child} 
                   currency={currency} 
                   locale={locale} 
                   globalExpand={globalExpand} 
                 />
                 
                 {/* Secondary operator (for lists longer than 2, showing accumulation) */}
                 {index > 1 && child.operator && (
                   <div className="absolute top-0 -translate-y-1/2 -left-3 w-5 h-5 rounded-full bg-[#1e1e24] border border-white/10 flex items-center justify-center text-gray-400 z-20 text-[8px]">
                     {getOperatorIcon(child.operator)}
                   </div>
                 )}
               </div>
             ))}
          </div>
        </div>
      )}

    </div>
  );
}
