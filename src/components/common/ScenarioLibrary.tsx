"use client";

/**
 * Scenario Library Component
 * 교육용 시나리오 라이브러리 - 미리 구성된 학습 시나리오 제공
 */
import React, { useState } from "react";
import { 
  BookOpen, ShoppingCart, Store, Building2, TrendingUp, 
  Package, Users, BarChart3, Lightbulb, Play 
} from "lucide-react";
import { useI18n } from "@/lib/i18n/I18nContext";
import { SimulationState } from "@/lib/types";

interface ScenarioPatch {
  channelMix?: Record<string, number>;
  tradeTerms?: Array<{ id: string; name: string; type: string; minQty?: number; discount?: number }>;
  shelfPaths?: Array<{ id: string; name: string; type: string; discount?: number; baseDiscount?: number; promoDiscount?: number }>;
}

interface Scenario {
  id: string;
  name: string;
  nameKey: string;
  description: string;
  descriptionKey: string;
  category: "b2b" | "b2c" | "hybrid" | "promotion";
  difficulty: "beginner" | "intermediate" | "advanced";
  icon: React.ReactNode;
  learningObjectives: string[];
  learningObjectivesKeys: string[];
  estimatedTime: string;
  tags: string[];
}

interface ScenarioLibraryProps {
  onSelectScenario: (scenarioId: string) => void;
  currentLevel: "beginner" | "intermediate" | "advanced";
}

const SCENARIOS: Scenario[] = [
  {
    id: "b2b-wholesale",
    name: "B2B Wholesale Basics",
    nameKey: "scenario_b2b_wholesale_name",
    description: "Learn how wholesale pricing works with quantity-based trade terms.",
    descriptionKey: "scenario_b2b_wholesale_desc",
    category: "b2b",
    difficulty: "beginner",
    icon: <Building2 size={20} />,
    learningObjectives: [
      "Understand quantity tier pricing",
      "Calculate volume discounts",
      "Analyze B2B margin impact",
    ],
    learningObjectivesKeys: [
      "scenario_b2b_wholesale_obj1",
      "scenario_b2b_wholesale_obj2",
      "scenario_b2b_wholesale_obj3",
    ],
    estimatedTime: "15 min",
    tags: ["wholesale", "quantity-tiers", "rebates"],
  },
  {
    id: "b2c-retail",
    name: "B2C Retail Pricing",
    nameKey: "scenario_b2c_retail_name",
    description: "Explore consumer pricing strategies and channel margins.",
    descriptionKey: "scenario_b2c_retail_desc",
    category: "b2c",
    difficulty: "beginner",
    icon: <ShoppingCart size={20} />,
    learningObjectives: [
      "Set MSRP and channel margins",
      "Understand shelf price formation",
      "Compare EDLP vs High-Low strategies",
    ],
    learningObjectivesKeys: [
      "scenario_b2c_retail_obj1",
      "scenario_b2c_retail_obj2",
      "scenario_b2c_retail_obj3",
    ],
    estimatedTime: "15 min",
    tags: ["retail", "msrp", "edlp", "high-low"],
  },
  {
    id: "kbeauty-launch",
    name: "K-Beauty Product Launch",
    nameKey: "scenario_kbeauty_name",
    description: "Simulate a K-Beauty cosmetics launch targeting teens and 20s.",
    descriptionKey: "scenario_kbeauty_desc",
    category: "hybrid",
    difficulty: "intermediate",
    icon: <Package size={20} />,
    learningObjectives: [
      "Design B2B + B2C hybrid channel strategy",
      "Set trade terms for different channels",
      "Analyze product portfolio profitability",
    ],
    learningObjectivesKeys: [
      "scenario_kbeauty_obj1",
      "scenario_kbeauty_obj2",
      "scenario_kbeauty_obj3",
    ],
    estimatedTime: "25 min",
    tags: ["kbeauty", "cosmetics", "hybrid", "portfolio"],
  },
  {
    id: "promotion-campaign",
    name: "Promotion Campaign Analysis",
    nameKey: "scenario_promotion_name",
    description: "Learn how promotions affect margins and volume.",
    descriptionKey: "scenario_promotion_desc",
    category: "promotion",
    difficulty: "intermediate",
    icon: <TrendingUp size={20} />,
    learningObjectives: [
      "Design promotion allowances",
      "Calculate promotion ROI",
      "Balance volume vs margin",
    ],
    learningObjectivesKeys: [
      "scenario_promotion_obj1",
      "scenario_promotion_obj2",
      "scenario_promotion_obj3",
    ],
    estimatedTime: "20 min",
    tags: ["promotion", "allowance", "roi"],
  },
  {
    id: "multi-channel",
    name: "Multi-Channel Distribution",
    nameKey: "scenario_multichannel_name",
    description: "Manage pricing across online, offline, and wholesale channels.",
    descriptionKey: "scenario_multichannel_desc",
    category: "hybrid",
    difficulty: "advanced",
    icon: <Store size={20} />,
    learningObjectives: [
      "Set channel-specific pricing",
      "Avoid channel conflict",
      "Optimize channel mix",
    ],
    learningObjectivesKeys: [
      "scenario_multichannel_obj1",
      "scenario_multichannel_obj2",
      "scenario_multichannel_obj3",
    ],
    estimatedTime: "30 min",
    tags: ["multi-channel", "conflict", "optimization"],
  },
  {
    id: "cost-optimization",
    name: "Cost Structure Optimization",
    nameKey: "scenario_costopt_name",
    description: "Analyze fixed vs variable costs and optimize cost structure.",
    descriptionKey: "scenario_costopt_desc",
    category: "b2b",
    difficulty: "advanced",
    icon: <BarChart3 size={20} />,
    learningObjectives: [
      "Classify fixed and variable costs",
      "Calculate break-even point",
      "Optimize cost allocation",
    ],
    learningObjectivesKeys: [
      "scenario_costopt_obj1",
      "scenario_costopt_obj2",
      "scenario_costopt_obj3",
    ],
    estimatedTime: "25 min",
    tags: ["cost", "break-even", "optimization"],
  },
];

