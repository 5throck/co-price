// ============================================================
// AIG Platform — K-Beauty Cosmetics Sample Data
// Target: 10대/20대 Z세대/밀레니얼 타겟 K-Beauty 브랜드
//
// NOTE: ALL FINANCIAL VALUES ARE HELD IN KRW (BASE CURRENCY)
// Exchange Rate (USD/KRW): 1,350
// ============================================================

import { SimulationState, ChannelConfig, ProductInfo, LaborItem, CostItem, SimulationConfig } from './types';

const USD_KRW = 1350;

// K-Beauty 유통 채널 설정
export const KBEAUTY_CHANNELS: ChannelConfig[] = [
  {
    id: 'own_mall',
    name: '자사몰 (D2C)',
    supplyRate: 0.72,      // 공급가율: 72%
    commissionRate: 0.03,  // 수수료: 3%
    mixRatio: 0.25,        // 매출 비중: 25%
    enabled: true,
  },
  {
    id: 'coupang',
    name: '쿠팡',
    supplyRate: 0.55,      // 공급가율: 55%
    commissionRate: 0.12,  // 수수료: 12%
    mixRatio: 0.30,        // 매출 비중: 30%
    enabled: true,
  },
  {
    id: 'naver',
    name: '네이버 스마트스토어',
    supplyRate: 0.60,      // 공급가율: 60%
    commissionRate: 0.06,  // 수수료: 6%
    mixRatio: 0.20,        // 매출 비중: 20%
    enabled: true,
  },
  {
    id: 'oliveyoung',
    name: '올리브영',
    supplyRate: 0.45,      // 공급가율: 45% (매장 입점비 고려)
    commissionRate: 0.15,  // 수수료: 15%
    mixRatio: 0.15,        // 매출 비중: 15%
    enabled: true,
  },
  {
    id: 'instagram',
    name: '인스타그램 숍',
    supplyRate: 0.68,      // 공급가율: 68%
    commissionRate: 0.05,  // 수수료: 5%
    mixRatio: 0.10,        // 매출 비중: 10%
    enabled: true,
  },
];

