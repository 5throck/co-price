# 제품 요구사항 정의서 (Product Requirements 이 문서는 AI 기반 가격 관리 시뮬레이션 플랫폼(AIG v2.2)의 전체 기능 범위, 비즈니스 및 시뮬레이션 로직, 데이터 모델, 그리고 UI/UX 세부 요구사항을 망라한 단일 출처(Single Source of Truth) 통합 정의서입니다. 본 문서는 비즈니스 로직, 마켓팅 전략 요건, UI 개선 요청 사항의 이력을 모두 포함하여 매우 구체적으로 작성되었습니다.

---

## 1. 개요 및 기술 인프라 (Overview & Tech Stack)

### 1.1. 서비스 소개
*   현대적 기업의 영업 이익과 P&L(손익분석)을 36~120개월 프로젝션으로 실시간 시뮬레이션 및 검증하는 SaaS 플랫폼입니다.
*   연도별(Year-on-Year) 데이터 분석, 채널별 마케팅 전략 적용, 동적 비용 인프라 연동을 지원하는 다차원 시뮬레이터 역할을 수행합니다.

### 1.2. 풀스택 기반 기술 아키텍처
*   **프레임워크:** Node.js 20+ 환경 기반의 Next.js 15 (App Router). Strict null checks가 적용된 TypeScript.
*   **데이터베이스 설계 (ERD):**
    *   **DB 엔진:** SQLite & Prisma ORM.
    *   **테이블 관계:** `User`, `Project`, `Product`, `FinancialStatement` 간의 관계 규명.
    *   **Data 필드:** 시뮬레이션 상태(State) 값은 `Project` 내에 JSON 문자열 구조로 직렬화하여 영속성 유지.
    *   **Financials:** 연도별 집계된 재무 데이터는 `FinancialStatement` 모델을 통해 별도 캐싱 및 관리.
*   **보안 및 인증 (Auth):** `NextAuth.js` 구현. 비밀번호는 `bcryptjs`로 암호화 보관.
*   **글로벌 대응 (I18N):** 기준 지역(Region) 환경에 따라 동적인 레이블 표시. 예: KR일 때는 '4대보험/퇴직금', 타 지역일 때는 'Social Insurance / Severance'.

### 1.3. UI/UX 디자인 시스템 원칙
*   **심미성:** HSL 컬러 토큰 기반의 프리미엄 다크 모드(Premium Dark Mode) 인터페이스.
*   **표현력:** 카드 리스트 및 네비게이션, 인풋 필드에 글래스모피즘(`backdrop-filter: blur()`) 효과 구성.
*   **숫자/금액 시각화:** 화폐/수량 표시 필드는 1,000 단위 콤마 등 I18N Region 포맷 세팅을 자동 준수하여 가독성 강화. 입출력 시 실시간 포맷팅 지원.
*   **전역 I18N (Internationalization):** 모든 사용자 인터페이스는 한국어를 기본으로 하되, 영문 및 타 언어로의 즉각적인 전환이 가능한 구조를 유지함.
*   **Universal Design:** 고대비 텍스트, 접근성 레이블, 시각적 계층 구조의 명확화를 통해 모든 사용자가 직관적으로 조작 가능한 인터페이스 구축.

---

## 2. 통합 시뮬레이션 대시보드 컴포넌트 구조

사이드바 네비게이션은 기능별 그룹으로 계층 구조화되었으며, 각 탭 내에서 수행되는 세부 액션들은 아래와 같이 구성됩니다.

### 2.1. Overview (Executive Overview)
*   **역할:** P&L 전체 기간 예상 수치 및 BEP 등 통합 KPI 그래프 시각화.
*   **최적화:** 대시보드 상단의 중복된 KPI 카드(Y1 Target Revenue 등)를 제거하여 핵심 차트 데이터에 집중할 수 있도록 레이아웃을 간소화함.

### 2.2. Sales Plan (판매 계획)
연도별 전략 및 채널 배분을 수행하는 통합 프로세스 그룹.
1.  **Product Lifecycle Mgmt. (PLM):**
    *   제품의 출시 연도(Launch Year)와 단종 연도(Discontinue Year)를 범위로 설정하며, 연 단위 성장률(YoY Growth)을 연동하는 인터페이스 제공.
    *   설정된 범위 외의 연도에는 생산 및 판매가 발생하지 않는 '비활성' 상태 부여.
