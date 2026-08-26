# 🚀 AIG 수익 관리 시뮬레이션 v10.1 (컨설팅 에디션)

## 🌎 프로젝트 비전: 전략적 재무 지능
**AIG 수익 관리 시뮬레이션**은 제조 스타트업 및 엔터프라이즈 재무 전략가를 위해 설계된 고정밀 다차원 가격 컨설팅 플랫폼입니다. 창업자가 복잡한 손익(P&L) 시나리오를 시뮬레이션하고, 채널 믹스를 최적화하며, 글로벌 수익성을 예측하고, 데이터 기반 가격 전략을 실행할 수 있도록 지원합니다.

## 🛡️ AIG 거버넌스 (Agent Intelligence Group)
이 플랫폼은 기술적 탁월함과 재무적 정밀성을 보장하는 **15개 에이전트**로 구성된 다학제 팀인 **AIG(Agent Intelligence Group)**에 의해 구축 및 유지 관리됩니다.

- **Lead & Coordination**: PM 오케스트레이터, 트리아지, 디스패치, 품질 관문.
- **Financial Intelligence Group**: P&L 무결성, BEP 분석, 세무 로직, 가격 전략, 시장 인텔리전스, 인게이지먼트 전달.
- **Technical Architecture Group**: Prisma 모델링, AI 코파일럿 전송, 보안 감사.
- **UX & Visualization Group**: "Onyx" 프리미엄 디자인 시스템, 인텔리전스 매트릭스, 16개 권역 i18n.
- **Quality & Infrastructure Group**: E2E 테스트, CI/CD, GitHub Actions, 보안 모니터링.

---

## ✨ 핵심 기능

### 시뮬레이션 엔진
- **📊 시계열 손익 엔진**: 시드 기반 확장을 통한 60-120개월 투영 고정밀 수학 로직
- **🌳 가치 동인 트리 (VDT)**: 민감도 분석을 위한 수익 동인의 계층적 분해
- **💹 손익분기점 (BEP)**: 고정 비용 배분을 포함한 가중 채널 마진 분석

### 가격 인텔리전스
- **📋 2중 레이어 가격 정책 엔진**: 도매 스택(수량 단계/매출 리베이트/프로모션 허용량)과 소비자 선반 경로(EDLP/High-Low/라이프사이클 마크다운/동적)
- **🔍 Van Westendorp PSM**: 교차점 기반 민감도 분석
- **📈 Gabor-Granger**: 수익 극대화 가격에서의 중간점 호 elasticity
- **💰 수출 가격**: Incoterm 스택 및 FX 오버레이를 포함한 국내-수출 이중 가격

### 분석 및 진단
- **⚡ 비용 충격 민감도**: COGS 점유율 가중 원자재 충격 분석 및 마진 중립 재가격
- **🎯 프로모션 분석**: 역기준선, 포식 효과 조정, ROI 분류를 포함한 TPM/TPO 측정
- **🤝 파트너 P&L**: 포트폴리오 어레이먼트 효과와 가중 A/B/C 트레이드라인 점수표
- **📊 벤치마크 진단**: 승수 격차 점수, 가격 폭포 실현, Good/Better/Best 역전 감지

### AI 코파일럿
- **🤖 멀티 프로바이더 전송**: 서킷 브레이커와 함께 Claude/Gemini/Codex/ZAI/DeepSeek 간 온레일스 장애 조치
- **📝 산출 장부**: 비추적 숫자 차단을 위한 비판 게이트와 함께 장부 인용 수치
- **💬 스트리밍 채팅**: 인증, 속도 제한 및 소유권 확인 상태가 있는 SSE 엔드포인트

### 상업적 운영 사이클
- **🔄 8단계 폐쇄 루프**: 목표 → 진단 → 선정 → 배분 → 조건 설계 → 가격 경로 → 사전 검증 → 집행 → 평가
- **📸 시나리오 스냅샷**: 상태 동결, 목록/삭제, tri-view 재시뮬레이션을 통한 A→B 비교

### 플랫폼
- **🌍 유니버셜 현지화**: RTL(아랍어), 일본어 및 표준 서구 로케일을 포함한 16개 권역
- **↔️ RTL 네이티브 레이아웃**: 자동 차트 축 반전을 포함한 완벽한 우측-좌측 방향성
- **💎 Onyx 2.0 디자인 시스템**: C-레벨 의사 결정을 위해 최적화된 엘리트 글래스모피즘 BI 대시보드
- **📄 경영진 PDF**: 브라우저 인쇄 파이프라인 및 @media print 블록

