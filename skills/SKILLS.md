# Agent Skills Guide v4.1

This document defines the specialized skill sets used by **AIG Agents** and provides guidelines for their utilization during project execution.

---

## 🛠️ Specialized Skill List & Activation Criteria

### 1. Prisma 7 Specialized Skill (`prisma-7`)
- **Purpose**: Database schema design, migration management, and persistence layer optimization.
- **Key Applications**:
    - Modifying `schema.prisma` or writing Raw TypedSQL.
    - Reviewing DB structure changes according to the normalization roadmap.
- **Triggers**: DB, Schema, Migration, or Prisma-related tasks.

### 2. Financial Sheet Modeling Skill (`sheet-model`)
- **Purpose**: Validation of advanced financial logic (P&L, IS, BS) and scenario analysis calculations.
- **Key Applications**:
    - Cross-validating the mathematical integrity of the `simulation.ts` engine based on Excel formulas.
    - Simulating complex What-if scenarios (e.g., changes in operating profit due to exchange rate fluctuations).
- **Triggers**: Financial model, scenario analysis, P&L, Ratio computation.

### 3. Math Formula Visualization (`math-function-plotter-plotly`)
- **Purpose**: Visualizing correlations between business metrics and creating interactive graphs.
- **Key Applications**:
    - Visually reporting Break-Even Point (BEP) curves or changes in margin rates relative to sales volume.
    - Visualizing thresholds in complex cost structures.
- **Triggers**: Math function, Graphing, Visualizing f(x), BEP plot.

### 4. Advanced Excel Export Skill (`anthropic-skills:xlsx`)
- **Purpose**: Generating professional investor-grade Excel workbooks including cell styling, numeric formats (currency/%), column widths, and header highlighting.
- **Key Applications**:
    - Upgrading the current basic `aoa_to_sheet` output in the `exportToExcel()` function of `src/lib/export.ts` to a version with cell formatting, color coding, and numeric formats applied.
    - Exporting IS/BS/CFS financial statements to Excel files with column alignment, unified decimal points, and color distinctions (Blue: Input, Black: Formula).
    - Applying industry-standard color conventions (Blue: Hardcoded input, Black: Formula, Green: Links between sheets).
- **Triggers**: Excel export, xlsx styling, cell format, workbook, column width, currency format, aoa_to_sheet.

### 5. Professional PDF Export Skill (`anthropic-skills:pdf`)
- **Purpose**: Programmatic generation of high-quality PDF documents including vector text, real tables, and font embedding (replacing html2canvas screenshot methods).
- **Key Applications**:
    - Replacing the current `html2canvas` raster image method in the `exportToPDF()` function of `src/lib/export.ts` with actual PDF content (selectable text, print quality).
    - Generating financial reports (IS/BS/CFS) for submission to investors/CFOs based on reportlab or pypdf.
    - Advanced PDF processing such as merging, splitting, watermarking, and password protection.
- **Triggers**: PDF export, jsPDF, financial report PDF, investor report, print quality, pypdf.

### 6. Financial Statement Preparation Skill (`finance:financial-statements`)
- **Purpose**: Guidance on IS (Income Statement), BS (Balance Sheet), and CFS (Cash Flow Statement) structures based on GAAP/IFRS, and Period-over-Period (PoP) comparison.
- **Key Applications**:
    - Validating IS/BS/CFS calculation results of the `simulation.ts` engine according to international accounting standards (ASC 220/210/230).
    - Standardizing the item structure and display order of financial statements in `src/components/dashboard/FinancialReportTab.tsx`.
    - Calculating key metrics (Gross Margin, Operating Margin, Net Margin) including variance columns.
- **Triggers**: Income Statement, Balance Sheet, Cash Flow Statement, IS, BS, CFS, GAAP, IFRS, financial report, period comparison.

### 7. Financial Variance Analysis Skill (`finance:variance-analysis`)
- **Purpose**: Frameworks for Budget vs. Actual and Period-over-Period variance analysis, and Waterfall Bridge methodologies.
- **Key Applications**:
    - Outputting P&L changes by scenario as structured variance reports in `src/components/dashboard/IntelligenceMatrix.tsx` using Price/Volume decomposition.
    - Analyzing scenario deltas (Δ) of ROAS, Contribution Margin (CM), and Operating Profit — separating Price Effect vs. Volume Effect.
    - Visualizing variance in the form of a Waterfall Bridge (Budget → Actual).
- **Triggers**: Variance analysis, P&L delta, Budget vs Actual, scenario comparison, CM, ROAS deviation, waterfall chart, price effect, volume effect.

