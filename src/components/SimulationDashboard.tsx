"use client";

import React, { useState, useMemo, useCallback, useRef } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import { LayoutDashboard, Activity, TrendingUp, Users, Receipt, Settings, LogOut, Building2, Languages, Banknote, GitFork, FlaskConical, Factory, CreditCard, GitGraph, Settings2, Package, Layers, ShoppingCart, LayoutGrid, Landmark, Wallet, Globe, BookOpen, ShieldCheck, Database, Printer, Calculator, Store, Scale } from "lucide-react";
import Link from "next/link";
import { simulate, calculateVDT } from "@/lib/simulation";
import { SimulationState, CurrencyInfo, MonthlyData, VDTDriver } from "@/lib/types";
import { useI18n } from "@/lib/i18n/I18nContext";
import { SUPPORTED_CURRENCIES } from "@/lib/i18n/currency";
import { getKBeautySampleState } from "@/lib/sampleData";
import DashboardTab from "./dashboard/DashboardTab";
import SalesPlanTab from "./dashboard/SalesPlanTab";
import LaborTab from "./dashboard/LaborTab";
import ProductionCostTab from "./dashboard/ProductionCostTab";
import ExpensesTab from "./dashboard/ExpensesTab";
import SettingsTab from "./dashboard/SettingsTab";
import ValueDriverTree from "./dashboard/ValueDriverTree";
import CompanyProfileTab from "./dashboard/CompanyProfileTab";
import FinancialReportTab from "./dashboard/FinancialReportTab";
import PriceMatrixTab from "./dashboard/IntelligenceMatrix";
import GlossaryTab from "./dashboard/GlossaryTab";
import GovernanceTab from "./dashboard/GovernanceTab";
import EvaluationTab from "./dashboard/EvaluationTab";
import BEPAnalysisTab from "./dashboard/BEPAnalysisTab";
import CopilotPanel from "@/features/copilot";
import ScenarioTab from "@/features/scenario";
import MarketDataTab from "@/features/market";
import PoliciesTab from "@/features/pricing";
import WholesaleRetailTab from "@/features/pricing/ui/WholesaleRetailTab";
import { useEffect } from "react";
import { getProjectStateAction, saveProjectStateAction } from "@/app/actions/project";
import { DEFAULT_STATE } from "@/lib/constants";
import ExportModal from "./ExportModal";
import ScenarioLibrary from "./common/ScenarioLibrary";
import WhatIfPanel from "./common/WhatIfPanel";
import { LearningGuide } from "./common/LearningMode";


type TabId =
  | "dashboard"
  | "sales_lifecycle" | "sales_policy" | "sales_allocation" | "sales_pricing" | "sales_matrix"
  | "cost_production" | "cost_labor" | "cost_expenses" | "cost_bep"
  | "fin_is" | "fin_bs" | "fin_cfs"
  | "vdt" | "settings" | "company" | "glossary" | "scenario" | "market" | "pricing" | "wholesale_retail"
  | "scenario_library" | "whatif" | "governance" | "evaluation";

// Sidebar organized by the Commercial Operating Cycle (COC) workflow —
// stages 0-8 in execution order, then reports & reference.

/** In-memory sample/demo project ids — never persisted to the DB. */
const isTransientProjectId = (id: string) =>
  !id ||
  id.startsWith('p_init') ||
  id.startsWith('acme') ||
  id === 'kbeauty';
