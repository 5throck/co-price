## feat: phase 3-F part 2 - partner pnl, scorecard, dual pricing

### Changed Files
- CHANGELOG.md
- docs/biz_logic.md
- memory/2026-08-25.md
- src/__tests__/trade-line.test.ts
- src/app/actions/policies.ts
- src/lib/engine/export-pricing.ts
- src/lib/engine/partner-pnl.ts
- tmp/pr-body-phase3f.md
- tsconfig.tsbuildinfo

### Diff Stat
```
CHANGELOG.md                     |   7 ++
 docs/biz_logic.md                |  38 +++++++++++
 memory/2026-08-25.md             |  43 +++++++++++++
 src/__tests__/trade-line.test.ts | 134 +++++++++++++++++++++++++++++++++++++++
 src/app/actions/policies.ts      | 114 +++++++++++++++++++++++++++++++++
 src/lib/engine/export-pricing.ts |  76 ++++++++++++++++++++++
 src/lib/engine/partner-pnl.ts    | 132 ++++++++++++++++++++++++++++++++++++++
 tmp/pr-body-phase3f.md           |  57 +++++++++++++++++
 tsconfig.tsbuildinfo             |   2 +-
 9 files changed, 602 insertions(+), 1 deletion(-)
```

### Test Plan
- [ ] `bun run test` passes
- [ ] `bun scripts/audit.ts` passes

### Security Checklist
- [ ] No secrets or API keys committed
- [ ] No `.env` staged (`.env.sample` only)

---
Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>