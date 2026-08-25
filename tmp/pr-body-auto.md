## chore: typescript script migration + context pair restructure

### Changed Files
- .claude/commands/sync.md
- .gemini/commands/new-task.md
- .gemini/commands/sync.md
- .gemini/settings.local.json
- .githooks/commit-msg
- .githooks/commit-msg.ps1
- .githooks/pre-commit
- .githooks/pre-push
- .github/pull_request_template.md
- CHANGELOG.md
- CLAUDE.md
- CONTRIBUTING.md
- Dockerfile
- GEMINI.md
- _ORIGIN.md
- agents/devops-admin.md
- docs/adr/0001-bun-single-package-manager.md
- docs/architecture.md
- docs/co-price.context.md
- docs/context.md
- docs/prd.md
- memory/2026-08-25.md
- memory/co-price-plan.md
- package.json
- scripts/audit.ps1
- scripts/audit.sh
- scripts/audit.ts
- scripts/dev-sync.ps1
- scripts/dev-sync.sh
- scripts/dev-sync.ts

### Diff Stat
```
.claude/commands/sync.md                    |   6 +-
 .gemini/commands/new-task.md                |   2 +-
 .gemini/commands/sync.md                    |   4 +-
 .gemini/settings.local.json                 |   2 -
 .githooks/commit-msg                        |  96 +-----
 .githooks/commit-msg.ps1                    |  98 ------
 .githooks/pre-commit                        |  98 +-----
 .githooks/pre-push                          |  17 +-
 .github/pull_request_template.md            |   2 +-
 CHANGELOG.md                                |   7 +
 CLAUDE.md                                   |  17 +-
 CONTRIBUTING.md                             |   2 +-
 Dockerfile                                  |   7 +-
 GEMINI.md                                   |  10 +-
 _ORIGIN.md                                  |   6 +-
 agents/devops-admin.md                      |   2 +-
 docs/adr/0001-bun-single-package-manager.md |   2 +-
 docs/architecture.md                        |   2 +-
 docs/co-price.context.md                    | 123 +++++++
 docs/context.md                             | 239 +++-----------
 docs/prd.md                                 |   2 +-
 memory/2026-08-25.md                        |   8 +
 memory/co-price-plan.md                     |   2 +-
 package.json                                |   4 +-
 scripts/audit.ps1                           |  62 ----
 scripts/audit.sh                            |  61 ----
 scripts/audit.ts                            |  57 ++++
 scripts/dev-sync.ps1                        |  99 ------
 scripts/dev-sync.sh                         |  65 ----
 scripts/dev-sync.ts                         |  95 ++++++
 scripts/docker-entrypoint.ts                |  19 ++
 scripts/gen-pr-body.ps1                     | 101 ------
 scripts/gen-pr-body.sh                      | 101 ------
 scripts/gen-pr-body.ts                      |  47 +++
 scripts/hooks/commit-msg.ts                 |  47 +++
 scripts/hooks/pre-commit.ts                 | 115 +++++++
 scripts/hooks/pre-push.ts                   |  19 ++
 scripts/lib/repo.ts                         |  42 +++
 scripts/setup.ps1                           | 429 -------------------------
 scripts/setup.sh                            | 479 ----------------------------
 scripts/setup.ts                            |  39 +++
 scripts/sync-md.ps1                         |  22 --
 scripts/sync-md.sh                          |  11 -
 scripts/sync-md.ts                          |  21 ++
 tmp/pr-body-phase3d.md                      |  46 +++
 45 files changed, 768 insertions(+), 1967 deletions(-)
```

### Test Plan
- [ ] `bun run test` passes
- [ ] `bun scripts/audit.ts` passes

### Security Checklist
- [ ] No secrets or API keys committed
- [ ] No `.env` staged (`.env.sample` only)

---
Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>