# 🚀 AIG Pricing Management Simulation v4.1 (Global Enterprise Edition)

## 🌎 Project Vision: Strategic Financial Intelligence
The **AIG Pricing Management Simulation** is a high-fidelity, multidimensional planning platform designed for manufacturing startups and enterprise financial strategists. It enables founders to simulate complex P&L scenarios, optimize channel mix, and predict global profitability with mathematical precision.

## 🛡️ AIG Governance (Agent Intelligence Group)
This platform is built and maintained by the **Agent Intelligence Group (AIG)**, a multi-disciplinary team of AI agents ensuring both technical excellence and financial precision.

- **Financial Intelligence Group**: Oversees P&L integrity, BEP analysis, and tax logic auditing.
- **Technical Architecture Group**: Manages Next.js 16 (App Router) execution and Prisma security.
- **UX & Visualization Group**: Delivers the "Onyx" premium design system and Intelligence Matrix visualizations.

---

## ✨ Strategic Global Features
- **📊 Time-Series P&L Engine**: High-precision math logic for 60-120 month projections.
- **💱 Dynamic Exchange Rate Sync**: Persistent DB-driven currency management with auto-sync capabilities.
- **🌍 Universal Localization**: Deep L10N support for 20+ regions including RTL (Arabic), Japanese, and standard western locales.
- **💎 Onyx 2.0 Design System**: Elite glassmorphism BI dashboard optimized for C-level decision making.
- **🌳 Value Driver Tree (VDT)**: Hierarchical decomposition of profit drivers for sensitivity analysis.

---

## 📂 Documentation & Reference

| Document | Purpose |
|---|---|
| [**AGENTS.md**](./AGENTS.md) | Collaboration protocols and agent roles. |
| [**PRD.md**](./src/docs/PRD.md) | High-level requirements and vision. |
| [**BIZ_LOGIC.md**](./src/docs/BIZ_LOGIC.md) | Technical formulas and tactical business rules. |
| [**ARCHITECTURE.md**](./src/docs/ARCHITECTURE.md) | Technical blueprints, loop phases, and data flows. |
| [**ERD.md**](./src/docs/ERD.md) | Database schema and internal JSON state structures. |
| [**GLOSSARY.md**](./src/docs/GLOSSARY.md) | Unified business and technical terminology. |
| [**HARNESS_PROTOCOL.md**](./src/docs/HARNESS_PROTOCOL.md) | Machine-readable specifications for agentic validation. |

---

## 🚀 Rapid Deployment

### **Step 1: Complete Environment Setup**
```bash
# Environment setup and database initialization
npm run setup
```

### **Step 2: Launch Platform**
```bash
# Launch the development server (Accessible via external interfaces)
npm run dev
```
*Environment runs on: `http://localhost:9981` (Local) or `http://0.0.0.0:9981` (Network)*

---

## 🏗️ Production Deployment

### **Standalone Mode**
The application is configured for `standalone` output in `next.config.ts`. This optimizes the build for containerized environments (Docker/Cloudflare).
```bash
npm run build
```

### **Security & Proxy (Cloudflare)**
When deploying behind a proxy:
- **`NEXTAUTH_URL`**: Must match the public HTTPS domain exactly.
- **Trust Proxy**: The system is engineered to trust `X-Forwarded-*` headers.
- **Dynamic Cookies**: Security prefixes (`__Secure-`, `__Host-`) are automatically applied when `NEXTAUTH_URL` starts with `https`.

---

## 🛠️ Manual Configuration (Optional)
```bash
# 1. Install dependencies
npm install

# 2. Generate Prisma Client
npx prisma generate

# 3. Synchronize Database (SQLite)
npx prisma db push
```

---

## 🛠️ Troubleshooting (Windows Users)

If you encounter an `UnauthorizedAccess` error when running `npx` or `npm` in PowerShell:
1. Run PowerShell as **Administrator**.
2. Execute: `Set-ExecutionPolicy RemoteSigned -Scope CurrentUser`
3. Or use **CMD** instead of PowerShell.

---
© 2026 AIG — Advanced Agentic Coding Group | Strategic Financial Intelligence Group.
