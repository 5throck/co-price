import { SUPPORTED_CURRENCIES } from "../i18n/currency";
import { prisma } from "@/lib/prisma";

/**
 * AIG v4.0 Exchange Rate Synchronization Engine (Core Logic)
 * 
 * Logic:
 * - Syncs with external API (ER-API Free Tier)
 * - Benchmark: New York Monday 09:00 AM (EST/EDT)
 * - Note: DB Persistence logic is handled via Server Actions to maintain Client/Server boundary.
 */

const API_URL = "https://open.er-api.com/v6/latest/USD";

export interface ExchangeRateData {
  rates: Record<string, number>;
  lastUpdate: number; // Timestamp
  nextSync: number;   // Timestamp
}

/**
 * Returns the next Monday 9:00 AM New York time as a timestamp
 */
function getNextSyncTime(now: Date): number {
  // Convert current time to NY time offset
  // Simplification: We assume the server environment might not have full TZ data, 
  // so we use a standard offset logic or just UTC for the simulation benchmark
  const nyOffset = -5; // Standard EST (simplification)
  const nyNow = new Date(now.getTime() + (nyOffset * 60 * 60 * 1000));
  
  const nextMonday = new Date(nyNow);
  nextMonday.setDate(nyNow.getDate() + ((7 - nyNow.getDay() + 1) % 7 || 7));
  nextMonday.setHours(9, 0, 0, 0);
  
  return nextMonday.getTime() - (nyOffset * 60 * 60 * 1000);
}

/**
 * Local cache for exchange rates to avoid redundant API hits
 */
let rateCache: ExchangeRateData | null = null;

export async function fetchExchangeRates(): Promise<ExchangeRateData> {
  const now = Date.now();

  // If cache exists and is still valid (before next Monday 9AM NY), return it
  if (rateCache && now < rateCache.nextSync) {
    return rateCache;
  }

  try {
    console.log("[AIG] Syncing exchange rates with ER-API...");
    const response = await fetch(API_URL);
    const data = await response.json();

    if (data.result === "success") {
      const nextSync = getNextSyncTime(new Date(now));
      
      // Persist to DB
      console.log("[AIG] Persisting rates to DB...");
      for (const [code, rate] of Object.entries(data.rates as Record<string, number>)) {
        if (SUPPORTED_CURRENCIES.some(c => c.code === code)) {
          await prisma.exchangeRate.upsert({
            where: { code },
            update: { rate, benchmarkDate: new Date(nextSync), lastSync: new Date() },
            create: { code, rate, benchmarkDate: new Date(nextSync), lastSync: new Date() },
          });
        }
      }

      rateCache = {
        rates: data.rates,
        lastUpdate: now,
        nextSync: nextSync,
      };
      return rateCache;
    }
  } catch (error) {
    console.error("[AIG] Exchange rate sync failed:", error);
  }

  // Fallback to internal static defaults if API fails
  return {
    rates: SUPPORTED_CURRENCIES.reduce((acc, curr) => ({ ...acc, [curr.code]: curr.exchangeRate }), {}),
    lastUpdate: now,
    nextSync: now + (60 * 60 * 1000), // Retry in 1 hour
  };
}

/**
 * Specialized hook-like function to update SUPPORTED_CURRENCIES in-memory
 * NOTE: For DB persistence, use Server Actions from "@/app/actions/exchange"
 */
export async function syncGlobalCurrencies() {
  const data = await fetchExchangeRates();
  
  SUPPORTED_CURRENCIES.forEach(curr => {
    if (data.rates[curr.code]) {
      curr.exchangeRate = data.rates[curr.code];
    }
  });
  
  console.log(`[AIG Logic] Static rates synced. Next Benchmark: ${new Date(data.nextSync).toISOString()}`);
}
