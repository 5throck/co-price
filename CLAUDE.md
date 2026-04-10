# Claude Operational Guide (v4.1)

This document is a slim reference for interacting with the **Pricing Mgmt Simulation** repository.

## 📌 References
- **Lead Agent Guidelines**: Refer to [`gemini.md`](./gemini.md) for persona and operational protocols.
- **Agent Roles**: Refer to [`AGENTS.md`](./AGENTS.md).
- **Project Structure**: Refer to [`ARCHITECTURE.md`](./src/docs/ARCHITECTURE.md).

## 🛠️ Execution Commands
- **Dev**: `npm run dev` (Runs on port 9981).
- **Database**: `npx prisma db push`.
- **Testing**: `npm run test` (Vitest).
- **Git Sync**: `node scripts/git-auto-sync.mjs "commit message"`.

## 📏 Core Rules
1.  **Language**: All user communication is in **KOREAN (한국어)**. Documentation is in **ENGLISH**.
2.  **Document First**: Update `.md` files in `src/docs` before changing code.
3.  **No Placeholders**: Never use placeholder images or logic. Use code-driven verification.
4.  **Math Integrity**: All financial formulas must match [`PRD.md`](./src/docs/PRD.md).

---
*Operational Guide for AIG Agents.*