// K-Beauty 제품 라인업
export const KBEAUTY_PRODUCTS: ProductInfo[] = [
  {
    id: 'kbeauty-toner',
    name: 'ática 히알루론산 토너 (10대 타겟)',
    msrp: 18000 / USD_KRW,  // 18,000원
    fixedBOM: [
      { 
        id: 'fb-toner-1', 
        name: 'PLIT 공장 설비 투자', 
        costQuadrant: 'directFixed', 
        investmentAmount: 80000000 / USD_KRW,  // 8천만원
        totalProductionCapacity: 500000, 
        depreciationYears: 5 
      },
    ],
    variableBOM: [
      { id: 'vb-toner-1', name: '히알루론산 원료', unitCost: 2200 / USD_KRW, annualIncreaseRate: 0.05, costQuadrant: 'directVariable' },
      { id: 'vb-toner-2', name: '정제수', unitCost: 150 / USD_KRW, annualIncreaseRate: 0.02, costQuadrant: 'directVariable' },
      { id: 'vb-toner-3', name: '용기 (PET 200ml)', unitCost: 1800 / USD_KRW, annualIncreaseRate: 0.03, costQuadrant: 'directVariable' },
      { id: 'vb-toner-4', name: '라벨 & 박스', unitCost: 800 / USD_KRW, annualIncreaseRate: 0.02, costQuadrant: 'indirectVariable' },
      { id: 'vb-toner-5', name: '물류 & QC', unitCost: 1500 / USD_KRW, annualIncreaseRate: 0.04, costQuadrant: 'directVariable' },
    ],
    yearlyTargetQty: 150000,  // 연간 15만개
    volumeGrowth: { mode: 'annual_rate', annualGrowthRate: 1.2 },  // 연 120% 성장
    seasonalityPreset: 'fmcg',
    customSeasonality: [0.8, 0.7, 0.9, 1.0, 1.0, 0.9, 0.8, 0.9, 1.1, 1.2, 1.5, 1.8],  // 화장품 비수기/성수기
    useGlobalChannels: true,
    investment: 80000000 / USD_KRW,
    depreciationYears: 5,
    maxCapacity: 200000,
    launchYear: 1,
    launchMonth: 1,
    discontinueYear: 5,
    discontinueMonth: 12,
  },
  {
    id: 'kbeauty-serum',
    name: 'ática 레티놀 세럼 (20대 타겟)',
    msrp: 42000 / USD_KRW,  // 42,000원
    fixedBOM: [
      { 
        id: 'fb-serum-1', 
        name: 'PLIT 공장 설비 투자', 
        costQuadrant: 'directFixed', 
        investmentAmount: 120000000 / USD_KRW,  // 1.2억원
        totalProductionCapacity: 300000, 
        depreciationYears: 5 
      },
    ],
    variableBOM: [
      { id: 'vb-serum-1', name: '레티놀 원료', unitCost: 8500 / USD_KRW, annualIncreaseRate: 0.06, costQuadrant: 'directVariable' },
      { id: 'vb-serum-2', name: '나이아신아마이드', unitCost: 3200 / USD_KRW, annualIncreaseRate: 0.04, costQuadrant: 'directVariable' },
      { id: 'vb-serum-3', name: '유리팩 (30ml)', unitCost: 2800 / USD_KRW, annualIncreaseRate: 0.03, costQuadrant: 'directVariable' },
      { id: 'vb-serum-4', name: '라벨 & 박스', unitCost: 1200 / USD_KRW, annualIncreaseRate: 0.02, costQuadrant: 'indirectVariable' },
      { id: 'vb-serum-5', name: '물류 & QC', unitCost: 2000 / USD_KRW, annualIncreaseRate: 0.04, costQuadrant: 'directVariable' },
    ],
    yearlyTargetQty: 80000,  // 연간 8만개
    volumeGrowth: { mode: 'annual_rate', annualGrowthRate: 0.8 },  // 연 80% 성장
    seasonalityPreset: 'fmcg',
    customSeasonality: [0.9, 0.8, 1.0, 1.0, 1.1, 1.0, 0.9, 1.0, 1.1, 1.2, 1.4, 1.6],
    useGlobalChannels: true,
    investment: 120000000 / USD_KRW,
    depreciationYears: 5,
    maxCapacity: 120000,
    launchYear: 1,
    launchMonth: 3,  // 3월 론칭
    discontinueYear: 5,
    discontinueMonth: 12,
  },
  {
    id: 'kbeauty-sunscreen',
    name: 'ática 선크림 SPF50+ (전 타겟)',
    msrp: 22000 / USD_KRW,  // 22,000원
    fixedBOM: [
      { 
        id: 'fb-sun-1', 
        name: 'PLIT 공장 설비 투자', 
        costQuadrant: 'directFixed', 
        investmentAmount: 60000000 / USD_KRW,  // 6천만원
        totalProductionCapacity: 400000, 
        depreciationYears: 5 
      },
    ],
    variableBOM: [
      { id: 'vb-sun-1', name: '자외선차단제 원료', unitCost: 4500 / USD_KRW, annualIncreaseRate: 0.04, costQuadrant: 'directVariable' },
      { id: 'vb-sun-2', name: '에멀전 기지', unitCost: 1800 / USD_KRW, annualIncreaseRate: 0.03, costQuadrant: 'directVariable' },
      { id: 'vb-sun-3', name: '튜브 용기 (50ml)', unitCost: 1500 / USD_KRW, annualIncreaseRate: 0.02, costQuadrant: 'directVariable' },
      { id: 'vb-sun-4', name: '라벨 & 박스', unitCost: 900 / USD_KRW, annualIncreaseRate: 0.02, costQuadrant: 'indirectVariable' },
      { id: 'vb-sun-5', name: '물류 & QC', unitCost: 1800 / USD_KRW, annualIncreaseRate: 0.04, costQuadrant: 'directVariable' },
    ],
    yearlyTargetQty: 200000,  // 연간 20만개
    volumeGrowth: { mode: 'annual_rate', annualGrowthRate: 1.0 },  // 연 100% 성장
    seasonalityPreset: 'fmcg',
    customSeasonality: [0.6, 0.7, 1.0, 1.2, 1.5, 1.8, 1.8, 1.5, 1.2, 1.0, 0.7, 0.5],  // 여름 성수기
    useGlobalChannels: true,
    investment: 60000000 / USD_KRW,
    depreciationYears: 5,
    maxCapacity: 150000,
    launchYear: 1,
    launchMonth: 3,  // 봄철 론칭
    discontinueYear: 5,
    discontinueMonth: 12,
  },
];

