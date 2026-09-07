---
content_hash: 0e7be1636307c52a44e3cce958946ab2b2453c77291caf1c8584ecb87328793c
---
# co-price

**Closed-loop platform for distribution, pricing, and promotion strategy & execution**

Multi-product, multi-channel pricing management platform with double-entry P&L projection, benchmark diagnostics, market research analytics, and distribution trade-line management.

## Overview

co-price is an integrated platform that supports the entire process from pricing strategy establishment to execution and evaluation for manufacturing and distribution companies. It enables data-driven decision-making through the Commercial Operating Cycle (8-step closed loop).

## Commercial Operating Cycle

```
0 Goals & Constraints → 1 Diagnosis → 2 Selection → 3 Allocation
   → [4 Terms Design | 5 Price Path Design] → 6 Validation → 7 Execution → 8 Review ─┐
◄─────────────────────────────────────────────────────────────────────────────────────────┘
```

| Stage | Owner | Description |
|-------|-------|-------------|
| 0. Goals & Constraints | PM | User objectives and budget cap setup |
| 1. Diagnosis | Market Intelligence | CompetitorPrice/Survey data-driven diagnosis |
| 2. Selection | Pricing Strategist | Portfolio decision and scorecard recalculation |
| 3. Allocation | Core Engine | mixRatio and TradeLine constraint validation |
| 4. Terms Design | Finance Strategy | Wholesale terms stack and settlement design |
| 5. Price Path | Pricing Strategist | Consumer shelf paths (EDLP/High-Low/Dynamic) |
| 6. Validation | CPA Auditor + User | Scenario snapshot tri-view comparison |
| 7. Execution | Core Engine | Path injection and settlement execution |
| 8. Review | Engagement Director | netROI measurement and outcome classification → next cycle input |

## Core Capabilities

### Simulation Engine
- **Time-Series P&L**: 60-120 month time-series projection (double-entry principle)
- **Value Driver Tree**: Hierarchical decomposition of revenue drivers
- **Break-Even Point**: Weighted channel margin-based break-even analysis

### Pricing Intelligence
- **Two-Layer Pricing Policy**: Wholesale stack + Consumer shelf paths
- **Van Westendorp PSM**: Price Sensitivity Meter (PMC/OPP/IDP/PME)
- **Gabor-Granger**: Demand/revenue curves and elasticity analysis
- **Export Pricing**: Domestic-export dual pricing and Incoterm stacks

### Analytics
- **Cost Shock Sensitivity**: Raw material shock simulation and margin-neutral repricing
- **Promotion Analytics**: TPM/TPO measurement and ROI classification
- **Partner P&L**: Distributor portfolio effects and trade-line scorecard
- **Benchmark Diagnostics**: Multiplier gap scoring and price waterfall analysis

### AI Copilot
- **Multi-Provider Transport**: Claude/Gemini/Codex/ZAI/DeepSeek failover
- **Computation Ledger**: Ledger-cited figures and critic gate
- **Streaming Chat**: SSE endpoint (auth, rate limiting)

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
# Environment setup and database initialization
bun run setup

# Launch dev server (http://localhost:9981)
bun run dev

# Run tests
bun run test

# Production build
bun run build
```

## Documentation

| Document | Purpose |
|---|---|
| [AGENTS.md](./AGENTS.md) | Agent roster, dispatch protocol |
| [co-price.context.md](./docs/co-price.context.md) | Governance & integrity rules (variant layer) |
| [biz_logic.md](./docs/biz_logic.md) | Mathematical formulas and business rules |
| [architecture.md](./docs/architecture.md) | Technical architecture and data flows |
| [erd.md](./docs/erd.md) | Database schema |
| [prd.md](./docs/prd.md) | Product requirements and roadmap |
| [co-price.context.md](./docs/co-price.context.md) | Variant configuration: agents, skills, workflow |

## Agent Framework

Operated by AIG (Agent Intelligence Group) with 15 agents.

- **Lead & Coordination**: PM orchestrator
- **Financial Intelligence**: Finance strategy, cost management, audit, pricing strategy, market intelligence
- **Technical Architecture**: Prisma modeling, AI copilot, security audit
- **UX & Visualization**: Onyx design system, i18n (16 locales)
- **Quality & Infrastructure**: QA, DevOps, security monitoring

See [AGENTS.md](./AGENTS.md) for details.

## License

GNU AGPL v3.0 with custom commercial clauses

---

© 2026 co-price — AIG Platform
