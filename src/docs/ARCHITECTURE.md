# 시스템 아키텍처 가이드 (Architecture Reference) v3.0

본 문서는 **AIG v3.0** 플랫폼의 기술적 설계, 데이터 흐름 및 보안 아키텍처를 설명하는 기술 명세서입니다.

---

## 1. 개요 및 기술 스택 (Overview & Tech Stack)

### 1.1. 서비스 런타임
*   **프레임워크:** Next.js 16 (App Router, React 19)
*   **언어:** TypeScript (Strict 모드)
*   **데이터베이스:** SQLite 3 (개발 및 소규모 운영 최적화)
*   **ORM:** Prisma 7 (Rust-free ESM 클라이언트)

### 1.2. 프론트엔드 아키텍처
*   **스타일링:** Vanilla CSS + CSS Modules (Global Reset & Tokens)
*   **아이콘:** Lucide React (심볼 일관성)
*   **상태 관리:** React Hooks (`useState`, `useMemo`, `useCallback`)
*   **차트:** Chart.js, React-ChartJS-2, Plotly.js (VDT 전용)

---

## 2. 데이터 흐름 및 저장 전략 (Data Flow)

### 2.1. 영속성 모델 (Persistence Model)
*   **JSON Serialization**: 대다수의 시뮬레이션 상태(Products, Labor, Expenses 등)는 `SimulationState` 인터페이스를 거쳐 `Project.stateData` 필드에 JSON 문자열로 저장됩니다. 
    *   장점: 복잡한 비즈니스 로직 변화에도 유연한 데이터 스키마 관리 가능.
    *   단점: DB 레벨의 세부 필드 쿼리 제한 (어플리케이션 레이어에서 처리).
*   **Financial Caching**: 연도별 요약된 재무제표는 `FinancialReport` 테이블에 캐싱되어 대시보드 로딩 성능을 최적화합니다.

### 2.2. 시뮬레이션 엔진 연동 (Engine Sync)
1.  **Input**: 사용자가 UI 컴포넌트(NumericalInput 등)를 통해 값을 변경.
2.  **State Update**: `SimulationDashboard`의 `state`가 즉시 업데이트.
3.  **Real-time Calc**: `useMemo`를 통해 `simulate(state)` 함수가 호출되어 월별 결과 도출.
4.  **Auto-save**: `ProjectAction`을 통해 DB에 상태 및 재계산된 재무 정보 저장.

---

## 3. 디렉토리 구조 (Directory Structure)

*   `src/app`: App Router 기반 페이지 (login, register, companies, page.tsx), API 라우트 및 Server Actions.
*   `src/components`: 
    *   `dashboard/`: 탭별 메인 컴포넌트 (SalesPlanTab, LaborTab 등).
    *   `common/`: 공통 UI 요소 (NumericalInput 등).
*   `src/lib`:
    *   `simulation.ts`: 핵심 비즈니스 로직 및 계산 엔진.
    *   `types.ts`: 전역 타입 정의 (SST: Single Source of Truth).
    *   `i18n/`: 다국어 및 통화 포맷팅 컨텍스트.
*   `src/locales`: 언역별 JSON 번역 파일 (en.json, ko.json).
*   `src/docs`: 프로젝트 설계 및 기능 명세서.
*   `prisma`: DB 스키마(`schema.prisma`) 및 마이그레이션.

---

## 4. 보안 및 라우팅 (Security)
*   **인증**: `NextAuth.js` (Credentials Provider)를 통한 세션 기반 보안.
*   **보호**: `middleware.ts`에서 인증되지 않은 사용자의 대시보드 접근 차단.
*   **비밀번호**: `bcryptjs`를 이용한 솔트 해싱 저장.
*   **환경 변수**: Node.js 20+의 기본 환경 변수 주입 시스템 활용.
