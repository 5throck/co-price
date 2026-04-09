"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { translations } from "./translations";
import glossaryData from "@/locales/glossary.json";

export type Locale = "en" | "ko";

export interface GlossaryItem {
  term: string;
  translation: string;
  category: "production" | "finance" | "sales" | "general";
  definition: {
    en: string;
    ko: string;
  };
}

interface I18nContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string, data?: Record<string, any>) => string;
  glossary: Record<string, GlossaryItem>;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("ko");

  const t = (key: string, data?: Record<string, any>): string => {
    const translationSet = translations[locale];
    // @ts-ignore - Dynamic key lookup
    let translated = translationSet[key] || key;

    if (data) {
      Object.keys(data).forEach((placeholder) => {
        translated = translated.replace(`{${placeholder}}`, String(data[placeholder]));
      });
    }

    return translated;
  };

  return (
    <I18nContext.Provider value={{ locale, setLocale, t, glossary: glossaryData as Record<string, GlossaryItem> }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return context;
}
