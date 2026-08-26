"use client";

/**
 * Wholesale/Retail Pricing Tab
 * 도매(Wholesale) 거래선과 소매(Retail) 채널을 구분하여 가격/프로모션 정책을 관리하는 UI
 */
import React, { useCallback, useEffect, useState } from "react";
import { 
  Loader2, Plus, Trash2, Store, Building2, 
  ChevronDown, ChevronRight, Tag, Percent,
  Package, TrendingUp, Users
} from "lucide-react";
import { useI18n } from "@/lib/i18n/I18nContext";
import {
  deletePricingConfigAction,
  listConsumerPricePlansAction,
  listTradeTermsAction,
  saveConsumerPricePlanAction,
  saveTradeTermAction,
  togglePricingConfigAction,
} from "@/app/actions/policies";

interface WholesaleRetailTabProps {
  projectId?: string;
  state?: any;
  onStateChange?: (state: any) => void;
}

// 도매 거래선 타입
interface WholesaleTradeLine {
  id: string;
  name: string;
  type: "distributor" | "wholesaler" | "agent";
  region: string;
  minOrderQty: number;
  paymentTerms: string;
  active: boolean;
}

// 소매 채널 타입
interface RetailChannel {
  id: string;
  name: string;
  type: "online" | "offline" | "hybrid";
  commissionRate: number;
  supplyRate: number;
  mixRatio: number;
  active: boolean;
}

// 가격 정책 타입
interface PricingPolicy {
  id: string;
  tradeLineId?: string;
  channelId?: string;
  kind: "wholesale" | "retail";
  policyType: string;
  params: any;
  effectiveFrom?: number;
  active: boolean;
  createdAt: Date;
}

// 샘플 도매 거래선 데이터
const SAMPLE_WHOLESALE_TRADE_LINES: WholesaleTradeLine[] = [
  {
    id: "wtl-1",
    name: "대한유통 (주)",
    type: "distributor",
    region: "수도권",
    minOrderQty: 500,
    paymentTerms: "월말 정산",
    active: true,
  },
  {
    id: "wtl-2",
    name: "한국도매상",
    type: "wholesaler",
    region: "전국",
    minOrderQty: 1000,
    paymentTerms: "30일 결제",
    active: true,
  },
  {
    id: "wtl-3",
    name: "K-Beauty 에이전시",
    type: "agent",
    region: "해외 (동남아)",
    minOrderQty: 2000,
    paymentTerms: "선적 후 60일",
    active: true,
  },
];

// 샘플 소매 채널 데이터
const SAMPLE_RETAIL_CHANNELS: RetailChannel[] = [
  {
    id: "rc-1",
    name: "자사몰 (D2C)",
    type: "online",
    commissionRate: 0.03,
    supplyRate: 0.72,
    mixRatio: 0.25,
    active: true,
  },
  {
    id: "rc-2",
    name: "쿠팡",
    type: "online",
    commissionRate: 0.12,
    supplyRate: 0.55,
    mixRatio: 0.30,
    active: true,
  },
  {
    id: "rc-3",
    name: "네이버 스마트스토어",
    type: "online",
    commissionRate: 0.06,
    supplyRate: 0.60,
    mixRatio: 0.20,
    active: true,
  },
  {
    id: "rc-4",
    name: "올리브영",
    type: "offline",
    commissionRate: 0.15,
    supplyRate: 0.45,
    mixRatio: 0.15,
    active: true,
  },
  {
    id: "rc-5",
    name: "인스타그램 숍",
    type: "online",
    commissionRate: 0.05,
    supplyRate: 0.68,
    mixRatio: 0.10,
    active: true,
  },
];

// 도매 정책 타입
const WHOLESALE_POLICY_TYPES = [
  { value: "quantity_tier", label: "수량별 할인", icon: Package },
  { value: "revenue_rebate", label: "매출 리베이트", icon: TrendingUp },
  { value: "promotion_allowance", label: "프로모션 지원금", icon: Tag },
];

