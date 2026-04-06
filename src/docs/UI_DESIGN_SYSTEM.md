# AIG 플랫폼 통합 UI/UX 디자인 가이드라인 (v5.0 Unified)

본 문서는 **디자인 에이전트**와 **총괄 에이전트**의 협의를 통해 도출된 AIG 플랫폼의 시각적 언어, 사용자 경험 표준 및 구현 가이드라인을 통합한 단일 출처(Single Source of Truth) 문서입니다.

---

## 1. 디자인 철학 및 상위 원칙

1.  **전략적 투명성 (Strategic Clarity):** 모든 데이터와 비즈니스 로직은 명확하게 전달되어야 하며, 불필요한 시각적 노이즈를 제거합니다. UI는 고급 금융 터미널이나 전략 시뮬레이션 커맨드 센터와 같은 전문가용 도구의 느낌을 주어야 합니다.
2.  **프리미엄 정밀도 (Premium Precision):** 글래스모피즘(Glassmorphism), 미세한 그라데이션, 정돈된 수치 표기를 통해 마케팅 및 재무 전문가에게 신뢰감을 제공합니다.
3.  **보편적 접근성 (Universal Design):** 인종, 언어, 신체적 제약에 관계없이 누구나 직관적으로 사용할 수 있도록 설계하며, 특히 **태블릿(iPad 등)** 환경의 사용성을 최우선으로 고려합니다.

---

## 2. 비주얼 토큰 및 컬러 시스템 (Color System)

기존의 색상 구성을 정교한 시맨틱 HSL 팔레트로 확장하여 관리합니다.

### 2.1. 중립색 및 배경 (Neutrals & Surfaces)
- **Primary Surface:** `hsl(240, 10%, 4%)` / `#0a0a0b` - 깊은 심연의 블랙. 가독성을 위해 약간의 청색조 가미.
- **Secondary Surface:** `hsl(240, 10%, 8%)` / `#141415` - 카드 및 섹션 구분.
- **Glass Base:** `hsla(0, 0%, 100%, 0.03)` 배경, `hsla(0, 0%, 100%, 0.08)` 테두리.
- **Glass Blur Standard:** `backdrop-filter: blur(24px); borderRadius: 1.5rem (24px);`

### 2.2. 시맨틱 액센트 (Semantic Accents)
- **Brand / Sales (Blue):** `hsl(217, 91%, 60%)` - 판매 계획 및 수량 관리.
- **Value / Price (Purple):** `hsl(271, 81%, 56%)` - 수익화 및 가치 분석.
- **Success / Revenue (Emerald):** `hsl(158, 64%, 52%)` - 긍정적인 재무 결과.
- **Warning / Risk (Amber):** `hsl(38, 92%, 50%)` - 전략적 제약 또는 경고.
- **Danger / Loss (Rose):** `hsl(346, 84%, 61%)` - 제품 단종 또는 영업 손실.

---

## 3. 타이포그래피 및 I18N 시스템

### 3.1. 폰트 시스템
- **San-serif (국문/영문 혼용):** `Pretendard`, `Inter`, `sans-serif`
  - 한국어 가독성을 위해 Pretendard를 기본으로 하며, 영문은 Inter를 활용합니다.
- **Monospace (수치 데이터 전용):** `JetBrains Mono`, `Roboto Mono`, `monospace`
  - 숫자 데이터의 수직 정렬을 위해 **Tabular-nums** 성격의 폰트를 강제 적용합니다.

### 3.2. 타이포 스케일
- **H1 (Display):** 36px / Black (900) / Tracking -0.05em / Uppercase
- **H2 (Section Header):** 24px / ExtraBold (800) / Tracking -0.02em
- **Data Label:** 10px / Black (900) / Uppercase / Tracking 0.2em (Gray-600)
- **Data Value:** 14px / Black (900) / Monospace / Cyan-400 or White

### 3.3. I18N 가이드라인
- 모든 하드코딩된 문자열을 배제하고 `translations.multi_language` 시스템을 사용합니다.
- 언어별 문자열 길이에 따라 레이아웃이 깨지지 않도록 유연한 Flex/Grid 시스템을 적용합니다.

