"use client";
import React, { useState } from "react";
import { Hash, Search, BookOpen } from "lucide-react";
import { useI18n } from "@/lib/i18n/I18nContext";

export default function GlossaryTab() {
  const { locale, t, glossary } = useI18n();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredGlossary = Object.entries(glossary).filter(([_, item]) => 
    item.term.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.translation.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.definition[locale].toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="dashboard-container h-full overflow-auto no-scrollbar pt-12 pb-24 space-y-8 animate-fade-in text-white">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-gradient">
            {t("settings_glossary_title")}
          </h1>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">
             Management & Cost Accounting Glossary
          </p>
        </div>
        <div className="relative w-80 group">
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredGlossary.map(([key, item]) => (
          <div key={key} className="card p-6 space-y-4 hover:bg-white/4 transition-all group border border-white/5 hover:border-blue-500/20">
            <div className="flex items-center justify-between gap-3 border-b border-white/5 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                  <Hash size={14} className="text-blue-400" />
                </div>
                <span className="text-sm font-black text-white/90 uppercase tracking-tight">{item.term}</span>
              </div>
              <span className="text-[10px] font-bold text-gray-500 bg-white/5 px-2 py-1 rounded-md uppercase tracking-wider">{item.translation}</span>
            </div>
            <p className="text-[11px] text-gray-400 leading-relaxed font-medium">
              {item.definition[locale]}
            </p>
          </div>
        ))}

        {filteredGlossary.length === 0 && (
          <div className="col-span-full py-40 text-center flex flex-col items-center justify-center space-y-4">
             <div className="w-16 h-16 rounded-full bg-white/2 flex items-center justify-center text-gray-700">
                <BookOpen size={32} strokeWidth={1} />
             </div>
             <p className="font-black uppercase tracking-[0.2em] text-xs text-grow-600">No matching terms found</p>
          </div>
        )}
      </div>
    </div>
  );
}
