/**
 * AIG Platform — Industry Multiplier Benchmarks & Guidelines
 * Reviewed by: Sales Expert, Business Strategy Agent
 */

export interface IndustryBenchmark {
  id: string;
  name: string;
  nameKey: string;
  defaultMultiplier: number;
  multiplierRange: [number, number];
  description: Record<string, string>;
  tips: Record<string, string[]>;
}

export const INDUSTRY_BENCHMARKS: Record<string, IndustryBenchmark> = {
  fashion: {
    id: "fashion",
    name: "Fashion / Apparel",
    nameKey: "industry_fashion",
    defaultMultiplier: 4.5,
    multiplierRange: [3.5, 6.5],
    description: {
      en: "Optimizing D2C trends and seasonality analytics with high brand premiums.",
      ko: "브랜드 프리미엄과 시즌성 트렌드를 반영한 고배수 전략이 일반적입니다.",
    },
    tips: {
      en: [
        "Luxury brands often target 6.0x - 8.0x multipliers to cover high marketing costs.",
        "Fast fashion (SPA) usually operates at 3.5x - 4.5x with high turnover.",
        "Consider 5.0x if distributing through premium department stores due to high commission (30-40%)."
      ],
      ko: [
        "럭셔리 브랜드는 높은 마케팅 비용을 충당하기 위해 6.0배 이상을 지향합니다.",
        "SPA 브랜드는 회전율을 높이기 위해 보통 3.5배 - 4.5배 수준에서 운영됩니다.",
        "백화점 입점 시 30-40%의 높은 수수료를 고려하여 5.0배 이상의 설정을 권장합니다."
      ]
    }
  },
  fmcg: {
    id: "fmcg",
    name: "FMCG / Food",
    nameKey: "industry_fmcg",
    defaultMultiplier: 2.2,
    multiplierRange: [1.5, 3.5],
    description: {
      en: "Simulation for turnover and distribution margin structures in high-volume goods.",
      ko: "박리다매형 유통 구조와 높은 회전율을 기반으로 하는 산업군입니다.",
    },
    tips: {
      en: [
        "Grocery items typically see 1.8x - 2.5x multipliers.",
        "Premium processed food can reach 3.0x - 3.5x with strong D2C presence.",
        "Logistics and shelf-life costs are critical drivers in this sector."
      ],
      ko: [
        "일반 식료품류는 보통 1.8배 - 2.5배 수준의 배수를 유지합니다.",
        "D2C 경쟁력이 강한 프리미엄 가공식품의 경우 3.0배 - 3.5배까지 가능합니다.",
        "물류비와 유통기한 관리가 이 섹터의 핵심 비용 동인입니다."
      ]
    }
  },
  tech: {
    id: "tech",
    name: "Tech / Electronics",
    nameKey: "industry_tech",
    defaultMultiplier: 3.0,
    multiplierRange: [2.0, 4.5],
    description: {
      en: "Precision BOM and R&D cost management with rapid technological depreciation.",
      ko: "정밀한 BOM 관리와 R&D 비용 회수, 빠른 기술 감가상각이 핵심입니다.",
    },
    tips: {
      en: [
        "Innovative hardware (cutting-edge) targets 3.5x - 4.5x to recover R&D.",
        "Commoditized electronics often drop to 2.0x - 2.8x due to intense competition.",
        "Post-launch customer support and warranty costs must be factored in."
      ],
      ko: [
        "혁신적인 하드웨어는 R&D 회수를 위해 3.5배 - 4.5배를 목표로 합니다.",
        "범용 전자제품(Commodity)은 경쟁 심화로 인해 2.0배 - 2.8배까지 낮아집니다.",
        "출시 후 사후 서비스(AS) 및 보증 비용을 원가 구조에 반드시 반영해야 합니다."
      ]
    }
  },
  mfg: {
    id: "mfg",
    name: "General Mfg / Goods",
    nameKey: "industry_mfg",
    defaultMultiplier: 2.8,
    multiplierRange: [2.0, 4.0],
    description: {
      en: "Traditional mfg cost and process efficiency analysis for durable goods.",
      ko: "내구재 중심의 전통적 제조 원가 및 공정 효율성 분석이 중요합니다.",
    },
    tips: {
      en: [
        "Standard industrial goods usually target 2.5x - 3.0x multipliers.",
        "Specialized machinery with low volume can reach 4.0x or higher.",
        "Focus on process optimization to reduce the 'Multiplier Pressure' while maintaining profit."
      ],
      ko: [
        "일반적인 산업용 소모품은 2.5배 - 3.0배 수준을 지향합니다.",
        "생산량이 적은 특수 기계류는 4.0배 이상의 높은 배수를 설정하기도 합니다.",
        "이익 유지를 위해 공정 최적화로 '배수 압박'을 낮추는 것이 핵심 전략입니다."
      ]
    }
  }
};
