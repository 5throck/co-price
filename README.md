# co-price

**유통/가격/프로모션 전략 및 실행을 위한 폐쇄 루프 플랫폼**

Multi-product, multi-channel pricing management platform with double-entry P&L projection, benchmark diagnostics, market research analytics, and distribution trade-line management.

## Overview

co-price는 제조/유통 기업의 가격 전략 수립부터 실행, 평가까지 전 과정을 지원하는 통합 플랫폼입니다. Commercial Operating Cycle (8단계 폐쇄 루프)을 통해 데이터 기반 의사결정을 지원합니다.

## Commercial Operating Cycle

```
0 목표·제약 → 1 진단 → 2 선정 → 3 배분
   → [4 Terms 설계 | 5 Price 경로 설계] → 6 사전검증 → 7 집행 → 8 평가 ─┐
◄──────────────────────────────────────────────────────────────────────┘
```

| Stage | Owner | Description |
|-------|-------|-------------|
| 0. 목표·제약 | PM | 사용자 목표 및 예산 한도 설정 |
| 1. 진단 | Market Intelligence | CompetitorPrice/Survey 데이터 기반 진단 |
| 2. 선정 | Pricing Strategist | 포트폴리오 결정 및 scorecard 재산정 |
| 3. 배분 | Core Engine | mixRatio 및 TradeLine 제약 검증 |
| 4. Terms 설계 | Finance Strategy | 도매 조건 스택 및 정산 설계 |
| 5. Price 경로 | Pricing Strategist | 소비자가 경로 (EDLP/High-Low/Dynamic) |
| 6. 사전검증 | CPA Auditor + 사용자 | 시나리오 스냅샷 삼중뷰 비교 |
| 7. 집행 | Core Engine | 경로 주입 및 정산 실행 |
| 8. 평가 | Engagement Director | netROI 측정 및 outcome 분류 → 다음 사이클 입력 |

## Core Capabilities

### Simulation Engine
- **Time-Series P&L**: 60-120개월 시계열 예측 (이중부기 원칙)
- **Value Driver Tree**: 수익 동인의 계층적 분해
- **Break-Even Point**: 가중 채널 마진 기반 손익분기점 분석

### Pricing Intelligence
- **Two-Layer Pricing Policy**: 도매 스택 + 소비자 선반 경로
- **Van Westendorp PSM**: 가격 민감도 메타 (PMC/OPP/IDP/PME)
- **Gabor-Granger**: 수요/수익 곡선 및 탄력성 분석
- **Export Pricing**: 국내-수출 이중 가격 및 Incoterm 스택

### Analytics
- **Cost Shock Sensitivity**: 원자재 충격 시뮬레이션 및 마진 중립 재가격
- **Promotion Analytics**: TPM/TPO 측정 및 ROI 분류
- **Partner P&L**: 유통업체 포트폴리오 효과 및 trade-line scorecard
- **Benchmark Diagnostics**: 승수 격차 점수 및 가격 폭포 분석

### AI Copilot
- **Multi-Provider Transport**: Claude/Gemini/Codex/ZAI/DeepSeek 장애 조치
- **Computation Ledger**: 장부 인용 수치 및 critic gate
- **Streaming Chat**: SSE 엔드포인트 (인증, 속도 제한)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) / React 19 |
| Database | SQLite + Prisma 7 ORM |
| Math Engine | mathjs BigNumber wrappers |
| Styling | Tailwind CSS 4 + Onyx 2.0 |
| AI Transport | Self-built multi-provider adapters (zero LLM SDKs) |
| Testing | Vitest + fast-check (property-based) |
| Package Manager | Bun 1.1+ |

## Quick Start

```bash
# 환경 설정 및 데이터베이스 초기화
bun run setup

# 개발 서버 실행 (http://localhost:9981)
bun run dev

# 테스트 실행
bun run test

# 프로덕션 빌드
bun run build
```

## Documentation

| Document | Purpose |
|---|---|
| [AGENTS.md](./AGENTS.md) | 에이전트 명단, 디스패치 프로토콜 |
| [CONSTITUTION.md](./CONSTITUTION.md) | 프로젝트 거버넌스 및 재무 무결성 규칙 |
| [biz_logic.md](./docs/biz_logic.md) | 수학 공식 및 비즈니스 규칙 |
| [architecture.md](./docs/architecture.md) | 기술 설계도 및 데이터 흐름 |
| [erd.md](./docs/erd.md) | 데이터베이스 스키마 |
| [prd.md](./docs/prd.md) | 제품 요구사항 및 로드맵 |
| [co-price.context.md](./docs/co-price.context.md) | 변형 구성: 에이전트, 스킬, 워크플로우 |

## Agent Framework

AIG (Agent Intelligence Group) 15개 에이전트로 운영됩니다.

- **Lead & Coordination**: PM 오케스트레이터
- **Financial Intelligence**: 재무 전략, 원가 관리, 감사, 가격 전략, 시장 인텔리전스
- **Technical Architecture**: Prisma 모델링, AI 코파일럿, 보안 감사
- **UX & Visualization**: Onyx 디자인 시스템, i18n (16개 권역)
- **Quality & Infrastructure**: QA, DevOps, 보안 모니터링

상세 내용은 [AGENTS.md](./AGENTS.md)를 참조하세요.

## License

GNU AGPL v3.0 with custom commercial clauses

---

© 2026 co-price — AIG Platform
