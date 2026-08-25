## feat: phase 3-F two-layer pricing policy engine

### Changed Files
- CHANGELOG.md
- docs/biz_logic.md
- memory/2026-08-25.md
- prisma/dev.db
- prisma/schema.prisma
- skills/README.md
- skills/pricing-playbook/SKILL.md
- src/__tests__/pricing-policy.test.ts
- src/generated/prisma/edge.js
- src/generated/prisma/index-browser.js
- src/generated/prisma/index.d.ts
- src/generated/prisma/index.js
- src/generated/prisma/package.json
- src/generated/prisma/schema.prisma
- src/lib/engine/pricing-policy.ts
- tmp/check-manifest.ts
- tsconfig.tsbuildinfo
- variant.json

### Diff Stat
```
CHANGELOG.md                          |    7 +
 docs/biz_logic.md                     |   39 +-
 memory/2026-08-25.md                  |   46 +
 prisma/dev.db                         |  Bin 217088 -> 217088 bytes
 prisma/schema.prisma                  |   41 +-
 skills/README.md                      |    6 +-
 skills/pricing-playbook/SKILL.md      |   53 ++
 src/__tests__/pricing-policy.test.ts  |  149 +++
 src/generated/prisma/edge.js          |   18 +-
 src/generated/prisma/index-browser.js |   10 +-
 src/generated/prisma/index.d.ts       | 1621 ++++++++++++++++++---------------
 src/generated/prisma/index.js         |   18 +-
 src/generated/prisma/package.json     |    2 +-
 src/generated/prisma/schema.prisma    |   41 +-
 src/lib/engine/pricing-policy.ts      |  223 +++++
 tmp/check-manifest.ts                 |    6 +
 tsconfig.tsbuildinfo                  |    2 +-
 variant.json                          |    6 +-
 18 files changed, 1468 insertions(+), 820 deletions(-)
```

### Test Plan
- [ ] `bun run test` passes
- [ ] `bun scripts/audit.ts` passes

### Security Checklist
- [ ] No secrets or API keys committed
- [ ] No `.env` staged (`.env.sample` only)

---
Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>