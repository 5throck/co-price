import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { translations } from "./translations";
import glossaryData from "@/locales/glossary.json";
import { Locale as SharedLocale } from "../types";
import { syncGlobalCurrencies } from "../external/exchangeRate";

export type Locale = SharedLocale;

export interface GlossaryItem {
  term: string;
  translation: string;
  category: "production" | "finance" | "sales" | "general";
  definition: Record<string, string>;
}

interface I18nContextType {
  locale: Locale;
  direction: "ltr" | "rtl";
  setLocale: (locale: Locale) => void;
  t: (key: string, data?: Record<string, any>) => string;
  glossary: Record<string, GlossaryItem>;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("ko");

  // Initialize exchange rates on load
  useEffect(() => {
    syncGlobalCurrencies();
  }, []);

  // Determine direction based on locale
  const direction = locale === "ar" ? "rtl" : "ltr";

  // Apply direction to document root
  useEffect(() => {
    document.documentElement.dir = direction;
    document.documentElement.lang = locale;
  }, [direction, locale]);

  const t = (key: string, data?: Record<string, any>): string => {
    const translationSet = translations[locale] || translations["en"];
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
    <I18nContext.Provider value={{ 
      locale, 
      direction,
      setLocale, 
      t, 
      glossary: glossaryData as Record<string, GlossaryItem> 
    }}>
      <div className={direction === 'rtl' ? 'rtl-context' : 'ltr-context'}>
        {children}
      </div>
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
