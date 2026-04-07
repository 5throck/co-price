"use client";

import React, { useState, useMemo, useCallback, useRef } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import { LayoutDashboard, TrendingUp, Users, Receipt, Settings, LogOut, Building2, Languages, Banknote, GitFork, FlaskConical, Factory, CreditCard, GitGraph, Settings2, Package, Layers, ShoppingCart, LayoutGrid, Landmark, Wallet, Globe, BookOpen } from "lucide-react";
import { simulate, calculateVDT } from "@/lib/simulation";
import { SimulationState, CurrencyInfo, MonthlyData, VDTDriver } from "@/lib/types";
import { useI18n } from "@/lib/i18n/I18nContext";
import { SUPPORTED_CURRENCIES } from "@/lib/i18n/currency";
import { getAcmeSampleState } from "@/lib/sampleData";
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
import BEPAnalysisTab from "./dashboard/BEPAnalysisTab";
import { useEffect } from "react";
import { getProjectStateAction, saveProjectStateAction } from "@/app/actions/project";

const DEFAULT_STATE: SimulationState = {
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
    defaultBenefitsRatio: 9.5,
    defaultSeveranceRatio: 8.5,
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
      discontinueYear: 5,
    },
  ],
  labor: [
    {
      id: "l1",
      category: "Admin",
      title: "General Manager",
      count: 1,
      baseSalary: 4000000 / 1400,
      bonusRatio: 10,
      benefitsRatio: 9.5,
      severanceRatio: 8.5,
      annualIncreaseRate: 3,
      costQuadrant: 'indirectFixed',
    }
  ],
  expenses: [],
  locale: "ko",
  region: "KR",
  currency: SUPPORTED_CURRENCIES.find(c => c.code === 'KRW') ?? SUPPORTED_CURRENCIES[0],
};

type TabId = 
  | "dashboard" 
  | "sales_lifecycle" | "sales_policy" | "sales_allocation" | "sales_pricing" | "sales_matrix"
  | "cost_production" | "cost_labor" | "cost_expenses" | "cost_bep"
  | "fin_is" | "fin_bs" | "fin_cfs"
  | "vdt" | "settings" | "company" | "glossary";

const TABS: { id: TabId; labelKey: string; icon: React.ReactNode; groupKey?: string }[] = [
  { id: "dashboard", labelKey: "nav_dashboard", icon: <LayoutDashboard size={16} /> },
  
  { id: "sales_lifecycle", labelKey: "nav_sales_lifecycle", icon: <Package size={16} />, groupKey: "nav_sales_plan" },
  { id: "sales_policy", labelKey: "nav_sales_policy", icon: <Globe size={16} />, groupKey: "nav_sales_plan" },
  { id: "sales_allocation", labelKey: "nav_sales_allocation", icon: <Layers size={16} />, groupKey: "nav_sales_plan" },
  { id: "sales_pricing", labelKey: "nav_sales_pricing", icon: <ShoppingCart size={16} />, groupKey: "nav_sales_plan" },
  { id: "sales_matrix", labelKey: "nav_sales_matrix", icon: <LayoutGrid size={16} />, groupKey: "nav_sales_plan" },
  
  { id: "cost_labor", labelKey: "nav_cost_labor", icon: <Users size={16} />, groupKey: "nav_cost_structure" },
  { id: "cost_production", labelKey: "nav_cost_production", icon: <Factory size={16} />, groupKey: "nav_cost_structure" },
  { id: "cost_expenses", labelKey: "nav_cost_expenses", icon: <CreditCard size={16} />, groupKey: "nav_cost_structure" },
  { id: "cost_bep", labelKey: "nav_cost_bep", icon: <TrendingUp size={16} />, groupKey: "nav_cost_structure" },

  { id: "fin_is", labelKey: "nav_fin_is", icon: <TrendingUp size={16} />, groupKey: "nav_financial_reports" },
  { id: "fin_bs", labelKey: "nav_fin_bs", icon: <Landmark size={16} />, groupKey: "nav_financial_reports" },
  { id: "fin_cfs", labelKey: "nav_fin_cfs", icon: <Wallet size={16} />, groupKey: "nav_financial_reports" },
  
  { id: "vdt", labelKey: "nav_vdt", icon: <GitGraph size={16} /> },
  { id: "company", labelKey: "nav_company", icon: <Building2 size={16} />, groupKey: "nav_configuration" },
  { id: "settings", labelKey: "nav_settings", icon: <Settings size={16} />, groupKey: "nav_configuration" },
  { id: "glossary", labelKey: "nav_glossary", icon: <BookOpen size={16} />, groupKey: "nav_configuration" },
];

export default function SimulationDashboard() {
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
  
  const lastSavedStateRef = useRef<string>("");

  // 1. Initial Load: Fetch state from DB if we have a real project ID
  useEffect(() => {
    const projectId = state.project?.id;
    if (projectId && !projectId.startsWith('p_init') && !projectId.startsWith('acme')) {
      getProjectStateAction(projectId, DEFAULT_STATE).then((savedState: SimulationState) => {
         setState(savedState);
         lastSavedStateRef.current = JSON.stringify(savedState);
      });
    }
  }, []); // Only on mount

  // 2. Auto-Save: Debounced effect when state changes
  useEffect(() => {
    const projectId = state.project?.id;
    if (!projectId || projectId.startsWith('p_init') || projectId.startsWith('acme')) {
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
        console.error("Auto-save failed:", res.error);
      }
    }, 2000); // 2 second debounce

    return () => clearTimeout(timer);
  }, [state]);

  useEffect(() => {
    let active = true;
    simulate(state).then(res => {
      if (active) setResults(res);
    });
    return () => { active = false; };
  }, [state]);

  useEffect(() => {
    if (activeTab === "vdt" && results.length > 0) {
      calculateVDT(state).then(res => {
        setVdtDrivers(res);
      });
    }
  }, [activeTab, state, results]);

  const handleLoadSample = useCallback(() => {
    const sample = getAcmeSampleState();
    setState(prev => ({
      ...prev,
      ...sample,
      project: {
        id: "acme",
        name: "ACME Fashion Corp",
        industry: "Fashion / Apparel",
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
    <div className="min-h-screen bg-[#0a0a0b] flex">
      {/* ── Sidebar ────────────────────────────────────── */}
      <aside className="w-60 shrink-0 border-r border-white/5 flex flex-col">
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
                  <p className="text-[9px] font-black text-gray-600 uppercase tracking-widest px-3 mt-4 mb-1">
                    {t(tab.groupKey!)}
                  </p>
                )}
                <button
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-200 text-[10px] font-black uppercase tracking-widest ${
                    activeTab === tab.id
                      ? "bg-blue-600/20 text-blue-400 border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.2)]"
                      : "text-gray-500 hover:text-gray-300 hover:bg-white/4"
                  }`}
                >
                  <div className={activeTab === tab.id ? "text-blue-400" : "text-gray-600"}>
                    {tab.icon}
                  </div>
                  <span>{t(tab.labelKey)}</span>
                </button>
              </React.Fragment>
            );
          })}
        </nav>

        {/* Sample Data Controls */}
        <div className="p-3 border-t border-white/5 space-y-2">
          {!sampleLoaded ? (
            <button
              onClick={handleLoadSample}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/20 transition-all"
            >
              <FlaskConical size={14} />
              {t("btn_load_sample")}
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
        <div className="p-3 border-t border-white/5">
          <div className="flex items-center justify-between">
            <p className="text-[10px] text-gray-500 truncate">{session?.user?.email}</p>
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
      <main className="flex-1 overflow-auto">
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
      </main>
    </div>
  );
}
