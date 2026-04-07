# 데이터베이스 설계 (Database Schema) v3.0

본 문서는 **AIG v3.0** 플랫폼의 데이터베이스 구조와 데이터 관리 전략을 설명하는 전용 명세서입니다.

---

## 1. 현재 구현 구조 (Current Schema - JSON Serialization)

현재 시스템은 복잡하고 가변적인 시뮬레이션 상태를 유연하게 관리하기 위해, 핵심 데이터를 JSON 문자열로 직렬화하여 저장하는 방식을 채택하고 있습니다.

### 1.1. Prisma 모델 개요 (`schema.prisma`)

#### `User` (사용자 관리)
*   **id**: String (PK)
*   **email**: String (Unique)
*   **password**: String (Hash)

#### `Project` (시뮬레이션 인스턴스)
*   **id**: String (PK)
*   **userId**: String (FK)
*   **companyName**: String
*   **industry**: String
*   **stateData**: **LongText / String (JSON Serialization)** — 제품, 인건비, 비용 등의 전체 시뮬레이션 입력 상태를 저장하는 단일 소스.
*   **updatedAt**: DateTime

#### `FinancialReport` (재무 분석 캐시)
*   **id**: String (PK)
*   **projectId**: String (FK)
*   **year**: Int
*   **type**: String (IS, BS, CFS)
*   **data**: String (JSON 집계 데이터)

---

## 2. 향후 로드맵 (Future Roadmap - Full Normalization)

비즈니스 분석 지표의 상세 쿼리 및 대량 데이터 처리를 위해 다음과 같은 완전 정규화된 스키마로의 전환을 계획하고 있습니다.

### 2.1. 정규화 엔티티 구성
1.  **Product Entity**: 개별 제품 정보 및 수명 주기 관리.
2.  **Channel Entity**: 유통 채널별 수수료, 공급가율, 판매 비중 관리.
3.  **BOM Item Entity**: 제품별 Fixed/Variable 자재 명세 관리.
4.  **Labor Item Entity**: 부서/직급별 인원 및 급여 관리.
5.  **Expense Item Entity**: 판관비 항목 및 연도별 오버라이드 관리.

### 2.2. 정규화 장점
*   데이터베이스 레벨의 세부 지표 분석 (예: 전 프로젝트 평균 ROAS 상위 모델 추출) 가능.
*   데이터 무결성 검증(Validation)을 DB 제약 조건 수준에서 수행 가능.
*   클라이언트 메모리 점유율 최적화 (필요한 데이터만 선택적 Fetch).

---

## 3. 데이터 변환 프로세스 (Data Transformation)

*   **Load**: DB에서 `stateData`를 가져와 `SimulationState` 객체로 파싱.
*   **Update**: UI 변경 시 `SimulationState` 내부 정보 수정.
*   **Save**: 전체 `SimulationState`를 다시 JSON으로 직렬화하여 DB에 업데이트.
*   **Audit**: 핵심 필드(기업명, 산업군 등)는 검색 및 인덱싱을 위해 별도 컬럼으로 승격하여 중복 저장 관리함.