---

## 🛠️ 기술 스택
- **프레임워크**: Next.js 16 (App Router) / React 19
- **데이터베이스**: Prisma 7 (ESM) / Better-SQLite3
- **스타일링**: Tailwind CSS 4 + Vanilla CSS Modules
- **엔진**: `mathjs` BigNumber 헬퍼를 통한 고정밀 재무 수학
- **테스팅**: 프로퍼티 기반 테스팅(fast-check)이 포함된 Vitest
- **패키지 매니저**: Bun 1.1+
- **AI 전송**: 제로 LLM SDK 의존성(커스텀 SSE 파싱)

---

## 🚀 빠른 시작

### 사전 요구사항
- Bun 1.1+ 설치됨
- Node.js 22+ (프로덕션 빌드용)

### 설정
```bash
# 환경 설정 및 데이터베이스 초기화
bun run setup
```

### 개발
```bash
# 개발 서버 실행 (http://localhost:9981)
bun run dev
```

### 테스팅 및 빌드
```bash
# 테스트 스위트 실행 (141개 이상의 테스트)
bun run test

# 프로덕션 빌드
bun run build
```

고급 설정(Docker, Cloudflare 프록시, CI/CD)에 대한 자세한 내용은 [**architecture.md**](./docs/architecture.md)를 참조하세요.

---

## 📂 프로젝트 문서

| 문서 | 목적 |
|---|---|
| [**AGENTS.md**](./AGENTS.md) | 에이전트 명단, 디스패치 프로토콜 및 역할 경계 |
| [**prd.md**](./docs/prd.md) | 높은 수준의 요구사항 및 v10.1 로드맵 |
| [**biz_logic.md**](./docs/biz_logic.md) | 수학 공식 및 비즈니스 규칙 (엔진 로직 헌법) |
| [**architecture.md**](./docs/architecture.md) | 기술 설계도, 데이터 흐름 및 배포 |
| [**erd.md**](./docs/erd.md) | 데이터베이스 스키마 및 시뮬레이션 상태 구조 |
| [**co-price.context.md**](./docs/co-price.context.md) | 변형 구성: 에이전트, 스킬, 워크플로우 |
| [**glossary.md**](./docs/glossary.md) | 통합 비즈니스 및 기술 용어 |
| [**CONSTITUTION.md**](./CONSTITUTION.md) | 프로젝트 거버넌스 및 재무 무결성 규칙 |

---

## 🤖 에이전트 스킬 (22개 활성)

| 스킬 | 소유자 | 목적 |
|---|---|---|
| `harness-verification` | CPA 감사관 | 5게이트 엔진 검증 |
| `van-westendorp-psm` | 시장 인텔리전스 | PSM 설문 분석 |
| `gabor-granger` | 시장 인텔리전스 | 수요 곡선 분석 |
| `pricing-playbook` | 가격 전략가 | 2중 레이어 정책 가이드 |
| `cost-shock-analysis` | 원가 및 자산 관리 | 원자재 충격 시뮬레이션 |
| `trade-promotion-roi` | 시장 인텔리전스 | TPM/TPO 8단계 측정 |
| `competitive-intelligence` | 시장 인텔리전스 | 경쟁사 벤치마크 |
| `scenario-comparison` | 인게이지먼트 디렉터 | A→B 스냅샷 비교 |
| `insight-synthesis` | 인게이지먼트 디렉터 | 사이클 8→다음 0–2 메모 |
| `executive-presentation` | UX 전문가 | KPI 스트립이 있는 A4 뼈대 |
| `pdf-export` | UX 전문가 | 브라우저 인쇄 파이프라인 |
| `i18n-audit` | L10N 감사관 | 16권역 패리티 검증 |
| `double-entry-reconciliation` | CPA 감사관 | A=L+E 불변성 검사 |
| `financial-statement-prep` | 재무 전략 리드 | IS/BS/CFS 정규화 |
| `prisma-7` | 수석 아키텍트 | 스키마 설계 패턴 |
| `excel-export` | UX 전문가 | XLSX 보고서 생성 |
| `sheet-model` | 재무 전략 리드 | 스프레드시트 구조 |
| `math-function-plotter` | UX 전문가 | 공식 시각화 |
| `ui-component-design` | UX 전문가 | Onyx 2.0 컴포넌트 사양 |

---

© 2026 AIG Platform — 전략적 재무 지능 그룹(Strategic Financial Intelligence Group) | 고급 에이전트 코딩 그룹.