2.  **Sales Channel Policy:**
    *   **명칭 및 위치:** "Sales Channel Policy"로 명칭을 확정하며 사이드바 내 PLM과 Allocation 사이에 배치.
    *   **리스트형 UI:** 기존 그리드 방식을 탈피하여 세로 리스트 형태로 채널 정보를 나열.
    *   **고도화 기능:** 각 채널별 활성화 토글(Enable/Disable Switch) 및 공급가율 전용 시각화 바(Mini Progress Bar)를 통해 관리 시인성 극대화.
3.  **Sales Channel Allocation:**
    *   채널별 판매 비중 및 수량 배분을 수행하며, 상단 탭을 통해 연도별 데이터 전환 지원.
4.  **Pricing Strategy:**
    *   MSRP 및 원가 배수(Multiplier) 연동 가격 전략 수립.
5.  **Intelligence Matrix:**
    *   제품, 년도, 채널 등 주요 변수 간 교차 분석(차트 및 테이블).

> [!IMPORTANT]
> **내비게이션 통합 원칙**: 오른쪽 패널 상단의 중복된 서브 내비게이션(`SubNav`)을 제거하고, 모든 탭 전환을 왼쪽 사이드바에서 일관되게 처리하여 작업 집중도를 높임.

### 2.3. Cost Structure (비용 구조 관리)
1.  **Production Cost & BEP:**
    *   **제품별 개별 탭(Product Sub-tabs):** 모든 제품을 하나의 긴 리스트로 보여주는 대신, 상단 탭 메뉴를 통해 제품별 손익 및 BEP 분석 화면을 전환하여 볼 수 있도록 구성.
    *   고정 원가(Investment, Depreciation)와 단위 변동비(Variable BOM) 가독성 강화.
2.  **Labor Cost (Dynamic Scaling Engine v2.5):**
    *   **조직 체계:** 직급(CEO, Leader, Member) 및 부문(Sales, Mfg, Admin) 매트릭스 관리.
    *   **동적 증원 로직:**
        *   **영업 부문:** 월 매출액(Revenue) 임계치에 연동하여 Member 자동 증원.
        *   **생산 부문:** 월 판매수량(Qty/Volume) 임계치에 연동하여 Member 자동 증원.
        *   **관리/조직:** 직원(Member) 수에 따른 리더(Leader) 자동 증원(Span of Control).
    *   **채용 리드타임:** 임계치 달성 후 실제 채용까지의 시차(Hiring Lag, 기본 2개월)를 반영하여 시뮬레이션 현실성 확보.
    *   **인플레이션 연동:** `Global Settings`의 전역 인플레이션율을 반영하여 매년 연봉 자동 인상.
3.  **SG&A Expense:**
    *   표준 템플릿(Excel 기반 20여종) 원클릭 로드 및 연도별 항목 오버라이드 지원.

### 2.4. Financial Reports (재무제표 분석)
*   **역할:** 시뮬레이션 결과를 연도별(YoY) 재무제표 형식으로 요약하여 시각화 및 영속성 관리.
*   **세부 리포트:**
    1.  **Income Statement (손익계산서):** 매출, COGS, GP, SG&A, 영업이익 및 이익률 추이 분석.
    2.  **Balance Sheet (재무상태표 - 간이):** 기말 현금 잔액, 순고정자산(CAPEX-감가상각), 자산 총계 및 자본/이익잉여금 매칭.
    3.  **Cash Flow Statement (현금흐름표 - 간이):** 영업이익, 감가상각 가산, CAPEX 차감을 통한 연도별 순현금흐름 및 누계 현금 포지션 추적.
*   **영속성:** `FinancialStatement` DB 테이블을 통해 프로젝트별 시뮬레이션 결과(Snapshot) 저장 및 조회.

### 2.4. Biz Analysis
1.  **Value Driver Tree (VDT):**
    *   **수평형 그래픽 트리(Horizontal Graphical Tree):** 기존 리스트 방식에서 탈피하여 "Profit -> Gross Margin/Fixed Costs -> Revenue/Variable Costs"로 이어지는 재무적 계층 구조를 수평 다이어그램으로 시각화.
    *   **수학적 연산자 시각화:** 노드 간 연결선에 연산 기호(+, -, x)를 배치하여 관계성 명시.
    *   **Baseline (Y1) vs Target (Yn) 비교:** 각 노드 카드에 Baseline(Year 1) 수치와 Target(게이지 설정 연도) 수치를 2단으로 표기.