// 소매 정책 타입
const RETAIL_POLICY_TYPES = [
  { value: "edlp", label: "EDLP (Every Day Low Price)", icon: Tag },
  { value: "high_low", label: "High-Low 프로모션", icon: Percent },
  { value: "markdown", label: "Markdown (시즌할인)", icon: TrendingUp },
  { value: "dynamic", label: "Dynamic Pricing", icon: TrendingUp },
];

export default function WholesaleRetailTab({ projectId, state, onStateChange }: WholesaleRetailTabProps) {
  const { t } = useI18n();
  const [activeSection, setActiveSection] = useState<"wholesale" | "retail">("wholesale");
  const [wholesaleTradeLines, setWholesaleTradeLines] = useState<WholesaleTradeLine[]>(SAMPLE_WHOLESALE_TRADE_LINES);
  const [retailChannels, setRetailChannels] = useState<RetailChannel[]>(SAMPLE_RETAIL_CHANNELS);
  const [wholesalePolicies, setWholesalePolicies] = useState<PricingPolicy[]>([]);
  const [retailPolicies, setRetailPolicies] = useState<PricingPolicy[]>([]);
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 도매 정책 폼
  const [wholesaleForm, setWholesaleForm] = useState({
    tradeLineId: "",
    policyType: "quantity_tier",
    params: "{}",
  });

  // 소매 정책 폼
  const [retailForm, setRetailForm] = useState({
    channelId: "",
    policyType: "edlp",
    params: "{}",
  });

  const toggleExpanded = (id: string) => {
    setExpandedItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  // 도매 정책 생성
  const createWholesalePolicy = useCallback(async () => {
    if (!projectId || busy || !wholesaleForm.tradeLineId) return;
    setBusy(true);
    setError(null);
    try {
      const newPolicy: PricingPolicy = {
        id: `wp-${Date.now()}`,
        tradeLineId: wholesaleForm.tradeLineId,
        kind: "wholesale",
        policyType: wholesaleForm.policyType,
        params: JSON.parse(wholesaleForm.params || "{}"),
        active: true,
        createdAt: new Date(),
      };
      setWholesalePolicies((prev) => [...prev, newPolicy]);
      setWholesaleForm({ tradeLineId: "", policyType: "quantity_tier", params: "{}" });
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }, [projectId, busy, wholesaleForm]);

  // 소매 정책 생성
  const createRetailPolicy = useCallback(async () => {
    if (!projectId || busy || !retailForm.channelId) return;
    setBusy(true);
    setError(null);
    try {
      const newPolicy: PricingPolicy = {
        id: `rp-${Date.now()}`,
        channelId: retailForm.channelId,
        kind: "retail",
        policyType: retailForm.policyType,
        params: JSON.parse(retailForm.params || "{}"),
        active: true,
        createdAt: new Date(),
      };
      setRetailPolicies((prev) => [...prev, newPolicy]);
      setRetailForm({ channelId: "", policyType: "edlp", params: "{}" });
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }, [projectId, busy, retailForm]);

  // 정책 삭제
  const deletePolicy = useCallback((kind: "wholesale" | "retail", id: string) => {
    if (kind === "wholesale") {
      setWholesalePolicies((prev) => prev.filter((p) => p.id !== id));
    } else {
      setRetailPolicies((prev) => prev.filter((p) => p.id !== id));
    }
  }, []);

  // 정책 토글
  const togglePolicy = useCallback((kind: "wholesale" | "retail", id: string) => {
    if (kind === "wholesale") {
      setWholesalePolicies((prev) =>
        prev.map((p) => (p.id === id ? { ...p, active: !p.active } : p))
      );
    } else {
      setRetailPolicies((prev) =>
        prev.map((p) => (p.id === id ? { ...p, active: !p.active } : p))
      );
    }
  }, []);

  // 도매 거래선 이름 가져오기
  const getWholesaleTradeLineName = (id: string) => {
    const tl = wholesaleTradeLines.find((t) => t.id === id);
    return tl?.name || id;
  };

  // 소매 채널 이름 가져오기
  const getRetailChannelName = (id: string) => {
    const ch = retailChannels.find((c) => c.id === id);
    return ch?.name || id;
  };

  return (
    <div className="p-6 space-y-6 max-w-6xl">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">도매/소매 가격 정책 관리</h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveSection("wholesale")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeSection === "wholesale"
                ? "bg-blue-600 text-white"
                : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10"
            }`}
          >
            <Building2 size={16} />
            도매 (Wholesale)
          </button>
          <button
            type="button"
            onClick={() => setActiveSection("retail")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeSection === "retail"
                ? "bg-emerald-600 text-white"
                : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10"
            }`}
          >
            <Store size={16} />
            소매 (Retail)
          </button>
        </div>
      </div>

      {error && (
        <div className="px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-lg text-sm text-red-400">
          {error}
        </div>
      )}

      {/* 도매 (Wholesale) 섹션 */}
      {activeSection === "wholesale" && (
        <div className="space-y-6">
          {/* 도매 거래선 목록 */}
          <section className="border border-white/10 rounded-lg overflow-hidden bg-white/[0.02]">
            <div className="px-4 py-3 border-b border-white/5 bg-white/[0.02]">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <Building2 size={16} className="text-blue-400" />
                도매 거래선 목록
              </h3>
            </div>
            <div className="divide-y divide-white/5">
              {wholesaleTradeLines.map((tl) => (
                <div key={tl.id} className="px-4 py-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => toggleExpanded(tl.id)}
                        className="text-gray-400 hover:text-white"
                      >
                        {expandedItems.has(tl.id) ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                      </button>
                      <div>
                        <p className="text-sm font-medium text-white">{tl.name}</p>
                        <p className="text-xs text-gray-500">
                          {tl.type === "distributor" ? "대리점" : tl.type === "wholesaler" ? "도매상" : "에이전시"} · {tl.region}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-400">
                      <span>최소주문: {tl.minOrderQty.toLocaleString()}개</span>
                      <span>결제조건: {tl.paymentTerms}</span>
                      <div
                        className={`w-2 h-2 rounded-full ${
                          tl.active ? "bg-emerald-400" : "bg-gray-600"
                        }`}
                      />
                    </div>
                  </div>
                  
                  {/* 확장된 내용 - 해당 거래선의 정책 목록 */}
                  {expandedItems.has(tl.id) && (
                    <div className="mt-3 ml-7 space-y-2">
                      <p className="text-xs text-gray-500 mb-2">적용된 가격 정책:</p>
                      {wholesalePolicies
                        .filter((p) => p.tradeLineId === tl.id)
                        .map((policy) => (
                          <div
                            key={policy.id}
                            className="flex items-center justify-between px-3 py-2 bg-white/[0.03] rounded-lg border border-white/5"
                          >
                            <div className="flex items-center gap-2">
                              <Tag size={12} className="text-blue-400" />
                              <span className="text-xs text-white">
                                {WHOLESALE_POLICY_TYPES.find((pt) => pt.value === policy.policyType)?.label || policy.policyType}
                              </span>
                              {!policy.active && (
                                <span className="text-[10px] text-red-400 bg-red-500/10 px-1.5 py-0.5 rounded">
                                  비활성
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => togglePolicy("wholesale", policy.id)}
                                className="text-xs text-blue-300 hover:text-blue-200"
                              >
                                {policy.active ? "OFF" : "ON"}
                              </button>
                              <button
                                type="button"
                                onClick={() => deletePolicy("wholesale", policy.id)}
                                className="text-gray-500 hover:text-red-400"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          </div>
                        ))}
                      {wholesalePolicies.filter((p) => p.tradeLineId === tl.id).length === 0 && (
                        <p className="text-xs text-gray-600 italic">적용된 정책이 없습니다.</p>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* 도매 정책 생성 */}
          <section className="border border-white/10 rounded-lg p-4 space-y-4 bg-white/[0.02]">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <Plus size={16} className="text-blue-400" />
              도매 가격 정책 추가
            </h3>
            
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs text-gray-400 mb-1">거래선 선택</label>
                <select
                  value={wholesaleForm.tradeLineId}
                  onChange={(e) => setWholesaleForm((f) => ({ ...f, tradeLineId: e.target.value }))}
                  className="w-full bg-black/40 border border-white/15 rounded-md px-3 py-2 text-sm text-white"
                >
                  <option value="">거래선 선택...</option>
                  {wholesaleTradeLines.map((tl) => (
                    <option key={tl.id} value={tl.id}>
                      {tl.name} ({tl.region})
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-xs text-gray-400 mb-1">정책 유형</label>
                <select
                  value={wholesaleForm.policyType}
                  onChange={(e) => setWholesaleForm((f) => ({ ...f, policyType: e.target.value }))}
                  className="w-full bg-black/40 border border-white/15 rounded-md px-3 py-2 text-sm text-white"
                >
                  {WHOLESALE_POLICY_TYPES.map((pt) => (
                    <option key={pt.value} value={pt.value}>
                      {pt.label}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="flex items-end">
                <button
                  type="button"
                  onClick={createWholesalePolicy}
                  disabled={busy || !wholesaleForm.tradeLineId}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm rounded-md bg-blue-600/70 hover:bg-blue-600 text-white disabled:opacity-40"
                >
                  {busy ? <Loader2 size={14} className="animate-spin" /> : <Plus size={14} />}
                  정책 추가
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1">정책 파라미터 (JSON)</label>
              <textarea
                value={wholesaleForm.params}
                onChange={(e) => setWholesaleForm((f) => ({ ...f, params: e.target.value }))}
                rows={3}
                spellCheck={false}
                placeholder={
                  wholesaleForm.policyType === "quantity_tier"
                    ? '{"tiers":[{"minQty":500,"pct":0.10},{"minQty":1000,"pct":0.15}]}'
                    : wholesaleForm.policyType === "revenue_rebate"
                    ? '{"minRevenueYTD":10000000,"pct":0.03}'
                    : '{"pct":0.05,"months":[3,6,9,12]}'
                }
                className="w-full bg-black/40 border border-white/15 rounded-md p-3 text-sm text-gray-200 font-mono"
              />
            </div>
          </section>
        </div>
      )}

      {/* 소매 (Retail) 섹션 */}
      {activeSection === "retail" && (
        <div className="space-y-6">
          {/* 소매 채널 목록 */}
          <section className="border border-white/10 rounded-lg overflow-hidden bg-white/[0.02]">
            <div className="px-4 py-3 border-b border-white/5 bg-white/[0.02]">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <Store size={16} className="text-emerald-400" />
                소매 채널 목록
              </h3>
            </div>
            <div className="divide-y divide-white/5">
              {retailChannels.map((ch) => (
                <div key={ch.id} className="px-4 py-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => toggleExpanded(ch.id)}
                        className="text-gray-400 hover:text-white"
                      >
                        {expandedItems.has(ch.id) ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                      </button>
                      <div>
                        <p className="text-sm font-medium text-white">{ch.name}</p>
                        <p className="text-xs text-gray-500">
                          {ch.type === "online" ? "온라인" : ch.type === "offline" ? "오프라인" : "하이브리드"} · 수수료: {(ch.commissionRate * 100).toFixed(1)}%
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-400">
                      <span>공급가율: {(ch.supplyRate * 100).toFixed(0)}%</span>
                      <span>매출비중: {(ch.mixRatio * 100).toFixed(0)}%</span>
                      <div
                        className={`w-2 h-2 rounded-full ${
                          ch.active ? "bg-emerald-400" : "bg-gray-600"
                        }`}
                      />
                    </div>
                  </div>
                  
                  {/* 확장된 내용 - 해당 채널의 정책 목록 */}
                  {expandedItems.has(ch.id) && (
                    <div className="mt-3 ml-7 space-y-2">
                      <p className="text-xs text-gray-500 mb-2">적용된 가격 정책:</p>
                      {retailPolicies
                        .filter((p) => p.channelId === ch.id)
                        .map((policy) => (
                          <div
                            key={policy.id}
                            className="flex items-center justify-between px-3 py-2 bg-white/[0.03] rounded-lg border border-white/5"
                          >
                            <div className="flex items-center gap-2">
                              <Tag size={12} className="text-emerald-400" />
                              <span className="text-xs text-white">
                                {RETAIL_POLICY_TYPES.find((pt) => pt.value === policy.policyType)?.label || policy.policyType}
                              </span>
                              {!policy.active && (
                                <span className="text-[10px] text-red-400 bg-red-500/10 px-1.5 py-0.5 rounded">
                                  비활성
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => togglePolicy("retail", policy.id)}
                                className="text-xs text-blue-300 hover:text-blue-200"
                              >
                                {policy.active ? "OFF" : "ON"}
                              </button>
                              <button
                                type="button"
                                onClick={() => deletePolicy("retail", policy.id)}
                                className="text-gray-500 hover:text-red-400"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          </div>
                        ))}
                      {retailPolicies.filter((p) => p.channelId === ch.id).length === 0 && (
                        <p className="text-xs text-gray-600 italic">적용된 정책이 없습니다.</p>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* 소매 정책 생성 */}
          <section className="border border-white/10 rounded-lg p-4 space-y-4 bg-white/[0.02]">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <Plus size={16} className="text-emerald-400" />
              소매 가격 정책 추가
            </h3>
            
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs text-gray-400 mb-1">채널 선택</label>
                <select
                  value={retailForm.channelId}
                  onChange={(e) => setRetailForm((f) => ({ ...f, channelId: e.target.value }))}
                  className="w-full bg-black/40 border border-white/15 rounded-md px-3 py-2 text-sm text-white"
                >
                  <option value="">채널 선택...</option>
                  {retailChannels.map((ch) => (
                    <option key={ch.id} value={ch.id}>
                      {ch.name} ({ch.type === "online" ? "온라인" : "오프라인"})
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-xs text-gray-400 mb-1">정책 유형</label>
                <select
                  value={retailForm.policyType}
                  onChange={(e) => setRetailForm((f) => ({ ...f, policyType: e.target.value }))}
                  className="w-full bg-black/40 border border-white/15 rounded-md px-3 py-2 text-sm text-white"
                >
                  {RETAIL_POLICY_TYPES.map((pt) => (
                    <option key={pt.value} value={pt.value}>
                      {pt.label}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="flex items-end">
                <button
                  type="button"
                  onClick={createRetailPolicy}
                  disabled={busy || !retailForm.channelId}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm rounded-md bg-emerald-600/70 hover:bg-emerald-600 text-white disabled:opacity-40"
                >
                  {busy ? <Loader2 size={14} className="animate-spin" /> : <Plus size={14} />}
                  정책 추가
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1">정책 파라미터 (JSON)</label>
              <textarea
                value={retailForm.params}
                onChange={(e) => setRetailForm((f) => ({ ...f, params: e.target.value }))}
                rows={3}
                spellCheck={false}
                placeholder={
                  retailForm.policyType === "edlp"
                    ? '{"baseDiscountRate":0.10,"loyaltyDiscount":0.05}'
                    : retailForm.policyType === "high_low"
                    ? '{"windows":[{"months":[3,6,9,12],"depthPct":0.20}]}'
                    : retailForm.policyType === "markdown"
                    ? '{"steps":[{"fromMonth":3,"dropPct":0.30},{"fromMonth":4,"dropPct":0.50}]}'
                    : '{"rules":[{"trigger":"demand_index",">",threshold":1.2,"adjustPct":0.10}],"floorPct":0.7,"ceilPct":1.3}'
                }
                className="w-full bg-black/40 border border-white/15 rounded-md p-3 text-sm text-gray-200 font-mono"
              />
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
