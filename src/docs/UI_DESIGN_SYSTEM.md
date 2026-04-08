본 문서는 **AIG 플랫폼**의 시각적 일관성과 사용자 경험 품질을 유지하기 위한 디자인 토큰, 컴포넌트 아나토미 및 UX 원칙을 정의합니다. 20년 경력의 전문가 시각에서 정보력과 심미성의 조화를 추구합니다.

### 🏛️ 핵심 전술 원칙 (Core Principles)
1. **Expert Density (전문가적 정보 밀도)**: 24인치 대화면에서도 정보가 성기지 않도록 최적의 여백(Grid)과 정보량을 유지합니다. 사용자가 한눈에 비즈니스 맥락을 파악할 수 있도록 시각적 위계(Hierarchy)를 극대화합니다.
2. **Visual Trust (시각적 신뢰)**: 모든 수치 데이터는 정밀하게 정렬되어야 합니다. 기술적 정확성이 곧 디자인의 완성도라는 신념 하에 소수점 처리와 단위 표기를 엄격히 관리합니다.

---

## 1. 비주얼 토큰 및 컬러 시스템 (Color Tokens)

### 1.1. HSL 시맨틱 팔레트
- **Surface Primary**: `hsl(240, 10%, 4%)` - 심연의 블랙.
- **Surface Secondary**: `hsl(240, 10%, 8%)` - 보조 배경 및 카드 섹션.
- **Glass Base**: `hsla(0, 0%, 100%, 0.03)` - 글래스모피즘 기본 배경.
- **Accent Sales (Blue)**: `hsl(217, 91%, 60%)`
- **Accent Price (Purple)**: `hsl(271, 81%, 56%)`
- **Accent Profit (Emerald)**: `hsl(158, 64%, 52%)`
- **Accent Loss (Rose)**: `hsl(346, 84%, 61%)`

### 1.2. 유리 질감 및 효과 (Glass Effects)
- **Blur Standard**: `backdrop-filter: blur(24px);`
- **Radius**: `1.5rem (24px)`
- **Border**: `hsla(0, 0%, 100%, 0.08)`

---

## 2. 타이포그래피 (Typography)

- **San-serif (국문/영문)**: `Pretendard`, `Inter`, `sans-serif`
- **Monospace (수치 데이터)**: `JetBrains Mono`, `Roboto Mono`, `monospace`
  - 숫자 가독성과 정렬을 위해 **Tabular-nums** 속성을 기본 적용합니다.
- **Data Label Style**: 10px / Black (900) / Uppercase / Tracking 0.2em / Gray-600
- **Case Standard (대소문자 표준)**:
  - **HEADINGS (H1-H4)**: 전역 UPPERCASE 적용 (전문가용 툴의 심미성 강조).
  - **LABELS (Table Headers, Input Labels)**: 전역 UPPERCASE 적용.
  - **BUTTONS (Primary Actions)**: 전역 UPPERCASE 적용.
  - **BODY COPY (Descriptions)**: Sentence case 적용.
- **Global Numeric Units**: 영문 로케일 시 K(Thousand), M(Million), B(Billion) 단위를 사용하여 정보 집약도 향상.

---

## 3. 표준 컴포넌트 아나토미 (Components)

### 3.1. 전략적 데이터 카드 (Strategy Card)
1.  **Header**: 도메인 아이콘(20px) + 소제목(Caption) + 액션 메뉴.
2.  **Body**: 고대비 단일 지표(H2, Monospace) + 단위 매칭.
3.  **Footer**: 증감률 버블 배지 + 스파크라인 트렌드(선택).

### 3.2. 정밀 수치 입력기 (Numerical Input)
- **포맷팅**: 입력 시 실시간으로 천 단위 콤마(`,`)와 통화 기호 자동 처리.
- **심미성**: `input[type=number]`의 스핀 버튼 제거, 넉넉한 타이핑 여백 확보.
- **상태**: 포커스 시 `glow` 효과 및 `brand-blue` 보더 테두리 강조.

### 3.3. 사이드바 내비게이션 (Command Center)
- **구조**: 기능별 그룹화(판매, 비용, 분석, 설정)로 사용자의 인지 부하 감소.
- **아이콘**: Lucide-react 기반의 20px 단색 아이콘 세트.

---

## 4. UX 및 인터랙션 가이드 (Principles)

1.  **Strategic Density**: 24인치 대화면(1920x1080)에서도 고립되거나 휑해 보이지 않도록 최소 여백(24px)과 정보 밀도를 유지합니다.
2.  **Responsive Adaptation**: 태블릿(iPad) 터치 환경을 고려하여 모든 인터랙티브 타겟의 크기를 최소 44px 이상으로 관리합니다.
3.  **Micro-animations**: 탭 전환 시 부드러운 트랜지션과 입력값 유효성 검증 시 미세한 Pulse 효과를 적용합니다.

---

---

## 5. 디자인 검수 규율
> "평범한 UI는 실패입니다. 모든 페이지는 글래스모피즘의 깊이감과 HSL 액센트 컬러의 세련미를 가져야 합니다. 수치 데이터는 반드시 **JetBrains Mono**와 **Tabular-nums**를 사용하여 수직 정렬되어야 전문가용 도구로서의 신뢰감을 줄 수 있습니다."

---
*Last updated: 2026-04-09*
