import { Locale } from "../types";

const LOCALE_MAP: Record<Locale, string> = {
  en: 'en-US',
  ko: 'ko-KR',
  de: 'de-DE',
  fr: 'fr-FR',
  es: 'es-ES',
  it: 'it-IT',
  ar: 'ar-SA',
  zh: 'zh-CN',
  ja: 'ja-JP',
  th: 'th-TH',
  id: 'id-ID',
  vi: 'vi-VN',
  pt: 'pt-BR',
  ms: 'ms-MY',
  zhtw: 'zh-TW',
  ru: 'ru-RU',
};

/**
 * Formats a date object or timestamp into a locale-aware string.
 */
export function formatDate(
  date: Date | string | number,
  locale: Locale = 'en',
  options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }
): string {
  const d = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date;
  return new Intl.DateTimeFormat(LOCALE_MAP[locale] || 'en-US', options).format(d);
}

/**
 * Formats a date into a short compact format (e.g., 2024-04-09).
 */
export function formatDateShort(
  date: Date | string | number,
  locale: Locale = 'en'
): string {
  const d = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date;
  return new Intl.DateTimeFormat(LOCALE_MAP[locale] || 'en-US', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(d);
}

/**
 * Formats a date and time (e.g., Apr 9, 2024, 15:26).
 */
export function formatDateTime(
  date: Date | string | number,
  locale: Locale = 'en'
): string {
  const d = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date;
  return new Intl.DateTimeFormat(LOCALE_MAP[locale] || 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: locale === 'en'
  }).format(d);
}
