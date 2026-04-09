"use client";
import React, { useState } from "react";
import { Hash, Search, BookOpen, Filter, Target, BarChart3, Factory, Globe } from "lucide-react";
import { useI18n } from "@/lib/i18n/I18nContext";

type Category = "all" | "production" | "finance" | "sales";

export default function GlossaryTab() {
  const { locale, t, glossary } = useI18n();
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const categories: { id: Category, label: string, icon: React.ReactNode }[] = [
    { id: "all", label: t("glossary_cat_all"), icon: <Globe size={14} /> },
    { id: "production", label: t("glossary_cat_production"), icon: <Factory size={14} /> },
    { id: "finance", label: t("glossary_cat_finance"), icon: <Target size={14} /> },
    { id: "sales", label: t("glossary_cat_sales"), icon: <BarChart3 size={14} /> },
  ];

  const filteredGlossary = Object.entries(glossary).filter(([_, item]) => {
    const def = (item.definition[locale] || item.definition['en'] || '').toLowerCase();
    const trans = (typeof item.translation === 'object' ? (item.translation[locale] || item.translation['en'] || '') : item.translation).toLowerCase();
    
    const matchesSearch = 
      item.term.toLowerCase().includes(searchTerm.toLowerCase()) || 
      trans.includes(searchTerm.toLowerCase()) ||
      def.includes(searchTerm.toLowerCase());
    
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    
    return matchesSearch && matchesCategory;
  });

  // Helper to extract formula from definition
  const renderDefinition = (defObj: Record<string, string>) => {
    const def = defObj[locale] || defObj['en'] || '';
    // Matches either [Formula: ...] or [공식: ...] or other language equivalents if we add them
    const formulaMatch = def.match(/\[(Formula|공식|公式|Formel|Fórmula|صيغة|Formula): (.*?)\]/i);
    if (formulaMatch) {
      const mainText = def.replace(formulaMatch[0], "").trim();
      const formulaVal = formulaMatch[2];
      
      return (
        <div className="space-y-4">
          <p className="text-[11px] text-gray-400 leading-relaxed font-medium">
            {mainText}
          </p>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-2 relative overflow-hidden group/formula shadow-inner">
            <div className="absolute top-0 right-0 p-2 opacity-10 text-blue-500 group-hover/formula:opacity-30 transition-opacity">
              <Hash size={40} />
            </div>
            <span className="text-[9px] font-black text-blue-400 uppercase tracking-[0.2em] relative z-10 flex items-center gap-2">
               <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
               {t("glossary_calc_formula")}
            </span>
            <p className="text-[11px] font-mono text-blue-200/90 leading-normal relative z-10 break-all">
              {formulaVal}
            </p>
          </div>
        </div>
      );
    }
    return (
      <p className="text-[11px] text-gray-400 leading-relaxed font-medium">
        {def}
      </p>
    );
  };

  const getTranslation = (trans: any) => {
    if (typeof trans === 'object') {
      return trans[locale] || trans['en'] || '';
    }
    return trans;
  };

  return (
    <div className="dashboard-container h-full overflow-auto no-scrollbar pt-12 pb-24 space-y-8 animate-fade-in text-white">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-4 border-b border-white/5">
        <div className="space-y-1">
          <h1 className="text-3xl font-black uppercase tracking-tight text-gradient">
            {t("settings_glossary_title")}
          </h1>
          <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-bold pl-1">
             {t("glossary_subtitle")}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="relative w-full sm:w-80 group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-500 group-focus-within:text-blue-400 transition-colors">
              <Search size={14} />
            </div>
            <input
              type="text"
              placeholder={t("settings_glossary_search")}
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl pl-11 pr-4 py-3 text-xs text-white focus:outline-none focus:border-blue-500/50 focus:bg-white/8 transition-all"
            />
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${
              activeCategory === cat.id 
                ? "bg-blue-500 text-white border-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.3)]" 
                : "bg-white/5 text-gray-400 border-white/5 hover:bg-white/10 hover:border-white/20"
            }`}
          >
            {cat.icon}
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredGlossary.map(([key, item]) => (
          <div key={key} className="card p-6 space-y-4 hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)] transition-all group border border-white/5 hover:border-blue-500/20 glass-effect">
            <div className="flex items-center justify-between gap-3 border-b border-white/5 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                  <Hash size={14} className="text-blue-400" />
                </div>
                <div>
                    <span className="text-sm font-black text-white/90 uppercase tracking-tight block leading-none">{item.term}</span>
                    <span className="text-[9px] font-bold text-gray-500 uppercase tracking-wider block mt-1">{getTranslation(item.translation)}</span>
                </div>
              </div>
              <div className={`text-[8px] font-black px-2 py-1 rounded-md uppercase tracking-widest border ${
                item.category === 'production' ? 'text-orange-400 border-orange-500/20 bg-orange-500/5' :
                item.category === 'finance' ? 'text-green-400 border-green-500/20 bg-green-500/5' :
                item.category === 'sales' ? 'text-purple-400 border-purple-500/20 bg-purple-500/5' :
                'text-gray-400 border-white/10 bg-white/5'
              }`}>
                {item.category}
              </div>
            </div>
            {renderDefinition(item.definition)}
          </div>
        ))}

        {filteredGlossary.length === 0 && (
          <div className="col-span-full py-40 text-center flex flex-col items-center justify-center space-y-4">
             <div className="w-16 h-16 rounded-full bg-white/2 flex items-center justify-center text-gray-700">
                <BookOpen size={32} strokeWidth={1} />
             </div>
             <p className="font-black uppercase tracking-[0.2em] text-xs text-blue-500">{t("glossary_no_results")}</p>
             <button 
                onClick={() => {setSearchTerm(""); setActiveCategory("all");}}
                className="text-[10px] text-gray-500 underline underline-offset-4 hover:text-white transition-colors uppercase font-bold"
             >
                {t("glossary_reset_filters")}
             </button>
          </div>
        )}
      </div>
    </div>
  );
}
