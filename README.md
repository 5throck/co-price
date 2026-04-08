# AIG Pricing & Profitability Simulation Engine v3.0

> **"Financial Precision meets Strategic Intelligence."**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue?logo=typescript)](https://www.typescriptlang.org)
[![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma)](https://www.prisma.io)
[![License](https://img.shields.io/badge/License-Confidential-red)](./LICENSE)

A next-generation **multi-year P&L simulation platform** for manufacturing startups and strategic executives. Built on precision financial logic designed by the AIG (Agent Intelligence Group) — a panel of 20-year domain expert agents spanning finance, engineering, and UX.

> 🇰🇷 한국어 문서: [README.ko.md](./README.ko.md)

---

## ✨ Key Features

### 📊 Dashboard & KPI Overview
Real-time 5-year P&L projection with Revenue, Operating Profit, Gross Margin, CM Ratio, and ROAS — updated instantly as you modify inputs.

### 🎯 Sales Plan (5 Modules)
| Module | Description |
|--------|-------------|
| **Product Lifecycle** | Launch & End-of-Life year management per SKU |
| **Channel Policy** | Supply rate & commission structure per distribution channel |
| **Channel Allocation** | Volume mix ratios across D2C, Department Store, Open Market, etc. |
| **Pricing Strategy** | Cost-Plus multiplier pricing with per-channel supply price overrides |
| **Intelligence Matrix** | Product × Channel × Year cross-analysis heatmap for portfolio management |

### 🏭 Cost Structure (4 Modules)
| Module | Description |
|--------|-------------|
| **Labor Cost** | Dynamic headcount scaling with revenue/volume triggers and hiring lag |
| **Production Cost** | BOM (Fixed CAPEX depreciation + Variable materials) with inflation indexing |
| **SG&A Expenses** | Fixed/variable operating expenses with 4-quadrant cost classification |
| **BEP Analysis** | Break-even point simulation with interactive Plotly visualization |

### 📈 Financial Reports (3 Statements)
- **Income Statement (IS)** — Revenue → Gross Profit → EBITDA → Operating Income → Net Income
- **Balance Sheet (BS)** — Assets / Liabilities / Equity with working capital days
- **Cash Flow Statement (CFS)** — Operating / Investing / Financing with indirect method

### 🌳 Value Driver Tree (VDT)
Interactive hierarchical decomposition: Operating Profit → Gross Margin → Revenue / Variable Cost, with cumulative target gauges across the simulation horizon.

### 📤 Export & Reporting
Download simulation results at any time:
- **Excel** — Multi-sheet workbook (Overview, Monthly Projections, Annual Summary, Channel Analysis, Product Summary) with formatted numbers and column widths
- **PDF** — High-fidelity capture of current view with dark mode fidelity

---

## 🛠️ Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | Next.js (App Router) | 16 |
| Language | TypeScript (Strict Mode) | 5 |
| Database | SQLite via Prisma ORM | Prisma 7 |
| Authentication | NextAuth.js (Credentials + Google OAuth) | 4 |
| Styling | Tailwind CSS 4 + Vanilla CSS Modules | 4 |
| Charts | Chart.js, Recharts, Plotly.js | Latest |
| Math Engine | mathjs (safe expression evaluation) | 15 |
| Export | SheetJS (xlsx) + jsPDF + html2canvas | — |
| Icons | Lucide React | Latest |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- npm 10+

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Generate Prisma client
npx prisma generate

# 3. Run database migrations
npx prisma migrate dev

# 4. Start development server
npm run dev
```

Access at: **http://localhost:9981**

### First Login
1. Navigate to `/register` to create an account
2. An admin must approve new accounts at `/admin/dashboard`
3. On first login, you will be prompted to change your password
4. Create a Company and Project, or load the *src/
├── app/                        # Next.js App Router
│   ├── login/                  # User Authentication (Login)
│   ├── register/               # User Registration
│   ├── companies/              # Company & Project management (Nested routes)
│   ├── admin/                  # Admin management panel
│   ├── actions/                # Server Actions (project, financials, admin)
│   └── page.tsx                # Main Entry / Dashboard Router
├── components/
│   ├── SimulationDashboard.tsx # Main dashboard shell (sidebar + tabs)
│   ├── ExportModal.tsx         # Export dialog (Excel / PDF)
│   └── dashboard/              # 12+ Specialized tab components
│       ├── DashboardTab.tsx
│       ├── SalesPlanTab.tsx
│       ├── LaborTab.tsx
│       ├── ProductionCostTab.tsx
│       ├── ExpensesTab.tsx
│       ├── BEPAnalysisTab.tsx
│       ├── FinancialReportTab.tsx
│       ├── IntelligenceMatrix.tsx
│       ├── ValueDriverTree.tsx
│       ├── CompanyProfileTab.tsx
│       ├── SettingsTab.tsx
│       └── GlossaryTab.tsx
├── lib/
│   ├── simulation.ts           # Core calculation engine v2.0 (60-month projection)
│   ├── types.ts                # Global TypeScript types (Single Source of Truth)
│   ├── export.ts               # Excel & PDF export utilities
│   ├── auth.ts                 # Authentication helpers
│   ├── constants/              # Benchmarks, presets, templates
│   └── i18n/                   # I18N context, currency, translations
├── locales/                    # Translation files
│   ├── en.json                 # English (default)
│   ├── ko.json                 # Korean (한국어)
│   └── glossary.json           # Financial term definitions
├── docs/                       # Design & specification documents
│   ├── PRD.md                  # Product Requirements Document v3.0
│   ├── ARCHITECTURE.md         # System Architecture Guide v3.0
│   ├── ERD.md                  # Database Entity Relationship Diagram
│   ├── UI_DESIGN_SYSTEM.md     # UI/UX Design System v5.0
│   └── SKILLS.md               # Agent Skills Guide v4.0
└── generated/prisma/           # Prisma client output
```

---

## 🤖 AIG — Agent Intelligence Group

This project is governed by the **Agent Intelligence Group (AIG)**, a multi-agent collaboration framework ensuring precision and quality across all domains.

| Group | Agents |
|-------|--------|
| **Business Strategy** | Sales & Distribution, Pricing Benchmark, Cost & Asset Management, P&L Analysis |
| **Technical** | Architecture & Security, Data Engineering & DB, Simulation Core Dev |
| **UX & Governance** | High-End UI/UX Architect, Global Strategy & L10N Auditor, Financial Accounting (CPA) |

Every change follows the **7-Step Mandatory Process**: Consultation → Confirmation → Design → Development → Quality Review → Judgment → Recursion.

---

## 🧩 Active Skills

| Skill | Purpose |
|-------|---------|
| `prisma-7` | DB schema, migrations, Omit API |
| `sheet-model` | Financial model cross-validation (P&L, IS, BS) |
| `math-function-plotter-plotly` | BEP curve and VDT visualization |
| `anthropic-skills:xlsx` | Professional Excel workbook generation |
| `anthropic-skills:pdf` | High-quality PDF document output |
| `finance:financial-statements` | GAAP/IFRS IS/BS/CFS structure guide |
| `finance:variance-analysis` | Budget vs Actual, P&L variance decomposition |
| `engineering:code-review` | Step 5 quality & security review |

---

## 📚 Documentation

| Document | Description | Version |
|----------|-------------|---------|
| [PRD.md](./src/docs/PRD.md) | Product Requirements | v3.0 |
| [ARCHITECTURE.md](./src/docs/ARCHITECTURE.md) | System Architecture | v3.0 |
| [ERD.md](./src/docs/ERD.md) | Database Design | v3.0 |
| [UI_DESIGN_SYSTEM.md](./src/docs/UI_DESIGN_SYSTEM.md) | UI/UX Standards | v5.0 |
| [SKILLS.md](./src/docs/SKILLS.md) | Agent Skills Guide | v4.0 |
| [AGENTS.md](./AGENTS.md) | AIG Roles & Protocols | — |

---

## 💼 Business Logic Highlights

- **Revenue**: `getChannelSupplyPrice() × channelQty` — Single Source of Truth across all tabs
- **Unit Cost**: BOM (fixed depreciation + variable materials + labor allocation)
- **MSRP**: `unitCost × multiplier` with per-channel adjustments
- **Contribution Margin**: `Revenue − Variable Costs` per product/channel
- **ROAS**: `Revenue / Advertising Spend` per channel (auto-linked)
- **Dynamic Labor**: Trigger-based scaling (revenue/volume/fixed) with configurable hiring lag

---

## 🔒 Security

- NextAuth.js with bcryptjs (cost factor 12) password hashing
- Admin approval workflow for new user registration
- JWT-based session strategy with role/status tokens
- Middleware-enforced route protection on all dashboard pages
- mathjs safe expression evaluation (no `eval`)

---

*© 2026 AIG Platform Team. Confidential & Strategic Intelligence.*
*Last updated: 2026-04-08*
