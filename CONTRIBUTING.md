# Contributing to Pricing-Mgmt-Simulation

Welcome to the `Pricing-Mgmt-Simulation` project! This project operates under an advanced **Vibe Coding & Multi-Agent Architecture**.

## 🧠 What is Vibe Coding?

Unlike traditional development where humans write the majority of the code, this project is primarily maintained by the **Agent Intelligence Group (AIG)**—a team of specialized AI agents.

Your role as a human developer is to act as the **Product Owner & Reviewer**.

## 🤝 How to Contribute

1. **Do not write code directly** (unless absolutely necessary for a hotfix).
2. **Consult the AIG**:
   - Open your AI assistant (Gemini or Claude).
   - Describe the business requirement or bug.
   - The AI will automatically invoke the `General Manager / Coordinator` persona to orchestrate the specialized subagents (e.g., `CPA Auditor`, `Core Engine Dev`).
3. **Review the Implementation Plan**:
   - The AI will generate an `implementation_plan.md` artifact.
   - Review it carefully. Approve or request changes.
4. **Harness Verification**:
   - All changes MUST pass the test suites (`npm run test`).
   - The AIG will ensure that TypeScript code maps strictly to the mathematical specs defined in `docs/BIZ_LOGIC.md`.
   - **Note:** Our Git hooks (`.githooks/pre-commit` and `pre-push`) strictly enforce valid CHANGELOG updates and prevent direct pushes to `main`.
5. **Git Auto-Sync**:
   - Once verified, the AI or you can run `bash scripts/dev-sync.sh` (or `.\scripts\dev-sync.ps1` on Windows) to commit the changes.
   - Alternatively, open a Pull Request.

## 📚 Core Documentation
- **Rules**: `docs/context.md`
- **Agent Directory**: `AGENTS.md` and `agents/*.md`
- **Mathematical Specs**: `docs/BIZ_LOGIC.md`
