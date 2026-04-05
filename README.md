# 🚀 AIG Pricing & Profitability Simulation Engine (v2.2)

![AIG Dashboard Preview](/Users/techcross/.gemini/antigravity/brain/9013f7d7-de2d-4805-b9cf-bfe315dc1d71/pricing_simulation_dashboard_hero_1775386793418.png)

> **"Financial Precision meets Strategic Intelligence."**  
제조 스타트업과 경영진을 위한 차세대 가격 관리 및 손익 시뮬레이션 플랫폼입니다. 13명의 도메인 전문가 에이전트(AIG)가 설계한 정밀한 재무 로직을 바탕으로 가변적인 시장 상황에서의 수익성을 예측합니다.

---

## 🎭 AIG (Agent Intelligence Group) 가동
본 프로젝트는 **에이전트 인텔리전스 그룹(AIG)**의 총괄 하에 개발 및 감사(Audit)가 수행됩니다. 각 도메인은 20년 경력의 전문가 페르소나를 가진 에이전트들이 담당합니다.

- **비즈니스 그룹**: 영업/유통, 가격 전략, 원가/BOM, P&L 분석
- **개발 그룹**: 시스템 아키텍처, DB 설계, 프론트엔드/BI, 백엔드 연산 엔진
- **전략 및 품질**: 하이엔드 UI 디자이너, 최종 코드 리뷰, 글로벌 전략/현지화, 생산 관리
- **보안 및 규정**: **[신설]** 보안 아키텍처 및 감사 에이전트 (OWASP 기반 보안 감사 수행)

---

## 💎 핵심 기능 (Core Features)

### 1. Value Driver Tree (VDT) - 전략적 수직 계통도
- **그래픽 트리 시각화**: Profit → Gross Margin → Revenue/Variable Cost로 이어지는 재무 계통도를 수평형 트릴 구조로 조작합니다.
- **누적 타겟 게이지**: 설정된 시뮬레이션 기간(1~10년) 동안의 누적 성과를 실시간 가중치 슬라이더로 분석합니다.

### 2. Intelligence Matrix - 제품-채널 포트폴리오 관리
- **Cross-Matrix Analysis**: 제품과 유통 채널(D2C, 백화점, 오픈마켓 등)이 교차하는 지점의 매출 비중과 수익성을 히트맵 형태로 관리합니다.
- **Dynamic Seasonality**: 7가지 계절성 프로필(Seasonality Profiles)을 제품별로 적용하여 월별 매출 변동을 정밀하게 예측합니다.

### 3. Production Cost & BEP Analysis - 정밀 제조 원가
- **제품별 개별 분석**: 각 제품을 개별 탭으로 구성하여 BOM(고정/변동), 투자비 감가상각, 손익분기점(BEP) 수량을 독립적으로 모의 실험합니다.
- **인건비 고도화**: 기본급 외에 4대보험, 퇴직금, 상여금 및 연간 임금 상승률을 반영한 60~120개월 인력 운영비를 산출합니다.

### 4. Rule-Based Security & Calculation - 보안 및 연산 안정성
- **mathjs 연산 엔진**: Prototype Pollution 취약점을 해결한 `mathjs` 라이브러리를 통해 복잡한 비즈니스 룰을 안전하게 실행합니다.
- **JSON Rule Editor**: 지역(Region) 및 직군별로 상이한 재무 규칙을 UI 기반으로 커스터마이징합니다.

---

## 🛠️ 기술 스택 (Tech Stack)

- **Framework**: Next.js 15 (App Router, Turbopack)
- **Language**: TypeScript (Strict Mode)
- **Database**: Prisma 7 (SQLite/PostgreSQL Support)
- **Calculation**: mathjs (Secure Expression Evaluation)
- **Icons**: Lucide-react (Premium Icon Set)
- **Styling**: Vanilla CSS & CSS Modules (Premium Dark Mode Aesthetic)

---

## 📂 프로젝트 구조 (Structure)

```bash
src/
├── app/                  # Next.js App Router 및 API 엔드포인트
├── components/           # 재사용 가능한 UI 컴포넌트
│   └── dashboard/        # 대시보드 전용 탭 컴포넌트 (VDT, Matrix 등)
├── lib/                  # 비즈니스 로직 및 엔진
│   ├── engine/           # 수식 연산 및 룰 엔진 (Evaluator, RuleEngine)
│   ├── i18n/             # 다국어 및 통화 관리
│   └── simulation.ts     # 핵심 시뮬레이션 알고리즘 v2.0
├── docs/                 # AIG 승인 문서 (PRD, 아키텍처, 룰 정의 등)
└── templates/            # 시뮬레이션 데이터 템플릿
```

---

## 🚀 시작하기 (Quick Start)

```bash
# 1. 의존성 설치
npm install

# 2. 데이터베이스 초기화
npx prisma generate

# 3. 개발 서버 실행
npm run dev
```
접속 주소: `http://localhost:3000`

---

## 📄 상세 문서 가이드 (Documentation)

플랫폼의 상세 설계 및 AIG 워크숍 결과는 다음 문서를 참조하십시오:

- **[제품 요구사항 정의서 (PRD)](./src/docs/PRD.md)**: 전체 비전 및 기능 요건
- **[에이전트 역할 정의 (AIG Roles)](./src/docs/AGENTS_ROLE.md)**: 13인 전문가의 책임과 영역
- **[AIG 워크숍 상세 보고서](./src/docs/workshop_report.md)**: **[최신]** 39개 개선 과제 및 로드맵
- **[데이터 모델 설계 (ERD)](./src/docs/ERD.md)**: 시뮬레이션 엔티티 관계도
- **[비즈니스 로직 정의서](./src/docs/BUSINESS_LOGIC.md)**: 재무 산식 및 규칙 정의

---
**© 2026 AIG Platform Team. Confidential & Strategic Intelligence.**
