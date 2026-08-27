"use client";
import React from "react";
import { Scale, ShieldCheck, GitBranch, BookOpen, Network, ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n/I18nContext";

type Lang = "en" | "ko";

const GOV: Record<Lang, {
  subtitle: string;
  intro: string;
  policyTitle: string;
  policy: { heading: string; points: string[] }[];
  policySrc: string;
  rulesTitle: string;
  authority: { role: string; within: string; above: string; below: string }[];
  roiTitle: string;
  roi: { type: string; range: string; risk: string }[];
  mapTitle: string;
  mapIntro: string;
  mapSteps: string[];
  cycleTitle: string;
  cycleIntro: string;
  stages: { n: string; name: string; owner: string }[];
  srcNote: string;
}> = {
  en: {
    subtitle: "CHANNEL · PRICING · PROMOTION",
    intro:
      "co-price encodes distribution, pricing, and promotion governance as policy → rules → SOP, owned by the existing agent roster (see AGENTS.md → Governance Operating Model). The engine enforces it via guardrails (GUA-*) and the 8-week netROI(8w) measurement window.",
    policyTitle: "Channel, Pricing & Promotion Policy",
    policy: [
      {
        heading: "Distribution Channel Strategy",
        points: [
          "Three models per segment: Direct, Indirect/Distributor, Hybrid/Dual (default).",
          "Tiered entry gated on velocity; measure sell-through vs sell-in, not just revenue.",
          "Rules of engagement written before conflict; never undercut your own channel.",
        ],
      },
      {
        heading: "Pricing Architecture",
        points: [
          "Price waterfall is the single source of truth (List → Pocket Margin).",
          "Dual pricing: wholesale and consumer corridors, each with an explainable role.",
          "Price fences prevent cross-segment arbitrage; cost-to-serve sits in the floor.",
        ],
      },
      {
        heading: "Promotion Philosophy (TPM)",
        points: [
          "One measurable objective per promotion, set before mechanics.",
          "Budget built backward from a target ROI of 2.0×, not 'what is available'.",
          "Baseline-and-uplift measurement over an 8-week post-close window.",
        ],
      },
    ],
    policySrc: "Source: docs/channel-pricing-promotion-policy.md",
    rulesTitle: "Pricing & Promotion Operating Rules",
    authority: [
      { role: "Sales Rep", within: "≤ 8% self-serve", above: "—", below: "—" },
      { role: "Regional Manager", within: "≤ 12% w/ give-get", above: "desk-managed", below: "—" },
      { role: "Deal Desk / Pricing Lead", within: "any", above: "approves w/ rationale", below: "senior exception" },
      { role: "CFO-equivalent (Finance Lead)", within: "—", above: "—", below: "non-delegable sign-off" },
    ],
    roiTitle: "Promotion ROI Gates (TPM)",
    roi: [
      { type: "Off-invoice discount", range: "1.5×–2.5×", risk: "High" },
      { type: "Bill-back", range: "2.0×–3.5×", risk: "Medium" },
      { type: "Free goods", range: "1.8×–3.0×", risk: "Medium" },
      { type: "Consumer promo at outlet", range: "2.5×–4.5×", risk: "Low" },
      { type: "Net ROI gate (engine)", range: "≥ 2.0×", risk: "kill if below" },
    ],
    mapTitle: "MAP & Channel Conflict Enforcement",
    mapIntro:
      "Minimum Advertised Price (MAP) is the lowest publicly advertised price per SKU — set unilaterally, enforced consistently. In-cart discounts stay the retailer's discretion. MAP is currently a documented guardrail (roadmap: implement as a corridor constraint).",
    mapSteps: [
      "First violation — written notice + 48h cure window.",
      "Second (within 90 days) — suspend MDF access 30 days.",
      "Third (within 90 days) — 30-day supply restriction; continued → terminate authorized status.",
    ],
    cycleTitle: "Commercial Operating Cycle (8 stages)",
    cycleIntro:
      "A closed loop; stage 8 (netROI 8w) feeds stages 0–2 of the next cycle. Stage 6 is a user gate.",
    stages: [
      { n: "0", name: "Goal & Constraints", owner: "pm" },
      { n: "1", name: "Diagnose", owner: "market-intelligence-analyst" },
      { n: "2", name: "Select", owner: "pricing-strategist" },
      { n: "3", name: "Allocate", owner: "core-engine-dev" },
      { n: "4", name: "Trade Terms Design", owner: "finance-strategy-lead" },
      { n: "5", name: "Consumer Price Plan", owner: "pricing-strategist" },
      { n: "6", name: "Pre-Validation (USER GATE)", owner: "cpa-auditor" },
      { n: "7", name: "Execute", owner: "engagement-director" },
      { n: "8", name: "Evaluate (netROI 8w)", owner: "engagement-director" },
    ],
    srcNote: "Policy / rules / manual: docs/channel-pricing-promotion-policy.md · docs/pricing-governance-rules.md · docs/commercial-operating-manual.md",
  },
  ko: {
    subtitle: "유통 · 가격 · 프로모션",
    intro:
      "co-price는 유통·가격·프로모션 거버넌스를 정책 → 규칙 → SOP로 코드화하며, 기존 에이전트 로스터가 소유합니다(AGENTS.md → Governance Operating Model 참조). 엔진은 가드레일(GUA-*)과 8주 netROI(8w) 측정 창으로 이를 집행합니다.",
    policyTitle: "유통·가격·프로모션 정책",
    policy: [
      {
        heading: "유통 채널 전략",
        points: [
          "세그먼트별 3가지 모델: 직접(Direct), 간접/유통(Distributor), 하이브리드/듀얼(기본).",
          "진입은 velocity(판매속도) 기준 단계적 게이팅; 매출이 아닌 sell-through vs sell-in 측정.",
          "갈등 발생 전 규칙 수립; 자사 채널을 스스로 깎지 않음.",
        ],
      },
      {
        heading: "가격 아키텍처",
        points: [
          "가격 폭포(Price Waterfall)가 유일한 진실 원천(리스트 → 포켓 마진).",
          "듀얼 가격: 도매·소비자 복도 각각 설명 가능한 역할 보유.",
          "가격 펜스로 교차 세그먼트 차익거래 방지; 서비스 비용은 하한에 반영.",
        ],
      },
      {
        heading: "프로모션 철학 (TPM)",
        points: [
          "프로모션당 하나의 측정 가능 목표, 메커니즘 설계 전 확정.",
          "예산은 가용분이 아닌 목표 ROI 2.0× 역산으로 편성.",
          "8주 사후 관찰 창 기준 기준-대비 상승(uplift) 측정.",
        ],
      },
    ],
    policySrc: "출처: docs/channel-pricing-promotion-policy.md",
    rulesTitle: "가격·프로모션 운영 규칙",
    authority: [
      { role: "영업 사원", within: "≤ 8% 셀프 승인", above: "—", below: "—" },
      { role: "지역 관리자", within: "≤ 12% (양보-획득)", above: "데스크 관리", below: "—" },
      { role: "딜 데스크 / 가격 리드", within: "전체", above: "사유 포함 승인", below: "임원 예외" },
      { role: "CFO 격 (재무 리드)", within: "—", above: "—", below: "non-delegable 승인" },
    ],
    roiTitle: "프로모션 ROI 게이트 (TPM)",
    roi: [
      { type: "인보이스 외 할인", range: "1.5×–2.5×", risk: "높음" },
      { type: "Bill-back", range: "2.0×–3.5×", risk: "중간" },
      { type: "증정품", range: "1.8×–3.0×", risk: "중간" },
      { type: "매장 소비자 프로모션", range: "2.5×–4.5×", risk: "낮음" },
      { type: "순 ROI 게이트 (엔진)", range: "≥ 2.0×", risk: "미달 시 중단" },
    ],
    mapTitle: "MAP 및 채널 갈등 집행",
    mapIntro:
      "최저광고가(MAP)는 SKU별 공개 광고 최저가로, 일방적으로 설정하고 일관되게 집행합니다. 장바구니 할인은 소매업체 재량입니다. MAP은 현재 문서화된 가드레일(로드맵: 복도 제약으로 구현).",
    mapSteps: [
      "1차 위반 — 서면 통지 + 48시간 시정 기한.",
      "2차 (90일 이내) — MDF 접근 30일 정지.",
      "3차 (90일 이내) — 30일 공급 제한; 지속 시 공식 지위 종료.",
    ],
    cycleTitle: "상업 운영 사이클 (8단계)",
    cycleIntro:
      "폐루프이며, 8단계(netROI 8w)는 다음 사이클 0–2단계로 환류됩니다. 6단계는 사용자 게이트입니다.",
    stages: [
      { n: "0", name: "목표·제약", owner: "pm" },
      { n: "1", name: "진단", owner: "market-intelligence-analyst" },
      { n: "2", name: "선정", owner: "pricing-strategist" },
      { n: "3", name: "배분", owner: "core-engine-dev" },
      { n: "4", name: "도매 조건 설계", owner: "finance-strategy-lead" },
      { n: "5", name: "소비자가 경로", owner: "pricing-strategist" },
      { n: "6", name: "사전검증 (사용자 게이트)", owner: "cpa-auditor" },
      { n: "7", name: "집행", owner: "engagement-director" },
      { n: "8", name: "평가 (netROI 8w)", owner: "engagement-director" },
    ],
    srcNote: "정책 / 규칙 / 매뉴얼: docs/channel-pricing-promotion-policy.md · docs/pricing-governance-rules.md · docs/commercial-operating-manual.md",
  },
};

export default function GovernanceTab() {
  const { locale } = useI18n();
  const c = GOV[(locale === "ko" ? "ko" : "en")];

  return (
    <div className="dashboard-container h-full overflow-auto no-scrollbar pt-12 pb-24 space-y-10 animate-fade-in text-white">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-4 border-b border-white/5">
        <div className="space-y-1">
          <h1 className="text-3xl font-black uppercase tracking-tight text-gradient">
            Governance
          </h1>
          <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-bold pl-1">
            {c.subtitle}
          </p>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-gray-500 uppercase tracking-widest">
          <Scale size={14} className="text-blue-400" />
          Policy → Rules → SOP
        </div>
      </div>

      <p className="text-[11px] text-gray-400 leading-relaxed max-w-3xl">{c.intro}</p>

      {/* Policy section */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Network size={16} className="text-blue-400" />
          <h2 className="text-lg font-black uppercase tracking-tight">{c.policyTitle}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {c.policy.map((block) => (
            <div key={block.heading} className="card p-5 space-y-3 border border-white/5 hover:border-blue-500/20 glass-effect">
              <h3 className="text-sm font-black text-white/90 uppercase tracking-tight">{block.heading}</h3>
              <ul className="space-y-2">
                {block.points.map((p) => (
                  <li key={p} className="flex gap-2 text-[11px] text-gray-400 leading-relaxed">
                    <span className="text-blue-400 mt-1">▹</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="text-[9px] text-gray-600 uppercase tracking-wider">{c.policySrc}</p>
      </section>

      {/* Rules section */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <ShieldCheck size={16} className="text-blue-400" />
          <h2 className="text-lg font-black uppercase tracking-tight">{c.rulesTitle}</h2>
        </div>

        {/* Authority matrix */}
        <div className="card p-5 border border-white/5 glass-effect overflow-hidden">
          <h3 className="text-xs font-black uppercase tracking-widest text-gray-300 mb-3">Discount Authority Matrix</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-[11px]">
              <thead>
                <tr className="text-gray-500 uppercase tracking-wider border-b border-white/10">
                  <th className="text-left py-2 pr-4">Role</th>
                  <th className="text-left py-2 pr-4">Within Corridor</th>
                  <th className="text-left py-2 pr-4">Above Corridor</th>
                  <th className="text-left py-2">Below Floor</th>
                </tr>
              </thead>
              <tbody>
                {c.authority.map((row) => (
                  <tr key={row.role} className="border-b border-white/5">
                    <td className="py-2 pr-4 font-bold text-white/90">{row.role}</td>
                    <td className="py-2 pr-4 text-gray-400">{row.within}</td>
                    <td className="py-2 pr-4 text-gray-400">{row.above}</td>
                    <td className="py-2 text-gray-400">{row.below}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ROI gates */}
        <div className="card p-5 border border-white/5 glass-effect overflow-hidden">
          <h3 className="text-xs font-black uppercase tracking-widest text-gray-300 mb-3">{c.roiTitle}</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-[11px]">
              <thead>
                <tr className="text-gray-500 uppercase tracking-wider border-b border-white/10">
                  <th className="text-left py-2 pr-4">Promotion type</th>
                  <th className="text-left py-2 pr-4">ROI range</th>
                  <th className="text-left py-2">Forward-buy risk</th>
                </tr>
              </thead>
              <tbody>
                {c.roi.map((row) => (
                  <tr key={row.type} className="border-b border-white/5">
                    <td className="py-2 pr-4 font-bold text-white/90">{row.type}</td>
                    <td className="py-2 pr-4 text-gray-400">{row.range}</td>
                    <td className="py-2 text-gray-400">{row.risk}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* MAP 3-strikes */}
        <div className="card p-5 border border-white/5 glass-effect space-y-3">
          <h3 className="text-xs font-black uppercase tracking-widest text-gray-300">{c.mapTitle}</h3>
          <p className="text-[11px] text-gray-400 leading-relaxed">{c.mapIntro}</p>
          <div className="flex flex-col gap-3">
            {c.mapSteps.map((step, i) => (
              <div key={step} className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 text-[10px] font-black shrink-0">
                  {i + 1}
                </div>
                <p className="text-[11px] text-gray-400 leading-relaxed">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cycle section */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <GitBranch size={16} className="text-blue-400" />
          <h2 className="text-lg font-black uppercase tracking-tight">{c.cycleTitle}</h2>
        </div>
        <p className="text-[11px] text-gray-400 leading-relaxed max-w-3xl">{c.cycleIntro}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {c.stages.map((s, i) => (
            <React.Fragment key={s.n}>
              <div className="card p-4 space-y-2 border border-white/5 hover:border-blue-500/20 glass-effect relative">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 text-[11px] font-black">
                    {s.n}
                  </span>
                  <span className="text-sm font-black text-white/90">{s.name}</span>
                </div>
                <span className="text-[9px] font-bold text-gray-500 uppercase tracking-wider block">
                  owner: {s.owner}
                </span>
                {i < c.stages.length - 1 && (
                  <ArrowRight size={12} className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 text-gray-700" />
                )}
              </div>
            </React.Fragment>
          ))}
        </div>
      </section>

      <p className="text-[9px] text-gray-600 uppercase tracking-wider flex items-center gap-2">
        <BookOpen size={12} />
        {c.srcNote}
      </p>
    </div>
  );
}
