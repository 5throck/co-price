// ============================================================
// AIG Platform — Currency & Number Formatting Utilities (v2.0)
// Reviewed by: Global Strategy & Localization Agent (11th)
//
// Key Standards:
// - en-US: 1,234,567.89  (comma thousands, period decimal)
// - ko-KR: 1,234,567     (comma thousands, no decimal for KRW)
// - EUR:   1.234.567,89  (period thousands, comma decimal)
// ============================================================

import { CurrencyInfo } from "../types";

export const SUPPORTED_CURRENCIES: CurrencyInfo[] = [
  { code: "USD", symbol: "$",  exchangeRate: 1.0    },
  { code: "KRW", symbol: "₩", exchangeRate: 1400.0 },
  { code: "EUR", symbol: "€", exchangeRate: 0.95   },
  { code: "JPY", symbol: "¥", exchangeRate: 154.0  },
  { code: "GBP", symbol: "£", exchangeRate: 0.79   },
  { code: "CNY", symbol: "¥", exchangeRate: 7.25   },
];

type Locale = 'en' | 'ko';

const LOCALE_MAP: Record<Locale, string> = {
  en: 'en-US',
  ko: 'ko-KR',
};

// ----------------------------------------------------------------
// Plain Number Formatting (I18N-aware)
// ----------------------------------------------------------------

/**
 * Formats a plain number with locale-appropriate thousand separators and decimals.
 * @example en: 1,234,567.5 | ko: 1,234,568
 */
export function formatNumber(
  value: number,
  locale: Locale = 'en',
  decimals: number = 0
): string {
  return new Intl.NumberFormat(LOCALE_MAP[locale], {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

/**
 * Formats a percentage value.
 * @example formatPercent(52.6, 'en') → "52.6%"
 */
export function formatPercent(value: number, locale: Locale = 'en', decimals: number = 1): string {
  return new Intl.NumberFormat(LOCALE_MAP[locale], {
    style: 'percent',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value / 100);
}

// ----------------------------------------------------------------
// Currency Formatting
// ----------------------------------------------------------------

/**
 * Formats a value in full currency notation (for tables & detailed views).
 * Value is assumed to be in USD. Will be converted using exchangeRate.
 */
export function formatCurrency(
  value: number,
  currency: CurrencyInfo,
  locale: Locale = 'en'
): string {
  const converted = value * currency.exchangeRate;
  return new Intl.NumberFormat(LOCALE_MAP[locale], {
    style: 'currency',
    currency: currency.code,
    minimumFractionDigits: currency.code === 'KRW' || currency.code === 'JPY' ? 0 : 2,
    maximumFractionDigits: currency.code === 'KRW' || currency.code === 'JPY' ? 0 : 2,
  }).format(converted);
}

/**
 * Formats a value as a short currency string for KPI cards.
 * KO: ₩1.5억, ₩1,500만  |  EN: $1.5M, $150K
 */
export function formatCurrencyShort(
  value: number,
  currency: CurrencyInfo,
  locale: Locale = 'en'
): string {
  const converted = value * currency.exchangeRate;

  if (locale === 'ko') {
    if (Math.abs(converted) >= 100_000_000) {
      return `${currency.symbol}${formatNumber(converted / 100_000_000, 'ko', 1)}억`;
    }
    if (Math.abs(converted) >= 10_000) {
      return `${currency.symbol}${formatNumber(converted / 10_000, 'ko', 1)}만`;
    }
    return formatCurrency(value, currency, locale);
  }

  // English / other
  if (Math.abs(converted) >= 1_000_000_000) {
    return `${currency.symbol}${(converted / 1_000_000_000).toFixed(1)}B`;
  }
  if (Math.abs(converted) >= 1_000_000) {
    return `${currency.symbol}${(converted / 1_000_000).toFixed(1)}M`;
  }
  if (Math.abs(converted) >= 1_000) {
    return `${currency.symbol}${(converted / 1_000).toFixed(1)}K`;
  }

  return formatCurrency(value, currency, locale);
}

/**
 * Formats a raw input number so it can be displayed in input fields
 * with proper locale separators (for display only — NOT for binding to value state).
 */
export function formatInputDisplay(value: number, locale: Locale = 'en'): string {
  return formatNumber(value, locale, 0);
}

/**
 * Parses a locale-formatted string back to a plain number.
 * Handles both "1,234,567" and "1.234.567" notations.
 */
export function parseLocaleNumber(str: string, locale: Locale = 'en'): number {
  if (locale === 'ko' || locale === 'en') {
    // For both ko-KR and en-US, comma is the thousands separator
    return parseFloat(str.replace(/,/g, '').replace(/[^0-9.-]/g, '')) || 0;
  }
  return parseFloat(str.replace(/\./g, '').replace(',', '.')) || 0;
}
