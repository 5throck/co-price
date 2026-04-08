# 제품 요구사항 정의서 (Product Requirements Document - PRD) v3.0

본 문서는 **AI 기반 가격 관리 시뮬레이션 플랫폼(AIG v3.0)**의 전체 기능 범위, 비즈니스 및 시뮬레이션 로직, 데이터 모델을 망라한 단일 출처(Single Source of Truth) 통합 정의서입니다.

---

## 1. 개요 (Overview)

### 1.1. 서비스 소개
*   현대적 기업의 영업 이익과 P&L(손익분석)을 최대 120개월(10년) 프로젝션으로 실시간 시뮬레이션 및 검증하는 SaaS 플랫폼입니다.
*   **Cost-Plus Pricing** 전략을 기반으로 제조 원가, 인건비, 판관비, 채널 전략을 통합하여 기업의 의사결정을 지원합니다.

### 1.2. 디자인 및 사용자 경험 원칙
*   **심미성**: HSL 컬러 토큰 기반의 프리미엄 다크 모드 및 글래스모피즘 UI.
*   **정밀도**: 모든 수치는 I18N 로케일 포맷을 준수하며, 천 단위 콤마와 통화 심볼을 실시간으로 지원합니다.
*   **내비게이션**: 기능별 계층 구조화된 왼쪽 사이드바를 통해 모든 탭 전환을 일관되게 처리합니다.
*   **운영 유연성**: 제조원가, 판관비, 제품 등 모든 리스트형 데이터의 자유로운 순서 변경(Up/Down) 지원.

---

## 2. 기능별 상세 명세 (Functional Specifications)

### 2.1. Sales Plan (판매 계획)
1.  **Product Lifecycle Mgmt (PLM)**: 
    *   제품별 **Launch Year** 및 **Discontinue Year** 설정.
    *   활성 기간 외에는 모든 생산/판매 데이터가 0으로 처리됨.
2.  **Sales Channel Policy**: 
    *   채널별 **Supply Rate**(공급가율), **Commission Rate**(수수료율), **Mix Ratio**(판매 비중) 관리.
    *   채널 활성화/비활성화 토글 지원.
3.  **Sales Channel Allocation**: 
    *   연도별 채널 믹스 및 수량 배분 전략 수립.
4.  **Pricing Strategy**: 
    *   **Strategic Multiplier**(원가 배수) 기반 MSRP 산출 및 채널별 공급가 보정.
5.  **Intelligence Matrix**: 
    *   제품 × 연도 × 채널 간 교차 분석을 위한 매트릭스 뷰 및 차트.

### 2.2. Cost Structure (비용 구조)
1.  **Labor Cost (Dynamic Scaling v2.5)**:
    *   **트리거 기반 증원**: 매출액(Revenue) 또는 판매수량(Qty) 임계치 달성 시 Member 자동 증원.
    *   **Span of Control**: Member 수에 연동하여 Leader 자동 증원.
    *   **Hiring Lag**: 채용 임계치 달성 후 실제 P&L 반영까지의 시차(기본 2개월) 반영.
    *   **Mfg 인건비 배부**: 전체 Mfg 인건비를 제품별 판매수량 비중에 따라 자동 안분.
2.  **Production Cost (BOM & CAPEX)**:
    *   **Fixed BOM**: 항목별 투자비(Investment), 생애주기 총 생산능력(Capacity), 감가상각년도 관리.
    *   **Variable BOM**: 단위당 직접 재료비 및 연간 인상률(Inflation) 관리.
3.  **SG&A Expense**:
    *   변동 판관비(매출 연동), 고정 판관비(직접 입력), 인원수 연동 비용 등 다양한 계산 방식 지원.
    *   **Labor managed**: 인건비 항목은 Labor 탭에서 자동 계산되어 Expenses 탭에서는 읽기 전용으로 표시.
4.  **BEP Analysis**: 
    *   고정비(감가상각 + 고정 판관비/인건비)를 공헌이익(CM)으로 나누어 손익분기 수량 산출.

### 2.3. Analysis & Reports (분석 및 리포트)
1.  **Dashboard**: 핵심 KPI(Revenue, OP, Margin) 및 월별 추이 차트 통합 뷰어.
2.  **Financial Reports**: 연도별 IS(손익계산서), BS(재무상태표), CFS(현금흐름표) 생성 및 캐싱.
3.  **Value Driver Tree (VDT)**: 
    *   Profit을 구성하는 각 요소(Revenue, VC, FC)의 인과 관계 시각화.
    *   민감도 분석(Sensitivity) 및 누적 기간(Cumulative) 조정 슬라이더 지원.
4.  **Glossary (주요 용어집)**: 
    *   경영 및 원가 회계 용어(MSRP, BOM, ROAS 등)의 정의 및 검색 기능 제공.

---

## 3. 핵심 비즈니스 로직 및 계산 공식 (Core Logic)

### 3.1. 수익 및 가격 (Revenue & Pricing)
*   **Unit Cost ($C_u$):**
    $$C_u = \sum (\text{Variable BOM} \times \text{Inflation}) + \frac{\text{Allocated Fixed Costs}}{\text{Yearly Qty}}$$
*   **Channel MSRP ($P_m$):**
    $$P_m = C_u \times \text{Multiplier}$$
*   **Channel Supply Price ($P_s$):**
    $$P_s = C_u \times \text{Multiplier} \times \text{Supply Rate} \times (1 + \text{Adjustment})$$
*   **Net Revenue:**
    $$\text{Revenue} = \sum (P_s \times \text{Qty})$$

### 3.2. 비용 및 이익 (Costs & Profit)
*   **COGS (매출원가):** 직접 재료비 + Mfg 인건비 배부 + Mfg 경비 + 감가상각.
*   **Operating Profit (영업이익):** Net Revenue - COGS - SG&A Expenses.
*   **ROAS:** (Revenue / Advertising Spend) × 100.
*   **Contribution Margin (공헌이익):** Revenue - Variable Costs (Direct Material + Commission + Variable SGA).

### 3.3. 하이브리드 제어 규칙 (Hybrid Rules)
*   **Override 우선**: 사용자가 특정 연도의 수치(수량, 인원, 비용 등)를 직접 입력하면 시스템의 자동 인상률/증원 산식보다 우선하여 반영됨.
*   **Inflation Link**: 전역 인플레이션율이 설정되면 모든 변동비 및 인건비 기본급에 매년 복리로 적용됨.

---

## 4. 데이터 영속성 및 관리 (Persistence)
*   **Snapshot**: 시뮬레이션의 모든 입력 상태(State)는 `Project` 테이블 내 `stateData` 필드에 JSON으로 직렬화되어 저장됨.
*   **Background Sync**: 데이터 변경 시 재무제표(Financial Reports)가 백그라운드에서 자동 재계산되어 캐싱됨.