### 8. Code Review Skill (`engineering:code-review`)
- **Purpose**: Structured code quality reviews for security, performance, accuracy, and maintainability.
- **Key Applications**:
    - Performing **Step 5 "Quality & Security Review"** of the 8-step mandatory process.
    - **Harness Compliance Check**: Ensuring new engine logic matches `biz_logic.md` LaTeX formulas.
    - Reviewing complex engine code like `src/lib/simulation.ts` for TypeScript Strict mode compliance.
- **Triggers**: Code review, quality check, TypeScript strict, engine logic review, security audit, harness check.

### 9. Next.js Advanced Development (`engineering:nextjs-master`)
- **Purpose**: Implementation of high-performance UI/UX and server logic based on Next.js 15/16 App Router.
- **Key Applications**:
    - Implementing secure data mutations and optimistic updates (`useOptimistic`) via Server Actions.
    - Optimizing form interactions using new React 19 hooks (`useFormStatus`, `useFormState`).
    - Configuring precise RBAC (Role-Based Access Control) security using dynamic routes and middleware.
- **Triggers**: Next.js, App Router, Server Action, Middleware, UI Performance.

### 10. Financial Engine QA & Testing (`engineering:financial-qa`)
- **Purpose**: Validation of the mathematical integrity and accounting consistency of the simulation engine.
- **Key Applications**:
    - **LaTeX Harness Harvesting**: Extracting formulas from `biz_logic.md` to generate Vitest verification suites.
    - Verifying the accounting accuracy of core formulas in `simulation.ts` through **Vitest**-based unit tests.
    - Testing edge case scenarios of time-series data, such as discontinue year processing and inflation reversal.
- **Triggers**: Test, Vitest, Engine logic, Math validation, Regression, Edge case, LaTeX harness.

### 11. Context-Aware Global UX & L10N (`global:l10n-context`)
- **Purpose**: Flexible interface design in multilingual environments and optimization of regional numeric/financial formatting.
- **Key Applications**:
    - Preventing layout breakage (wrapping) due to variable text lengths during KR/EN switching and refactoring into flexible Grid/Flex structures.
    - Automating locale-specific thousand separators and decimal point handling (USD: 2 decimal places, KRW: 0, etc.).
    - Managing translation quality for buttons and menu names based on context (linked with Glossary).
- **Triggers**: I18N, L10N, Translation, Currency format, Locale, Responsive L10N.

### 12. Automated Security Audit Special Skill (`security-audit`)
- **Purpose**: Systematic detection of security vulnerabilities, secrets leakage, and access control integrity.
- **Key Applications**:
    - Performing the **Mandatory Step 7 (Pre-Sync Security Audit)**.
    - Detecting hardcoded API keys, tokens, or plaintext secrets in any part of the codebase.
    - Auditing Server Actions and API Routes for proper RBAC (auth/ownership) guards.
- **Triggers**: Security audit, Pre-sync check, Secret detection, RBAC verification, Injection audit.

---

## 🚀 Agent Collaboration Rules

1.  **Skill-First Policy**: Before proposing new financial logic or DB structures, feasibility must first be reviewed through relevant skills.
2.  **Evidence-based Reporting**: Increase reliability by presenting `Plotly` charts or `Sheet` calculation results as evidence rather than simple text descriptions.
3.  **Best Practice Compliance**: Strictly adhere to the latest library conventions, such as utilizing the Omit API suggested by the `prisma-7` skill.
4.  **Reference Link**: Record skill application results as comments in relevant documents (`src/docs`) or implementation code to manage history.
5.  **Export Quality Standard**: When performing Excel/PDF exports, always call the `anthropic-skills:xlsx` or `anthropic-skills:pdf` skills first to ensure investor/CFO level output quality.
6.  **Review Gate**: After all major implementations, use the `engineering:code-review` skill to perform a Step 5 review and record the results in `src/docs`.
7.  **Test-Driven Reliability**: When modifying mathematical formulas or core logic of the engine, accounting integrity must be proven by writing test code or running `bun run test` according to the `engineering:financial-qa` skill.

