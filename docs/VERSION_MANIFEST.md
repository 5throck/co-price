# VERSION_MANIFEST.md

**Generated**: 2026-11-18T05:28:07.705Z
**Manifest Version**: 1.0
**Location**: docs/VERSION_MANIFEST.md

---

## Summary

- **Agents**: 20
- **Skills**: 61
- **Scripts**: 99 *(top-level CLI scripts; library/helper modules under `scripts/lib/`, `scripts/helpers/`, `scripts/hooks/`, and `scripts/validators/` plus experiment files under `scripts/experiments/` are excluded here — `scripts/SCRIPTS.md` is the full registry)*
- **Commands**: 17

---

## Agents

| Name | File | Tier | Model | Last Modified |
|------|------|------|-------|---------------|
| automation-engineer | agents/automation-engineer.md | medium | claude-sonnet-5-5 | N/A |
| contract-gate-engineer | agents/contract-gate-engineer.md | medium | claude-sonnet-5-5 | N/A |
| core-engine-dev | agents/core-engine-dev.md | high | claude-opus-5-5 | 2026-10-31 |
| cost-asset-mgmt | agents/cost-asset-mgmt.md | high | claude-opus-5-5 | 2026-10-31 |
| cpa-auditor | agents/cpa-auditor.md | high | claude-opus-5-5 | 2026-10-31 |
| design-system-lead | agents/design-system-lead.md | medium | claude-sonnet-5-5 | N/A |
| devops-admin | agents/devops-admin.md | high | claude-opus-5-5 | 2026-10-31 |
| engagement-director | agents/engagement-director.md | high | claude-opus-5-5 | 2026-10-31 |
| finance-strategy-lead | agents/finance-strategy-lead.md | high | claude-opus-5-5 | 2026-10-31 |
| i18n-specialist | agents/i18n-specialist.md | medium | claude-sonnet-5-5 | 2026-11-10 |
| l10n-auditor | agents/l10n-auditor.md | medium | claude-sonnet-5-5 | 2026-10-31 |
| lead-architect | agents/lead-architect.md | high | claude-opus-5-5 | 2026-10-31 |
| market-intelligence-analyst | agents/market-intelligence-analyst.md | high | claude-opus-5-5 | 2026-10-31 |
| pm | agents/pm.md | medium | claude-sonnet-5-5 | 2026-10-31 |
| pricing-strategist | agents/pricing-strategist.md | high | claude-opus-5-5 | 2026-10-31 |
| public-data-analyst | agents/public-data-analyst.md | medium | claude-sonnet-5-5 | N/A |
| qa-tester | agents/qa-tester.md | high | claude-opus-5-5 | 2026-10-31 |
| security-auditor | agents/security-auditor.md | high | claude-opus-5-5 | 2026-10-31 |
| security-monitor | agents/security-monitor.md | medium | claude-sonnet-5-5 | 2026-10-31 |
| ux-specialist | agents/ux-specialist.md | high | claude-opus-5-5 | 2026-10-31 |

---

<!-- validate-md-language:allowlist-begin reason="Triggers column embeds verbatim Korean search keywords copied from k-* SKILL.md frontmatter (proper-noun data values, not prose). Generated region — a whole-file lang: ko exception would be dishonest and would un-validate the rest of the manifest, so scripts/validate-md-language.ts exempts only this marked section (T-20260912-015)." -->
## Skills

