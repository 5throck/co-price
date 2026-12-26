---
sync_version: 1
translated_from_hash: fbafa233f0602873bd51c6aa0b87fa816c85b388af5db05c2e5ad3011b9f84a9
lang: ko
lang_reason: source-material
---

# co-price

**유통/가격/프로모션 전략 및 실행을 위한 폐쇄 루프 플랫폼**

Multi-product, multi-channel pricing management platform with double-entry P&L projection, benchmark diagnostics, market research analytics, and distribution trade-line management.

## 개요

co-price는 제조/유통 기업의 가격 전략 수립부터 실행, 평가까지 전 과정을 지원하는 통합 플랫폼입니다. Commercial Operating Cycle (8단계 폐쇄 루프)을 통해 데이터 기반 의사결정을 지원합니다.

## Commercial Operating Cycle

```
0 목표·제약 → 1 진단 → 2 선정 → 3 배분
   → [4 Terms 설계 | 5 Price 경로 설계] → 6 사전검증 → 7 집행 → 8 평가 ─┐
◄──────────────────────────────────────────────────────────────────────┘
```

| 단계 | 담당 | 설명 |
|------|------|------|
| 0. 목표·제약 | PM | 사용자 목표 및 예산 한도 설정 |
| 1. 진단 | Market Intelligence | CompetitorPrice/Survey 데이터 기반 진단 |
| 2. 선정 | Pricing Strategist | 포트폴리오 결정 및 scorecard 재산정 |
| 3. 배분 | Core Engine | mixRatio 및 TradeLine 제약 검증 |
| 4. Terms 설계 | Finance Strategy | 도매 조건 스택 및 정산 설계 |
| 5. Price 경로 | Pricing Strategist | 소비자가 경로 (EDLP/High-Low/Dynamic) |
| 6. 사전검증 | CPA Auditor + 사용자 | 시나리오 스냅샷 삼중뷰 비교 |
| 7. 집행 | Core Engine | 경로 주입 및 정산 실행 |
| 8. 평가 | Engagement Director | netROI 측정 및 outcome 분류 → 다음 사이클 입력 |

## 핵심 기능

### 시뮬레이션 엔진
- **시계열 P&L**: 60-120개월 시계열 예측 (이중부기 원칙)
- **가치 동인 트리**: 수익 동인의 계층적 분해
- **손익분기점**: 가중 채널 마진 기반 손익분기점 분석

### 가격 인텔리전스
- **2중 레이어 가격 정책**: 도매 스택 + 소비자 선반 경로
- **Van Westendorp PSM**: 가격 민감도 메타 (PMC/OPP/IDP/PME)
- **Gabor-Granger**: 수요/수익 곡선 및 탄력성 분석
- **수출 가격**: 국내-수출 이중 가격 및 Incoterm 스택

### 분석
- **비용 충격 민감도**: 원자재 충격 시뮬레이션 및 마진 중립 재가격
- **프로모션 분석**: TPM/TPO 측정 및 ROI 분류
- **파트너 P&L**: 유통업체 포트폴리오 효과 및 trade-line scorecard
- **벤치마크 진단**: 승수 격차 점수 및 가격 폭포 분석

### AI 코파일럿
- **멀티 프로바이더 전송**: Claude/Gemini/Codex/ZAI/DeepSeek 장애 조치
- **산출 장부**: 장부 인용 수치 및 critic gate
- **스트리밍 채팅**: SSE 엔드포인트 (인증, 속도 제한)

## 기술 스택

| 계층 | 기술 |
|------|------|
| 프레임워크 | Next.js 16 (App Router) / React 19 |
| 데이터베이스 | SQLite + Prisma 7 ORM |
| 수학 엔진 | mathjs BigNumber wrappers |
| 스타일링 | Tailwind CSS 4 + Onyx 2.0 |
| AI 전송 | Self-built multi-provider adapters (zero LLM SDKs) |
| 테스팅 | Vitest + fast-check (property-based) |
| 패키지 매니저 | Bun 1.1+ |

## 빠른 시작

```bash
# 의존성 설치 및 데이터베이스 초기화
bun install
bunx prisma migrate dev      # 신규 dev DB (기존 DB는 migrate deploy)
bunx prisma db seed          # 초기 관리자 시드 (docs/operations-checklist.md 참조)

# 개발 서버 실행 (http://localhost:9981)
bun run dev

# 테스트 실행
bun run test

# 프로덕션 빌드
bun run build
```

## 스킬과 역량

변형 스킬은 `skills/`에 있고(레지스트리: [skills/SKILLS.md](skills/SKILLS.md)), 플릿 공통 스킬은 `templates/common`에서 상속합니다.

### 시뮬레이션과 재무 무결성

