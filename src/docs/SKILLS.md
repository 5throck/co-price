# 에이전트 스킬 활용 가이드 (Agent Skills) v3.0

본 문서는 **AIG 에이전트**들이 프로젝트 수행 중 사용하는 전문 스킬셋의 정의와 활용 가이드라인을 제공합니다.

---

## 🛠️ 전문 스킬 목록 및 활성 조건

### 1. Prisma 7 전문 스킬 (`prisma-7`)
- **용도**: 데이터베이스 스키마 설계, 마이그레이션 관리, 영속성 레이어 최적화.
- **주요 활용**: 
    - `schema.prisma` 변경이나 Raw TypedSQL 작성이 필요할 때.
    - 정규화 로드맵에 따른 DB 구조 변경 검토 시.
- **트리거**: DB, Schema, Migration, Prisma 관련 작업 발생 시.

### 2. 재무 시트 모델링 스킬 (`sheet-model`)
- **용도**: 고도의 재무 로직(P&L, IS, BS) 및 시나리오 분석 연산 검증.
- **주요 활용**:
    - `simulation.ts` 엔진의 수학적 무결성을 엑셀 수식 기반으로 교차 검증할 때.
    - 복잡한 What-if 시나리오(예: 환율 변동에 따른 영업이익 변화) 시뮬레이션 시.
- **트리거**: Financial model, scenario analysis, P&L, Ratio computation.

### 3. 수학 수식 시각화 (`math-function-plotter-plotly`)
- **용도**: 비즈니스 지표 간의 상관관계 시각화 및 인터랙티브 그래프 생성.
- **주요 활용**:
    - 손익분기점(BEP) 곡선이나 판매량 대비 마진율 변화를 시각적으로 보고할 때.
    - 복합 비용 구조의 임계치(Threshold) 시각화 시.
- **트리거**: Math function, Graphing, Visualizing f(x), BEP plot.

---

## 🚀 에이전트 협업 수칙

1.  **Skill-First Policy**: 새로운 재무 로직이나 DB 구조를 제안하기 전, 반드시 관련 스킬을 통해 타당성을 먼저 검토합니다.
2.  **Evidence-based Reporting**: 보고서 작성 시 단순 텍스트 설명보다는 `Plotly` 차트나 `Sheet` 연산 결과를 증거로 제시하여 신뢰도를 높입니다.
3.  **Best Practice Compliance**: `prisma-7` 스킬이 제안하는 Omit API 활용 등 최신 라이브러리 관례를 엄격히 준수합니다.
4.  **Reference Link**: 스킬 적용 결과물은 관련 문서(`src/docs`)나 구현 코드에 주석으로 기록하여 이력을 관리합니다.
