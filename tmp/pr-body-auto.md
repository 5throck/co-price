## chore: eliminate residual npm usage - bun everywhere

### Changed Files
- .gemini/commands/new-task.md
- .gemini/settings.local.json
- CHANGELOG.md
- CONSTITUTION.md
- Dockerfile
- memory/2026-08-25.md
- prisma.config.ts
- scripts/extract-baseline.ts
- skills/SKILLS.md
- skills/excel-export/SKILL.md
- skills/prisma-7/SKILL.md
- tmp/pr-body-auto.md
- tsconfig.tsbuildinfo

### Diff Stat
```
.gemini/commands/new-task.md |  2 +-
 .gemini/settings.local.json  |  2 -
 CHANGELOG.md                 |  4 ++
 CONSTITUTION.md              |  2 +-
 Dockerfile                   |  6 +--
 memory/2026-08-25.md         | 19 +++++++++
 prisma.config.ts             |  2 +-
 scripts/extract-baseline.ts  |  2 +-
 skills/SKILLS.md             |  2 +-
 skills/excel-export/SKILL.md |  2 +-
 skills/prisma-7/SKILL.md     |  2 +-
 tmp/pr-body-auto.md          | 94 ++++++++++++++++++++++++++++++++++++++++++++
 tsconfig.tsbuildinfo         |  2 +-
 13 files changed, 128 insertions(+), 13 deletions(-)
```

### Test Plan
- [ ] `bun run test` passes
- [ ] `bun scripts/audit.ts` passes

### Security Checklist
- [ ] No secrets or API keys committed
- [ ] No `.env` staged (`.env.sample` only)

---
Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>