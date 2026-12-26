---
content_hash: fbafa233f0602873bd51c6aa0b87fa816c85b388af5db05c2e5ad3011b9f84a9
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
# Install dependencies and initialize the database
bun install
bunx prisma migrate dev      # fresh dev DB (migrate deploy for existing)
bunx prisma db seed          # initial admin seed (see docs/operations-checklist.md)

# Launch dev server (http://localhost:9981)
bun run dev

# Run tests
bun run test

# Production build
bun run build
```

## Skills and Capabilities

Variant skills live in `skills/` (registry: [skills/SKILLS.md](skills/SKILLS.md)); fleet/common skills are inherited from `templates/common`.

### Simulation and finance integrity

| Skill | Purpose |
|-------|---------|
| **double-entry-reconciliation** | Double-entry bookkeeping integrity verification |
| **financial-statement-prep** | Financial statement preparation and formatting |
| **harness-verification** | Harness engineering protocol — spec requirements, documentation-to-test mapping, baseline-seed verification |
| **sheet-model** | Cross-validates spreadsheet model outputs against simulation engine results (BEP verification, scenario parity) |
| **excel-export** | Investor-grade Excel workbooks (styling, currency/percent formats, column sizing) |
| **pdf-export** | Investor-grade PDF via the browser print pipeline — selectable text, zero runtime dependencies |
| **scenario-comparison** | Multi-scenario pricing comparison and evaluation |
| **prisma-7** | Prisma 7 ORM schema management and migration |

### Pricing research and methodology

| Skill | Purpose |
|-------|---------|
| **van-westendorp-psm** | Van Westendorp Price Sensitivity Meter survey analysis |
| **gabor-granger** | Gabor-Granger direct pricing research methodology |
| **cost-shock-analysis** | Raw-material cost shock sensitivity analysis |
| **competitive-intelligence** | Diagnose-stage evidence pack from CompetitorPrice observations (segment pricing gaps, promotion patterns) |
| **price-waterfall-analysis** | Pocket margin analysis and price waterfall diagnostics |
| **pricing-playbook** | Standardized pricing methodology and process guide |
| **pricing-governance** | Pricing governance framework and corridor management |
| **map-channel-enforcement** | MAP policy setting and channel-conflict rules (3-strikes enforcement) |

### Engagement delivery and platform

| Skill | Purpose |
|-------|---------|
| **trade-promotion-roi** | Stage-8 evaluation — promotion analytics over baseline/policy snapshots, outcome classification |
| **insight-synthesis** | Multi-specialist analysis integration into strategic insight from stage-8 artifacts |
| **executive-presentation** | Figure-led C-level decision decks with ledger-cited evidence |
| **math-function-plotter** | Interactive function graphs from biz_logic.md formulas |
| **ui-component-design** | Onyx 2.0 component design patterns |
| **i18n-audit** | co-price specialization of the common i18n-audit skill — 16-locale translation parity and glossary adherence |

Fleet skills (lifecycle gates, i18n suite, design suite, documentation suite) are inherited from `templates/common` — see [skills/SKILLS.md](skills/SKILLS.md) for the full registry.

## Automation and Scripts

Registered TypeScript scripts run with Bun (`bun scripts/<name>.ts`); the authoritative registry is [scripts/SCRIPTS.md](scripts/SCRIPTS.md). Highlights:

- `scripts/audit.ts` — the governance audit gate run by CI
- `scripts/dev-sync.ts` — the `/sync` pipeline (`bun run git-sync`)
- `scripts/test-runner.ts` — declared test suites (drives the CI unit-tests job)
- `scripts/verify-readme-sync.ts` — README.md ↔ README_ko.md translation-hash parity gate
- `scripts/dependency-audit.ts` — severity gate with the `.github/dependency-waivers.toml` waiver file

## Testing and CI

- **App suite**: Vitest + fast-check over `src/__tests__` — `bun run test` (watch: `bun run test:watch`)
- **Suite runner**: `bun scripts/test-runner.ts all` over the declared suites (unit/integration/scenarios under `tests/`, plus the sequential `scripts` suite) — this is what the CI unit-tests job executes

CI ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)) runs on PRs and pushes to `main`, plus manual `workflow_dispatch`:

| Job | What it runs |
|-----|--------------|
| Documentation Audit | `bun scripts/audit.ts` |
| Dependency Audit | severity gate + external-dependency manifest gate (waivers in `.github/dependency-waivers.toml`) |
| Secret Scan | gitleaks |
| Unit Tests | `bun scripts/test-runner.ts all` (+ declared-only OS-matrix leg `unit-tests-os`) |
| Migration Drift Gate | co-price-specific — makes `prisma/schema.prisma` drifting ahead of `prisma/migrations` unmergeable |

## Deployment and Operations

- **Dev server**: `bun run dev` (http://localhost:9981, bound to 0.0.0.0)
- **Docker**: `docker-compose.yml` (service `pricing-app`, Dockerfile + `docker-entrypoint.sh`); auto-start on daemon launch is disabled — start manually with `docker compose up -d`. A local `docker-compose.override.yml` may carry LAN port overrides.
- **AI copilot env contract** (app-level `CO_PRICE_LLM_*`, renamed from `PRICE_AI_*` per ADR-0091): `CO_PRICE_LLM_PROVIDER` + `CO_PRICE_LLM_API_KEY` required; `CO_PRICE_LLM_BASE_URL` / `CO_PRICE_LLM_MODEL` optional registry-default overrides. See `docs/operations-checklist.md` and `.env.sample`.

## Documentation

| Document | Purpose |
|---|---|
| [AGENTS.md](./AGENTS.md) | Agent roster, dispatch protocol |
| [docs/co-price.context.md](./docs/co-price.context.md) | Governance & integrity rules (variant layer): agents, skills, workflow |
| [docs/context.md](./docs/context.md) | Base template context (architecture, standards, workflow) |
| [docs/biz_logic.md](./docs/biz_logic.md) | Mathematical formulas and business rules |
| [docs/architecture.md](./docs/architecture.md) | Technical architecture and data flows |
| [docs/erd.md](./docs/erd.md) | Database schema |
| [docs/prd.md](./docs/prd.md) | Product requirements and roadmap |
| [docs/commercial-operating-manual.md](./docs/commercial-operating-manual.md) | Commercial operating manual |
| [docs/channel-pricing-promotion-policy.md](./docs/channel-pricing-promotion-policy.md) | Channel pricing & promotion policy |
| [docs/pricing-governance-rules.md](./docs/pricing-governance-rules.md) | Pricing governance rules |
| [docs/operations-checklist.md](./docs/operations-checklist.md) | Deployment and operations checklist |
| [docs/CONTRIBUTING.md](./docs/CONTRIBUTING.md) | Contribution guide |

## Agent Framework

Operated by AIG (Agent Intelligence Group) with 15 agents.

- **Lead & Coordination**: PM orchestrator
- **Financial Intelligence**: Finance strategy, cost management, audit, pricing strategy, market intelligence
- **Technical Architecture**: Prisma modeling, AI copilot, security audit
- **UX & Visualization**: Onyx design system, i18n (16 locales)
- **Quality & Infrastructure**: QA, DevOps, security monitoring

See [AGENTS.md](./AGENTS.md) for details.

## What's New (2026-11)

- **Template sync v0.31.0** (2026-11-27) — 34 files delivered from the fleet template engine.
- **Template sync v0.30.0** (2026-11-18) — 281-file delivery wave.
- **Dependency-audit waiver cleanup** (2026-11-01) — 9 unwaived critical/high advisories cleared via in-range updates (next 16.4.3, undici 8.12.3, vite 8.3.5, zod 4.6.7); stale braces waiver removed from `.github/dependency-waivers.toml`. Decision: docs/decisions/DEC-20261101-02.md.
- **Docker auto-start disabled** (2026-11-01) — `pricing-app` restart policy `always` → `"no"`; start manually with `docker compose up -d`. Decision: docs/decisions/DEC-20261101-01.md.
- **Template sync v0.27.0** (2026-11-01) — 30 files.

## License

GNU AGPL v3.0 with custom commercial clauses

---

© 2026 co-price — AIG Platform

<!-- COMMON-DISCLAIMER:START sha256=e6f3ca246d9f -->
### Responsibility and Disclaimer

The workspace template used here is a tool. Its outputs support decisions. They are not professional advice.

The individual or company that adopts the template is responsible for:

- how the template and its outputs are used
- how data is collected, stored, processed and shared
- compliance with applicable laws and regulations
- the permits and licenses that its activities need
- every decision made with or without its outputs

Warranty and liability terms are in the LICENSE file.
<!-- COMMON-DISCLAIMER:END -->