| Name | Version | Status | Location | Platform | Triggers | Owner |
|------|---------|--------|----------|----------|----------|-------|
| accessibility-audit | 1.1.0 | active | skills/accessibility-audit/SKILL.md | workspace | accessibility-audit, /accessibility-audit, axe-core audit, wcag accessibility check, wcag 2.1 aa | pm |
| agent-lifecycle-manager | 1.4.0 | active | skills/agent-lifecycle-manager/SKILL.md | workspace | create agent, new agent, validate agents, agent lifecycle, manage agents, hire agent, fire agent, deprecate agent | pm |
| api-documentation | 1.0.2 | active | skills/api-documentation/SKILL.md | workspace | api documentation, document api, api reference, developer documentation, rest api docs, graphql docs, sdk documentation | pm |
| ci-triage | 0.2.0 | active | skills/ci-triage/SKILL.md | workspace | ci failure, triage failure, audit gate failed, scaffold failed, fix the pipeline | pm |
| competitive-intelligence | 1.0.1 | active | skills/competitive-intelligence/SKILL.md | workspace | N/A | market-intelligence-analyst |
| cost-shock-analysis | 1.0.0 | active | skills/cost-shock-analysis/SKILL.md | workspace | N/A | cost-asset-mgmt |
| decision-record | 1.1.0 | active | skills/decision-record/SKILL.md | workspace | decision record, gate ruling, go/no-go decision, escalation decision, record a decision | pm |
| delegate-to-hub | 1.0.1 | active | skills/delegate-to-hub/SKILL.md | workspace | delegate to hub, delegation ticket, hub delegation, escalate to hub, file delegation | pm |
| design-foundation | 1.1.0 | active | skills/design-foundation/SKILL.md | workspace | design foundation, design principles, design guide, design tokens setup, design decision record | architect |
| documentation-writing | 1.0.3 | active | skills/documentation-writing/SKILL.md | workspace | write documentation, create guide, draft communication, write manual, create tutorial, documentation, technical writing | pm |
| double-entry-reconciliation | 2.0.0 | active | skills/double-entry-reconciliation/SKILL.md | workspace | N/A | cpa-auditor |
| evidence-ledger | 1.1.0 | active | skills/evidence-ledger/SKILL.md | workspace | evidence ledger, citation ledger, claim verification, source verification, evidence tracking | pm |
| excel-export | 2.0.0 | active | skills/excel-export/SKILL.md | workspace | Export to xlsx, Excel download, spreadsheet report | core-engine-dev |
| executive-presentation | 1.0.1 | active | skills/executive-presentation/SKILL.md | workspace | N/A | ux-specialist |
| explain-me | 1.0.0 | experimental | skills/explain-me/SKILL.md | workspace | /explain-me, /reportme, make a report, create report, explain this topic | pm |
| financial-statement-prep | 2.0.0 | active | skills/financial-statement-prep/SKILL.md | workspace | N/A | finance-strategy-lead |
| gabor-granger | 1.0.0 | active | skills/gabor-granger/SKILL.md | workspace | N/A | market-intelligence-analyst |
| gateguard | 1.0.2 | active | skills/gateguard/SKILL.md | workspace | gateguard, /gateguard, investigate file, check before edit, pre-edit check | pm |
| graft | 1.0.0 | active | skills/graft/SKILL.md | workspace | graft, repo context graph, find where code lives, what calls this symbol, blast radius | pm |
| handbook | 0.6.0 | active | skills/handbook/SKILL.md | workspace | make handbook, create handbook, build course site, companion handbook, update handbook, handbook sync, handbook maintenance | pm |
| handbook-sync-audit | 1.0.5 | active | skills/handbook-sync-audit/SKILL.md | workspace | audit handbook, handbook parity check, handbook sync audit, textbook drift check | pm |
| harness-verification | 2.1.0 | active | skills/harness-verification/SKILL.md | workspace | verify engine, harness pass, run verification protocol | cpa-auditor |
| i18n-audit | 2.1.0 | active | skills/i18n-audit/SKILL.md | workspace | N/A | l10n-auditor |
| i18n-formatting | 1.0.0 | active | skills/i18n-formatting/SKILL.md | workspace | date format, number format, currency format, unit conversion, paper size, korean numerals | pm |
| i18n-layout | 1.1.0 | active | skills/i18n-layout/SKILL.md | workspace | character encoding, RTL, bidi, font selection, CRLF, BOM | pm |
| i18n-locale-config | 1.0.0 | active | skills/i18n-locale-config/SKILL.md | workspace | locale config, locale code, BCP 47, collation, collation order, timezone | pm |
| insight-synthesis | 1.0.1 | active | skills/insight-synthesis/SKILL.md | workspace | N/A | engagement-director |
| k-dart | 2.1.2 | active | skills/k-dart/SKILL.md | workspace | k-dart, /k-dart, DART, DART OpenAPI, `DART 공시`, `공시검색`, `기업개황`, `재무제표`, `재무정보`, `재무제표 조회`, financial statement, corporate disclosure | strategy-analyst |
| k-ecos | 1.0.0 | active | skills/k-ecos/SKILL.md | workspace | k-ecos, /k-ecos, ECOS, `한국은행`, `한국은행 Open API`, `경제통계시스템`, `기준금리`, `환율`, `본원통화`, `100대 통계지표`, Bank of Korea statistics, Korean monetary statistics | financial-analyst |
| k-kosis | 1.0.2 | active | skills/k-kosis/SKILL.md | workspace | k-kosis, /k-kosis, KOSIS, `통계청`, `국가통계포털`, `인구통계`, `물가지수`, `경제통계`, `국가통계`, Korean national statistics | financial-analyst |
| k-krx | 1.0.2 | active | skills/k-krx/SKILL.md | workspace | k-krx, /k-krx, KRX, `한국거래소`, `KRX Open API`, `정보데이터시스템`, `주식 시세`, `코스피`, `코스닥`, `코넥스`, `일별매매정보`, `종목기본정보`, Korean stock market data, KOSPI market data, KOSDAQ market data | financial-analyst |
| k-law | 1.0.2 | active | skills/k-law/SKILL.md | workspace | k-law, /k-law, `법령`, `법률`, `법령정보`, `법령검색`, `판례`, law, statute, legal search, Korea law | strategy-analyst |
| k-opendata | 1.2.2 | active | skills/k-opendata/SKILL.md | workspace | k-opendata, /k-opendata, 공공데이터포털, data.go.kr, `관세청`, `수출입무역통계`, `품목별 국가별 수출입실적`, Korea Customs Service trade statistics, HS code trade data | hs-classification-specialist |
| map-channel-enforcement | 1.0.0 | active | skills/map-channel-enforcement/SKILL.md | workspace | MAP policy, channel conflict, 3-strikes enforcement | pricing-strategist |
| math-function-plotter | 2.0.0 | active | skills/math-function-plotter/SKILL.md | workspace | plot formula, visualize BIZ_LOGIC, function graph | core-engine-dev |
| meeting-facilitation | 1.4.4 | active | skills/meeting-facilitation/SKILL.md | workspace | meeting, agent discussion, collaborative decision, multi-agent coordination, facilitate meeting | pm |
| pdf-export | 1.1.0 | active | skills/pdf-export/SKILL.md | workspace | Export to PDF, Generate PDF report, Create printable financial report | core-engine-dev |
| price-waterfall-analysis | 1.0.0 | active | skills/price-waterfall-analysis/SKILL.md | workspace | N/A | finance-strategy-lead |
| pricing-governance | 1.0.0 | active | skills/pricing-governance/SKILL.md | workspace | N/A | pricing-strategist |
| pricing-playbook | 1.0.0 | active | skills/pricing-playbook/SKILL.md | workspace | N/A | pricing-strategist |
| prisma-7 | 2.0.0 | active | skills/prisma-7/SKILL.md | workspace | N/A | lead-architect |
| project-review | 1.3.2 | active | skills/project-review/SKILL.md | workspace | project review, review project, audit project, quality review | pm |
| research-analysis | 1.0.2 | active | skills/research-analysis/SKILL.md | workspace | research, analyze, investigate, synthesize, evidence gathering, data analysis, literature review | pm |
| scenario-comparison | 1.0.0 | active | skills/scenario-comparison/SKILL.md | workspace | N/A | engagement-director |
| script-lifecycle-manager | 1.2.2 | active | skills/script-lifecycle-manager/SKILL.md | workspace | create script, update script, deprecate script, script lifecycle, manage scripts | pm |
| security-scan | 1.3.0 | active | skills/security-scan/SKILL.md | workspace | security scan, scan for vulnerabilities, security check, run security | pm |
| service-design | 1.1.0 | active | skills/service-design/SKILL.md | workspace | service design, customer journey, service blueprint, touchpoint design, customer experience, service innovation, operational alignment | pm |
| sheet-model | 2.0.0 | active | skills/sheet-model/SKILL.md | workspace | cross-validate spreadsheet, sheet vs engine, verify BEP externally | cpa-auditor |
| skill-lifecycle-manager | 1.5.0 | active | skills/skill-lifecycle-manager/SKILL.md | workspace | create skill, new skill, validate skills, skill lifecycle, manage skills, skill request, deprecate skill, remove skill | pm |
| source-command-commit-push-pr | 1.0.3 | active | skills/source-command-commit-push-pr/SKILL.md | workspace | commit-push-pr, commit and push, create PR | pm |
| standup-synthesizer | 1.1.0 | active | skills/standup-synthesizer/SKILL.md | workspace | standup digest, daily standup, synthesize standup, work summary | pm |
| sync | 1.9.0 | active | skills/sync/SKILL.md | workspace | sync, /sync, commit and push, create PR | pm |
| team-builder | 1.2.0 | active | skills/team-builder/SKILL.md | workspace | build new agent team, create agent team, agent team setup, team builder | pm |
| token-usage-lint | 1.1.0 | active | skills/token-usage-lint/SKILL.md | workspace | token lint, hardcoded color, design token compliance, raw hex values, hardcoded spacing | pm |
| trade-promotion-roi | 1.0.0 | active | skills/trade-promotion-roi/SKILL.md | workspace | promotion roi, trade spend evaluation, post promo analysis | market-intelligence-analyst |
| translate | 1.0.3 | active | skills/translate/SKILL.md | workspace | translate, translation, Korean translation | pm |
| ui-component-design | 2.0.0 | active | skills/ui-component-design/SKILL.md | workspace | N/A | ux-specialist |
| ui-ux-design-intelligence | 1.0.1 | active | skills/ui-ux-design-intelligence/SKILL.md | workspace | design system, ui design, ux design, component design, visual design, design tokens, interface design | pm |
| update-bun-packages | 1.3.1 | active | skills/update-bun-packages/SKILL.md | workspace | update bun packages, upgrade bun packages, bun update, update dependencies, upgrade dependencies | pm |
| van-westendorp-psm | 1.0.0 | active | skills/van-westendorp-psm/SKILL.md | workspace | N/A | market-intelligence-analyst |
| zod-contract-gate | 1.0.2 | active | skills/zod-contract-gate/SKILL.md | workspace | zod-contract-gate, /zod-contract-gate, zod contract validation, schema contract gate, runtime schema validation | architect |