const TABS: { id: TabId; labelKey: string; icon: React.ReactNode; groupKey?: string; stage?: number }[] = [
  { id: "dashboard", labelKey: "nav_dashboard", icon: <LayoutDashboard size={16} /> },

  { id: "company", labelKey: "nav_company", icon: <Building2 size={16} />, groupKey: "stage0_objectives", stage: 0 },
  { id: "settings", labelKey: "nav_settings", icon: <Settings size={16} />, groupKey: "stage0_objectives" },
  { id: "cost_labor", labelKey: "nav_cost_labor", icon: <Users size={16} />, groupKey: "stage0_objectives" },
  { id: "cost_production", labelKey: "nav_cost_production", icon: <Factory size={16} />, groupKey: "stage0_objectives" },
  { id: "cost_expenses", labelKey: "nav_cost_expenses", icon: <CreditCard size={16} />, groupKey: "stage0_objectives" },

  { id: "market", labelKey: "nav_market", icon: <Database size={16} />, groupKey: "stage1_diagnosis", stage: 1 },

  { id: "sales_lifecycle", labelKey: "nav_sales_lifecycle", icon: <Package size={16} />, groupKey: "stage2_selection", stage: 2 },
  { id: "sales_matrix", labelKey: "nav_sales_matrix", icon: <LayoutGrid size={16} />, groupKey: "stage2_selection" },

  { id: "sales_policy", labelKey: "nav_sales_policy", icon: <Globe size={16} />, groupKey: "stage3_allocation", stage: 3 },
  { id: "sales_allocation", labelKey: "nav_sales_allocation", icon: <Layers size={16} />, groupKey: "stage3_allocation" },

  { id: "wholesale_retail", labelKey: "nav_wholesale_retail", icon: <Store size={16} />, groupKey: "stage4_terms", stage: 4 },

  { id: "pricing", labelKey: "nav_pricing", icon: <Calculator size={16} />, groupKey: "stage5_pricepath", stage: 5 },
  { id: "sales_pricing", labelKey: "nav_sales_pricing", icon: <ShoppingCart size={16} />, groupKey: "stage5_pricepath" },

  { id: "scenario", labelKey: "nav_scenario", icon: <GitFork size={16} />, groupKey: "stage6_validation", stage: 6 },
  { id: "whatif", labelKey: "nav_whatif", icon: <FlaskConical size={16} />, groupKey: "stage6_validation" },
  { id: "cost_bep", labelKey: "nav_cost_bep", icon: <TrendingUp size={16} />, groupKey: "stage6_validation" },
  { id: "scenario_library", labelKey: "nav_scenario_library", icon: <BookOpen size={16} />, groupKey: "stage6_validation" },

  { id: "governance", labelKey: "nav_governance", icon: <Scale size={16} />, groupKey: "stage7_execution", stage: 7 },

  { id: "evaluation", labelKey: "nav_evaluation", icon: <Activity size={16} />, groupKey: "stage8_evaluation", stage: 8 },

  { id: "fin_is", labelKey: "nav_fin_is", icon: <TrendingUp size={16} />, groupKey: "nav_reports" },
  { id: "fin_bs", labelKey: "nav_fin_bs", icon: <Landmark size={16} />, groupKey: "nav_reports" },
  { id: "fin_cfs", labelKey: "nav_fin_cfs", icon: <Wallet size={16} />, groupKey: "nav_reports" },
  { id: "vdt", labelKey: "nav_vdt", icon: <GitGraph size={16} />, groupKey: "nav_reports" },

  { id: "glossary", labelKey: "nav_glossary", icon: <BookOpen size={16} />, groupKey: "nav_reference" },
];

