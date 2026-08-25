## feat: H-1 reliability and security hardening (CI, xlsx pin, origin guard)

### Changed Files
- .github/workflows/ci.yml
- CHANGELOG.md
- bun.lock
- memory/2026-08-25.md
- package.json
- src/app/api/copilot/chat/route.ts
- src/app/error.tsx
- src/app/loading.tsx
- src/lib/security/origin.ts
- tmp/pr-body-phase3f2.md
- tsconfig.tsbuildinfo

### Diff Stat
```
.github/workflows/ci.yml          | 40 ++++++++++++++++++++++++++++++++++
 CHANGELOG.md                      |  8 +++++++
 bun.lock                          |  4 ++--
 memory/2026-08-25.md              | 40 ++++++++++++++++++++++++++++++++++
 package.json                      |  2 +-
 src/app/api/copilot/chat/route.ts | 30 +++++++++++++++++++++++++-
 src/app/error.tsx                 | 33 ++++++++++++++++++++++++++++
 src/app/loading.tsx               |  8 +++++++
 src/lib/security/origin.ts        | 42 ++++++++++++++++++++++++++++++++++++
 tmp/pr-body-phase3f2.md           | 45 +++++++++++++++++++++++++++++++++++++++
 tsconfig.tsbuildinfo              |  2 +-
 11 files changed, 249 insertions(+), 5 deletions(-)
```

### Test Plan
- [ ] `bun run test` passes
- [ ] `bun scripts/audit.ts` passes

### Security Checklist
- [ ] No secrets or API keys committed
- [ ] No `.env` staged (`.env.sample` only)

---
Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>