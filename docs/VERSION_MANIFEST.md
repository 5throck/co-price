# VERSION_MANIFEST.md

**Generated**: deterministic (from the committed tree; provenance in git history)
**Manifest Version**: 1.0
**Location**: docs/VERSION_MANIFEST.md

---

## Summary

- **Agents**: 20
- **Skills**: 63
- **Scripts**: 111 *(top-level CLI scripts; library/helper modules under `scripts/lib/`, `scripts/helpers/`, `scripts/hooks/`, and `scripts/validators/` plus experiment files under `scripts/experiments/` are excluded here — `scripts/SCRIPTS.md` is the full registry)*
- **Commands**: 17

---

## Agents

| Name | File | Tier | Model | Last Modified |
|------|------|------|-------|---------------|
| automation-engineer | agents/automation-engineer.md | medium | claude-sonnet-5-6 | 2026-11-18 |
| contract-gate-engineer | agents/contract-gate-engineer.md | medium | claude-sonnet-5-6 | 2026-11-18 |
| core-engine-dev | agents/core-engine-dev.md | high | claude-opus-5-6 | 2026-10-31 |
| cost-asset-mgmt | agents/cost-asset-mgmt.md | high | claude-opus-5-6 | 2026-10-31 |
| cpa-auditor | agents/cpa-auditor.md | high | claude-opus-5-6 | 2026-10-31 |
| design-system-lead | agents/design-system-lead.md | medium | claude-sonnet-5-6 | 2026-11-18 |
| devops-admin | agents/devops-admin.md | high | claude-opus-5-6 | 2026-12-04 |
| engagement-director | agents/engagement-director.md | high | claude-opus-5-6 | 2026-10-31 |
| finance-strategy-lead | agents/finance-strategy-lead.md | high | claude-opus-5-6 | 2026-10-31 |
| i18n-specialist | agents/i18n-specialist.md | medium | claude-sonnet-5-6 | 2026-11-10 |
| l10n-auditor | agents/l10n-auditor.md | medium | claude-sonnet-5-6 | 2026-10-31 |
| lead-architect | agents/lead-architect.md | high | claude-opus-5-6 | 2026-10-31 |
| market-intelligence-analyst | agents/market-intelligence-analyst.md | high | claude-opus-5-6 | 2026-10-31 |
| pm | agents/pm.md | medium | claude-sonnet-5-6 | 2026-12-25 |
| pricing-strategist | agents/pricing-strategist.md | high | claude-opus-5-6 | 2026-10-31 |
| public-data-analyst | agents/public-data-analyst.md | medium | claude-sonnet-5-6 | 2026-11-18 |
| qa-tester | agents/qa-tester.md | high | claude-opus-5-6 | 2026-10-31 |
| security-auditor | agents/security-auditor.md | high | claude-opus-5-6 | 2026-10-31 |
| security-monitor | agents/security-monitor.md | medium | claude-sonnet-5-6 | 2026-10-31 |
| ux-specialist | agents/ux-specialist.md | high | claude-opus-5-6 | 2026-10-31 |

---

<!-- validate-md-language:allowlist-begin reason="Triggers column embeds verbatim Korean search keywords copied from k-* SKILL.md frontmatter (proper-noun data values, not prose). Generated region — a whole-file lang: ko exception would be dishonest and would un-validate the rest of the manifest, so scripts/validate-md-language.ts exempts only this marked section (T-20260912-015)." -->
## Skills

