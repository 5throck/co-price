# 🚀 AIG 定價管理模擬 v4.0 (全球版)

用於製造業新創公司和戰略財務規劃的高級企業級模擬平台。現已擴展至支持 **20 多個全球地區**，包括對中東地區的完整 **RTL (從右至左)** 支持。

[![AIG Engine v4.0 Audit](https://img.shields.io/badge/AIG_引擎-v4.0_已審核-blue.svg)](#)
[![I18N 支持](https://img.shields.io/badge/I18N-20+_語言-emerald.svg)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## ✨ 全球版核心功能 (AIG v4.0)

- **🌎 通用 L10N 框架**: 地區 (Region) 與語言 (Language) 的獨立配置。支持包括中文（繁體/簡體）、韓語、阿拉伯語、德語、法語、西班牙語和日語在內的 13 多種語言。
- **📈 紐約週一上午 9 點同步**: 與外部 API 實現實時匯率同步，以 **紐約時間 (EST/EDT) 每週一上午 09:00** 為基準，確保模擬的一致性。
- **↔️ 原生 RTL 佈局**: 為阿拉伯語市場提供完整的從右至左佈局支持，具備智能圖表軸反轉功能（Y 軸位於右側）。
- **📉 多地區經濟參數**: 預設歐洲 (VAT/IFRS)、中東 (免稅)、美國 (FASB) 等地區的特定經濟參數。
- **💎 高級 BI 可視化**: 基於 Glassmorphism 設計的控制面板，包含高級瀑布圖、價值驅動樹 (VDT) 和損益表。

## 🛠️ 技術棧

- **框架**: Next.js 16 (App Router)
- **語言**: TypeScript
- **樣式**: Vanilla CSS + CSS Modules
- **狀態管理**: React Context (I18N), 本地存儲持久化
- **模擬**: `simulation.ts` 中的高精度數學引擎
- **I18N**: 基於 `Intl` 的自定義動態格式化程序

## 🚀 快速開始

```bash
# 安裝依賴
npm install

# 運行開發伺服器
npm run dev
# 訪問地址: http://localhost:9981
```

## 📂 專案管理

所有架構決策和代理角色定義在：
- `AGENTS.md`: 多代理協作協議 (AIG v4.0)。
- `ARCHITECTURE.md`: 技術設計模式。
- `PRD.md`: 產品需求與計算邏輯。

---
© 2026 AIG 平台 — 戰略財務智能小組。
