# 🚀 AIG Pricing Management Simulation v10.1 (Consulting Edition)

## 🌎 Project Vision: Strategic Financial Intelligence
The **AIG Pricing Management Simulation** is a high-fidelity, multidimensional pricing consulting platform designed for manufacturing startups and enterprise financial strategists. It enables founders to simulate complex P&L scenarios, optimize channel mix, predict global profitability, and execute data-driven pricing strategies with mathematical precision.

## 🛡️ AIG Governance (Agent Intelligence Group)
This platform is built and maintained by the **Agent Intelligence Group (AIG)**, a 15-agent multi-disciplinary team ensuring both technical excellence and financial precision.

- **Lead & Coordination**: PM orchestrator, triage, dispatch, quality gates.
- **Financial Intelligence Group**: P&L integrity, BEP analysis, tax logic, pricing strategy, market intelligence, engagement delivery.
- **Technical Architecture Group**: Prisma modeling, AI copilot transport, security auditing.
- **UX & Visualization Group**: "Onyx" premium design system, Intelligence Matrix, i18n across 16 locales.
- **Quality & Infrastructure Group**: E2E tests, CI/CD, GitHub Actions, security monitoring.

---

## ✨ Core Features

### Simulation Engine
- **📊 Time-Series P&L Engine**: High-precision math logic for 60-120 month projections with seed-based expansion
- **🌳 Value Driver Tree (VDT)**: Hierarchical decomposition of profit drivers for sensitivity analysis
- **💹 Break-Even Point (BEP)**: Weighted channel margin analysis with fixed cost allocation

### Pricing Intelligence
- **📋 Two-Layer Pricing Policy Engine**: Wholesale stack (quantity tiers/revenue rebates/promo allowances) and Consumer shelf paths (EDLP/High-Low/Lifecycle Markdown/Dynamic)
- **🔍 Van Westendorp PSM**: Price Sensitivity Meter with PMC/OPP/IDP/PME crossings
- **📈 Gabor-Granger**: Demand/revenue curves with midpoint arc elasticity
- **💰 Export Pricing**: Domestic–export dual pricing with Incoterm stacks and FX overlay

### Analytics & Diagnostics
- **⚡ Cost Shock Sensitivity**: COGS-share-weighted raw material shock analysis with margin-neutral repricing
- **🎯 Promotion Analytics**: TPM/TPO measurement with counterfactual baseline, cannibalization adjustment, and ROI classification
- **🤝 Partner P&L**: Distributor/retailer portfolio assortment effect with weighted A/B/C trade-line scorecard
- **📊 Benchmark Diagnostics**: Multiplier gap scoring, price-waterfall realization, Good/Better/Best inversion detection

### AI Copilot
- **🤖 Multi-Provider Transport**: On-rails failover across Claude/Gemini/Codex/ZAI/DeepSeek with circuit breaker
- **📝 Computation Ledger**: Ledger-cited figures with critic gate for untraceable number blocking
- **💬 Streaming Chat**: SSE endpoint with auth, rate limiting, and ownership-checked state

### Commercial Operating Cycle
- **🔄 8-Step Closed Loop**: Goals → Diagnosis → Selection → Allocation → Terms Design → Price Path → Validation → Execution → Review
- **📸 Scenario Snapshots**: Freeze state, list/delete, A→B comparison with tri-view re-simulation

### Platform
- **🌍 Universal Localization**: 16 locales including RTL (Arabic), Japanese, and standard western locales
- **↔️ RTL Native Layout**: Full Right-to-Left orientation with automatic chart axis inversion
- **💎 Onyx 2.0 Design System**: Elite glassmorphism BI dashboard optimized for C-level decision making
- **📄 Executive PDF**: Browser print pipeline with header/sidebar print:hidden and @media print blocks

---

## 🛠️ Tech Stack
- **Framework**: Next.js 16 (App Router) / React 19
- **Database**: Prisma 7 (ESM) / Better-SQLite3
- **Styling**: Tailwind CSS 4 + Vanilla CSS Modules
- **Engine**: High-precision financial math via `mathjs` BigNumber helpers
- **Testing**: Vitest with property-based testing (fast-check)
- **Package Manager**: Bun 1.1+
- **AI Transport**: Zero LLM SDK dependencies (custom SSE parsing)

---

## 🚀 Quick Start

### Prerequisites
- Bun 1.1+ installed
- Node.js 22+ (for production build)

### Setup
```bash
# Environment setup and database initialization
bun run setup
```

### Development
```bash
# Launch dev server at http://localhost:9981
bun run dev
```

### Testing & Build
```bash
# Run test suite (141+ tests)
bun run test

# Production build
bun run build
```

For advanced configuration (Docker, Cloudflare Proxy, CI/CD), see [**architecture.md**](./docs/architecture.md).

---

## 📂 Documentation

| Document | Purpose |
|---|---|
| [**AGENTS.md**](./AGENTS.md) | Agent roster, dispatch protocol, and role boundaries |
| [**prd.md**](./docs/prd.md) | High-level requirements and v10.1 roadmap |
| [**biz_logic.md**](./docs/biz_logic.md) | Mathematical formulas and business rules (Constitution for engine logic) |
| [**architecture.md**](./docs/architecture.md) | Technical blueprints, data flows, and deployment |
| [**erd.md**](./docs/erd.md) | Database schema and simulation state structures |
| [**co-price.context.md**](./docs/co-price.context.md) | Variant configuration: agents, skills, workflow |
| [**glossary.md**](./docs/glossary.md) | Unified business and technical terminology |
| [**CONSTITUTION.md**](./CONSTITUTION.md) | Project governance and financial integrity rules |

---

## 🤖 Agent Skills (22 Active)

| Skill | Owner | Purpose |
|---|---|---|
| `harness-verification` | CPA Auditor | 5-gate engine validation |
| `van-westendorp-psm` | Market Intelligence | PSM survey analysis |
| `gabor-granger` | Market Intelligence | Demand curve analytics |
| `pricing-playbook` | Pricing Strategist | Two-layer policy guidance |
| `cost-shock-analysis` | Cost & Asset Mgmt | Raw material shock simulation |
| `trade-promotion-roi` | Market Intelligence | TPM/TPO stage-8 measurement |
| `competitive-intelligence` | Market Intelligence | Competitor benchmarking |
| `scenario-comparison` | Engagement Director | A→B snapshot comparison |
| `insight-synthesis` | Engagement Director | Cycle 8→next 0–2 memo |
| `executive-presentation` | UX Specialist | A4 skeleton with KPI strip |
| `pdf-export` | UX Specialist | Browser print pipeline |
| `i18n-audit` | L10N Auditor | 16-locale parity verification |
| `double-entry-reconciliation` | CPA Auditor | A=L+E invariant check |
| `financial-statement-prep` | Finance Lead | IS/BS/CFS normalization |
| `prisma-7` | Lead Architect | Schema design patterns |
| `excel-export` | UX Specialist | XLSX report generation |
| `sheet-model` | Finance Lead | Spreadsheet structure |
| `math-function-plotter` | UX Specialist | Formula visualization |
| `ui-component-design` | UX Specialist | Onyx 2.0 component specs |

---

© 2026 AIG Platform — Strategic Financial Intelligence Group | Advanced Agentic Coding Group.

