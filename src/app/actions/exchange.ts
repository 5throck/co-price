"use server";

import { prisma } from "@/lib/prisma";
import { fetchExchangeRates } from "@/lib/external/exchangeRate";
import { SUPPORTED_CURRENCIES } from "@/lib/i18n/currency";

/**
 * Server Action to sync and retrieve exchange rates from DB.
 * Safely handles Prisma operations on the server side.
 */
export async function getAndSyncExchangeRates() {
  try {
    // 1. Try to load from DB first
    const dbRates = await prisma.exchangeRate.findMany();
    
    // Check if we need a refresh (if empty or outdated)
    const needsRefresh = dbRates.length === 0 || dbRates[0].benchmarkDate.getTime() <= Date.now();

    if (needsRefresh) {
      console.log("[AIG Server Action] Refreshing rates from API...");
      const apiData = await fetchExchangeRates();
      
      // Update DB
      for (const [code, rate] of Object.entries(apiData.rates)) {
        if (SUPPORTED_CURRENCIES.some(c => c.code === code)) {
          await prisma.exchangeRate.upsert({
            where: { code },
            update: { rate, benchmarkDate: new Date(apiData.nextSync), lastSync: new Date() },
            create: { code, rate, benchmarkDate: new Date(apiData.nextSync), lastSync: new Date() },
          });
        }
      }
      
      return {
        rates: apiData.rates,
        benchmarkDate: apiData.nextSync
      };
    }

    // Return from DB
    const rates: Record<string, number> = {};
    dbRates.forEach(r => {
      rates[r.code] = r.rate;
    });

    return {
      rates,
      benchmarkDate: dbRates[0].benchmarkDate.getTime()
    };
  } catch (error) {
    console.error("[AIG Server Action] Failed to sync rates:", error);
    // Fallback to static defaults if everything fails
    return {
      rates: SUPPORTED_CURRENCIES.reduce((acc, curr) => ({ ...acc, [curr.code]: curr.exchangeRate }), {}),
      benchmarkDate: Date.now() + 3600000
    };
  }
}