| Name | Version | Status | Location | Platform | Triggers | Owner |
|------|---------|--------|----------|----------|----------|-------|
| accessibility-audit | 1.1.2 | active | skills/accessibility-audit/SKILL.md | workspace | accessibility-audit, /accessibility-audit, axe-core audit, wcag accessibility check, wcag 2.1 aa | pm |
| agent-lifecycle-manager | 1.4.0 | active | skills/agent-lifecycle-manager/SKILL.md | workspace | create agent, new agent, validate agents, agent lifecycle, manage agents, hire agent, fire agent, deprecate agent | pm |
| api-documentation | 1.0.2 | active | skills/api-documentation/SKILL.md | workspace | api documentation, document api, api reference, developer documentation, rest api docs, graphql docs, sdk documentation | pm |
| ci-triage | 0.2.2 | active | skills/ci-triage/SKILL.md | workspace | ci failure, triage failure, audit gate failed, scaffold failed, fix the pipeline | pm |
| competitive-intelligence | 1.0.1 | active | skills/competitive-intelligence/SKILL.md | workspace | N/A | market-intelligence-analyst |
| copilot-onrails-audit | 1.0.0 | active | skills/copilot-onrails-audit/SKILL.md | workspace | copilot-onrails-audit, /copilot-onrails-audit, audit copilot, on-rails audit, ledger trace rate, critic gate check, prompt injection check, AI layer audit | cpa-auditor |
| cost-shock-analysis | 1.0.0 | active | skills/cost-shock-analysis/SKILL.md | workspace | N/A | cost-asset-mgmt |
| decision-record | 1.2.0 | active | skills/decision-record/SKILL.md | workspace | decision record, record a gate ruling, go/no-go decision, escalation decision, record a decision | pm |
| delegate-to-hub | 1.2.0 | active | skills/delegate-to-hub/SKILL.md | workspace | delegate to hub, delegation ticket, hub delegation, escalate to hub, file delegation, change request, change-request approval, approve scope change | pm |
| design-foundation | 1.2.0 | active | skills/design-foundation/SKILL.md | workspace | design foundation, design principles, design guide, design tokens setup, design decision record | design-system-lead |
| documentation-writing | 1.0.3 | active | skills/documentation-writing/SKILL.md | workspace | write documentation, create guide, draft communication, write manual, create tutorial, documentation, technical writing | pm |
| double-entry-reconciliation | 2.0.0 | active | skills/double-entry-reconciliation/SKILL.md | workspace | N/A | cpa-auditor |
| evidence-ledger | 1.2.0 | active | skills/evidence-ledger/SKILL.md | workspace | evidence ledger, citation ledger, ledger row, claim-to-source trace, supersede a ledger row | pm |
| excel-export | 2.0.0 | active | skills/excel-export/SKILL.md | workspace | Export to xlsx, Excel download, spreadsheet report | core-engine-dev |
| executive-presentation | 1.0.1 | active | skills/executive-presentation/SKILL.md | workspace | N/A | ux-specialist |
| explain-me | 1.0.1 | experimental | skills/explain-me/SKILL.md | workspace | /explain-me, /reportme, make a report, create report, explain this topic | pm |
| financial-statement-prep | 2.0.0 | active | skills/financial-statement-prep/SKILL.md | workspace | N/A | finance-strategy-lead |
| gabor-granger | 1.0.0 | active | skills/gabor-granger/SKILL.md | workspace | N/A | market-intelligence-analyst |
| gateguard | 1.0.2 | active | skills/gateguard/SKILL.md | workspace | gateguard, /gateguard, investigate file, check before edit, pre-edit check | pm |
| graft | 1.0.1 | deprecated | skills/graft/SKILL.md | workspace | N/A | pm |
| handbook | 0.8.0 | active | skills/handbook/SKILL.md | workspace | make handbook, create handbook, build course site, companion handbook, update handbook, handbook sync, handbook maintenance | pm |
| handbook-sync-audit | 1.0.5 | active | skills/handbook-sync-audit/SKILL.md | workspace | audit handbook, handbook parity check, handbook sync audit, textbook drift check | pm |
| harness-verification | 2.1.0 | active | skills/harness-verification/SKILL.md | workspace | verify engine, harness pass, run verification protocol | cpa-auditor |
| i18n-audit | 2.1.0 | active | skills/i18n-audit/SKILL.md | workspace | N/A | l10n-auditor |
| i18n-formatting | 1.0.1 | active | skills/i18n-formatting/SKILL.md | workspace | date format, number format, currency format, unit conversion, paper size, korean numerals | i18n-specialist |
| i18n-layout | 1.1.1 | active | skills/i18n-layout/SKILL.md | workspace | character encoding, RTL, bidi, font selection, CRLF, BOM | i18n-specialist |
| i18n-locale-config | 1.0.1 | active | skills/i18n-locale-config/SKILL.md | workspace | locale config, locale code, BCP 47, collation, collation order, timezone | i18n-specialist |
| insight-synthesis | 1.0.1 | active | skills/insight-synthesis/SKILL.md | workspace | N/A | engagement-director |
| k-dart | 2.1.3 | active | skills/k-dart/SKILL.md | workspace | k-dart, /k-dart, DART, DART OpenAPI, `DART 공시`, `공시검색`, `기업개황`, `재무제표`, `재무정보`, `재무제표 조회`, financial statement, corporate disclosure | public-data-analyst |
| k-ecos | 1.0.1 | active | skills/k-ecos/SKILL.md | workspace | k-ecos, /k-ecos, ECOS, `한국은행`, `한국은행 Open API`, `경제통계시스템`, `기준금리`, `환율`, `본원통화`, `100대 통계지표`, Bank of Korea statistics, Korean monetary statistics | public-data-analyst |
| k-kosis | 1.0.3 | active | skills/k-kosis/SKILL.md | workspace | k-kosis, /k-kosis, KOSIS, `통계청`, `국가통계포털`, `인구통계`, `물가지수`, `경제통계`, `국가통계`, Korean national statistics | public-data-analyst |
| k-krx | 1.0.4 | active | skills/k-krx/SKILL.md | workspace | k-krx, /k-krx, KRX, `한국거래소`, `KRX Open API`, `정보데이터시스템`, `주식 시세`, `코스피`, `코스닥`, `코넥스`, `일별매매정보`, `종목기본정보`, Korean stock market data, KOSPI market data, KOSDAQ market data | public-data-analyst |
| k-law | 1.0.3 | active | skills/k-law/SKILL.md | workspace | k-law, /k-law, `법령`, `법률`, `법령정보`, `법령검색`, `판례`, law, statute, legal search, Korea law | public-data-analyst |
| k-opendata | 1.2.3 | active | skills/k-opendata/SKILL.md | workspace | k-opendata, /k-opendata, 공공데이터포털, data.go.kr, `관세청`, `수출입무역통계`, `품목별 국가별 수출입실적`, Korea Customs Service trade statistics, HS code trade data | public-data-analyst |
| map-channel-enforcement | 1.0.0 | active | skills/map-channel-enforcement/SKILL.md | workspace | MAP policy, channel conflict, 3-strikes enforcement | pricing-strategist |
| math-function-plotter | 2.0.0 | active | skills/math-function-plotter/SKILL.md | workspace | plot formula, visualize BIZ_LOGIC, function graph | core-engine-dev |
| meeting-facilitation | 1.6.0 | active | skills/meeting-facilitation/SKILL.md | workspace | meeting, agent discussion, collaborative decision, multi-agent coordination, facilitate meeting | pm |
| org-readiness-assessment | 2.0.0 | active | skills/org-readiness-assessment/SKILL.md | workspace | organizational readiness, change readiness, change capacity, readiness assessment, transformation readiness | pm |
| pdf-export | 1.1.0 | active | skills/pdf-export/SKILL.md | workspace | Export to PDF, Generate PDF report, Create printable financial report | core-engine-dev |
| price-waterfall-analysis | 1.0.0 | active | skills/price-waterfall-analysis/SKILL.md | workspace | N/A | finance-strategy-lead |
| pricing-governance | 1.0.0 | active | skills/pricing-governance/SKILL.md | workspace | N/A | pricing-strategist |
| pricing-playbook | 1.0.0 | active | skills/pricing-playbook/SKILL.md | workspace | N/A | pricing-strategist |
| prisma-7 | 2.0.0 | active | skills/prisma-7/SKILL.md | workspace | N/A | lead-architect |
| project-review | 1.3.5 | active | skills/project-review/SKILL.md | workspace | project review, review project, audit project, quality review | pm |
| research-analysis | 1.0.2 | active | skills/research-analysis/SKILL.md | workspace | research, analyze, investigate, synthesize, evidence gathering, data analysis, literature review | pm |
| scenario-comparison | 1.0.0 | active | skills/scenario-comparison/SKILL.md | workspace | N/A | engagement-director |
| script-lifecycle-manager | 1.2.3 | active | skills/script-lifecycle-manager/SKILL.md | workspace | create script, update script, deprecate script, script lifecycle, manage scripts | pm |
| security-scan | 1.3.0 | active | skills/security-scan/SKILL.md | workspace | security scan, scan for vulnerabilities, security check, run security | pm |
| service-design | 1.1.0 | active | skills/service-design/SKILL.md | workspace | service design, customer journey, service blueprint, touchpoint design, customer experience, service innovation, operational alignment | pm |
| sheet-model | 2.0.0 | active | skills/sheet-model/SKILL.md | workspace | cross-validate spreadsheet, sheet vs engine, verify BEP externally | cpa-auditor |
| skill-lifecycle-manager | 1.5.2 | active | skills/skill-lifecycle-manager/SKILL.md | workspace | create skill, new skill, validate skills, skill lifecycle, manage skills, skill request, deprecate skill, remove skill | pm |
| source-command-commit-push-pr | 1.0.3 | active | skills/source-command-commit-push-pr/SKILL.md | workspace | commit-push-pr, commit and push, create PR | pm |
| standup-synthesizer | 1.1.0 | active | skills/standup-synthesizer/SKILL.md | workspace | standup digest, daily standup, synthesize standup, work summary | pm |
| sync | 1.13.2 | active | skills/sync/SKILL.md | workspace | sync, /sync, commit and push, create PR | automation-engineer |
| team-builder | 1.2.0 | active | skills/team-builder/SKILL.md | workspace | build new agent team, create agent team, agent team setup, team builder | pm |
| token-usage-lint | 1.1.0 | active | skills/token-usage-lint/SKILL.md | workspace | token lint, hardcoded color, design token compliance, raw hex values, hardcoded spacing | pm |
| trade-promotion-roi | 1.0.0 | active | skills/trade-promotion-roi/SKILL.md | workspace | promotion roi, trade spend evaluation, post promo analysis | market-intelligence-analyst |
| translate | 1.0.3 | active | skills/translate/SKILL.md | workspace | translate, translation, Korean translation | pm |
| ui-component-design | 2.0.0 | active | skills/ui-component-design/SKILL.md | workspace | N/A | ux-specialist |
| ui-ux-design-intelligence | 1.0.1 | active | skills/ui-ux-design-intelligence/SKILL.md | workspace | design system, ui design, ux design, component design, visual design, design tokens, interface design | pm |
| update-bun-packages | 1.3.1 | active | skills/update-bun-packages/SKILL.md | workspace | update bun packages, upgrade bun packages, bun update, update dependencies, upgrade dependencies | pm |
| van-westendorp-psm | 1.0.0 | active | skills/van-westendorp-psm/SKILL.md | workspace | N/A | market-intelligence-analyst |
| zod-contract-gate | 1.0.3 | active | skills/zod-contract-gate/SKILL.md | workspace | zod-contract-gate, /zod-contract-gate, zod contract validation, schema contract gate, runtime schema validation | contract-gate-engineer |