const difficultyColors = {
  beginner: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  intermediate: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  advanced: "bg-red-500/10 text-red-400 border-red-500/20",
};

const categoryColors = {
  b2b: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  b2c: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  hybrid: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  promotion: "bg-pink-500/10 text-pink-400 border-pink-500/20",
};

export default function ScenarioLibrary({ onSelectScenario, currentLevel }: ScenarioLibraryProps) {
  const { t } = useI18n();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("all");

  const filteredScenarios = SCENARIOS.filter((s) => {
    if (selectedCategory !== "all" && s.category !== selectedCategory) return false;
    if (selectedDifficulty !== "all" && s.difficulty !== selectedDifficulty) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <BookOpen size={20} className="text-blue-400" />
            {t("scenario_library_title")}
          </h2>
          <p className="text-xs text-gray-500 mt-1">{t("scenario_library_subtitle")}</p>
        </div>
      </div>

      {/* 필터 */}
      <div className="flex gap-4">
        <div className="flex bg-white/5 rounded-xl p-1 border border-white/10">
          {["all", "b2b", "b2c", "hybrid", "promotion"].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all
                ${
                  selectedCategory === cat
                    ? "bg-blue-600 text-white"
                    : "text-gray-500 hover:text-gray-300"
                }`}
            >
              {cat === "all" ? "All" : cat.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="flex bg-white/5 rounded-xl p-1 border border-white/10">
          {["all", "beginner", "intermediate", "advanced"].map((diff) => (
            <button
              key={diff}
              onClick={() => setSelectedDifficulty(diff)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all
                ${
                  selectedDifficulty === diff
                    ? "bg-blue-600 text-white"
                    : "text-gray-500 hover:text-gray-300"
                }`}
            >
              {diff === "all" ? "All" : diff}
            </button>
          ))}
        </div>
      </div>

      {/* 시나리오 카드 */}
      <div className="grid grid-cols-2 gap-4">
        {filteredScenarios.map((scenario) => (
          <div
            key={scenario.id}
            className="p-4 bg-white/[0.02] border border-white/5 rounded-xl hover:border-blue-500/30 transition-all group"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400 group-hover:bg-blue-500/20 transition-colors">
                  {scenario.icon}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">{t(scenario.nameKey)}</h3>
                  <p className="text-[10px] text-gray-500">{t(scenario.descriptionKey)}</p>
                </div>
              </div>
              <div className="flex gap-1">
                <span className={`px-2 py-0.5 text-[8px] font-bold rounded border ${difficultyColors[scenario.difficulty]}`}>
                  {scenario.difficulty}
                </span>
                <span className={`px-2 py-0.5 text-[8px] font-bold rounded border ${categoryColors[scenario.category]}`}>
                  {scenario.category}
                </span>
              </div>
            </div>

            {/* 학습 목표 */}
            <div className="mb-3">
              <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider">
                Learning Objectives
              </span>
              <ul className="mt-1 space-y-1">
                {scenario.learningObjectivesKeys.map((objKey, i) => (
                  <li key={i} className="text-[10px] text-gray-400 flex items-start gap-1.5">
                    <Lightbulb size={10} className="text-amber-400 mt-0.5 shrink-0" />
                    {t(objKey)}
                  </li>
                ))}
              </ul>
            </div>

            {/* 메타 정보 */}
            <div className="flex items-center justify-between pt-3 border-t border-white/5">
              <div className="flex gap-1">
                {scenario.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="px-1.5 py-0.5 bg-white/5 rounded text-[8px] text-gray-500">
                    #{tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[10px] text-gray-500">{scenario.estimatedTime}</span>
                <button
                  onClick={() => onSelectScenario(scenario.id)}
                  className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white text-[10px] font-bold rounded-lg hover:bg-blue-500 transition-colors"
                >
                  <Play size={10} />
                  Start
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredScenarios.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <BookOpen size={32} className="mx-auto mb-3 opacity-30" />
          <p className="text-sm">No scenarios match your filters</p>
        </div>
      )}
    </div>
  );
}

