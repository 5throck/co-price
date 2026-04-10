import { SimulationState } from "./types";
import { SUPPORTED_CURRENCIES } from "./i18n/currency";

export const DEFAULT_STATE: SimulationState = {
  project: {
    id: "p_init",
    name: "AIG Global Corp",
    industry: "fashion",
    createdAt: new Date(),
  },
  config: {
    channels: [
      { id: "d2c", name: "D2C", supplyRate: 0.70, commissionRate: 0.04, mixRatio: 0.30, enabled: true },
      { id: "dept", name: "Dept. Store", supplyRate: 0.35, commissionRate: 0.30, mixRatio: 0.40, enabled: true },
      { id: "online", name: "Open Market", supplyRate: 0.48, commissionRate: 0.12, mixRatio: 0.30, enabled: true },
    ],
    volumeGrowthMode: "annual_rate",
    defaultAnnualGrowthRate: 1.0,
    seasonalityPreset: "fashion",
    customSeasonality: Array(12).fill(1),
    simulationPeriodYears: 5,
    capitalStock: 1000000,
    arDays: 30,
    inventoryDays: 45,
    apDays: 30,
    globalInflationRate: 0.03,
    defaultBenefitsRatio: 0.095,
    defaultSeveranceRatio: 0.085,
    laborScaling: {
      enabled: true,
      rules: {
        Sales: { initialCount: 1, triggerType: 'revenue', triggerThreshold: 500000000 / 1400, leaderSpan: 5, hiringLag: 2 },
        Mfg: { initialCount: 1, triggerType: 'volume', triggerThreshold: 2000, leaderSpan: 5, hiringLag: 2 },
        Admin: { initialCount: 1, triggerType: 'fixed', triggerThreshold: 0, leaderSpan: 10, hiringLag: 0 },
      },
      salaryMatrix: {
        Sales: { CEO: 100000000 / 1400, Leader: 60000000 / 1400, Member: 36000000 / 1400 },
        Mfg: { CEO: 100000000 / 1400, Leader: 55000000 / 1400, Member: 32000000 / 1400 },
        Admin: { CEO: 100000000 / 1400, Leader: 55000000 / 1400, Member: 34000000 / 1400 },
      }
    }
  },
  products: [
    {
      id: "p1",
      name: "Product A",
      msrp: 100000 / 1400,
      fixedBOM: [{ id: "fb1", name: "Tooling", costQuadrant: 'directFixed', investmentAmount: 50000000 / 1400, totalProductionCapacity: 100000, depreciationYears: 5 }],
      variableBOM: [{ id: "vb1", name: "Material", unitCost: 25000 / 1400, annualIncreaseRate: 0.03, costQuadrant: 'directVariable' }],
      yearlyTargetQty: 5000,
      volumeGrowth: { mode: "annual_rate", annualGrowthRate: 1.0 },
      seasonalityPreset: "fashion",
      customSeasonality: Array(12).fill(1),
      useGlobalChannels: true,
      investment: 50000000 / 1400,
      depreciationYears: 5,
      maxCapacity: 20000,
      launchYear: 1,
      launchMonth: 1,
      discontinueYear: 5,
      discontinueMonth: 12,
    },
  ],
  labor: [
    {
      id: "l1",
      category: "Admin",
      title: "General Manager",
      count: 1,
      baseSalary: 4000000 / 1400,
      bonusRatio: 0.10,
      benefitsRatio: 0.095,
      severanceRatio: 0.085,
      annualIncreaseRate: 0.03,
      costQuadrant: 'indirectFixed',
    }
  ],
  expenses: [],
  locale: "en",
  region: "US",
  currency: SUPPORTED_CURRENCIES.find(c => c.code === 'USD') ?? SUPPORTED_CURRENCIES[0],
};
