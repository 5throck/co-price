// Baseline Seed Extraction Script
// Run: npx tsx scripts/extract-baseline.ts
import { simulate } from '../src/lib/simulation';
import { getAcmeSampleState } from '../src/lib/sampleData';

async function main() {
  const state = getAcmeSampleState();
  const results = await simulate(state as any);

  // Year 1 (months 0-11)
  const y1 = results.slice(0, 12);
  const y1Revenue = y1.reduce((s, m) => s + m.revenue, 0);
  const y1GrossProfit = y1.reduce((s, m) => s + m.grossProfit, 0);
  const y1OperatingProfit = y1.reduce((s, m) => s + m.operatingProfit, 0);
  const y1NetIncome = y1.reduce((s, m) => s + m.netIncome, 0);
  const y1CFO = y1.reduce((s, m) => s + (m.cfo ?? 0), 0);
  const y1EndCash = y1[11].cash;
  const y1TotalAssets = y1[11].totalAssets;
  const y1TotalLiabilities = y1[11].totalLiabilities;
  const y1TotalEquity = y1[11].totalEquity;

  // Year 2 (months 12-23)
  const y2 = results.slice(12, 24);
  const y2Revenue = y2.reduce((s, m) => s + m.revenue, 0);
  const y2OperatingProfit = y2.reduce((s, m) => s + m.operatingProfit, 0);

  console.log("=== ACME Baseline Seed P&L Snapshot ===");
  console.log(`Y1 Revenue:          $${y1Revenue.toFixed(2)}`);
  console.log(`Y1 Gross Profit:     $${y1GrossProfit.toFixed(2)}`);
  console.log(`Y1 Operating Profit: $${y1OperatingProfit.toFixed(2)}`);
  console.log(`Y1 Net Income:       $${y1NetIncome.toFixed(2)}`);
  console.log(`Y1 CFO:              $${y1CFO.toFixed(2)}`);
  console.log(`Y1 End Cash:         $${y1EndCash.toFixed(2)}`);
  console.log(`Y1 Total Assets:     $${y1TotalAssets.toFixed(2)}`);
  console.log(`Y1 Total Liabilities:$${y1TotalLiabilities.toFixed(2)}`);
  console.log(`Y1 Total Equity:     $${y1TotalEquity.toFixed(2)}`);
  console.log(`Y2 Revenue:          $${y2Revenue.toFixed(2)}`);
  console.log(`Y2 Operating Profit: $${y2OperatingProfit.toFixed(2)}`);

  // Month 1 spot check
  const m1 = results[0];
  console.log("\n=== Month 1 Spot Check ===");
  console.log(`M1 Revenue:          $${m1.revenue.toFixed(2)}`);
  console.log(`M1 Gross Profit:     $${m1.grossProfit.toFixed(2)}`);
  console.log(`M1 Operating Profit: $${m1.operatingProfit.toFixed(2)}`);
  console.log(`M1 Net Income:       $${m1.netIncome.toFixed(2)}`);

  // BEP check
  const m1Qty = results[0].totalQty ?? results[0].qty;
  console.log(`M1 Total Qty:        ${m1Qty}`);

  // GUA check
  const negativeOPMonths = results.filter(m => m.operatingProfit < 0);
  console.log(`\nMonths with negative OP: ${negativeOPMonths.length}`);
  if (negativeOPMonths.length > 0) {
    console.log(`First neg OP month tax: $${negativeOPMonths[0].taxExpense?.toFixed(2)}`);
  }
}

main().catch(console.error);
