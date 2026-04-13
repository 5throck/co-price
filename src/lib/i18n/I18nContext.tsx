// AIG I18n Context v4.1 - Syncing new translation keys
import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { translations } from "./translations";
import glossaryData from "@/locales/glossary.json";
import { Locale as SharedLocale } from "../types";
import { getAndSyncExchangeRates } from "@/app/actions/exchange";
import { SUPPORTED_CURRENCIES } from "./currency";

export type Locale = SharedLocale;

export interface GlossaryItem {
  term: string;
  translation: Record<string, string>;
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
  const [locale, setLocale] = useState<Locale>("en");

  // Initialize exchange rates on load via Server Action
  useEffect(() => {
    async function initRates() {
      const data = await getAndSyncExchangeRates();
      // Update in-memory static info for formatting utilities
      const rates = data.rates as Record<string, number>;
      SUPPORTED_CURRENCIES.forEach(curr => {
        if (rates[curr.code]) {
          curr.exchangeRate = rates[curr.code];
        }
      });
      console.log("[AIG I18N] Exchange rates initialized via Server Action.");
    }
    initRates();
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
    const fallbackSet = translations["en"];
    
    // @ts-ignore - Dynamic key lookup
    let translated = translationSet[key] || fallbackSet[key] || key;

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