<!-- validate-md-language:allowlist-end -->

---

## Scripts

| Name | Version | Location | Dependencies |
|------|---------|----------|--------------|
| agent-create.ts | 1.0.1 | scripts/agent-create.ts | N/A |
| agent-delete.ts | 1.0.1 | scripts/agent-delete.ts | N/A |
| agent-lifecycle-audit.ts | 1.9.0 | scripts/agent-lifecycle-audit.ts | N/A |
| agent-list.ts | 1.1.0 | scripts/agent-list.ts | N/A |
| agent-verify.ts | 1.0.2 | scripts/agent-verify.ts | N/A |
| analyze-git-history.ts | 1.0.2 | scripts/analyze-git-history.ts | child_process |
| apply-handbook-theme.test.ts | 1.0.1 | scripts/tests/apply-handbook-theme.test.ts | bun:test |
| apply-handbook-theme.ts | 1.0.0 | scripts/handbook/apply-handbook-theme.ts | N/A |
| archive-memory.ts | 1.1.0 | scripts/archive-memory.ts | N/A |
| audit.ts | 2.64.0 | scripts/audit.ts | bun |
| bootstrap-stages.ts | 1.1.0 | scripts/bootstrap-stages.ts | fs, js-yaml, path |
| build-search-index.ts | 1.0.0 | scripts/handbook/build-search-index.ts | N/A |
| changelog-normalize.ts | 1.0.0 | scripts/changelog-normalize.ts | N/A |
| check-a11y.ts | 1.0.0 | scripts/handbook/check-a11y.ts | N/A |
| check-authoring.ts | 1.3.0 | scripts/handbook/check-authoring.ts | N/A |
| check-external-links.ts | 1.2.0 | scripts/handbook/check-external-links.ts | N/A |
| check-i18n-parity.ts | 1.0.0 | scripts/handbook/check-i18n-parity.ts | N/A |
| check-labels.ts | 1.0.0 | scripts/handbook/check-labels.ts | N/A |
| check-links.ts | 1.0.0 | scripts/handbook/check-links.ts | N/A |
| check-lint.ts | 1.0.0 | scripts/handbook/check-lint.ts | N/A |
| check-search.ts | 2.0.0 | scripts/handbook/check-search.ts | N/A |
| check-spell.ts | 1.0.0 | scripts/handbook/check-spell.ts | N/A |
| check-structure.test.ts | 1.0.0 | scripts/tests/check-structure.test.ts | bun:test |
| check-structure.ts | 1.0.0 | scripts/handbook/check-structure.ts | N/A |
| check-symmetry.ts | 1.0.0 | scripts/handbook/check-symmetry.ts | N/A |
| check-tables.ts | 1.0.0 | scripts/handbook/check-tables.ts | N/A |
| cleanup-completed-md.ts | 1.1.0 | scripts/cleanup-completed-md.ts | N/A |
| clear-pm-approval.ts | 1.0.0 | scripts/clear-pm-approval.ts | N/A |
| compile-tokens.ts | 1.3.0 | scripts/compile-tokens.ts | N/A |
| dependency-audit.ts | 1.1.0 | scripts/dependency-audit.ts | N/A |
| deploy-handbook.ts | 1.1.0 | scripts/handbook/deploy-handbook.ts | N/A |
| deploy-readme-patch.test.ts | 1.0.0 | scripts/tests/deploy-readme-patch.test.ts | bun:test |
| design-lint.ts | 2.5.0 | scripts/design-lint.ts | js-yaml |
| dev-sync.ts | 1.43.0 | scripts/dev-sync.ts | bun |
| dispatch-parallel.ts | 1.1.1 | scripts/dispatch-parallel.ts | N/A |
| dispatch-serial.ts | 1.1.2 | scripts/dispatch-serial.ts | N/A |
| dispatch.ts | 1.1.1 | scripts/dispatch.ts | N/A |
| evidence-backport-scan.ts | 1.3.0 | scripts/evidence-backport-scan.ts | N/A |
| external-deps.ts | 1.0.0 | scripts/external-deps.ts | N/A |
| extract-copycode.ts | 1.0.0 | scripts/handbook/extract-copycode.ts | N/A |
| gen-pr-body.ts | 1.2.0 | scripts/gen-pr-body.ts | bun |
| generate-ide-rules.ts | 1.0.0 | scripts/generate-ide-rules.ts | N/A |
| generate-raci.ts | 1.2.0 | scripts/generate-raci.ts | js-yaml |
| generate-skill-graph.ts | 2.0.1 | scripts/generate-skill-graph.ts | js-yaml |
| generate-version-manifest.ts | 1.11.0 | scripts/generate-version-manifest.ts | bun, js-yaml |
| graph-delta-log.ts | 1.1.0 | scripts/graph-delta-log.ts | N/A |
| handbook-doctor.ts | 1.0.0 | scripts/handbook/handbook-doctor.ts | N/A |
| handbook-sync-audit.ts | 1.0.0 | scripts/handbook/handbook-sync-audit.ts | N/A |
| lifecycle-sync-audit.ts | 1.21.0 | scripts/lifecycle-sync-audit.ts | js-yaml |
| lint-instructions.ts | 1.0.0 | scripts/lint-instructions.ts | N/A |
| md-to-ooxml.ts | 1.2.0 | scripts/md-to-ooxml.ts | fs, path |
| migrate-quality-gates.ts | 1.1.0 | scripts/migrate-quality-gates.ts | fs, js-yaml, path |
| nav-utils.ts | 1.0.0 | scripts/handbook/nav-utils.ts | N/A |
| normalize-registry-provenance.ts | 1.1.0 | scripts/normalize-registry-provenance.ts | fs, path |
| qa-gate.ts | 1.3.0 | scripts/qa-gate.ts | bun |
| readme-lifecycle-audit.ts | 1.1.0 | scripts/readme-lifecycle-audit.ts | N/A |
| regenerate-agents-md.ts | 1.4.0 | scripts/regenerate-agents-md.ts | fs, path |
| render-commands.ts | 1.1.0 | scripts/render-commands.ts | N/A |
| render-pdf-deck.ts | 1.0.1 | scripts/render-pdf-deck.ts | N/A |
| resolve-variants.ts | 1.0.3 | scripts/resolve-variants.ts | fs, js-yaml, path |
| retry-handler.ts | 1.1.0 | scripts/retry-handler.ts | N/A |
| route-audit-scan.ts | 1.0.1 | scripts/route-audit-scan.ts | N/A |
| scaffold-handbook.ts | 1.2.0 | scripts/handbook/scaffold-handbook.ts | N/A |
| setup-github-branch-protection.ts | 1.0.1 | scripts/setup-github-branch-protection.ts | bun |
| skill-lifecycle-audit.ts | 1.11.0 | scripts/skill-lifecycle-audit.ts | N/A |
| skill-session-review.ts | 1.3.0 | scripts/skill-session-review.ts | bun |
| spec-register.ts | 1.6.0 | scripts/spec-register.ts | N/A |
| sync-agent-mirrors.ts | 1.3.0 | scripts/sync-agent-mirrors.ts | js-yaml |
| sync-md.ts | 1.4.0 | scripts/sync-md.ts | N/A |
| sync-skill-status.ts | 1.1.0 | scripts/sync-skill-status.ts | N/A |
| sync-skills.ts | 1.11.0 | scripts/sync-skills.ts | N/A |
| team-builder.ts | 1.5.0 | scripts/team-builder.ts | N/A |
| test-runner.ts | 1.10.0 | scripts/test-runner.ts | fs, os, path |
| translate-readme.ts | 1.0.0 | scripts/translate-readme.ts | bun, fs, path |
| typecheck.ts | 1.2.0 | scripts/typecheck.ts | N/A |
| update-footers.ts | 1.0.0 | scripts/handbook/update-footers.ts | N/A |
| validate-agents.ts | 1.4.1 | scripts/validate-agents.ts | N/A |
| validate-decisions.ts | 1.1.0 | scripts/validate-decisions.ts | js-yaml |
| validate-doc-folder.ts | 1.3.0 | scripts/validate-doc-folder.ts | fs, path |
| validate-docs-links.ts | 1.6.0 | scripts/validate-docs-links.ts | fs, path |
| validate-handbook.ts | 1.1.0 | scripts/handbook/validate-handbook.ts | N/A |
| validate-md-language.ts | 1.16.1 | scripts/validate-md-language.ts | fs |
| validate-model-registry.ts | 2.3.0 | scripts/validate-model-registry.ts | N/A |
| validate-nav.ts | 1.0.0 | scripts/handbook/validate-nav.ts | N/A |
| validate-pm-extends.ts | 0.3.1 | scripts/validate-pm-extends.ts | N/A |
| validate-procedures.ts | 1.1.0 | scripts/validate-procedures.ts | js-yaml |
| validate-process.ts | 1.0.0 | scripts/validate-process.ts | js-yaml |
| validate-raci.ts | 1.2.0 | scripts/validate-raci.ts | js-yaml |
| validate-skills.ts | 1.5.2 | scripts/validate-skills.ts | N/A |
| validate-surface-registry.ts | 1.1.1 | scripts/validate-surface-registry.ts | N/A |
| validate-templates.ts | 1.75.0 | scripts/validate-templates.ts | js-yaml |
| validate-variant-readiness.ts | 1.1.0 | scripts/validate-variant-readiness.ts | N/A |
| verify-agent-deliverables.ts | 1.0.1 | scripts/verify-agent-deliverables.ts | fs |
| verify-memory.ts | 1.2.0 | scripts/verify-memory.ts | fs, path |
| verify-platform-lifecycle.ts | 1.6.1 | scripts/verify-platform-lifecycle.ts | N/A |
| verify-readme-sync.ts | 1.5.0 | scripts/verify-readme-sync.ts | bun, fs, path |
| verify-scripts.ts | 1.14.0 | scripts/verify-scripts.ts | fs, path |
| verify-skill-graph.ts | 2.0.0 | scripts/verify-skill-graph.ts | N/A |
| verify-skills.ts | 1.5.2 | scripts/verify-skills.ts | N/A |

