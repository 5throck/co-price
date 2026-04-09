# 🚀 AIG Pricing Management Simulation v4.0 (Global Edition)

An advanced, enterprise-grade simulation platform for manufacturing startups and strategic financial planning. Now expanded to support **20+ global regions**, including full **RTL (Right-to-Left)** support for the Middle East.

[![AIG Engine v4.0 Audit](https://img.shields.io/badge/AIG_Engine-v4.0_Audited-blue.svg)](#)
[![I18N Support](https://img.shields.io/badge/I18N-20+_Locales-emerald.svg)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## ✨ Key Global Features (AIG v4.0)

- **🌎 Universal L10N Framework**: Independent configuration of Region and Language. Supports 13+ languages including Korean, Arabic, German, French, Spanish, Chinese, and Japanese.
- **📈 Monday 9AM Sync**: Real-time exchange rate synchronization with external APIs, benchmarked to **Monday 09:00 AM New York Time (EST/EDT)** for simulation consistency.
- **↔️ RTL native Layout**: Full Right-to-Left orientation support for Arabic-speaking markets with intelligent chart axis flipping (Y-axis on right).
- **📉 Multiregional Economics**: Pre-configured regional parameters for Europe (VAT/IFRS), Middle East (Tax-free), USA (FASB), and more.
- **💎 Premium BI Visualization**: Glassmorphism dashboard with advanced Waterfall Charts, Value Driver Trees (VDT), and Income Statements.

## 🛠️ Technical Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Vanilla CSS + CSS Modules
- **State Management**: React Context (I18N), Local Storage Persistence
- **Simulation**: High-precision math engine in `simulation.ts`
- **I18N**: Custom dynamic `Intl`-based formatter

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev
# Server accessible on: http://localhost:9981
```

## 📂 Project Governance

All architectural decisions and agent roles are defined in:
- `AGENTS.md`: Multi-agent collaboration protocols (AIG v4.0).
- `ARCHITECTURE.md`: Technical design patterns.
- `PRD.md`: Product requirements and calculation logic.

---
© 2026 AIG Platform — Strategic Financial Intelligence Group.
