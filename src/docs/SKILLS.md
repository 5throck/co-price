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

### 4. 엑셀 고급 출력 스킬 (`anthropic-skills:xlsx`)
- **용도**: 셀 스타일링, 숫자 포맷(통화/%), 열 너비, 헤더 강조가 포함된 투자자 수준의 전문 Excel 워크북 생성.
- **주요 활용**:
    - `src/lib/export.ts`의 `exportToExcel()` 함수에서 현재 기본적인 `aoa_to_sheet` 출력을 셀 서식·색상 코딩·숫자 포맷이 적용된 형태로 업그레이드할 때.
    - IS/BS/CFS 재무제표를 열 정렬, 소수점 통일, 색상 구분(파랑: 입력값, 검정: 수식)이 된 Excel 파일로 내보낼 때.
    - 산업 표준 색상 컨벤션(파랑: 하드코딩 입력, 검정: 수식, 초록: 시트 간 링크) 적용 시.
- **트리거**: Excel export, xlsx styling, cell format, workbook, column width, currency format, openpyxl, aoa_to_sheet.

### 5. PDF 전문 출력 스킬 (`anthropic-skills:pdf`)
- **용도**: 벡터 텍스트·실제 테이블·폰트 임베딩이 포함된 고품질 PDF 문서 프로그래밍 생성 (html2canvas 스크린샷 방식 대체).
- **주요 활용**:
    - `src/lib/export.ts`의 `exportToPDF()` 함수에서 현재 `html2canvas` 래스터 이미지 방식을 실제 PDF 콘텐츠(텍스트 선택 가능, 인쇄 품질) 방식으로 교체할 때.
    - 투자자·CFO 제출용 재무보고서(IS/BS/CFS)를 reportlab 또는 pypdf 기반으로 생성할 때.
    - PDF 병합, 분할, 워터마크, 비밀번호 보호 등 고급 PDF 처리가 필요할 때.
- **트리거**: PDF export, jsPDF, financial report PDF, investor report, print quality, reportlab, pypdf, pdfplumber.

### 6. 재무제표 작성 스킬 (`finance:financial-statements`)
- **용도**: GAAP/IFRS 기준의 IS(손익계산서), BS(재무상태표), CFS(현금흐름표) 구조 가이드 및 기간 대비 분석(Period-over-Period Comparison).
- **주요 활용**:
    - `src/lib/simulation.ts` 엔진의 IS/BS/CFS 계산 결과를 국제 회계 기준(ASC 220/210/230)에 따라 검증할 때.
    - `src/components/dashboard/FinancialReportTab.tsx`의 재무제표 항목 구조 및 표시 순서를 표준화할 때.
    - 전기 대비 분산(Variance) 열 포함, 주요 지표 요약(Gross Margin, Operating Margin, Net Margin) 산출 시.
- **트리거**: Income Statement, Balance Sheet, Cash Flow Statement, IS, BS, CFS, GAAP, IFRS, financial report, ASC 220, period comparison.

### 7. 재무 분산 분석 스킬 (`finance:variance-analysis`)
- **용도**: 예산 대비 실적(Budget vs. Actual) 및 기간 대비 기간(Period-over-Period) 분산 분석 프레임워크, 워터폴 차트(Waterfall Bridge) 방법론.
- **주요 활용**:
    - `src/components/dashboard/IntelligenceMatrix.tsx`에서 시나리오별 P&L 변화를 Price/Volume 분해 방식으로 구조화된 분산 보고서로 출력할 때.
    - ROAS, 공헌이익(CM), 영업이익의 시나리오 델타(Δ) 분석 시 — 가격 효과(Price Effect) vs 수량 효과(Volume Effect) 분리.
    - 워터폴 브릿지(Budget → Actual) 형태의 분산 시각화 시.
- **트리거**: Variance analysis, P&L delta, Budget vs Actual, scenario comparison, CM, ROAS deviation, waterfall chart, price effect, volume effect, bridge.

### 8. 코드 리뷰 스킬 (`engineering:code-review`)
- **용도**: 보안, 성능, 정확성, 유지보수성에 대한 구조화된 코드 품질 리뷰.
- **주요 활용**:
    - CLAUDE.md 7단계 필수 프로세스의 **Step 5 "품질 및 보안 리뷰"** 수행 시 — 구조화된 Critical Issues / Suggestions 형태의 리뷰 산출.
    - `src/lib/simulation.ts` 등 복잡한 엔진 코드의 TypeScript Strict 모드 준수, 엣지 케이스, SQL Injection / XSS 취약점 검토 시.
    - PR(Pull Request) 또는 신규 컴포넌트 구현 완료 후 최종 품질 게이트로 활용 시.
