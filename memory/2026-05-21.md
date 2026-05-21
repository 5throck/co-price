# AIG Decision Log (Long-Term Memory)

This document tracks major structural, architectural, or business logic decisions made by the Agent Intelligence Group (AIG) during the project's lifecycle. It acts as a permanent context store to prevent regression.

## [2026-05-21] Phase 3: Zod Guardrails & Trigger Threshold
- **Decision:** The Zod runtime guardrail for `config.laborScaling.rules.[Role].triggerThreshold` was changed from `.positive()` (>0) to `.min(0)` (>=0).
- **Rationale:** The 'Admin' role uses a `fixed` triggerType where its `triggerThreshold` is intentionally set to `0` in `sampleData.ts`. Setting it to strictly positive caused Vitest failures during the Harness verification phase.
- **Agent Responsible:** Security Auditor & Coordinator