// K-Beauty 인력 구성
export const KBEAUTY_LABOR: LaborItem[] = [
  {
    id: 'labor-ceo',
    category: 'Exec',
    title: '대표이사 (CEO)',
    count: 1,
    baseSalary: 5000000 / USD_KRW,  // 500만원
    bonusRatio: 0.25,
    benefitsRatio: 0.095,
    severanceRatio: 0.085,
    annualIncreaseRate: 0.03,
    headcountByYear: { 1: 1, 2: 1, 3: 1, 4: 1, 5: 1 },
    costQuadrant: 'indirectFixed',
  },
  {
    id: 'labor-marketing',
    category: 'Sales',
    title: '마케팅 매니저',
    count: 2,
    baseSalary: 3500000 / USD_KRW,  // 350만원
    bonusRatio: 0.15,
    benefitsRatio: 0.095,
    severanceRatio: 0.085,
    annualIncreaseRate: 0.03,
    headcountByYear: { 1: 2, 2: 3, 3: 4, 4: 5, 5: 6 },
    costQuadrant: 'indirectFixed',
  },
  {
    id: 'labor-sales',
    category: 'Sales',
    title: 'CS/영업 사원',
    count: 3,
    baseSalary: 2800000 / USD_KRW,  // 280만원
    bonusRatio: 0.10,
    benefitsRatio: 0.095,
    severanceRatio: 0.085,
    annualIncreaseRate: 0.03,
    headcountByYear: { 1: 3, 2: 5, 3: 8, 4: 10, 5: 12 },
    costQuadrant: 'indirectFixed',
  },
  {
    id: 'labor-admin',
    category: 'Admin',
    title: '사무원',
    count: 1,
    baseSalary: 2500000 / USD_KRW,  // 250만원
    bonusRatio: 0.08,
    benefitsRatio: 0.095,
    severanceRatio: 0.085,
    annualIncreaseRate: 0.03,
    headcountByYear: { 1: 1, 2: 1, 3: 2, 4: 2, 5: 3 },
    costQuadrant: 'indirectFixed',
  },
  {
    id: 'labor-rnd',
    category: 'Mfg',
    title: 'R&D 연구원',
    count: 1,
    baseSalary: 3200000 / USD_KRW,  // 320만원
    bonusRatio: 0.12,
    benefitsRatio: 0.095,
    severanceRatio: 0.085,
    annualIncreaseRate: 0.03,
    headcountByYear: { 1: 1, 2: 2, 3: 2, 4: 3, 5: 3 },
    costQuadrant: 'indirectFixed',
  },
];

// K-Beauty 고정비/변동비
export const KBEAUTY_COSTS: CostItem[] = [
  // 고정비
  {
    id: 'cost-rent',
    category: 'fixed',
    name: '사무실 임대료',
    amount: 3000000 / USD_KRW,  // 300만원/월
    quarterlyGrowthRate: 0.05,  // 분기별 5% 인상
    costQuadrant: 'indirectFixed',
  },
  {
    id: 'cost-marketing',
    category: 'fixed',
    name: '마케팅 예산 (월)',
    amount: 5000000 / USD_KRW,  // 500만원/월
    quarterlyGrowthRate: 0.10,  // 분기별 10% 증가
    costQuadrant: 'indirectFixed',
  },
  {
    id: 'cost-cloud',
    category: 'fixed',
    name: '클라우드/서버 비용',
    amount: 500000 / USD_KRW,  // 50만원/월
    quarterlyGrowthRate: 0.03,
    costQuadrant: 'indirectFixed',
  },
  // 변동비
  {
    id: 'cost-influencer',
    category: 'variable',
    name: '인플루언서 마케팅비',
    percentOfRevenue: 0.08,  // 매출의 8%
    costQuadrant: 'indirectVariable',
  },
  {
    id: 'cost-packaging',
    category: 'variable',
    name: '추가 패키징 비용',
    percentOfRevenue: 0.02,  // 매출의 2%
    costQuadrant: 'indirectVariable',
  },
];

// K-Beauty 전체 상태
export const KBEAUTY_DEFAULT_STATE: SimulationState = {
  project: {
    id: 'kbeauty-sample',
    name: 'ática K-Beauty 브랜드',
    industry: 'K-Beauty Cosmetics',
  },
  company: {
    id: 'kbeauty-company',
    name: 'ática Cosmetics',
    industry: 'K-Beauty Cosmetics',
  },
  config: {
    currency: { code: 'KRW', symbol: '₩', exchangeRate: 1350 },
    startYear: 2026,
    startMonth: 1,
    projectionMonths: 60,
    maxCapacity: 200000,
    inventoryDays: 30,
    arDays: 45,
    apDays: 60,
  } as SimulationConfig,
  channels: KBEAUTY_CHANNELS,
  products: KBEAUTY_PRODUCTS,
  labor: KBEAUTY_LABOR,
  costs: KBEAUTY_COSTS,
  channelSales: {},
  annualOverrides: {},
  savedAt: new Date().toISOString(),
};

