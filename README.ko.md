# AIG 가격 관리 & 손익 시뮬레이션 엔진 v3.0

> **"재무 정밀도와 전략적 인텔리전스의 만남."**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue?logo=typescript)](https://www.typescriptlang.org)
[![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma)](https://www.prisma.io)
[![License](https://img.shields.io/badge/License-Confidential-red)](./LICENSE)

제조 스타트업과 전략 경영진을 위한 **차세대 다년도 손익(P&L) 시뮬레이션 플랫폼**입니다. 재무, 엔지니어링, UX 전 영역을 아우르는 20년 경력 도메인 전문가 에이전트 그룹 **AIG (에이전트 인텔리전스 그룹)**이 설계한 정밀 재무 로직을 기반으로 합니다.

> 🇺🇸 English documentation: [README.md](./README.md)

---

## ✨ 핵심 기능

### 📊 종합 대시보드 & KPI 개요
입력값 변경 시 실시간으로 갱신되는 5개년 손익 프로젝션 — 매출액, 영업이익, 매출총이익률, 공헌이익률(CM Ratio), ROAS를 한눈에 확인합니다.

### 🎯 매출 및 가격 계획 (5개 모듈)
| 모듈 | 설명 |
|------|------|
| **제품 라이프사이클** | SKU별 출시 연도 및 단종(EOL) 연도 관리 |
| **유통 채널 정책** | 채널별 공급가율(Supply Rate) 및 수수료 구조 설정 |
| **채널별 물량 할당** | D2C, 백화점, 오픈마켓 등 채널별 판매 물량 믹스 비율 설정 |
| **가격 책정 전략** | 원가 배수(Cost-Plus Multiplier) 가격 산출 및 채널별 공급가 오버라이드 |
| **인텔리전스 매트릭스** | 제품 × 채널 × 연도 교차 분석 히트맵 — 포트폴리오 수익성 관리 |

### 🏭 비용 및 원가 구조 (4개 모듈)
| 모듈 | 설명 |
|------|------|
| **인건비 구조** | 매출/수량 트리거 기반 자동 인력 확장 및 채용 리드타임 반영 |
| **제조 원가** | BOM(고정 CAPEX 감가상각 + 변동 원자재) 및 인플레이션 연동 |
| **운영 판관비** | 고정/변동 운영비의 4분면(Quadrant) 원가 분류 관리 |
| **BEP 분석** | 손익분기점 시뮬레이션 및 Plotly 인터랙티브 시각화 |

### 📈 재무 리포트 (3대 재무제표)
- **손익계산서 (IS)** — 매출액 → 매출총이익 → EBITDA → 영업이익 → 당기순이익
- **재무상태표 (BS)** — 자산 / 부채 / 자본 및 운전자본 회전일수 반영
- **현금흐름표 (CFS)** — 영업활동 / 투자활동 / 재무활동 현금흐름 (간접법)

### 🌳 비즈니스 가치 분석 (VDT)
인터랙티브 계층 분해: 영업이익 → 매출총이익 → 매출액 / 변동비, 시뮬레이션 기간에 걸친 누적 목표 게이지 포함.

### 📤 내보내기 및 리포팅
시뮬레이션 완료 후 언제든지 결과를 다운로드할 수 있습니다:
- **Excel** — 5개 시트(개요, 월별 프로젝션, 연간 요약, 채널 분석, 제품 요약)가 포함된 전문 워크북. 숫자 포맷 및 열 너비 최적화.
- **PDF** — 현재 화면을 다크모드 충실도를 유지하며 고해상도로 캡처.

---

## 🛠️ 기술 스택

| 레이어 | 기술 | 버전 |
|--------|------|------|
| 프레임워크 | Next.js (App Router) | 16 |
| 언어 | TypeScript (Strict Mode) | 5 |
| 데이터베이스 | SQLite via Prisma ORM | Prisma 7 |
| 인증 | NextAuth.js (Credentials + Google OAuth) | 4 |
| 스타일링 | Tailwind CSS 4 + Vanilla CSS Modules | 4 |
| 차트 | Chart.js, Recharts, Plotly.js | Latest |
| 수학 엔진 | mathjs (안전한 수식 평가) | 15 |
| 내보내기 | SheetJS (xlsx) + jsPDF + html2canvas | — |
| 아이콘 | Lucide React | Latest |

---

## 🚀 시작하기

### 사전 요구사항
- Node.js 20 이상
- npm 10 이상

### 설치 및 실행

```bash
# 1. 의존성 설치
npm install

# 2. Prisma 클라이언트 생성
npx prisma generate

# 3. 데이터베이스 마이그레이션 실행
npx prisma migrate dev

# 4. 개발 서버 시작
npm run dev
```

접속 주소: **http://localhost:9981**

### 첫 로그인 절차
1. `/register`에서 계정을 생성합니다
2. 관리자가 `/admin/dashboard`에서 신규 계정을 승인합니다
3. 첫 로그인 시 비밀번호 변경이 요구됩니다
4. 회사(Company)와 프로젝트(Project)를 생성하거나, **ACME Fashion Corp** 샘플 데이터를 로드합니다

---

## 📂 프로젝트 구조

```
src/
├── app/                        # Next.js App Router
│   ├── login/                  # 사용자 인증 (로그인)
│   ├── register/               # 사용자 등록 (회원가입)
│   ├── companies/              # 회사 및 프로젝트 관리 (중첩 라우트)
│   ├── admin/                  # 관리자 대시보드
│   ├── actions/                # Server Actions (프로젝트, 재무, 관리)
│   └── page.tsx                # 메인 진입점 / 대시보드 라우터
├── components/
│   ├── SimulationDashboard.tsx # 메인 대시보드 셸 (사이드바 + 탭)
│   ├── ExportModal.tsx         # 내보내기 다이얼로그 (Excel / PDF)
│   └── dashboard/              # 12개 이상의 특화 탭 컴포넌트
│       ├── DashboardTab.tsx        # 종합 대시보드
│       ├── SalesPlanTab.tsx        # 매출 및 가격 계획
│       ├── LaborTab.tsx            # 인건비 구조
│       ├── ProductionCostTab.tsx   # 제조 원가 (BOM)
│       ├── ExpensesTab.tsx         # 운영 판관비
│       ├── BEPAnalysisTab.tsx      # 손익분기점 분석
│       ├── FinancialReportTab.tsx  # 재무 리포트 (IS/BS/CFS)
│       ├── IntelligenceMatrix.tsx  # 인텔리전스 매트릭스
│       ├── ValueDriverTree.tsx     # 가치 동인 트리 (VDT)
│       ├── CompanyProfileTab.tsx   # 기업 프로필
│       ├── SettingsTab.tsx         # 글로벌 설정
│       └── GlossaryTab.tsx         # 용어집
├── lib/
│   ├── simulation.ts           # 핵심 계산 엔진 v2.0 (60개월 프로젝션)
│   ├── types.ts                # 전역 TypeScript 타입 (SST: Single Source of Truth)
│   ├── export.ts               # Excel & PDF 내보내기 유틸리티
│   ├── auth.ts                 # 인증 헬퍼
│   ├── constants/              # 벤치마크, 프리셋, 템플릿
│   └── i18n/                   # 다국어 컨텍스트, 통화, 번역
├── locales/                    # 번역 파일
│   ├── en.json                 # 영어
│   ├── ko.json                 # 한국어
│   └── glossary.json           # 재무 용어 정의
├── docs/                       # 설계 및 명세서
│   ├── PRD.md                  # 제품 요구사항 정의서 v3.0
│   ├── ARCHITECTURE.md         # 시스템 아키텍처 가이드 v3.0
│   ├── ERD.md                  # 데이터베이스 ERD v3.0
│   ├── UI_DESIGN_SYSTEM.md     # UI/UX 디자인 시스템 v5.0
│   └── SKILLS.md               # 에이전트 스킬 가이드 v4.0
└── generated/prisma/           # Prisma 클라이언트 출력
```

---

## 🤖 AIG — 에이전트 인텔리전스 그룹

본 프로젝트는 모든 도메인에서 정밀도와 품질을 보장하는 **멀티 에이전트 협업 프레임워크 AIG**가 관할합니다.

| 그룹 | 에이전트 |
|------|---------|
| **비즈니스 전략** | 영업/유통, 가격 벤치마크, 원가/자산 관리, P&L 분석 |
| **기술 구현** | 아키텍처 & 보안, 데이터 엔지니어링 & DB, 시뮬레이션 코어 개발 |
| **UX & 거버넌스** | 하이엔드 UI/UX 아키텍트, 글로벌 전략 & L10N 감사, 재무 회계(CPA) |

모든 변경 사항은 **7단계 필수 프로세스**를 따릅니다: 회의 소집 → 사안 확정 → 기술 설계 → 개발 진행 → 품질 리뷰 → 판단 → 재귀.

---

## 🧩 도입된 스킬

| 스킬 | 용도 |
|------|------|
| `prisma-7` | DB 스키마, 마이그레이션, Omit API |
| `sheet-model` | 재무 모델 교차 검증 (P&L, IS, BS) |
| `math-function-plotter-plotly` | BEP 곡선 및 VDT 시각화 |
| `anthropic-skills:xlsx` | 전문 Excel 워크북 생성 |
| `anthropic-skills:pdf` | 고품질 PDF 문서 출력 |
| `finance:financial-statements` | GAAP/IFRS IS/BS/CFS 구조 가이드 |
| `finance:variance-analysis` | 예산 대비 실적, P&L 분산 분해 |
| `engineering:code-review` | Step 5 품질 & 보안 리뷰 |

---

## 📚 핵심 문서

| 문서 | 설명 | 버전 |
|------|------|------|
| [PRD.md](./src/docs/PRD.md) | 제품 요구사항 정의서 | v3.0 |
| [ARCHITECTURE.md](./src/docs/ARCHITECTURE.md) | 시스템 아키텍처 가이드 | v3.0 |
| [ERD.md](./src/docs/ERD.md) | 데이터베이스 설계 | v3.0 |
| [UI_DESIGN_SYSTEM.md](./src/docs/UI_DESIGN_SYSTEM.md) | UI/UX 디자인 시스템 | v5.0 |
| [SKILLS.md](./src/docs/SKILLS.md) | 에이전트 스킬 가이드 | v4.0 |
| [AGENTS.md](./AGENTS.md) | AIG 역할 & 협업 프로토콜 | — |

---

## 💼 핵심 비즈니스 로직

- **매출**: `getChannelSupplyPrice() × channelQty` — 전 탭 단일 Source of Truth
- **단위 원가**: BOM (고정 감가상각 + 변동 원자재 + 인건비 배부)
- **MSRP**: `단위원가 × 배수` + 채널별 조정
- **공헌이익(CM)**: `매출액 − 변동비` (제품/채널별 산출)
- **ROAS**: `매출액 / 광고비` (채널 자동 연동)
- **다이나믹 인력**: 매출/수량/고정 트리거 기반 자동 스케일링 + 채용 리드타임

---

## 🔒 보안

- NextAuth.js + bcryptjs (cost factor 12) 비밀번호 해싱
- 신규 사용자 관리자 승인 워크플로우
- JWT 기반 세션 전략 (역할/상태 토큰 포함)
- 미들웨어 기반 전체 대시보드 라우트 보호
- mathjs 안전 수식 평가 (`eval` 미사용)

---

*© 2026 AIG Platform Team. Confidential & Strategic Intelligence.*
*최종 업데이트: 2026-04-08*
