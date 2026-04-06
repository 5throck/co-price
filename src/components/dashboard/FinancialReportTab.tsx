"use client";
import React, { useState, useEffect, useMemo } from "react";
import { 
  FileText, TrendingUp, Landmark, Wallet, 
  RefreshCcw, CheckCircle2, Download, Filter 
} from "lucide-react";
import { SimulationState, Locale } from "@/lib/types";
import { formatCurrency, formatNumber } from "@/lib/i18n/currency";
import { recalculateAndSaveFinancialsAction, getFinancialsFromDbAction, YearlyFinancials } from "@/app/actions/financials";
import { useI18n } from "@/lib/i18n/I18nContext";

interface Props {
  state: SimulationState;
  type: 'IS' | 'BS' | 'CFS';
}

export default function FinancialReportTab({ state, type }: Props) {
  const { currency, locale, project } = state;
  const { t } = useI18n();
  
  const [data, setData] = useState<YearlyFinancials[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const fetchFinancials = async () => {
    if (!project?.id) return;
    setLoading(true);
    try {
      const dbData = await getFinancialsFromDbAction(project.id);
      if (dbData.length > 0) {
        // Filter by type 'IS' to get the consolidated data object we saved
        const typeData = dbData.filter(r => r.type === 'IS').map(r => r.data);
        setData(typeData);
      }
    } catch (err) {
      console.error("Failed to fetch financials", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFinancials();
  }, [project?.id]);

  const handleRecalculate = async () => {
    if (!project?.id) return;
    setSaving(true);
    try {
      const results = await recalculateAndSaveFinancialsAction(project.id, state);
      setData(results);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (err) {
      console.error("Failed to save financials", err);
    } finally {
      setSaving(false);
    }
  };

  const titleMap = {
    IS: t("fin_is"),
    BS: t("fin_bs"),
    CFS: t("fin_cfs")
  };

  const iconMap = {
    IS: <TrendingUp size={18} className="text-blue-400" />,
    BS: <Landmark size={18} className="text-purple-400" />,
    CFS: <Wallet size={18} className="text-emerald-400" />
  };

  if (loading) {
    return (
      <div className="p-16 flex flex-col items-center justify-center space-y-4 opacity-50">
        <RefreshCcw className="animate-spin text-blue-500" size={32} />
        <p className="text-[10px] font-black uppercase tracking-[0.3em]">Syncing Financial Database...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-container h-full overflow-auto no-scrollbar pt-12 pb-24 space-y-10 animate-fade-in">
        {/* Adjusted padding for unified feel */}
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 bg-white/5 rounded-xl border border-white/10">
              {iconMap[type]}
            </div>
            <h1 className="text-2xl font-black text-white uppercase tracking-tight">{titleMap[type]}</h1>
          </div>
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em]">
            Year-on-Year {type} Simulation • Verified by AIG Fiscal Agent
          </p>
        </div>

        <div className="flex items-center gap-3">
          {showSuccess && (
            <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-[10px] font-black uppercase animate-fade-in shadow-[0_0_15px_rgba(16,185,129,0.15)]">
              <CheckCircle2 size={14} /> {t("fin_update_success")}
            </div>
          )}
          <button 
            onClick={handleRecalculate}
            disabled={saving}
            className={`flex items-center gap-2 px-8 py-4 rounded-full text-[11px] font-black uppercase tracking-widest transition-all ${saving ? 'bg-gray-800 text-gray-500' : 'bg-blue-600 text-white hover:bg-blue-500 shadow-[0_0_30px_rgba(37,99,235,0.25)]'}`}
          >
            <RefreshCcw size={16} className={saving ? 'animate-spin' : ''} />
            {t("fin_recalculate")}
          </button>
        </div>
      </div>

      {data.length === 0 ? (
        <div className="py-32 text-center bg-white/3 border-2 border-dashed border-white/10 rounded-[3rem]">
          <FileText size={48} className="mx-auto mb-6 text-gray-700" />
          <p className="text-xs font-black uppercase text-gray-500 tracking-widest">{locale === 'ko' ? '데이터가 없습니다. 업데이트 버튼을 눌러 계산을 시작하십시오.' : 'No data found. Click recalculate to generate reports.'}</p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Main Table Card */}
          <div className="bg-white/3 border border-white/6 rounded-[2.5rem] overflow-hidden backdrop-blur-3xl shadow-2xl">
            <div className="overflow-x-auto no-scrollbar">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white/5 border-b border-white/10">
                    <th className="p-8 text-[11px] font-black text-gray-500 uppercase tracking-[0.25em]">{t("table_metric_column")}</th>
                    {data.map(d => (
                      <th key={d.year} className="p-8 text-center text-[11px] font-black text-white uppercase tracking-[0.2em] border-l border-white/5 bg-white/[0.02]">
                        {t("view_annual")} {d.year.toString().padStart(2, '0')}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {/* IS Content - Professional Detailed View */}
                  {type === 'IS' && (
                    <>
                      <MetricRow label={t("table_revenue")} values={data.map(d => d.revenue)} growth={data.map(d => d.revenueGrowth)} currency={currency} locale={locale} isHeader />
                      
                      <tr className="bg-white/[0.01]"><td colSpan={data.length + 1} className="p-3 px-8 text-[9px] font-black text-gray-600 uppercase tracking-widest">Cost of Sales</td></tr>
                      <MetricRow label="Variable Manufacturing Cost" values={data.map(d => d.variableCogs)} currency={currency} locale={locale} isNegative />
                      <MetricRow label="Fixed Manufacturing Cost" values={data.map(d => d.fixedCogs)} currency={currency} locale={locale} isNegative />
                      <MetricRow label="Cost of Goods Sold (Total COGS)" values={data.map(d => d.cogs)} currency={currency} locale={locale} isSubtotal isNegative />
                      
                      <MetricRow label="Gross Profit" values={data.map(d => d.grossProfit)} currency={currency} locale={locale} isHeader />
                      <MetricRow label="Gross Margin (%)" values={data.map(d => d.grossMargin * 100)} unit="%" locale={locale} isPercent />
                      
                      <tr className="bg-white/[0.01]"><td colSpan={data.length + 1} className="p-3 px-8 text-[9px] font-black text-gray-600 uppercase tracking-widest">Operating Expenses</td></tr>
                      <MetricRow label="SG&A Expenses (Operating Exp.)" values={data.map(d => d.sga)} currency={currency} locale={locale} isNegative />
                      
                      <MetricRow label="EBITDA" values={data.map(d => d.ebitda)} currency={currency} locale={locale} isSubtotal />
                      <MetricRow label={t("table_op")} values={data.map(d => d.operatingProfit)} growth={data.map(d => d.opGrowth)} currency={currency} locale={locale} isHeader />
                      <MetricRow label="Operating Margin (%)" values={data.map(d => d.margin * 100)} unit="%" locale={locale} isPercent />
                      
                      <tr className="bg-white/[0.01]"><td colSpan={data.length + 1} className="p-3 px-8 text-[9px] font-black text-gray-600 uppercase tracking-widest">Tax & Net Position</td></tr>
                      <MetricRow label="Corporate Income Tax (KR Legal)" values={data.map(d => d.taxExpense)} currency={currency} locale={locale} isNegative />
                      <MetricRow label="Net Income (After Tax)" values={data.map(d => d.netIncome)} growth={data.map(d => d.niGrowth)} currency={currency} locale={locale} isTotal />
                      <MetricRow label="Net Profit Margin (%)" values={data.map(d => d.netMargin * 100)} unit="%" locale={locale} isPercent />
                    </>
                  )}

                  {/* BS Content - Expanded Professional View */}
                  {type === 'BS' && (
                    <>
                      <tr className="bg-white/2"><td colSpan={data.length + 1} className="p-4 px-8 text-[10px] font-black text-blue-400 uppercase tracking-widest">Current Assets</td></tr>
                      <MetricRow label="Cash & Equivalents" values={data.map(d => d.cash)} currency={currency} locale={locale} />
                      <MetricRow label="Accounts Receivable (AR)" values={data.map(d => d.ar)} currency={currency} locale={locale} />
                      <MetricRow label="Inventory" values={data.map(d => d.inventory)} currency={currency} locale={locale} />
                      
                      <tr className="bg-white/2"><td colSpan={data.length + 1} className="p-4 px-8 text-[10px] font-black text-amber-400 uppercase tracking-widest">Non-Current Assets</td></tr>
                      <MetricRow label="Net Fixed Assets (PPE)" values={data.map(d => d.netFixedAssets)} currency={currency} locale={locale} />
                      
                      <MetricRow label="Total Assets" values={data.map(d => d.totalAssets)} currency={currency} locale={locale} isHeader />
                      
                      <tr className="bg-white/2"><td colSpan={data.length + 1} className="p-4 px-8 text-[10px] font-black text-purple-400 uppercase tracking-widest">Liabilities & Equity</td></tr>
                      <MetricRow label="Accounts Payable (AP)" values={data.map(d => d.ap)} currency={currency} locale={locale} isNegative />
                      <MetricRow label="Capital Stock (Paid-in)" values={data.map(d => d.capitalStock)} currency={currency} locale={locale} />
                      <MetricRow label="Retained Earnings" values={data.map(d => d.retainedEarnings)} currency={currency} locale={locale} />
                      <MetricRow label="Total Equity" values={data.map(d => d.totalEquity)} currency={currency} locale={locale} isSubtotal />
                      <MetricRow label="Total Liabilities & Equity" values={data.map(d => d.ap + d.totalEquity)} currency={currency} locale={locale} isTotal />
                    </>
                  )}

                  {/* CFS Content - Indirect Method */}
                  {type === 'CFS' && (
                    <>
                      <tr className="bg-white/2"><td colSpan={data.length + 1} className="p-4 px-8 text-[10px] font-black text-emerald-400 uppercase tracking-widest">Operating Activities</td></tr>
                      <MetricRow label="Net Income" values={data.map(d => d.netIncome)} currency={currency} locale={locale} />
                      <MetricRow label="Net Cash Flow (CFO)" values={data.map(d => d.cfo)} currency={currency} locale={locale} isSubtotal />
                      
                      <tr className="bg-white/2"><td colSpan={data.length + 1} className="p-4 px-8 text-[10px] font-black text-amber-500 uppercase tracking-widest">Investing Activities</td></tr>
                      <MetricRow label="Net Cash Flow (CFI)" values={data.map(d => d.cfi)} currency={currency} locale={locale} isSubtotal isNegative />
                      
                      <tr className="bg-white/2"><td colSpan={data.length + 1} className="p-4 px-8 text-[10px] font-black text-blue-500 uppercase tracking-widest">Financing Activities</td></tr>
                      <MetricRow label="Net Cash Flow (CFF)" values={data.map(d => d.cff)} currency={currency} locale={locale} isSubtotal />
                      
                      <MetricRow label="Net Change in Cash" values={data.map(d => d.netCashFlow)} currency={currency} locale={locale} isHeader />
                      <MetricRow label="Ending Cash Position" values={data.map(d => d.cash)} currency={currency} locale={locale} isTotal />
                    </>
                  )}
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="flex items-center gap-4 text-[10px] font-bold text-gray-600 uppercase tracking-widest italic">
            <Filter size={12} /> * Financial results are simulated based on the provided cost structure and sales volume projections.
          </div>
        </div>
      )}
    </div>
  );
}

function MetricRow({ 
  label, 
  values, 
  growth,
  currency, 
  locale, 
  isHeader = false, 
  isNegative = false, 
  isSubtotal = false,
  isTotal = false,
  isPercent = false,
  unit = ''
}: { 
  label: string; 
  values: number[]; 
  growth?: (number | undefined)[];
  currency?: any; 
  locale: Locale;
  isHeader?: boolean;
  isNegative?: boolean;
  isSubtotal?: boolean;
  isTotal?: boolean;
  isPercent?: boolean;
  unit?: string;
}) {
  return (
    <tr className={`group transition-colors ${isHeader ? 'bg-white/5' : 'hover:bg-white/2'}`}>
      <td className={`p-6 px-8 text-sm font-bold tracking-tight ${isHeader ? 'text-white' : 'text-gray-400'} ${isTotal ? 'text-blue-400 underline decoration-blue-500/30 underline-offset-8' : ''}`}>
        {label}
      </td>
      {values.map((v, i) => (
        <td key={i} className={`p-6 text-center text-sm font-black tabular-nums border-l border-white/5 ${isNegative && v > 0 ? 'text-red-400/80' : isHeader || isTotal ? 'text-white' : 'text-gray-300'} ${isPercent ? 'text-blue-300' : ''}`}>
          <div className="flex flex-col items-center gap-1">
            <span>
              {isNegative && v > 0 ? '(' : ''}
              {isPercent ? v.toFixed(1) + unit : formatCurrency(v, currency, locale)}
              {isNegative && v > 0 ? ')' : ''}
            </span>
            {growth && growth[i] !== undefined && (
              <span className={`text-[10px] font-bold ${growth[i]! > 0 ? 'text-emerald-400' : growth[i]! < 0 ? 'text-red-400' : 'text-gray-500'}`}>
                {growth[i]! > 0 ? '▲' : growth[i]! < 0 ? '▼' : ''} {(growth[i]! * 100).toFixed(1)}%
              </span>
            )}
          </div>
        </td>
      ))}
    </tr>
  );
}
