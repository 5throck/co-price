# 시스템 아키텍처 가이드 (Architecture Reference)

이 문서는 Next.js 15, Prisma 7, SQLite를 사용하여 구축된 가격 관리 시뮬레이션 플랫폼의 기술 아키텍처를 설명합니다.

---

## 1. 하이레벨 개요 (High-Level Overview)
시스템은 현대적인 풀스택 Next.js App Router 아키텍처를 따르며, 실시간 클라이언트 사이드 연산(Simulation)과 안전한 서버 사이드 데이터 영속성(Persistence)에 초점을 맞춥니다.

### 컴포넌트 레이어링 (Component Layering)
*   **프레젠테이션 레이어:** 바닐라 CSS(Vanilla CSS) 및 Lucide 아이콘을 사용하는 Next.js 서버 및 클라이언트 컴포넌트.
*   **I18N 및 포맷팅 레이어:** `Intl` API 기반의 다국어 지원 및 로케일 맞춤형 수치/통화 포맷팅 엔진.
*   **비즈니스 로직 레이어:** 전문화된 `simulation.ts` 엔진 및 표준 TypeScript 타입 정의.
*   **데이터 액세스 레이어:** 로컬 SQLite 데이터베이스에 연결하여 빠르고 파일 기반의 데이터 영속성을 제공하는 Prisma 7 ORM.
*   **보안 레이어:** 세션 관리를 위한 NextAuth.js 및 비밀번호 해싱을 위한 bcryptjs.

---

## 2. 기술 스택 표준 (Tech Stack)
*   **프레임워크:** Next.js 15 (React 19 기반)
*   **데이터베이스:** SQLite 3.x
*   **ORM:** Prisma 7.0+
*   **인증:** NextAuth.js v4+ (Credentials Provider 사용)
*   **보안:** bcryptjs (12 rounds 해싱)
*   **차트:** Chart.js 및 React-ChartJS-2
*   **아이콘:** Lucide React (일관된 아이콘 세트)

---

## 3. 데이터 흐름 아키텍처 (Data Flow)

### 3.1. 인증 흐름 (Authentication Flow)
1.  **Request:** 사용자가 `LoginForm`을 통해 자격 증명을 제출합니다.
2.  **Verify:** `[...nextauth]/route.ts`의 서버 사이드 `authorize` 함수가 `bcrypt.compare`를 사용하여 SQLite DB의 사용자 정보를 검증합니다.
3.  **Session:** JWT 세션이 수립되며 `middleware.ts`에 의해 보호됩니다.

### 3.2. 시뮬레이션 흐름 (Simulation Flow)
1.  **상태 관리:** 글로벌 `SimulationState`(제품, 인건비, 비용 등)가 React `useState`를 통해 관리됩니다.
2.  **PLM 필터링 (Lifecycle Audit):** 엔진 실행 전, 각 연도별 제품의 활성 상태(`launchYear`, `discontinueYear`)를 검증합니다.
3.  **가격 엔진 (Cost-Plus & Supply Strategy):** 
    - **단위 원가(Unit Cost):** BOM, 감가상각, 제조 인건비/경비를 물량 비중에 따라 안분하여 산출합니다.
    - **MSRP:** 단위 원가에 전략적 배수(Multiplier)를 적용하여 자동 산출합니다.
    - **공급가격(Supply Price):** MSRP에 채널별 공급가율(Supply Rate)을 적용한 후, 전략적 보정(비율 또는 금액)을 거쳐 최종 확정합니다.
4.  **시뮬레이션 루프:** `src/lib/simulation.ts`의 `simulate(state)` 함수가 매월/매년 데이터 프로젝션을 수행합니다.
    - **매출(Revenue) (CRITICAL):** 모든 모듈에서 **`getChannelSupplyPrice() × channelQty`** 공식을 단일 Source of Truth로 사용합니다. `getChannelMSRP() × supplyRate` 직접 산정은 허용되지 않습니다.
    - **수수료(Commission):** 최종 공급가격 기준 채널 수수료율을 적용하여 산출합니다.
    - **고정비:** 투자 자산의 감가상각 및 관리 인건비를 기간별로 반영합니다.
5.  **시각화 및 영속성:** 메모이제이션된 결과가 `Chart.js` 및 `SimulationDashboard`에 표시되며, API 라우트(`/api/projects`)를 통해 SQLite DB에 저장됩니다.

---

## 4. 보안 구현 (Security Implementation)
*   **네이티브 환경 변수 주입:** 별도의 `dotenv` 의존성 없이 Node.js 20+의 `--env-file=.env` 플래그를 사용하여 환경 변수를 주입합니다.
*   **라우트 보호:** `middleware.ts`를 통해 인증된 사용자만 대시보드 및 온보딩 페이지에 접근할 수 있도록 보장합니다.
*   **비밀번호 해싱:** 비밀번호는 절대 평문으로 저장되지 않으며, 등록 시 해싱되고 로그인 시 비교 검증됩니다.

---

## 5. UI/UX (하이엔드 심미성)
*   **전략:** 글래스모피즘(Glassmorphism), HSL 기반 다크 모드, Lucide 아이콘을 활용하여 프리미엄 금융 대시보드 느낌을 구현합니다.
*   **반응형 레이아웃:** 데이터 중심의 테이블을 위해 사이드바 기반의 레이아웃과 스크롤 가능한 메인 콘텐츠 영역을 제공합니다.
*   **애니메이션:** 부드러운 탭 전환을 위해 CSS 트랜지션 및 마이크로 애니메이션을 적용합니다.

---

## 6. 디렉토리 구조 (Directory Structure)
*   `src/app`: App Router 페이지 및 API 라우트.
*   `src/components`: 재사용 가능한 UI 컴포넌트 (NumericalInput, SimulationDashboard 등).
*   `src/lib`: 핵심 비즈니스 로직 및 I18N 컨텍스트.
*   `src/locales`: 언어별 번역 데이터 (en.json, ko.json).
*   `src/docs`: 프로젝트 문서 (PRD, 아키텍처, 로직, 역할 등).
*   `prisma`: 데이터베이스 스키마 및 마이그레이션 설정.