export default function SimulationDashboard({ initialProjectId }: { initialProjectId?: string }) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { locale, setLocale, t } = useI18n();

  const [state, setState] = useState<SimulationState>(DEFAULT_STATE);
  const [activeTab, setActiveTab] = useState<TabId>("dashboard");
  const [viewMode, setViewMode] = useState<"yearly" | "monthly">("yearly");
  const [sampleLoaded, setSampleLoaded] = useState(false);
  const [results, setResults] = useState<MonthlyData[]>([]);
  const [vdtDrivers, setVdtDrivers] = useState<VDTDriver[]>([]);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [exportModalOpen, setExportModalOpen] = useState(false);

  const lastSavedStateRef = useRef<string>("");

  // Derived: active project id for child consumers (copilot, exports, …)
  const activeProjectId = initialProjectId || state.project?.id;

  // 1. Initial Load: Fetch state from DB if we have a real project ID
  useEffect(() => {
    const projectId = initialProjectId || state.project?.id;
    if (projectId && !isTransientProjectId(projectId)) {
      getProjectStateAction(projectId, DEFAULT_STATE).then((savedState: SimulationState) => {
         setState(savedState);
         lastSavedStateRef.current = JSON.stringify(savedState);
      });
    }
  }, [initialProjectId]); // Reload if prop changes

  // 2. Auto-Save: Debounced effect when state changes
  useEffect(() => {
    const projectId = state.project?.id;
    if (!projectId || isTransientProjectId(projectId)) {
      return;
    }

    const stateStr = JSON.stringify(state);
    if (stateStr === lastSavedStateRef.current) {
      return;
    }

    setSaveStatus('saving');
    const timer = setTimeout(async () => {
      const res = await saveProjectStateAction(projectId, state);
      if (res.success) {
        setSaveStatus('saved');
        lastSavedStateRef.current = stateStr;
        // Reset to idle after a few seconds
        setTimeout(() => setSaveStatus('idle'), 3000);
      } else {
        setSaveStatus('error');
        console.error("Auto-save failed:", (res as { error?: unknown; message?: unknown }).error ?? (res as { message?: unknown }).message);
      }
    }, 2000); // 2 second debounce

    return () => clearTimeout(timer);
  }, [state]);

  useEffect(() => {
    let active = true;
    simulate(state)
      .then(res => {
        if (active) setResults(res);
      })
      .catch(err => {
        // GUA-03 or other Zod guard violation: keep last valid results visible
        console.error('Simulation skipped — invalid state:', err instanceof Error ? err.message : err);
      });
    return () => { active = false; };
  }, [state]);

  useEffect(() => {
    if (activeTab === "vdt" && results.length > 0) {
      calculateVDT(state)
        .then(res => {
          setVdtDrivers(res);
        })
        .catch(err => {
          console.error('VDT skipped — invalid state:', err instanceof Error ? err.message : err);
        });
    }
  }, [activeTab, state, results]);

  const handleLoadKBeauty = useCallback(() => {
    const sample = getKBeautySampleState();
    setState(prev => ({
      ...prev,
      ...sample,
      project: {
        id: "kbeauty",
        name: "ática K-Beauty",
        industry: "K-Beauty Cosmetics",
        createdAt: new Date(),
      },
    }));
    setSampleLoaded(true);
    setActiveTab("dashboard");
  }, []);

  const handleDeleteSample = useCallback(() => {
    setState(DEFAULT_STATE);
    setSampleLoaded(false);
  }, []);

  const handleCurrencyChange = useCallback((code: string) => {
    const c = SUPPORTED_CURRENCIES.find(c => c.code === code);
    if (c) setState(prev => ({ ...prev, currency: c }));
  }, []);

  const handleExchangeRateChange = useCallback((rate: number) => {
    setState(prev => ({
      ...prev,
      currency: { ...prev.currency, exchangeRate: rate },
    }));
  }, []);

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-[#0a0a0b] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
      </div>
    );
  }

    if (status === "unauthenticated") {
      router.push("/login");
      return null;
    }

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background">
      {exportModalOpen && (
        <ExportModal
          state={state}
          results={results}
          onClose={() => setExportModalOpen(false)}
        />
      )}
      <LearningGuide />

      {/* ── Fixed Full-Width Top Header ─────────────────── */}
      <header className="fixed top-0 left-0 right-0 h-16 z-50 border-b border-white/5 px-6 flex items-center justify-between bg-background/80 backdrop-blur-xl shrink-0">
        <div className="flex items-center gap-4">
          <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-500">
            {state.project?.name || "AIG Platform"}{state.project?.industry && <> · <span className="text-blue-500">{state.project?.industry}</span></>}
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-3 px-3 py-1.5 bg-white/[0.03] border border-white/8 rounded-xl">
            <div className="relative">
              <div className="w-7 h-7 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-[10px] font-black text-white">
                {(session?.user?.name?.[0] || session?.user?.email?.[0] || "?").toUpperCase()}
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 border-2 border-[#0a0a0b] rounded-full" />
            </div>
            <div className="hidden md:block">
              <p className="text-[10px] font-black text-white uppercase tracking-tight leading-none">{session?.user?.name || session?.user?.email?.split("@")[0]}</p>
              <p className="text-[9px] text-gray-600 uppercase tracking-widest leading-none mt-0.5">{session?.user?.email}</p>
            </div>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="p-2 text-gray-600 hover:text-red-400 hover:bg-red-500/10 border border-white/5 hover:border-red-500/20 rounded-xl transition-all"
            title={t("nav_logout")}
          >
            <LogOut size={13} />
          </button>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="hidden print:hidden items-center gap-1 px-3 py-1.5 text-xs rounded-md border border-white/15 text-gray-300 hover:text-white hover:border-white/30 md:flex"
          title="Print / Save as PDF (Ctrl+P)"
        >
          <Printer size={14} /> Print
        </button>
      </header>

      {/* ── Body (below fixed header) ───────────────────── */}
      <section className="flex flex-1 pt-16 overflow-hidden h-[calc(100vh-4rem)]">

      {/* ── Sidebar ────────────────────────────────────── */}
      <aside className="w-64 shrink-0 border-r border-white/5 flex flex-col h-full bg-background/30 backdrop-blur-sm print:hidden">
        {/* Logo */}
        <div className="p-5 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shrink-0">
              <Building2 size={18} className="text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-black text-white uppercase tracking-tight truncate">
                {state.project?.name ?? "AIG Platform"}
              </p>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest truncate">
                {state.project?.industry ?? "Simulation"}
              </p>
            </div>
          </div>
          
          {/* Save Status Indicator */}
          <div className="mt-4 flex items-center gap-2 px-1">
            <div className={`w-1.5 h-1.5 rounded-full ${
                saveStatus === 'saving' ? "bg-amber-400 animate-pulse" : 
                saveStatus === 'saved' ? "bg-emerald-400" : 
                saveStatus === 'error' ? "bg-red-400" : "bg-gray-700"
            }`} />
            <span className="text-[8px] font-black uppercase tracking-widest text-gray-500">
                {saveStatus === 'saving' ? t("sync_saving") : 
                 saveStatus === 'saved' ? t("sync_saved") : 
                 saveStatus === 'error' ? t("sync_error") : t("sync_active")}
            </span>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {TABS.map((tab, idx) => {
            const showGroup = tab.groupKey && (idx === 0 || TABS[idx - 1].groupKey !== tab.groupKey);
            return (
              <React.Fragment key={tab.id}>
                {showGroup && (
                  <div className="flex items-center gap-2 px-3.5 mt-5 mb-1.5">
                    <span className="w-1 h-1 bg-primary/40 rounded-full shrink-0" />
                    {typeof tab.stage === "number" && (
                      <span className="px-1.5 py-0.5 rounded-md bg-primary/15 text-primary text-[8px] font-black tracking-[0.15em] shrink-0 border border-primary/20">
                        STAGE {tab.stage}
                      </span>
                    )}
                    <p className="text-[9px] font-black text-white/30 uppercase tracking-[0.3em] truncate">
                      {t(tab.groupKey!)}
                    </p>
                  </div>
                )}
                <button
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3.5 px-4 py-2.25 rounded-2xl text-left transition-all duration-300 text-[10px] font-black uppercase tracking-widest group relative ${
                    activeTab === tab.id
                      ? "bg-primary/10 text-primary border border-primary/20 shadow-[0_4px_20px_hsla(var(--primary-h),var(--primary-s),var(--primary-l),0.1)]"
                      : "text-white/40 hover:text-white/90 hover:bg-white/[0.04] border border-transparent"
                  }`}
                >
                  <div className={`transition-all duration-300 ${activeTab === tab.id ? "text-primary scale-110" : "text-white/20 group-hover:text-primary/50"}`}>
                    {tab.icon}
                  </div>
                  <span className={activeTab === tab.id ? "translate-x-0.5 transition-transform" : ""}>{t(tab.labelKey)}</span>
                  {activeTab === tab.id && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-4 bg-primary rounded-r-full shadow-[0_0_10px_var(--primary)]" />
                  )}
                </button>
              </React.Fragment>
            );
          })}
        </nav>

        {/* Sample Data Controls */}
        <div className="p-3 border-t border-white/5 space-y-2">
          {!sampleLoaded ? (
            <button
              onClick={handleLoadKBeauty}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider text-pink-400 bg-pink-500/10 border border-pink-500/20 hover:bg-pink-500/20 transition-all"
            >
              <FlaskConical size={14} />
              K-Beauty Sample
            </button>
          ) : (
            <button
              onClick={handleDeleteSample}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider text-red-400 bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 transition-all"
            >
              <FlaskConical size={14} />
              {t("btn_clear_sample")}
            </button>
          )}
        </div>



        {/* User & Logout */}
        <div className="p-3 border-t border-white/5 space-y-3">
          <Link 
            href="/companies"
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-blue-400 bg-blue-600/10 border border-blue-500/20 hover:bg-blue-600/20 transition-all"
          >
            <GitFork size={14} />
            Switch Project
          </Link>
          
          {(session?.user as any)?.role === "ADMIN" && (
            <Link 
              href="/admin/dashboard"
              className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-red-400 bg-red-600/10 border border-red-500/20 hover:bg-red-600/20 transition-all"
            >
              <ShieldCheck size={14} />
              Admin Center
            </Link>
          )}

          <div className="flex items-center justify-between px-1">
            <p className="text-[10px] text-gray-500 truncate max-w-[120px]">{session?.user?.email}</p>
            <button
              onClick={() => signOut({ callbackUrl: "/login" })}
              className="text-gray-600 hover:text-red-400 transition-colors"
            >
              <LogOut size={14} />
            </button>
          </div>
        </div>
      </aside>

      {/* ── Main Content ────────────────────────────────── */}
      <main className="flex-1 overflow-y-auto h-full scroll-smooth bg-surface/20">
        <div id="main-viewport" className="w-full max-w-[1840px] mx-auto px-8 py-6 min-h-full flex flex-col gap-6">
        {activeTab === "dashboard" && (
          <DashboardTab
            state={state}
            results={results}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
          />
        )}
        
        {/* Sales Plan Modules */}
        {activeTab === "sales_lifecycle" && <SalesPlanTab state={state} onStateChange={setState} subTab="lifecycle" results={results} />}
        {activeTab === "sales_policy" && <SalesPlanTab state={state} onStateChange={setState} subTab="policy" results={results} />}
        {activeTab === "sales_allocation" && <SalesPlanTab state={state} onStateChange={setState} subTab="channels" results={results} />}
        {activeTab === "sales_pricing" && <SalesPlanTab state={state} onStateChange={setState} subTab="pricing" results={results} />}
        {activeTab === "sales_matrix" && <SalesPlanTab state={state} onStateChange={setState} subTab="portfolio" results={results} />}
        
        {/* Cost Structure Modules */}
        {activeTab === "cost_labor" && <LaborTab state={state} onStateChange={setState} results={results} />}
        {activeTab === "cost_production" && <ProductionCostTab state={state} onStateChange={setState} />}
        {activeTab === "cost_expenses" && <ExpensesTab state={state} onStateChange={setState} />}
        {activeTab === "cost_bep" && <BEPAnalysisTab state={state} />}
        
        {activeTab === "fin_is" && <FinancialReportTab state={state} type="IS" />}
        {activeTab === "fin_bs" && <FinancialReportTab state={state} type="BS" />}
        {activeTab === "fin_cfs" && <FinancialReportTab state={state} type="CFS" />}
        
        {activeTab === "vdt" && (
          <ValueDriverTree
            state={state}
            results={results}
            drivers={vdtDrivers}
            onExportClick={() => setExportModalOpen(true)}
          />
        )}
        {activeTab === "company" && (
          <CompanyProfileTab
            state={state}
            onStateChange={setState}
          />
        )}
        {activeTab === "settings" && (
          <SettingsTab
            state={state}
            onStateChange={setState}
          />
        )}
        {activeTab === "glossary" && <GlossaryTab />}
        {activeTab === "governance" && <GovernanceTab />}
        {activeTab === "evaluation" && <EvaluationTab projectId={activeProjectId ?? undefined} state={state} />}
        {activeTab === "scenario" && <ScenarioTab projectId={activeProjectId ?? undefined} />}
        {activeTab === "market" && <MarketDataTab projectId={activeProjectId ?? undefined} />}
        {activeTab === "pricing" && <PoliciesTab projectId={activeProjectId ?? undefined} />}
        {activeTab === "wholesale_retail" && (
          <WholesaleRetailTab 
            projectId={activeProjectId ?? undefined} 
            state={state}
            onStateChange={setState}
          />
        )}
        {activeTab === "scenario_library" && (
          <ScenarioLibrary 
            onSelectScenario={(id) => {
              // Load scenario data
              import("./common/ScenarioLibrary").then(mod => {
                const data = mod.loadScenarioData(id);
                setState(prev => ({ ...prev, ...data }));
              });
            }}
            currentLevel="beginner"
          />
        )}
        {activeTab === "whatif" && (
          <WhatIfPanel 
            state={state}
            results={results}
            onStateChange={(newState) => setState(prev => ({ ...prev, ...newState }))}
          />
        )}
        </div>
        <CopilotPanel projectId={activeProjectId ?? undefined} />
      </main>

      </section>
    </div>
  );
}