| 스킬 | 목적 |
|------|------|
| **double-entry-reconciliation** | 복식부기 장부 무결성 검증 |
| **financial-statement-prep** | 재무제표 작성 및 포매팅 |
| **harness-verification** | 하니스 엔지니어링 프로토콜 — 명세 요구사항, 문서-테스트 매핑, 베이스라인 시드 검증 |
| **sheet-model** | 스프레드시트 모델 산출물과 시뮬레이션 엔진 결과 교차 검증(BEP 검증, 시나리오 패리티) |
| **excel-export** | 투자자용 Excel 워크북(셀 스타일, 통화/퍼센트 포맷, 열 너비) |
| **pdf-export** | 브라우저 인쇄 파이프라인 기반 투자자용 PDF — 텍스트 선택 가능, 런타임 의존성 없음 |
| **scenario-comparison** | 다중 시나리오 가격 비교·평가 |
| **prisma-7** | Prisma 7 ORM 스키마 관리와 마이그레이션 |

### 가격 리서치와 방법론

| 스킬 | 목적 |
|------|------|
| **van-westendorp-psm** | Van Westendorp 가격 민감도 조사 분석 |
| **gabor-granger** | Gabor-Granger 직접 가격 리서치 방법론 |
| **cost-shock-analysis** | 원자재 비용 충격 민감도 분석 |
| **competitive-intelligence** | CompetitorPrice 관측 기반 진단 단계 증거 팩(세그먼트 가격 격차, 프로모션 패턴) |
| **price-waterfall-analysis** | 포켓 마진 분석과 가격 폭포 진단 |
| **pricing-playbook** | 표준화된 가격 방법론·프로세스 가이드 |
| **pricing-governance** | 가격 거버넌스 프레임워크와 코리도 관리 |
| **map-channel-enforcement** | MAP 정책 설정과 채널 분쟁 규칙(3-스트라이크 집행) |

### 참여 실행과 플랫폼

| 스킬 | 목적 |
|------|------|
| **trade-promotion-roi** | 8단계 평가 — baseline/policy 스냅샷 프로모션 분석, 결과 분류 |
| **insight-synthesis** | 8단계 산출물을 전략 인사이트로 통합하는 다중 전문가 분석 |
| **executive-presentation** | 장부 인용 증거 기반의 그림 중심 C-level 의사결정 덱 |
| **math-function-plotter** | biz_logic.md 수식의 인터랙티브 함수 그래프 |
| **ui-component-design** | Onyx 2.0 컴포넌트 디자인 패턴 |
| **i18n-audit** | 공통 i18n-audit의 co-price 특화판 — 16개 로케일 번역 패리티와 용어집 준수 |

플릿 공통 스킬(라이프사이클 게이트, i18n 스위트, 디자인 스위트, 문서 스위트)은 `templates/common`에서 상속합니다. 전체 레지스트리는 [skills/SKILLS.md](skills/SKILLS.md)를 참고하세요.

## 자동화와 스크립트

등록된 TypeScript 스크립트를 Bun으로 실행합니다(`bun scripts/<name>.ts`). 공식 레지스트리는 [scripts/SCRIPTS.md](scripts/SCRIPTS.md)입니다. 주요 스크립트:

- `scripts/audit.ts` — CI가 돌리는 거버넌스 감사 게이트
- `scripts/dev-sync.ts` — `/sync` 파이프라인 (`bun run git-sync`)
- `scripts/test-runner.ts` — 선언된 테스트 스위트(CI unit-tests 잡 구동)
- `scripts/verify-readme-sync.ts` — README.md ↔ README_ko.md 번역 해시 패리티 게이트
- `scripts/dependency-audit.ts` — 심각도 게이트(면제 목록은 `.github/dependency-waivers.toml`)

## 테스트와 CI

- **앱 스위트**: `src/__tests__` 대상 Vitest + fast-check — `bun run test` (감시 모드: `bun run test:watch`)
- **스위트 러너**: 선언된 스위트(`tests/` 아래 unit/integration/scenarios + 순차 `scripts` 스위트) 대상 `bun scripts/test-runner.ts all` — CI unit-tests 잡이 실행하는 것

CI([`.github/workflows/ci.yml`](.github/workflows/ci.yml))는 `main` 대상 PR과 푸시, 수동 `workflow_dispatch`에서 실행됩니다:

| 잡 | 실행 내용 |
|----|-----------|
| Documentation Audit | `bun scripts/audit.ts` |
| Dependency Audit | 심각도 게이트 + 외부 의존성 매니페스트 게이트(면제는 `.github/dependency-waivers.toml`) |
| Secret Scan | gitleaks |
| Unit Tests | `bun scripts/test-runner.ts all` (+ 선언된 OS 매트릭스 레그 `unit-tests-os`) |
| Migration Drift Gate | co-price 전용 — `prisma/schema.prisma`가 `prisma/migrations`보다 앞서 나가는 상태를 머지 불가로 만듦 |

## 배포와 운영

