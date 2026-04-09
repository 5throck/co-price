# 🚀 AIG 定价管理模拟 v4.0 (全球版)

用于制造业初创公司和战略财务规划的高级企业级模拟平台。现已扩展至支持 **20 多个全球地区**，包括对中东地区的完整 **RTL (从右至左)** 支持。

[![AIG Engine v4.0 Audit](https://img.shields.io/badge/AIG_引擎-v4.0_已审核-blue.svg)](#)
[![I18N 支持](https://img.shields.io/badge/I18N-20+_语言-emerald.svg)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## ✨ 全球版核心功能 (AIG v4.0)

- **🌎 通用 L10N 框架**: 地区 (Region) 与语言 (Language) 的独立配置。支持包括中文（简体/繁体）、韩语、阿拉伯语、德语、法语、西班牙语和日语在内的 13 多种语言。
- **📈 纽约周一上午 9 点同步**: 与外部 API 实现实时汇率同步，以 **纽约时间 (EST/EDT) 每周一上午 09:00** 为基准，确保模拟的一致性。
- **↔️ 原生 RTL 布局**: 为阿拉伯语市场提供完整的从右至左布局支持，具备智能图表轴反转功能（Y 轴位于右侧）。
- **📉 多地区经济参数**: 预设欧洲 (VAT/IFRS)、中东 (免税)、美国 (FASB) 等地区的特定经济参数。
- **💎 高级 BI 可视化**: 基于 Glassmorphism 设计的控制面板，包含高级瀑布图、价值驱动树 (VDT) 和损益表。

## 🛠️ 技术栈

- **框架**: Next.js 16 (App Router)
- **语言**: TypeScript
- **样式**: Vanilla CSS + CSS Modules
- **状态管理**: React Context (I18N), 本地存储持久化
- **模拟**: `simulation.ts` 中的高精度数学引擎
- **I18N**: 基于 `Intl` 的自定义动态格式化程序

## 🚀 快速开始

```bash
# 安装依赖
npm install

# 运行开发服务器
npm run dev
# 访问地址: http://localhost:9981
```

## 📂 项目管理

所有架构决策和代理角色定义在：
- `AGENTS.md`: 多代理协作协议 (AIG v4.0)。
- `ARCHITECTURE.md`: 技术设计模式。
- `PRD.md`: 产品需求与计算逻辑。

---
© 2026 AIG 平台 — 战略财务智能小组。