- **트리거**: Code review, quality check, TypeScript strict, engine logic review, pre-commit review, security audit, OWASP, performance review.

### 9. Next.js 15+ 어드밴스드 개발 (`engineering:nextjs-master`)
- **용도**: Next.js 15/16 App Router 기반 고성능 UI/UX 및 서버 로직 구현.
- **주요 활용**:
    - Server Actions를 통한 안전한 데이터 뮤테이션 및 낙관적 업데이트(useOptimistic) 구현.
    - React 19의 새로운 훅(`useFormStatus`, `useFormState`)을 활용한 폼 인터랙션 최적화.
    - 다이나믹 라우트와 미들웨어를 활용한 정밀한 RBAC(Role-Based Access Control) 보안 설정.
- **트리거**: Next.js, App Router, Server Action, Middleware, UI Performance.

### 10. 재무 엔진 QA 및 테스팅 (`engineering:financial-qa`)
- **용도**: 시뮬레이션 엔진의 수학적 무결성 검증 및 회계 정합성 테스팅.
- **주요 활용**:
    - **Vitest** 기반의 단위 테스트를 통해 `simulation.ts` 핵심 산식의 회계적 정확성 검증.
    - 단종(Discontinue) 연도 처리, 인플레이션 역전 현상 등 시계열 데이터의 엣지 케이스 시나리오 테스트.
    - 대량 데이터 스트레스 테스트를 통한 엔진 연산 부하 및 메모리 누수 검토.
    - **테스트 프로토콜**: 모든 엔진 로직 수정 시 `npm run test`를 필수 수행하여 회계 무결성을 증명함.
- **트리거**: Test, Vitest, Engine logic, Math validation, Regression, Edge case.

### 11. 맥락 인식 글로벌 UX 및 L10N (`global:l10n-context`)
- **용도**: 다국어 환경에서의 유연한 인터페이스 디자인 및 지역별 수치/금융 포맷팅 최적화.
- **주요 활용**:
    - 한국어/영어 전환 시 텍스트 가변 길이에 따른 레이아웃 깨짐(Wrapping) 방지 및 유연한 Grid/Flex 구조 리팩토링.
    - 통화별 소수점 처리 기준(USD: 2자리, KRW: 0자리 등) 및 천 단위 구분자 로케일 자동화.
    - 버튼 및 메뉴명에 대한 맥락별 번역 품질 관리(Glossary 연계).
- **트리거**: I18N, L10N, Translation, Currency format, Locale, Responsive L10N.

---

## 🚀 에이전트 협업 수칙

1.  **Skill-First Policy**: 새로운 재무 로직이나 DB 구조를 제안하기 전, 반드시 관련 스킬을 통해 타당성을 먼저 검토합니다.
2.  **Evidence-based Reporting**: 보고서 작성 시 단순 텍스트 설명보다는 `Plotly` 차트나 `Sheet` 연산 결과를 증거로 제시하여 신뢰도를 높입니다.
3.  **Best Practice Compliance**: `prisma-7` 스킬이 제안하는 Omit API 활용 등 최신 라이브러리 관례를 엄격히 준수합니다.
4.  **Reference Link**: 스킬 적용 결과물은 관련 문서(`src/docs`)나 구현 코드에 주석으로 기록하여 이력을 관리합니다.
5.  **Export Quality Standard**: Excel/PDF 내보내기 작업 시 반드시 `anthropic-skills:xlsx` 또는 `anthropic-skills:pdf` 스킬을 먼저 호출하여 투자자·CFO 수준의 출력 품질을 보장합니다.
6.  **Review Gate**: 모든 주요 구현 완료 후 `engineering:code-review` 스킬을 활용하여 Step 5 리뷰를 수행하고, 결과를 `src/docs`에 기록합니다.
7.  **Test-Driven Reliability**: 엔진의 수학적 공식이나 핵심 로직을 수정할 경우, 반드시 `engineering:financial-qa` 스킬에 따라 테스트 코드를 작성하거나 `npm run test`를 통해 회계적 무결성을 증명해야 합니다.

---

*Last updated: 2026-04-08*
