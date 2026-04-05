"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { translations } from "./translations";

export type Locale = "en" | "ko";

interface I18nContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string, data?: Record<string, any>) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");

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
    <I18nContext.Provider value={{ locale, setLocale, t }}>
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
