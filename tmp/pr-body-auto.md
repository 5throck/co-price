## feat: H-2 test deepening + operating cycle formalization + pricing domain split

### Changed Files
- .claude/commands/cycle.md
- .gemini/commands/cycle.md
- AGENTS.md
- CHANGELOG.md
- agents/engagement-director.md
- agents/market-intelligence-analyst.md
- agents/pm.md
- bun.lock
- docs/biz_logic.md
- docs/co-price.context.md
- memory/2026-08-25.md
- package.json
- prisma/dev.db
- prisma/schema.prisma
- skills/README.md
- skills/competitive-intelligence/SKILL.md
- skills/scenario-comparison/SKILL.md
- src/__tests__/invariants/ledgerInvariants.test.ts
- src/__tests__/market-data.adversarial.test.ts
- src/__tests__/oracle/baseline.oracle.test.ts
- src/__tests__/pbt.engine.test.ts
- src/__tests__/policy-scope.test.ts
- src/__tests__/price-path.test.ts
- src/__tests__/pricing-policy.test.ts
- src/__tests__/trade-terms.test.ts
- src/app/actions/policies.ts
- src/generated/prisma/edge.js
- src/generated/prisma/index-browser.js
- src/generated/prisma/index.d.ts
- src/generated/prisma/index.js

### Diff Stat
```
.claude/commands/cycle.md                         |   43 +
 .gemini/commands/cycle.md                         |   28 +
 AGENTS.md                                         |   30 +
 CHANGELOG.md                                      |    9 +
 agents/engagement-director.md                     |   10 +
 agents/market-intelligence-analyst.md             |    1 +
 agents/pm.md                                      |    8 +-
 bun.lock                                          |    9 +-
 docs/biz_logic.md                                 |   26 +-
 docs/co-price.context.md                          |   32 +-
 memory/2026-08-25.md                              |   46 +
 package.json                                      |    1 +
 prisma/dev.db                                     |  Bin 217088 -> 229376 bytes
 prisma/schema.prisma                              |   57 +-
 skills/README.md                                  |    4 +-
 skills/competitive-intelligence/SKILL.md          |   44 +
 skills/scenario-comparison/SKILL.md               |   47 +
 src/__tests__/invariants/ledgerInvariants.test.ts |   61 +
 src/__tests__/market-data.adversarial.test.ts     |   53 +
 src/__tests__/oracle/baseline.oracle.test.ts      |   99 +
 src/__tests__/pbt.engine.test.ts                  |   90 +
 src/__tests__/policy-scope.test.ts                |   21 +
 src/__tests__/price-path.test.ts                  |   72 +
 src/__tests__/pricing-policy.test.ts              |  149 -
 src/__tests__/trade-terms.test.ts                 |   66 +
 src/app/actions/policies.ts                       |  172 +-
 src/generated/prisma/edge.js                      |   31 +-
 src/generated/prisma/index-browser.js             |   23 +-
 src/generated/prisma/index.d.ts                   | 3644 +++++++++++++++------
 src/generated/prisma/index.js                     |   31 +-
 src/generated/prisma/package.json                 |    2 +-
 src/generated/prisma/schema.prisma                |   57 +-
 src/lib/engine/policy-scope.ts                    |   23 +
 src/lib/engine/price-path.ts                      |  127 +
 src/lib/engine/pricing-policy.ts                  |  223 --
 src/lib/engine/trade-terms.ts                     |   91 +
 src/lib/market-data.ts                            |   39 +-
 src/lib/types.ts                                  |    2 +-
 tmp/pr-body-auto.md                               |   38 +-
 tmp/pr-body-h1.md                                 |   47 +
 tsconfig.tsbuildinfo                              |    2 +-
 variant.json                                      |    4 +-
 42 files changed, 4104 insertions(+), 1458 deletions(-)
```

### Test Plan
- [ ] `bun run test` passes
- [ ] `bun scripts/audit.ts` passes

### Security Checklist
- [ ] No secrets or API keys committed
- [ ] No `.env` staged (`.env.sample` only)

---
Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>