2.  **Target Cumulative Gauge (목표 누적 게이지):**
    *   VDT 상단에 설치된 슬라이더(게이지)를 통해 Y1부터 최대 Y10까지 분석 기간을 동적으로 변경 가능.
    *   게이지 조절 시 Target 영역의 데이터가 해당 연도까지의 **누적(Cumulative) 데이터**로 실시간 합산되어 리렌더링됨.

### 2.5. Configuration (설정 및 기반 데이터)
1.  **Company Profile:**
    *   온보딩 시 설정한 기업 명칭, 산업군, 시뮬레이션 전체 기간(1~10년) 등 프로젝트 기초 정보를 관리하는 독립된 메뉴.
2.  **Global Settings (Global Parameters):**
    *   언어(Language), 지역(Region), 통화(Currency), 환율(Exchange Rate) 등 시스템 전역 변수를 통합 관리. 기존 사이드바 하단에서 설정 탭 내부로 위치를 이동하여 관리 편의성 증대.
3.  **Rule Engine Editor:**
    *   계산 로직(JSON 포맷)을 UI에서 사용자가 직접 편집할 수 있는 도구.

---

## 3. 핵심 비즈니스 로직 및 계산 규칙 구체화

### 3.1. 수익 및 매출 성과 (Revenue & KPIs)
*   **채널별 매출액 공식 (CRITICAL):** 모든 모듈에서 매출은 반드시 **`getChannelSupplyPrice() × channelQty`** 공식을 단일 Source of Truth로 사용합니다. `getChannelMSRP() × supplyRate` 방식의 직접 계산은 허용되지 않습니다.
*   **수수료 산정 공식:** **채널별 매출액(Supply Price 기반) × 채널 수수료율**.
*   **공헌 이익 (Contribution Margin, CM):** 매출액 - 변동비(BOM, 수수료).
*   **영업 이익 (Operating Profit, OP):** CM - 모든 고정 원가(감가상각, 고정 인건비, 고정 SGA).
*   **누적 데이터 처리:** VDT 게이지 동작 시 $Year_1$부터 $Year_n$까지의 모든 수익/비용 데이터의 합계를 산출하여 시각화.

### 3.2. 자재, 인건비, 채널 비용 상세 설계 (Hybrid Control Rules)
*   사용자가 특정 연도(Y2~Yn)의 수치를 직접 입력하면 자동 인상률 공식을 무효화하고 해당 값을 최우선으로 반영(Override)함.
*   수동 입력된 필드는 별도의 시각적 표시(Pulse 등)를 제공하며 리셋 아이콘을 통해 자동 산식 복구 가능.

---

## 4. 품질, 검토 (Q&A) 프로세스, 파일 체계화 규율
*   **클린 코드, 클린 디렉토리:** `src/lib`(로직), `src/components`(UI), `src/docs`(문서) 하위 관리.
*   **다중 에이전트 감수 철학:** 재무, 영업, 프론트 아키텍트 에이전트의 교차 의견 수렴 및 코드 리뷰 에이전트의 품질 검증 기반 구현.
플릿(Standard Template):** 엑셀 파일 기반의 19~20개 표준 판관비 항목을 원클릭으로 초기 불러오기(JSON Load) 기능 제공.
    *   **연도별 입력 (Year-specific entry):** Y1에서 Y5까지 특정 연년의 판관비 금액을 개별적으로 오버라이드할 수 있는 탭 UI 및 리셋 버튼 지원.

### 2.4. Biz Analysis
*   **Value Driver Tree (가치 동인 트리):**
    *   "이익 = 매출액 - 비용"의 기존 단순화된 식을 **계층적/다단계 Drill-down 시스템 (Tree Table)** 형태로 고도화.
    *   매출액 분기를 `[채널별 하위 → 제품별 하위]` 구조까지 펼쳐서 볼 수 있게 함.
    *   비용 분기를 `[고정비 / 변동비]` 단위로 분해하고 하위에 인건비 세부, SG&A 세부 내역까지 클릭으로 접었다 펼 수 있게(Collapsible) 제공.
    *   각 요소(Driver)들이 OP(영업이익)에 미치는 **민감도(1% 변화 시 이익 변화량)** 및 영향력(High/Medium/Low Impact)을 수치와 배지(Badge) 그래픽 형식으로 고급스럽게 표기.