---
*Last updated: 2026-04-09*
| `accessibility-audit` | 1.1.2 | active | pm | 2026-11-27 | — | Promoted from co-design (L2-as-basis per ADR-0068 plan): automated WCAG 2.1 AA audits via axe-core |
| `agent-lifecycle-manager` | 1.4.0 | active | pm | 2026-11-06 | — | PM-led hiring/firing workflows + skill attach/detach rules |
| `api-documentation` | 1.0.2 | active | pm | 2026-07-19 | — | Promoted from co-work/co-safety duplicate copies — generic REST/GraphQL/SDK documentation generation, not domain-specific |
| `ci-triage` | 0.2.2 | active | pm | 2026-12-06 | — | CI failure triage and owner routing for scheduled health-check issues |
| `competitive-intelligence` | 1.0.1 | active | market-intelligence-analyst | 2026-10-08 | — | co-consult only |
| `copilot-onrails-audit` | 1.0.0 | active | cpa-auditor | 2026-12-09 | — | ADR-0003 verification skill — ledger trace-rate, injection fencing, failover, circuit breaker, critic-gate refusal drills |
| `cost-shock-analysis` | 1.0.0 | active | cost-asset-mgmt | 2026-08-25 | — | Added by fleet resync reconcile backfill (2026-09-22) |
| `decision-record` | 1.2.0 | active | pm | 2026-11-27 | — | Added by fleet resync reconcile backfill (2026-09-22) |
| `documentation-writing` | 1.0.3 | active | pm | 2026-07-19 | — | Promoted from co-work/co-safety duplicate copies — generic guide/manual/tutorial writing, not domain-specific |
| `double-entry-reconciliation` | 2.0.0 | active | cpa-auditor | 2026-08-25 | — | Added by fleet resync reconcile backfill (2026-09-22) |
| `evidence-ledger` | 1.2.0 | active | pm | 2026-11-27 | — | Added by fleet resync reconcile backfill (2026-09-22) |
| `excel-export` | 2.0.0 | active | core-engine-dev | 2026-08-25 | — | Added by fleet resync reconcile backfill (2026-09-22) |
| `executive-presentation` | 1.0.1 | active | ux-specialist | 2026-10-08 | — | co-consult only |
| `explain-me` | 1.0.1 | experimental | pm | 2026-08-03 | — | Single-file interactive HTML report generation. Inspired by beret21/reportme (MIT). Korean loanword data in references/loanword-refinements.json |
| `financial-statement-prep` | 2.0.0 | active | finance-strategy-lead | 2026-08-25 | — | Added by fleet resync reconcile backfill (2026-09-22) |
| `gabor-granger` | 1.0.0 | active | market-intelligence-analyst | 2026-08-25 | — | Added by fleet resync reconcile backfill (2026-09-22) |
| `gateguard` | 1.0.2 | active | pm | 2026-08-01 | — | Pre-edit fact-forcing quality gate — investigate importers, schemas, scope constraints before editing (Hook-Prompt-Skill 3-layer enforcement) |
| `graft` | 1.0.1 | deprecated | pm | 2026-12-04 | 2027-01-03 | Deprecated 2026-12-04 — superseded by Trail repo-context tooling (DEC-20261204-02); removal review 2027-01-03 |
| `handbook` | 0.8.0 | active | pm | 2026-12-14 | — | Added by fleet resync reconcile backfill (2026-09-22) |
| `handbook-sync-audit` | 1.0.5 | active | pm | 2026-08-29 | — | Added by fleet resync reconcile backfill (2026-09-22) |
| `harness-verification` | 2.1.0 | active | cpa-auditor | 2026-08-25 | — | Added by fleet resync reconcile backfill (2026-09-22) |
| `i18n-audit` | 2.1.0 | active | l10n-auditor | 2026-08-29 | — | Added by fleet resync reconcile backfill (2026-09-22) |
| `i18n-formatting` | 1.0.1 | active | i18n-specialist | 2026-08-24 | — | Added by fleet resync reconcile backfill (2026-09-22) |
| `i18n-layout` | 1.1.1 | active | i18n-specialist | 2026-11-06 | — | Added by fleet resync reconcile backfill (2026-09-22) |
| `i18n-locale-config` | 1.0.1 | active | i18n-specialist | 2026-08-24 | — | Added by fleet resync reconcile backfill (2026-09-22) |
| `insight-synthesis` | 1.0.1 | active | engagement-director | 2026-10-08 | — | co-consult only |
| `k-dart` | 2.1.3 | active | public-data-analyst | 2026-08-09 | — | Added by fleet resync reconcile backfill (2026-09-22) |
| `k-ecos` | 1.0.1 | active | public-data-analyst | 2026-09-11 | — | Added by fleet resync reconcile backfill (2026-09-22) |
| `k-kosis` | 1.0.3 | active | public-data-analyst | 2026-08-23 | — | Added by fleet resync reconcile backfill (2026-09-22) |
| `k-krx` | 1.0.4 | active | public-data-analyst | 2026-12-18 | — | Added by fleet resync reconcile backfill (2026-09-22) |
| `k-law` | 1.0.3 | active | public-data-analyst | 2026-08-09 | — | Added by fleet resync reconcile backfill (2026-09-22) |
| `k-opendata` | 1.2.3 | active | public-data-analyst | 2026-09-03 | — | Added by fleet resync reconcile backfill (2026-09-22) |
| `map-channel-enforcement` | 1.0.0 | active | pricing-strategist | 2026-08-27 | — | Added by fleet resync reconcile backfill (2026-09-22) |
| `math-function-plotter` | 2.0.0 | active | core-engine-dev | 2026-08-25 | — | Added by fleet resync reconcile backfill (2026-09-22) |
| `meeting-facilitation` | 1.6.0 | active | pm | 2026-11-21 | — | Canonical meeting skill; `meeting` is a trigger alias, not a separate skill directory |
| `pdf-export` | 1.1.0 | active | core-engine-dev | 2026-08-25 | — | co-deck only |
| `price-waterfall-analysis` | 1.0.0 | active | finance-strategy-lead | 2026-08-25 | — | Added by fleet resync reconcile backfill (2026-09-22) |
| `pricing-governance` | 1.0.0 | active | pricing-strategist | 2026-08-25 | — | Added by fleet resync reconcile backfill (2026-09-22) |
| `pricing-playbook` | 1.0.0 | active | pricing-strategist | 2026-08-25 | — | Added by fleet resync reconcile backfill (2026-09-22) |
| `prisma-7` | 2.0.0 | active | lead-architect | 2026-08-25 | — | Added by fleet resync reconcile backfill (2026-09-22) |
| `project-review` | 1.3.5 | active | pm | 2026-12-05 | — | — |
| `research-analysis` | 1.0.2 | active | pm | 2026-07-19 | — | Promoted from co-work/co-safety duplicate copies — generic research synthesis and evidence gathering, not domain-specific |
| `scenario-comparison` | 1.0.0 | active | engagement-director | 2026-08-25 | — | Added by fleet resync reconcile backfill (2026-09-22) |
| `script-lifecycle-manager` | 1.2.3 | active | pm | 2026-11-26 | — | — |
| `security-scan` | 1.3.0 | active | pm | 2026-11-04 | — | Reassigned from security-expert — not defined in templates/common/agents/ or any variant, caused orphan on every propagated variant |
| `sheet-model` | 2.0.0 | active | cpa-auditor | 2026-08-25 | — | Added by fleet resync reconcile backfill (2026-09-22) |
| `skill-lifecycle-manager` | 1.5.2 | active | pm | 2026-11-27 | — | Skill Request Workflow (agent-initiated, PM-approved) + Deprecation & Removal |
| `source-command-commit-push-pr` | 1.0.3 | active | pm | — | — | Redirects commit+push+PR requests to /sync (mirrored 2026-09-04 from .claude/skills) |
| `standup-synthesizer` | 1.1.0 | active | pm | 2026-11-06 | — | Daily standup digest synthesizer aggregating commits, issues, PRs, and blockers |
| `sync` | 1.13.2 | active | automation-engineer | 2026-12-14 | — | Full project sync pipeline — lifecycle, audit, publish, commit, push, PR. Reassigned from lifecycle-manager — same orphan cause as security-scan |
| `team-builder` | 1.2.0 | active | pm | 2026-10-26 | — | — |
| `token-usage-lint` | 1.1.0 | active | pm | 2026-09-06 | — | Promoted from co-design: token SSOT compliance lint; delegates to scripts/design-lint.ts (L0+L1) |
| `trade-promotion-roi` | 1.0.0 | active | market-intelligence-analyst | 2026-08-25 | — | Added by fleet resync reconcile backfill (2026-09-22) |
| `translate` | 1.0.3 | active | pm | 2026-08-24 | — | — |
| `ui-component-design` | 2.0.0 | active | ux-specialist | 2026-08-25 | — | Added by fleet resync reconcile backfill (2026-09-22) |
| `ui-ux-design-intelligence` | 1.0.1 | active | pm | 2026-09-06 | — | Promoted from co-design: component design, visual hierarchy, WCAG checklist; enabled by design-foundation |
| `update-bun-packages` | 1.3.1 | active | pm | 2026-09-09 | — | Owns Bun dependency updates and root/common/variant alignment via sync-template-deps.ts --apply |
| `van-westendorp-psm` | 1.0.0 | active | market-intelligence-analyst | 2026-08-25 | — | Added by fleet resync reconcile backfill (2026-09-22) |
| `zod-contract-gate` | 1.0.3 | active | contract-gate-engineer | 2026-11-12 | — | Defines Zod runtime schema validation patterns and contract safety rules |
| `design-foundation` | 1.2.0 | active | design-system-lead | 2026-12-16 | — | — |
| `service-design` | 1.1.0 | active | pm | 2026-09-27 | — | — |
| `delegate-to-hub` | 1.2.0 | active | pm | 2026-12-06 | — | — |
| `org-readiness-assessment` | 2.0.0 | active | pm | 2026-12-26 | — | — |