// K-Beauty 가격 정책 템플릿
export const KBEAUTY_PRICING_POLICIES = {
  // 10대 타겟 제품: EDLP (Every Day Low Price)
  teen_edlp: {
    kind: 'edlp',
    description: '10대 타겟 - 합리적 가격 유지',
    params: {
      baseDiscountRate: 0.10,  // 기본 10% 할인
      loyaltyDiscount: 0.05,   // 멤버십 5% 추가
      bundleDiscount: 0.15,    // 묶음 구매 15%
    },
  },
  // 20대 타겟 제품: High-Low 프로모션
  young_highlow: {
    kind: 'high_low',
    description: '20대 타겟 - 시즌별 프로모션',
    params: {
      regularPriceRate: 1.0,      // 정가 100%
      promotionPriceRate: 0.80,   // 프로모션 시 20% 할인
      promotionMonths: [3, 6, 9, 12],  // 분기 프로모션
      flashSaleDiscount: 0.30,    // 플래시 세일 30%
    },
  },
  // 시즌 프로모션: Markdown (시즌 종료)
  season_markdown: {
    kind: 'markdown',
    description: '시즌 종료 재고 정리',
    params: {
      initialMarkdownRate: 0.30,  // 30% 할인
      deepMarkdownRate: 0.50,     // 50% 할인
      markdownSchedule: [1, 2],   // 1-2개월 후 마크다운
    },
  },
};

// K-Beauty 도매 조건 (Trade Terms)
export const KBEAUTY_TRADE_TERMS = [
  {
    kind: 'quantity_tier',
    description: '수량별 도매 할인',
    params: {
      tiers: [
        { minQty: 100, discountRate: 0.10 },    // 100개 이상: 10% 할인
        { minQty: 500, discountRate: 0.15 },    // 500개 이상: 15% 할인
        { minQty: 1000, discountRate: 0.20 },   // 1,000개 이상: 20% 할인
      ],
    },
  },
  {
    kind: 'revenue_rebate',
    description: '매출 리베이트',
    params: {
      tiers: [
        { minRevenue: 10000000, rebateRate: 0.02 },   // 1천만원 이상: 2% 리베이트
        { minRevenue: 50000000, rebateRate: 0.03 },   // 5천만원 이상: 3% 리베이트
        { minRevenue: 100000000, rebateRate: 0.05 },  // 1억원 이상: 5% 리베이트
      ],
    },
  },
  {
    kind: 'promotion_allowance',
    description: '프로모션 지원금',
    params: {
      allowanceRate: 0.05,  // 매출의 5% 프로모션 지원
      maxAllowance: 10000000,  // 최대 1천만원
    },
  },
];

// K-Beauty 시장 조사 데이터 (VW/GG)
export const KBEAUTY_SURVEY_DATA = {
  van_westendorp: {
    description: 'K-Beauty 토너 가격 민감도 조사',
    responses: [
      { price: 10000, tooCheap: 5, cheap: 15, expensive: 60, tooExpensive: 80 },
      { price: 15000, tooCheap: 10, cheap: 25, expensive: 45, tooExpensive: 65 },
      { price: 18000, tooCheap: 15, cheap: 35, expensive: 35, tooExpensive: 50 },
      { price: 20000, tooCheap: 20, cheap: 40, expensive: 30, tooExpensive: 40 },
      { price: 25000, tooCheap: 30, cheap: 50, expensive: 20, tooExpensive: 30 },
      { price: 30000, tooCheap: 40, cheap: 60, expensive: 10, tooExpensive: 20 },
    ],
  },
  gabor_granger: {
    description: 'K-Beauty 세럼 수요 곡선',
    responses: [
      { price: 30000, quantity: 1200 },
      { price: 35000, quantity: 1000 },
      { price: 40000, quantity: 850 },
      { price: 42000, quantity: 800 },
      { price: 45000, quantity: 700 },
      { price: 50000, quantity: 550 },
    ],
  },
};

// K-Beauty 경쟁사 가격 데이터
export const KBEAUTY_COMPETITORS = [
  {
    name: 'COSRX',
    products: [
      { name: '히알루론산 토너', price: 19000, marketShare: 0.15 },
      { name: '레티놀 세럼', price: 38000, marketShare: 0.12 },
    ],
  },
  {
    name: '라네즈',
    products: [
      { name: '워터 슬리핑 마스크', price: 35000, marketShare: 0.18 },
      { name: '리프팅 세럼', price: 45000, marketShare: 0.10 },
    ],
  },
  {
    name: '이니스프리',
    products: [
      { name: '그린티 토너', price: 17000, marketShare: 0.20 },
      { name: '세럼', price: 28000, marketShare: 0.14 },
    ],
  },
];