### 2.5. Configuration (설정 및 기반 데이터)
*   프로젝트의 기초적인 상수 설정 및 DB 연동 값 보정 등.
*   **Rule Engine Editor:** 시스템 전반의 계산식 로직(JSON 포맷 규칙)을 UI 레벨에서 사용자가 편집할 수 있도록 룰 엔진 편집기 메뉴를 대시보드 구조 내 편입.

---

## 3. 핵심 비즈니스 로직 및 계산 규칙 구체화

### 3.1. 수익 및 매출 성과 (Revenue & KPIs)
*   **채널별 매출액 공식 (CRITICAL):** 모든 모듈(Pricing, Matrix, Financial Report 등)에서 매출은 반드시 **`getChannelSupplyPrice() × channelQty`** 공식을 단일 Source of Truth로 사용합니다.
*   **공헌 이익 (Contribution Margin, CM):** 총 매출액에서 제품과 직결된 단위별 변동비(BOM)와 **공급가 기준 채널 수수료** 등의 변동 판관비를 차감한 지표. 이 여력분으로 고정비를 충당해야 하므로 가장 강력한 수익성 측정 기준.
*   **영업 이익 (Operating Profit, OP):** 위 CM에서 모든 Fixed 원가(초기 CAPEX 감가상각, 고정 인건비 전체, 고정성 임대료 및 SGA 일체)를 감산한 기업의 궁극적인 장부상 수익.
*   **손익분기점 (BEP) 수량 예측 분석:** 연간 및 월간 총 발생 고정비용을 계산된 단위당 평균 마진액으로 나누어 BEP 달성에 필요한 최소 활성 상품 판매량을 산출.

### 3.2. 자재, 인건비, 채널 비용 상세 설계 (Hybrid Control Rules)
*   모든 인건비, 자본 지출, 마케팅, 일반 비용 항목은 먼저 Y1의 베이스라인(Base Amount)에 기초하여 예측 산출을 적용.
*   `Labor`나 `SG&A` 탭에서 **사용자가 Year 2나 Year 3의 값을 수동 키인(Key-in)** 한 항목에 대해서는 (예: 2년차 인원수를 급격하게 5명 추가 반영), 해당 연도 오버라이드 딕셔너리(`amountByYear`, `headcountByYear` 등)의 속성을 최상위 적용 우선도로 할당.
*   해당 오버라이드 적용 컴포넌트는 사용자의 인지를 높이기 위해 컬러 Pulse 애니메이션 또는 특수 마커를 표기하며, 우발적 입력을 취소할 수 있는 `초기 방식(Base Return) 리셋 아이콘`을 제공해 자동 산식으로 롤백 권한 부여.

### 3.3. 마케팅 전략 시나리오 및 ROAS
*   **공격적 스케일링 모드:** 창업 초기(1~3년). 이익보다는 매출 파이 성장이 목표이므로, 영업 이익률(마이너스 감수 가능) 요건보다 광고비/총수익 증대 목표(YoY 200% 등)에 초점.
*   **수익성 극대화 모드:** 채널별 플랫폼 믹스 비율을 도매 보다는 D2C 및 커미션이 낮은 생태계로 전향하여, ROAS 기준 지표 효율 압박 및 단기 흑자전환에 초점을 맞춘 계산.

---

### 4.2. 레이아웃 및 그리드 표준 (Layout Standards)
*   **dashboard-container:** 모든 탭의 최상위 컨테이너는 대형 해상도에서도 안정적인 여백을 확보하는 표준 컨테이너 클래스를 적용함.
*   **그리드 정렬:** 입력 필드와 레이블은 수직 배치를 지양하고, 2단 그리드 또는 명확한 컬럼 구조(Grid Col-12)를 사용하여 시각적 정렬감을 확보함.
*   **테이블 동기화:** 헤더 행과 데이터 행의 `Padding`, `Gap`, `Width` 설정을 1px 단위로 동화시켜 수직 정렬의 무결성을 유지함.
