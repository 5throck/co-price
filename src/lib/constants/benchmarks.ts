/**
 * AIG Platform — Industry Multiplier Benchmarks & Guidelines
 * Reviewed by: Sales Expert, Business Strategy Agent
 */

export interface IndustryBenchmark {
  id: string;
  nameKey: string;
  descKey: string;
  tipsCount: number;
  defaultMultiplier: number;
  multiplierRange: [number, number];
}

export const INDUSTRY_BENCHMARKS: Record<string, IndustryBenchmark> = {
  fashion: {
    id: "fashion",
    nameKey: "industry_fashion",
    descKey: "industry_fashion_desc",
    tipsCount: 3,
    defaultMultiplier: 4.5,
    multiplierRange: [3.5, 6.5]
  },
  fmcg: {
    id: "fmcg",
    nameKey: "industry_fmcg",
    descKey: "industry_fmcg_desc",
    tipsCount: 3,
    defaultMultiplier: 2.2,
    multiplierRange: [1.5, 3.5]
  },
  tech: {
    id: "tech",
    nameKey: "industry_tech",
    descKey: "industry_tech_desc",
    tipsCount: 3,
    defaultMultiplier: 3.0,
    multiplierRange: [2.0, 4.5]
  },
  mfg: {
    id: "mfg",
    nameKey: "industry_mfg",
    descKey: "industry_mfg_desc",
    tipsCount: 3,
    defaultMultiplier: 2.8,
    multiplierRange: [2.0, 4.0]
  }
};
