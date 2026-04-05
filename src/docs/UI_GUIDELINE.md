# AIG 플랫폼 UI 가이드라인 (v4.3)
**소유자:** 하이엔드 UI 디자이너 에이전트
**범위:** 다크 모드 BI 대시보드를 위한 개발자 구현 표준.

---

## 1. 디자인 철학: "정교하고 전략적인 인텔리전스"
**글래스모피즘(Glassmorphism)**, **고대비 다크 모드**, **직관적인 상호작용**을 통해 프리미엄하고 높은 신뢰감을 주는 미학을 유지합니다. UI는 고급 금융 터미널이나 전략 시뮬레이션 커맨드 센터와 같은 느낌을 주어야 합니다.

---

## 2. 비주얼 토큰 (Visual Tokens)

### 2.1. 컬러 팔레트 (다크 테마)
- **Base Surface:** `#0a0a0b` (Deep Obsidian - 깊은 흑색)
- **Glass Layer:** `rgba(255, 255, 255, 0.02)` 테두리, `rgba(0, 0, 0, 0.4)` 배경
- **Primary (Strategy):** `#2563eb` (Blue-600) — 핵심 전략 계획 및 수량 관리.
- **Secondary (Pricing):** `#9333ea` (Purple-600) — 수익화 및 가치 분석.
- **Success (Revenue):** `#10b981` (Emerald-500) — 긍정적인 재무 결과.
- **Warning/Error:** `#f59e0b` (Amber-500) — 전략적 불균형 또는 제약 조건 경고.

### 2.2. 글래스모피즘 표준 (Glassmorphism Standard)
모든 전술 판넬은 다음 스타일을 사용해야 합니다:
```css
background: rgba(0, 0, 0, 0.4);
backdrop-filter: blur(24px);
border: 1px solid rgba(255, 255, 255, 0.05);
border-radius: 1.5rem; /* 24px */
```

---

## 3. 타이포그래피 표준 (Typography)
**Inter** 또는 **Roboto** (Google Fonts)를 사용합니다.

- **헤더 (H1):** `text-4xl font-black uppercase tracking-tighter`
- **서브 헤더:** `text-sm font-black uppercase tracking-[0.2em] text-gray-500`
- **데이터 라벨:** `text-[10px] font-black uppercase tracking-widest text-gray-600`
- **활성 데이터:** `text-[12px] font-bold text-white`

---

## 4. 컴포넌트 패턴 (Component Patterns)

### 4.1. "1:1 전략적 분할 (1:1 Strategic Split)"
관리 인터페이스(예: 채널, 가격) 구축 시, **포트폴리오 리스트(왼쪽)**와 **상세 워크스페이스(오른쪽)**의 너비는 완벽하게 균형을 이루어야 합니다 (`flex-1` 각각 또는 `w-1/2`).

### 4.2. 액션 버튼 (btn-premium)
- **Primary:** 흰색 배경, 검은색 텍스트, `font-black`, `uppercase`, `rounded-full`.
- **Secondary:** 투명 배경, `border border-white/10`, 흰색 텍스트, `font-bold`.
- **Hover:** `transition-all duration-500`, scale `1.05`, `shadow-2xl`.

### 4.3. 인터랙티브 입력창 (Inputs)
입력창은 최소한의 디자인을 유지하며 `bg-white/5`와 `border-white/10`을 사용합니다. 포커스 시 테두리는 해당 모듈의 강조색(예: 판매는 Blue, 가격은 Purple)으로 전환되어야 합니다.

---

## 5. 모듈별 아이콘 (Lucide Icon)
- **전략/수량:** `Layers`, `TrendingUp`, `BarChart3`
- **가격 책정:** `ShoppingCart`, `Banknote`, `Percent`
- **분석/규칙:** `LayoutGrid`, `GitGraph`, `Layers`
- **상태 표시:** `CheckCircle2` (정상), `AlertCircle` (주의/불완전)

---

## 6. 구현 규칙
> "모든 UI 수정사항은 커밋 전 디자이너 에이전트의 검토를 거쳐야 합니다. 컴포넌트가 '평범(Flat)'하거나 '일반적(Standard)'으로 느껴진다면 프리미엄 감사에서 탈락입니다. 항상 그림자와 그라데이션을 사용해 미세한 상호작용과 깊이감을 추가하십시오."