---

## 4. 표준 아이콘 및 오브제 사용 가이드 (Standard Objects & Icons)

모든 시각적 요소는 관련 비즈니스 도메인의 직관적 이해를 돕기 위해 표준화된 아이콘 세트와 오브제 패턴을 사용해야 합니다.

### 4.1. 비즈니스 도메인별 표준 아이콘 (Lucide-react)
- **성장 및 매출 (Growth & Revenue):** `TrendingUp`, `BarChart3`, `Zap`
  - 매출 상승, ROAS 개선 등 긍정적 지표에 사용.
- **리스크 및 제약 (Risk & Constraints):** `AlertTriangle`, `ShieldAlert`, `Info`
  - BEP 미달, 재고 부족, 단종 예정 항목에 사용.
- **재무 및 자산 (Finance & Assets):** `Landmark`, `Wallet`, `Banknote`, `Calculator`
  - 재무제표, 현금흐름, 투자비(CAPEX) 관련 영역에 사용.
- **운영 및 인프라 (Operations):** `Users`, `Factory`, `Settings`, `Layers`
  - 인건비, 제조 공정, 시스템 설정에 사용.

### 4.2. 표준 컴포넌트 오브제 및 아나토미 (Standard Components & Anatomy)

각 컴포넌트는 비즈니스 데이터의 '전략적 중요도'에 따라 다음의 오브제 구성을 따릅니다.

1.  **전략 카드 (Strategy Card - 아나토미):**
    -   **Base:** `secondary-surface` + 24px Radius + Subtle Shadow.
    -   **Header:** 도메인 아이콘(20px) + 타이틀(Caption Style) + 우측 액션(More/Edit).
    -   **Body:** 메인 지표(H2, Monospace) + 단위(Unit).
    -   **Footer:** 전년 대비 증감률(Pill Badge) + 미세 차트(Sparkline - 선택 사항).

2.  **전술 제어 패널 (Tactical Control Panel):**
    -   **Base:** `glass-base` + 고휘도 보더(White/15).
    -   **오브제:** 입력 그룹(NumericalInput)들이 8px 그리드에 맞춰 그리드 또는 리스트로 배치됨.
    -   **특수 제어(Segmented Toggle):** 보정 모드(%, $) 전환을 위한 마이크로 버튼 그룹. 활성 상태 시 `brand-purple` 배경과 강한 대비 적용.
    -   **인터랙션:** 마우스 호버 시 보더 광택(Glow) 효과 발생.

3.  **글래스 오버레이 (Simulation Overlay):**
    -   **용도:** 실시간 연산 결과 또는 경고 알림.
    -   **오브제:** `z-index: 50` + `blur-3xl` + 루미너스 블루 보더.

---

## 5. 인터랙션 및 상태 가이드 (Interactions & States)

- **Hover State:** `scale: 1.02`, `background: hsla(0, 0%, 100%, 0.05)`, `transition: 0.3s cubic-bezier(0.16, 1, 0.3, 1)`.
- **Active/Focus State:** `border-color: var(--brand-blue)`, `box-shadow: 0 0 15px var(--brand-blue-alpha)`.
- **Disabled State:** `opacity: 0.4`, `cursor: not-allowed`, `grayscale: 100%`.

---

## 5. 컴포넌트 패턴 (Component Patterns)

### 5.1. 인터랙티브 수치 입력 (Numerical Inputs)
- **실시간 포맷팅 (Real-time Comma):** 사용자가 입력하는 도중에도 천단위 구분자(`,`)가 즉시 표시되어야 합니다.
- **통화 인지 입력 (Currency-aware Input):** ₩(KRW)로 입력하되 시스템 내부적(Simulation Engine)으로는 $(USD)로 자동 변환하여 저장하는 '듀얼 레이어' 입력 방식을 지원합니다.
- **Spin Buttons 제거:** `input[type=number]`의 기본 화살표(스핀 버튼)를 제거하여 여백과 정렬을 확보합니다.
- **Legibility:** 입력 시 수치가 가려지지 않도록 충분한 패딩(`1rem 1.25rem`)과 적절한 폰트 크기를 유지합니다.