---

## Commands

| Name | File | Platform | Skill Integration |
|------|------|----------|-------------------|
| celebrate | .claude/commands/celebrate.md | all | N/A |
| changelog | .claude/commands/changelog.md | all | N/A |
| cycle | .claude/commands/cycle.md | all | N/A |
| double-entry-reconciliation | .claude/commands/double-entry-reconciliation.md | all | N/A |
| excel-export | .claude/commands/excel-export.md | all | N/A |
| financial-statement-prep | .claude/commands/financial-statement-prep.md | all | N/A |
| harness-verification | .claude/commands/harness-verification.md | all | N/A |
| i18n-audit | .claude/commands/i18n-audit.md | all | N/A |
| math-function-plotter | .claude/commands/math-function-plotter.md | all | N/A |
| memlog | .claude/commands/memlog.md | all | N/A |
| new-task | .claude/commands/new-task.md | all | N/A |
| pdf-export | .claude/commands/pdf-export.md | all | N/A |
| prisma-7 | .claude/commands/prisma-7.md | all | N/A |
| security-check | .claude/commands/security-check.md | all | N/A |
| sheet-model | .claude/commands/sheet-model.md | all | N/A |
| sync | .claude/commands/sync.md | all | N/A |
| ui-component-design | .claude/commands/ui-component-design.md | all | N/A |

