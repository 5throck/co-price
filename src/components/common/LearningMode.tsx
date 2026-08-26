"use client";

/**
 * Learning Mode Context & Provider
 * 교육용 러닝 모드 - 초심자/고급 뷰 전환, 학습 가이드, 진행 상황 추적
 */
import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type LearningLevel = "beginner" | "intermediate" | "advanced";

interface LearningModeContextType {
  /** 현재 학습 수준 */
  level: LearningLevel;
  /** 수준 변경 */
  setLevel: (level: LearningLevel) => void;
  /** 도움말 표시 여부 */
  showHelp: boolean;
  /** 도움말 토글 */
  toggleHelp: () => void;
  /** 특정 기능의 학습 완료 여부 */
  completedFeatures: Set<string>;
  /** 기능 학습 완료로 표시 */
  markFeatureCompleted: (featureId: string) => void;
  /** 학습 진행률 (0-100) */
  progress: number;
  /** 학습 가이드 표시 여부 */
  showGuide: boolean;
  /** 학습 가이드 토글 */
  toggleGuide: () => void;
  /** 현재 가이드 단계 */
  currentGuideStep: number;
  /** 다음 가이드 단계 */
  nextGuideStep: () => void;
  /** 이전 가이드 단계 */
  prevGuideStep: () => void;
}

const LearningModeContext = createContext<LearningModeContextType | undefined>(undefined);

const STORAGE_KEY = "co-price-learning-mode";
const TOTAL_FEATURES = 10;

interface LearningModeProviderProps {
  children: ReactNode;
}

export function LearningModeProvider({ children }: LearningModeProviderProps) {
  const [level, setLevel] = useState<LearningLevel>("beginner");
  const [showHelp, setShowHelp] = useState(true);
  const [completedFeatures, setCompletedFeatures] = useState<Set<string>>(new Set());
  const [showGuide, setShowGuide] = useState(false);
  const [currentGuideStep, setCurrentGuideStep] = useState(0);

  // localStorage에서 복원
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const data = JSON.parse(saved);
        setLevel(data.level || "beginner");
        setShowHelp(data.showHelp ?? true);
        setCompletedFeatures(new Set(data.completedFeatures || []));
      }
    } catch {
      // 기본값 사용
    }
  }, []);

  // localStorage에 저장
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          level,
          showHelp,
          completedFeatures: Array.from(completedFeatures),
        })
      );
    } catch {
      // 저장 실패 무시
    }
  }, [level, showHelp, completedFeatures]);

  const markFeatureCompleted = (featureId: string) => {
    setCompletedFeatures((prev) => {
      const next = new Set(prev);
      next.add(featureId);
      return next;
    });
  };

  const progress = Math.min(100, (completedFeatures.size / TOTAL_FEATURES) * 100);

  const toggleHelp = () => setShowHelp((prev) => !prev);
  const toggleGuide = () => setShowGuide((prev) => !prev);
  const nextGuideStep = () => setCurrentGuideStep((prev) => Math.min(prev + 1, 4));
  const prevGuideStep = () => setCurrentGuideStep((prev) => Math.max(prev - 1, 0));

  return (
    <LearningModeContext.Provider
      value={{
        level,
        setLevel,
        showHelp,
        toggleHelp,
        completedFeatures,
        markFeatureCompleted,
        progress,
        showGuide,
        toggleGuide,
        currentGuideStep,
        nextGuideStep,
        prevGuideStep,
      }}
    >
      {children}
    </LearningModeContext.Provider>
  );
}

export function useLearningMode() {
  const context = useContext(LearningModeContext);
  if (!context) {
    throw new Error("useLearningMode must be used within LearningModeProvider");
  }
  return context;
}

/**
 * Learning Mode Toggle Component
 * 러닝 모드 전환 토글
 */
export function LearningModeToggle() {
  const { level, setLevel, progress, showHelp, toggleHelp } = useLearningMode();

  const levels: { value: LearningLevel; label: string; desc: string }[] = [
    { value: "beginner", label: "Beginner", desc: "Simple explanations" },
    { value: "intermediate", label: "Intermediate", desc: "Detailed formulas" },
    { value: "advanced", label: "Advanced", desc: "All parameters" },
  ];

  return (
    <div className="flex items-center gap-4">
      {/* 수준 선택 */}
      <div className="flex bg-white/5 rounded-xl p-1 border border-white/10">
        {levels.map((l) => (
          <button
            key={l.value}
            onClick={() => setLevel(l.value)}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all
              ${
                level === l.value
                  ? "bg-blue-600 text-white shadow-lg"
                  : "text-gray-500 hover:text-gray-300"
              }`}
            title={l.desc}
          >
            {l.label}
          </button>
        ))}
      </div>

      {/* 도움말 토글 */}
      <button
        onClick={toggleHelp}
        className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border transition-all
          ${
            showHelp
              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
              : "bg-white/5 border-white/10 text-gray-500"
          }`}
      >
        {showHelp ? "Help ON" : "Help OFF"}
      </button>

      {/* 진행률 */}
      <div className="flex items-center gap-2">
        <div className="w-20 h-1.5 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-emerald-500 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-[10px] text-gray-500">{Math.round(progress)}%</span>
      </div>
    </div>
  );
}

/**
 * Learning Guide Component
 * 학습 가이드 오버레이
 */
export function LearningGuide() {
  const { showGuide, toggleGuide, currentGuideStep, nextGuideStep, prevGuideStep } =
    useLearningMode();

  const steps = [
    {
      title: "Welcome to co-price Simulator",
      content: "Learn about pricing strategy, trade terms, and P&L analysis through interactive simulation.",
      target: "dashboard",
    },
    {
      title: "Company Profile",
      content: "Start by setting up your company profile. Choose an industry to load benchmark data.",
      target: "company-profile",
    },
    {
      title: "Sales Plan",
      content: "Configure B2B and B2C sales channels. Set supply prices and sales targets.",
      target: "sales-plan",
    },
    {
      title: "Trade Terms",
      content: "Design wholesale trade terms: quantity tiers, rebates, and promotion allowances.",
      target: "trade-terms",
    },
    {
      title: "View Results",
      content: "Check your P&L, cash flow, and balance sheet in the Dashboard.",
      target: "dashboard",
    },
  ];

  if (!showGuide) return null;

  const step = steps[currentGuideStep];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-96 p-6 bg-gray-900 border border-white/10 rounded-2xl shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] text-gray-500">
            Step {currentGuideStep + 1} of {steps.length}
          </span>
          <button
            onClick={toggleGuide}
            className="text-gray-400 hover:text-white text-xs"
          >
            Skip
          </button>
        </div>

        <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
        <p className="text-sm text-gray-300 mb-6">{step.content}</p>

        {/* 진행 바 */}
        <div className="flex gap-1 mb-4">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`flex-1 h-1 rounded-full ${
                i <= currentGuideStep ? "bg-blue-500" : "bg-white/10"
              }`}
            />
          ))}
        </div>

        {/* 네비게이션 */}
        <div className="flex justify-between">
          <button
            onClick={prevGuideStep}
            disabled={currentGuideStep === 0}
            className="px-4 py-2 text-xs text-gray-400 hover:text-white disabled:opacity-30"
          >
            Previous
          </button>
          <button
            onClick={nextGuideStep}
            className="px-4 py-2 bg-blue-600 text-white text-xs rounded-lg hover:bg-blue-500"
          >
            {currentGuideStep === steps.length - 1 ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}
