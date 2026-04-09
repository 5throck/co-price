import { CurrencyInfo, Locale as SharedLocale } from "../types";

export type Locale = SharedLocale;

export const SUPPORTED_CURRENCIES: CurrencyInfo[] = [
  { code: "USD", symbol: "$",  exchangeRate: 1.0    },
  { code: "KRW", symbol: "₩", exchangeRate: 1400.0 },
  { code: "EUR", symbol: "€", exchangeRate: 0.95   },
  { code: "JPY", symbol: "¥", exchangeRate: 154.0  },
  { code: "GBP", symbol: "£", exchangeRate: 0.79   },
  { code: "CNY", symbol: "¥", exchangeRate: 7.25   },
  { code: "SAR", symbol: "SR", exchangeRate: 3.75  },
  { code: "AED", symbol: "د.إ", exchangeRate: 3.67 },
  { code: "SGD", symbol: "S$", exchangeRate: 1.35  },
  { code: "THB", symbol: "฿", exchangeRate: 35.0   },
  { code: "BRL", symbol: "R$", exchangeRate: 5.2   },
  { code: "AUD", symbol: "A$", exchangeRate: 1.55  },
  { code: "CAD", symbol: "$",  exchangeRate: 1.37  },
  { code: "MYR", symbol: "RM", exchangeRate: 4.75  },
  { code: "TWD", symbol: "NT$", exchangeRate: 32.5 },
  { code: "CHF", symbol: "CHF", exchangeRate: 0.91 },
];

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
};

// ----------------------------------------------------------------
// Plain Number Formatting (I18N-aware)
// ----------------------------------------------------------------

/**
 * Formats a plain number with locale-appropriate thousand separators and decimals.
 */
export function formatNumber(
  value: number,
  locale: Locale = 'en',
  decimals: number = 0
): string {
  return new Intl.NumberFormat(LOCALE_MAP[locale] || 'en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

/**
 * Formats a percentage value.
 */
export function formatPercent(value: number, locale: Locale = 'en', decimals: number = 1): string {
  return new Intl.NumberFormat(LOCALE_MAP[locale] || 'en-US', {
    style: 'percent',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value / 100);
}

// ----------------------------------------------------------------
// Currency Formatting
// ----------------------------------------------------------------

/**
 * Formats a value in full currency notation.
 */
export function formatCurrency(
  value: number,
  currency: CurrencyInfo,
  locale: Locale = 'en'
): string {
  const converted = value * currency.exchangeRate;
  const noDecimals = ['KRW', 'JPY', 'VND', 'IDR'].includes(currency.code);

  return new Intl.NumberFormat(LOCALE_MAP[locale] || 'en-US', {
    style: 'currency',
    currency: currency.code,
    minimumFractionDigits: noDecimals ? 0 : 2,
    maximumFractionDigits: noDecimals ? 0 : 2,
  }).format(converted);
}

/**
 * Formats a raw number into a short string with units.
 * KO: 1.5억, 1,500만  |  EN: 1.5M, 150K
 */
export function formatNumberShort(
  value: number,
  locale: Locale = 'en'
): string {
  const absValue = Math.abs(value);
  
  // Korean Specific Unit Logic
  if (locale === 'ko') {
    if (absValue >= 100_000_000) return `${(value / 100_000_000).toFixed(1)}억`;
    if (absValue >= 10_000) return `${(value / 10_000).toFixed(0)}만`;
    return formatNumber(value, locale, 0);
  }

  // Global Standard (English / Arabic / etc)
  if (absValue >= 1_000_000_000) return `${(value / 1_000_000_000).toFixed(1)}B`;
  if (absValue >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (absValue >= 1_000) return `${(value / 1_000).toFixed(1)}K`;

  return formatNumber(value, locale, 0);
}

/**
 * Formats a value as a short currency string for KPI cards.
 */
export function formatCurrencyShort(
  value: number,
  currency: CurrencyInfo,
  locale: Locale = 'en'
): string {
  const converted = value * (currency.exchangeRate || 1);
  const shortVal = formatNumberShort(converted, locale);
  
  // For Arabic or others, the symbol position might be handled by currency mapping
  // but for short KPI cards, we often use a simplified notation
  return locale === 'ar' ? `${shortVal} ${currency.symbol}` : `${currency.symbol}${shortVal}`;
}

/**
 * Formats a raw input number so it can be displayed in input fields.
 */
export function formatInputDisplay(value: number, locale: Locale = 'en'): string {
  return formatNumber(value, locale, 0);
}

/**
 * Parses a locale-formatted string back to a plain number.
 */
export function parseLocaleNumber(str: string, locale: Locale = 'en'): number {
  if (!str) return 0;
  
  // Germany, France, Italy, Spain, Brazil etc use Dot as thousand separator and Comma as decimal
  const isCommaDecimal = ['de', 'fr', 'es', 'it', 'pt'].includes(locale);
  
  if (isCommaDecimal) {
    return parseFloat(str.replace(/\./g, '').replace(',', '.')) || 0;
  }
  
  // Others (EN, KO, AR, ZH, JA) use Comma as thousand separator and Dot as decimal
  return parseFloat(str.replace(/,/g, '').replace(/[^0-9.-]/g, '')) || 0;
}