---

## Platform Parity Status

**Checked**: Claude (.claude/), Gemini (.gemini/), Antigravity (.agents/), Codex (.codex/ prompts mapping)

- **Commands with parity (gemini mirror)**: 17 / 17
- **Commands with codex prompts mapping**: 17 / 17
- **Skills in all four mirrors**: 0 / 61
- **Skills in claude+gemini only (both)**: 0 / 61 (common-template skills are parity-exempt)

---

## Drift Detection

⚠️ **Drift detected**:

- [WARNING] Skill competitive-intelligence has no triggers defined
- [WARNING] Skill cost-shock-analysis has no triggers defined
- [WARNING] Skill double-entry-reconciliation has no triggers defined
- [WARNING] Skill executive-presentation has no triggers defined
- [WARNING] Skill financial-statement-prep has no triggers defined
- [WARNING] Skill gabor-granger has no triggers defined
- [WARNING] Skill i18n-audit has no triggers defined
- [WARNING] Skill insight-synthesis has no triggers defined
- [WARNING] Skill price-waterfall-analysis has no triggers defined
- [WARNING] Skill pricing-governance has no triggers defined
- [WARNING] Skill pricing-playbook has no triggers defined
- [WARNING] Skill prisma-7 has no triggers defined
- [WARNING] Skill scenario-comparison has no triggers defined
- [WARNING] Skill ui-component-design has no triggers defined
- [WARNING] Skill van-westendorp-psm has no triggers defined
- [WARNING] Command celebrate has no matching skill of the same name
- [WARNING] Command cycle has no matching skill of the same name
- [WARNING] Command security-check has no matching skill of the same name