/**
 * Pre-configured scenario data loaders
 */
export function loadScenarioData(scenarioId: string): ScenarioPatch {
  switch (scenarioId) {
    case "b2b-wholesale":
      return {
        channelMix: { online: 0, offline: 0, wholesale: 100, direct: 0 },
        tradeTerms: [
          { id: "qty-50", name: "Tier 1 (50+)", type: "quantity_tier", minQty: 50, discount: 5 },
          { id: "qty-100", name: "Tier 2 (100+)", type: "quantity_tier", minQty: 100, discount: 10 },
          { id: "qty-200", name: "Tier 3 (200+)", type: "quantity_tier", minQty: 200, discount: 15 },
        ],
      };
    case "b2c-retail":
      return {
        channelMix: { online: 30, offline: 50, wholesale: 20, direct: 0 },
        shelfPaths: [
          { id: "edlp", name: "EDLP", type: "edlp", discount: 10 },
          { id: "high-low", name: "High-Low", type: "high_low", baseDiscount: 0, promoDiscount: 30 },
        ],
      };
    case "kbeauty-launch":
      return {
        channelMix: { online: 40, offline: 30, wholesale: 20, direct: 10 },
      };
    case "promotion-campaign":
      return {
        channelMix: { online: 50, offline: 30, wholesale: 20, direct: 0 },
      };
    case "multi-channel":
      return {
        channelMix: { online: 25, offline: 25, wholesale: 25, direct: 25 },
      };
    case "cost-optimization":
      return {
        channelMix: { online: 0, offline: 0, wholesale: 100, direct: 0 },
      };
    default:
      return {};
  }
}