- **개발 서버**: `bun run dev` (http://localhost:9981, 0.0.0.0 바인드)
- **Docker**: `docker-compose.yml`(서비스 `pricing-app`, Dockerfile + `docker-entrypoint.sh`); 데몬 시작 시 자동 구동은 비활성화 — `docker compose up -d`로 수동 시작. 로컬 `docker-compose.override.yml`에 LAN 포트 재정의를 둘 수 있음.
- **AI 코파일럿 환경변수 계약**(앱 수준 `CO_PRICE_LLM_*`, ADR-0091에 따라 `PRICE_AI_*`에서 개명): `CO_PRICE_LLM_PROVIDER` + `CO_PRICE_LLM_API_KEY` 필수, `CO_PRICE_LLM_BASE_URL` / `CO_PRICE_LLM_MODEL`은 선택적 레지스트리 기본값 재정의. `docs/operations-checklist.md`와 `.env.sample` 참조.

## 문서

| 문서 | 목적 |
|------|------|
| [AGENTS.md](./AGENTS.md) | 에이전트 명단, 디스패치 프로토콜 |
| [docs/co-price.context.md](./docs/co-price.context.md) | 프로젝트 거버넌스·재무 무결성 규칙 (variant 레이어): 에이전트, 스킬, 워크플로 |
| [docs/context.md](./docs/context.md) | 베이스 템플릿 컨텍스트(아키텍처, 표준, 워크플로) |
| [docs/biz_logic.md](./docs/biz_logic.md) | 수학 공식 및 비즈니스 규칙 |
| [docs/architecture.md](./docs/architecture.md) | 기술 설계도 및 데이터 흐름 |
| [docs/erd.md](./docs/erd.md) | 데이터베이스 스키마 |
| [docs/prd.md](./docs/prd.md) | 제품 요구사항 및 로드맵 |
| [docs/commercial-operating-manual.md](./docs/commercial-operating-manual.md) | 상업 운영 매뉴얼 |
| [docs/channel-pricing-promotion-policy.md](./docs/channel-pricing-promotion-policy.md) | 채널 가격·프로모션 정책 |
| [docs/pricing-governance-rules.md](./docs/pricing-governance-rules.md) | 가격 거버넌스 규칙 |
| [docs/operations-checklist.md](./docs/operations-checklist.md) | 배포·운영 체크리스트 |
| [docs/CONTRIBUTING.md](./docs/CONTRIBUTING.md) | 기여 가이드 |

## 에이전트 프레임워크

AIG (Agent Intelligence Group) 15개 에이전트로 운영됩니다.

- **Lead & Coordination**: PM 오케스트레이터
- **Financial Intelligence**: 재무 전략, 원가 관리, 감사, 가격 전략, 시장 인텔리전스
- **Technical Architecture**: Prisma 모델링, AI 코파일럿, 보안 감사
- **UX & Visualization**: Onyx 디자인 시스템, i18n (16개 권역)
- **Quality & Infrastructure**: QA, DevOps, 보안 모니터링

상세 내용은 [AGENTS.md](./AGENTS.md)를 참조하세요.

## 새 소식 (2026-11)

- **템플릿 동기화 v0.31.0** (2026-11-27) — 플릿 템플릿 엔진에서 34개 파일 전달.
- **템플릿 동기화 v0.30.0** (2026-11-18) — 281개 파일 대량 전달.
- **의존성 감사 면제 정리** (2026-11-01) — 미면제 critical/high 자문 9건을 범위 내 업데이트로 해소(next 16.4.3, undici 8.12.3, vite 8.3.5, zod 4.6.7); stale braces 면제를 `.github/dependency-waivers.toml`에서 제거. 결정: docs/decisions/DEC-20261101-02.md.
- **Docker 자동 시작 비활성화** (2026-11-01) — `pricing-app` 재시작 정책 `always` → `"no"`; `docker compose up -d`로 수동 시작. 결정: docs/decisions/DEC-20261101-01.md.
- **템플릿 동기화 v0.27.0** (2026-11-01) — 30개 파일 전달.

## 라이선스

GNU AGPL v3.0 with custom commercial clauses

---

© 2026 co-price — AIG Platform

<!-- COMMON-DISCLAIMER:START sha256=f8cbf02cb27e -->
### 책임과 면책 안내

여기에서 사용하는 워크스페이스 템플릿은 도구입니다. 결과물은 의사 결정을 돕는 자료이며, 전문 자문이 아닙니다.

다음 사항의 책임은 템플릿을 도입한 개인이나 회사에 있습니다.

- 템플릿과 결과물을 사용하는 방식
- 데이터의 수집, 보관, 처리, 공유
- 적용되는 법령과 규정의 준수
- 활동에 필요한 인허가
- 결과물을 참고했는지와 관계없이 내리는 모든 결정

보증과 책임 조건은 LICENSE 파일에 있습니다.
<!-- COMMON-DISCLAIMER:END -->