<!-- validate-md-language:allowlist-end -->

---

## Scripts

| Name | Version | Location | Dependencies |
|------|---------|----------|--------------|
| agent-create.ts | 1.0.2 | scripts/agent-create.ts | fs, path |
| agent-delete.ts | 1.0.2 | scripts/agent-delete.ts | fs, path |
| agent-lifecycle-audit.ts | 1.11.0 | scripts/agent-lifecycle-audit.ts | child_process, fs, path, process |
| agent-list.ts | 1.1.0 | scripts/agent-list.ts | fs, path |
| agent-verify.ts | 1.0.3 | scripts/agent-verify.ts | fs, path |
| analyze-git-history.ts | 1.0.2 | scripts/analyze-git-history.ts | child_process |
| apply-handbook-theme.test.ts | 1.1.0 | scripts/tests/apply-handbook-theme.test.ts | bun:test, child_process, fs, os, path |
| apply-handbook-theme.ts | 1.3.0 | scripts/handbook/apply-handbook-theme.ts | fs, path |
| archive-memory.ts | 1.3.0 | scripts/archive-memory.ts | fs, path |
| audit.ts | 2.85.0 | scripts/audit.ts | bun, child_process, crypto, fs, os, path, url |
| battery.ts | 1.2.0 | scripts/battery.ts | crypto, fs, path |
| bootstrap-stages.ts | 1.1.1 | scripts/bootstrap-stages.ts | fs, js-yaml, path |
| build-search-index.ts | 1.0.0 | scripts/handbook/build-search-index.ts | fs, path |
| changelog-normalize.ts | 1.0.0 | scripts/changelog-normalize.ts | fs |
| check-a11y.ts | 1.0.1 | scripts/handbook/check-a11y.ts | path |
| check-authoring.ts | 1.4.0 | scripts/handbook/check-authoring.ts | fs, path |
| check-external-links.ts | 1.3.4 | scripts/handbook/check-external-links.ts | http, https, path, url |
| check-generated-content.ts | 1.0.1 | scripts/handbook/check-generated-content.ts | path |
| check-i18n-parity.ts | 1.0.1 | scripts/handbook/check-i18n-parity.ts | fs, path |
| check-labels.ts | 1.0.0 | scripts/handbook/check-labels.ts | path |
| check-links.ts | 1.0.0 | scripts/handbook/check-links.ts | path |
| check-lint.ts | 1.0.2 | scripts/handbook/check-lint.ts | path |
| check-search.ts | 2.0.0 | scripts/handbook/check-search.ts | fs, path |
| check-spell.ts | 1.0.1 | scripts/handbook/check-spell.ts | path |
| check-structure.test.ts | 1.1.1 | scripts/tests/check-structure.test.ts | bun:test, fs, os, path |
| check-structure.ts | 1.1.0 | scripts/handbook/check-structure.ts | fs, path |
| check-symmetry.ts | 1.0.0 | scripts/handbook/check-symmetry.ts | path |
| check-tables.ts | 1.0.0 | scripts/handbook/check-tables.ts | fs, path |
| cleanup-completed-md.ts | 1.1.0 | scripts/cleanup-completed-md.ts | fs, path |
| clear-pm-approval.ts | 1.0.0 | scripts/clear-pm-approval.ts | fs |
| compile-tokens.ts | 1.3.0 | scripts/compile-tokens.ts | fs, path |
| delegate.ts | 1.2.0 | scripts/delegate.ts | child_process, fs, path |
| dependency-audit.ts | 1.4.1 | scripts/dependency-audit.ts | fs, path |
| deploy-handbook.ts | 1.1.2 | scripts/handbook/deploy-handbook.ts | child_process, fs, path |
| deploy-readme-patch.test.ts | 1.0.2 | scripts/tests/deploy-readme-patch.test.ts | bun:test, fs, os, path |
| design-lint.ts | 2.6.1 | scripts/design-lint.ts | fs, path |
| detect-backport.ts | 1.1.0 | scripts/detect-backport.ts | child_process, crypto, fs, path |
| dev-sync.ts | 1.67.6 | scripts/dev-sync.ts | bun, crypto, fs, path |
| dispatch-parallel.ts | 1.1.2 | scripts/dispatch-parallel.ts | N/A |
| dispatch-serial.ts | 1.2.0 | scripts/dispatch-serial.ts | fs, path, url |
| dispatch.ts | 1.2.0 | scripts/dispatch.ts | fs, path |
| evidence-backport-scan.ts | 1.4.0 | scripts/evidence-backport-scan.ts | child_process, fs, path |
| external-deps.ts | 1.3.1 | scripts/external-deps.ts | child_process, fs, path |
| extract-copycode.ts | 1.0.0 | scripts/handbook/extract-copycode.ts | fs, path |
| gen-pr-body.ts | 1.2.1 | scripts/gen-pr-body.ts | bun, fs |
| generate-ide-rules.ts | 1.0.1 | scripts/generate-ide-rules.ts | fs, path |
| generate-raci.ts | 1.2.1 | scripts/generate-raci.ts | fs, js-yaml, path |
| generate-skill-graph.ts | 2.3.2 | scripts/generate-skill-graph.ts | child_process, fs, path, url |
| generate-skill-lifecycle-records.ts | 1.5.2 | scripts/generate-skill-lifecycle-records.ts | fs, js-yaml, path, url |
| generate-version-manifest.ts | 1.16.0 | scripts/generate-version-manifest.ts | bun, child_process, fs, module, path |
| graph-delta-log.ts | 1.1.1 | scripts/graph-delta-log.ts | child_process, fs, path, url |
| handbook-doctor.ts | 1.1.0 | scripts/handbook/handbook-doctor.ts | fs, path |
| handbook-mobile-drawer.test.ts | 1.2.1 | scripts/tests/handbook-mobile-drawer.test.ts | bun:test, fs, os, path |
| handbook-sync-audit.ts | 1.0.1 | scripts/handbook/handbook-sync-audit.ts | fs, path |
| lifecycle-sync-audit.ts | 1.27.2 | scripts/lifecycle-sync-audit.ts | child_process, crypto, fs, path, process |
| lint-instructions.ts | 1.0.0 | scripts/lint-instructions.ts | fs, path |
| md-to-ooxml.ts | 1.2.0 | scripts/md-to-ooxml.ts | fs, path |
| merge-gate.ts | 1.8.1 | scripts/merge-gate.ts | child_process, fs, path |
| migrate-quality-gates.ts | 1.1.3 | scripts/migrate-quality-gates.ts | fs, js-yaml, path |
| migrate-sidebar-drawer.ts | 1.0.0 | scripts/handbook/migrate-sidebar-drawer.ts | fs, path |
| nav-utils.ts | 1.0.1 | scripts/handbook/nav-utils.ts | fs, path |
| normalize-registry-provenance.ts | 1.2.2 | scripts/normalize-registry-provenance.ts | fs, path |
| orca-dispatch.ts | 2.1.1 | scripts/orca-dispatch.ts | fs, os, path |
| qa-gate.ts | 1.3.0 | scripts/qa-gate.ts | bun, crypto |
| readme-lifecycle-audit.ts | 1.1.1 | scripts/readme-lifecycle-audit.ts | fs, path, process |
| regenerate-agents-md.ts | 1.6.0 | scripts/regenerate-agents-md.ts | fs, path |
| render-commands.ts | 1.1.0 | scripts/render-commands.ts | fs, path |
| render-pdf-deck.ts | 1.0.2 | scripts/render-pdf-deck.ts | fs, path, url |
| resolve-variants.ts | 1.0.3 | scripts/resolve-variants.ts | fs, js-yaml, path |
| retry-handler.ts | 1.1.0 | scripts/retry-handler.ts | path |
| route-audit-scan.ts | 1.0.1 | scripts/route-audit-scan.ts | fs, path |
| scaffold-handbook.ts | 1.4.0 | scripts/handbook/scaffold-handbook.ts | fs, path |
| setup-github-branch-protection.ts | 1.1.1 | scripts/setup-github-branch-protection.ts | bun, fs, os, path |
| setup.ts | 1.1.0 | scripts/setup.ts | fs |
| skill-lifecycle-audit.ts | 1.16.0 | scripts/skill-lifecycle-audit.ts | fs, path, process |
| skill-session-review.ts | 1.5.2 | scripts/skill-session-review.ts | bun, fs, path |
| spec-register.ts | 1.7.0 | scripts/spec-register.ts | fs, path |
| sync-agent-mirrors.ts | 1.4.1 | scripts/sync-agent-mirrors.ts | fs, path, url |
| sync-disclaimer.ts | 1.0.0 | scripts/sync-disclaimer.ts | crypto, fs, path |
| sync-md.ts | 1.4.1 | scripts/sync-md.ts | N/A |
| sync-skill-status.ts | 1.1.0 | scripts/sync-skill-status.ts | child_process, fs, path, process |
| sync-skills.ts | 1.12.0 | scripts/sync-skills.ts | fs, path |
| team-builder.ts | 1.5.0 | scripts/team-builder.ts | fs, path |
| test-runner.ts | 1.26.4 | scripts/test-runner.ts | fs, os, path |
| toolchain-check.ts | 2.3.1 | scripts/toolchain-check.ts | fs, path |
| translate-readme.ts | 1.0.0 | scripts/translate-readme.ts | bun, crypto, fs, path, url |
| typecheck.ts | 1.2.0 | scripts/typecheck.ts | fs, path |
| update-footers.ts | 1.1.1 | scripts/handbook/update-footers.ts | fs, path |
| validate-agents.ts | 1.4.2 | scripts/validate-agents.ts | fs, path, process |
| validate-decisions.ts | 1.5.0 | scripts/validate-decisions.ts | child_process, fs, js-yaml, path, process |
| validate-doc-folder.ts | 1.11.0 | scripts/validate-doc-folder.ts | fs, path |
| validate-docs-links.ts | 1.6.2 | scripts/validate-docs-links.ts | fs, path |
| validate-handbook.ts | 1.1.0 | scripts/handbook/validate-handbook.ts | child_process, path |
| validate-md-language.ts | 1.18.0 | scripts/validate-md-language.ts | child_process, fs, path |
| validate-model-registry.ts | 2.5.2 | scripts/validate-model-registry.ts | fs, path, url |
| validate-nav.ts | 1.0.0 | scripts/handbook/validate-nav.ts | N/A |
| validate-pm-extends.ts | 0.3.2 | scripts/validate-pm-extends.ts | child_process, fs, path |
| validate-procedures.ts | 1.1.0 | scripts/validate-procedures.ts | fs, js-yaml, path |
| validate-process.ts | 1.0.0 | scripts/validate-process.ts | fs, js-yaml, path |
| validate-raci.ts | 1.2.1 | scripts/validate-raci.ts | fs, js-yaml, path |
| validate-skills.ts | 1.5.2 | scripts/validate-skills.ts | fs, path, process |
| validate-surface-registry.ts | 1.1.3 | scripts/validate-surface-registry.ts | fs, path |
| validate-templates.ts | 1.103.0 | scripts/validate-templates.ts | child_process, crypto, fs, js-yaml, path, url |
| validate-variant-readiness.ts | 3.2.0 | scripts/validate-variant-readiness.ts | child_process, fs, path |
| verify-agent-deliverables.ts | 1.0.1 | scripts/verify-agent-deliverables.ts | fs |
| verify-memory.ts | 1.5.0 | scripts/verify-memory.ts | fs, path |
| verify-platform-lifecycle.ts | 1.6.2 | scripts/verify-platform-lifecycle.ts | fs, path |
| verify-readme-sync.ts | 1.5.0 | scripts/verify-readme-sync.ts | bun, crypto, fs, path |
| verify-scripts.ts | 1.16.0 | scripts/verify-scripts.ts | crypto, fs, path |
| verify-skill-graph.ts | 2.0.1 | scripts/verify-skill-graph.ts | fs, path, url |
| verify-skills.ts | 1.5.2 | scripts/verify-skills.ts | fs, path |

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
- **Skills in all four mirrors**: 62 / 63
- **Skills in claude+gemini only (both)**: 0 / 63 (common-template skills are parity-exempt)

---

## Drift Detection

⚠️ **Drift detected**:

- [WARNING] Skill competitive-intelligence has no triggers defined
- [WARNING] Skill cost-shock-analysis has no triggers defined
- [WARNING] Skill double-entry-reconciliation has no triggers defined
- [WARNING] Skill executive-presentation has no triggers defined
- [WARNING] Skill financial-statement-prep has no triggers defined
- [WARNING] Skill gabor-granger has no triggers defined
- [WARNING] Skill graft has no triggers defined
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