### 4.2. "1:1 전략적 분할" 레이아웃
- 관리 인터페이스 구축 시, **포트폴리오 리스트(왼쪽)**와 **상상세 워크스페이스(오른쪽)**의 너비는 완벽하게 균형을 이루어야 합니다 (`flex-1` 각각 또는 `w-1/2`).

### 4.3. 액션 버튼 (btn-premium)
- **Primary:** 흰색 배경, 검은색 텍스트, `font-black`, `uppercase`, `rounded-full`.
- **Secondary:** 투명 배경, `border border-white/10`, 흰색 텍스트, `font-bold`.
- **Hover:** `scale 1.05`, `shadow-2xl`, 부드러운 트랜지션 적용.

---

## 5. 보편적 설계 및 반응형 표준 (Universal Design)

1.  **태블릿 최적화:** 스마트폰보다는 **아이패드(iPad) 등 태블릿 기기**의 해상도에서의 조작 편의성을 최우선으로 합니다. 터치 타겟 크기를 최소 44px 이상으로 확보합니다.
2.  **색상 대비:** 텍스트와 배경의 대비를 WCAG 2.1 AA 표준(4.5:1) 이상으로 유지합니다.
3.  **상태 시각화:** 색상만으로 정보를 전달하지 않고, Lucide-react 아이콘을 병기하여 정보 전달의 중복성을 확보합니다.

---

## 6. 해상도 및 그리드 시스템 (Resolution & Grid System)

본 플랫폼은 **Desktop Command Center (24-inch, 1920x1080)** 환경을 최상위 타겟 해상도로 정의하며, 이에 맞춰 최적화된 정보 밀도를 제공합니다.

### 6.1. 타겟 해상도 및 충실도 (Target Fidelity)
1.  **Desktop Standard (기준):** 1920x1080 (Full HD, 16:9)
    -   좌우 1:2 분할 레이아웃이 가장 완벽하게 균형을 이루는 구간입니다.
    -   `max-width: 1800px` 설정을 통해 대화면에서의 시선 분산을 방지합니다.
2.  **Ultrawide (확장):** 2560x1440 이상
    -   고밀도 차트와 멀티 제품 비교 뷰어를 활성화하여 넓은 화면을 능동적으로 활용합니다.
3.  **Tablet (적응):** iPad Pro (12.9-inch) 등 1024px 이상의 터치 환경
    -   데스크탑의 12컬럼 그리드가 수직형으로 재조정되며, 터치 타겟(44px+)을 유지합니다.

### 6.2. 정보 밀도 가이드 (Density Strategy)
-   **White Space Balance:** 1920px 화면에서 각 카드와 오브제 간의 간격을 최소 **24px(1.5rem)** 이상 확보하여 데이터의 압박감을 줄이고 고급스러움을 유지합니다.
-   **Grid Anatomy:** 12컬럼 부트스트랩 스타일 그리드를 사용하되, 상세 워크스페이스는 8컬럼(약 66%)을 차지하는 것이 권장됩니다.
-   **Typography:** 24인치 모니터의 일반적인 시청 거리(60~80cm)를 고려하여 데이터 수치의 폰트 크기를 **15px (Mono)**로 소폭 상향하여 가독성을 높입니다.

---

## 7. 구현 및 검수 규칙
> "모든 UI 수정사항은 커밋 전 디자이너 에이전트의 검토를 거쳐야 합니다. 컴포넌트가 '평범(Flat)'하거나 '일반적(Standard)'으로 느껴진다면 탈락입니다. 항상 미세한 상호작용(Micro-interactions), 그림자, 그라데이션을 통해 깊이감을 추가하십시오. 특히 24인치 대화면에서 공간이 비어 보이지 않도록 '전략적 밀도(Strategic Density)'를 유지하십시오."
