# Design: co-price Design-Token Adoption (T-20261028-011)

- **Status**: Proposed — ends at the project-owner approval gate. No implementation is authorized by this document.
- **Ticket**: `tickets/governance/T-20261028-011` (backlog, not_before 2026-10-29)
- **Author**: Architect (dispatched via PM Gateway)
- **Date**: 2026-10-29
- **Scope**: Projects/co-price only. No workspace-root or template files change.

---

## 1. Conclusion (read this first)

co-price should adopt a **project-local token CSS file plus a Tailwind v4 `@theme inline` bridge**, not the co-design `tokens.json` + `compile-tokens` machinery. The project already has a de-facto semantic token layer in `src/app/globals.css` (`--background`, `--surface`, `--primary`, `--radius-*`, dark-only) and a written design system in `docs/design.md` ("AIG Onyx 2.0"). What it lacks is (a) a type-size ramp, (b) a neutral ramp covering the ~10 near-identical onyx hexes, (c) any way for Tailwind utilities to consume the tokens, and (d) an honest `designLint` configuration.

The migration is dominated by one mechanical, low-risk win: **482 of the 752 raw px literals are Tailwind font-size arbitrary values (`text-[10px]` x223, `text-[9px]` x146, `text-[11px]` x70, `text-[8px] x43`)**. They are font sizes, not spacing (correcting the ticket's framing). Spacing arbitrary values are effectively absent (`p-[Npx]`/`gap-[Npx]`/`m-[Npx]`: 0 hits) — spacing already rides the Tailwind default scale. Four PRs, each ending design-lint green with a smaller allowlist, take the allowlist from 158 entries to a documented residue (default target: ≤ 30).

**Recommendation in one line**: instantiate the 3-layer token scaffold as `src/app/tokens.css`, bridge it into Tailwind v4 with `@theme inline`, fix the stale `designLint.scanRoots` to `["src"]` and declare `tokenSources`, then migrate in four value-preserving stages — type sizes, colors/surfaces, radii/shadows/layout — shrinking the allowlist at each stage with the gate as the enforcer.

---

## 2. Problem statement (measured 2026-10-29, this investigation)

### 2.1 Where the literals live (KNOWN, this repo, grepped today)

Broad text grep over `src/` (hex, `rgb/rgba/hsl/hsla(...)`, `[0-9]px`), extensions `.css/.tsx/.ts`:

| Measure | Value |
|---|---|
| Raw literal matches | **951** (823 in `.tsx`, 128 in the two `.css` files; 0 in `.ts`) |
| Distinct values | **177** (124 distinct colors, 53 distinct px values) |
| Lint-visible findings (ticket's detector-based figure) | 840 — the ~110 delta is the detector's `\b`/lookbehind blind spot for underscore-joined Tailwind arbitrary values (see §2.4) |
| px matches | 752, of which `1px` x21 and `0px` x0 are lint-tolerated |
| Color matches | 208 (of which 17 are `hsl(a)(var(--*-h), ...)` token-derived mixes) |
| `shadow-[...]` arbitrary classes | 39 |
| `rounded-[2rem|2.5rem|3rem|32px|...]` | 33 |
| Layout dims (`w-[600px]`, `h-[600px]`, `h-[46px]`, 1920/1840px containers, ...) | ~39 |
| Arbitrary spacing (`p-[Npx]` etc.) | **0** |

Dominant px values are font sizes in Tailwind arbitrary values: `text-[10px]` x223, `text-[9px]` x146, `text-[11px]` x70, `text-[8px]` x43 = **482 (64% of px debt)**.

Files with the most literal-bearing lines (`grep -c`, lines not matches): `src/components/dashboard/SalesPlanTab.tsx` 72, `src/app/globals.css` 59, `src/components/dashboard/IntelligenceMatrix.tsx` 45, `src/components/dashboard/ProductionCostTab.tsx` 43, `src/components/dashboard/LaborTab.tsx` 36, `src/components/dashboard/ExpensesTab.tsx` 26, `src/components/dashboard/FinancialReportTab.tsx` 25, `src/app/page.module.css` 24. The dashboard tab family (`src/components/dashboard/`) is the bulk of the surface.

Color debt clusters into three honest groups:

1. **Onyx near-duplicates** — `#0a0a0b` x10, `#050506`, `#0a0a0c`, `#0a0a0e`, `#0d0d0f`, `#0e0e12`, `#0f0f12`, `#1a1a1c`, `#1a1a1a`, `#080809`: at least ten near-black hexes that differ by 1–5 channel points. These are ramp positions wearing ten disguises. `bg-[#0a0a0b]` alone appears 9 times as page shells.
2. **Accent/status literals** — `#3b82f6` and the `rgba(59,130,246,α)` family (~15), `#10b981`, `#f59e0b`, `#ef4444`/`#f43f5e`, `#a855f7`/`#8b5cf6`: these duplicate the existing `--primary/--success/--warning/--danger` semantic variables in `globals.css` as raw literals.
3. **Runtime-dynamic inline styles** — e.g. `LaborTab.tsx` `style={{ borderLeftColor: isSales ? '#3b82f6' : isMfg ? '#f59e0b' : '#a855f7' }}`: conditional raw hex inside JS.

### 2.2 What already exists (KNOWN)

- `src/app/globals.css` `:root` defines an HSL semantic token layer, dark-only (`color-scheme: dark`): `--background/-surface/-surface-2` (h/s/l triplets), `--border`, `--text`, `--text-muted`, `--primary/--success/--warning/--danger` (h/s/l each), `--primary-dark`, and `--radius-{lg:12px, xl:16px, 2xl:20px, 3xl:24px, full}`. There is no type-size ramp and no neutral ramp.
- `docs/design.md` ("UI/UX Design System v6.0, AIG Onyx 2.0") is the design-decision SSOT: 1920px desktop baseline, JetBrains Mono + `tabular-nums` for figures, "Data Label: 10px / 900 / UPPERCASE / 0.2em" as a named typography role.
- `docs/design-tokens.template.css` (the fleet token scaffold) is present in `docs/` but **uninstantiated** — 47 `<value>` placeholders remain.
- Tailwind v4 is in use (`@import "tailwindcss"`, no `tailwind.config`, **no `@theme` block**).
- No `docs/design/` registries → design-lint `components`/`patterns`/`icons` sub-checks SKIP.
- The 158-entry allowlist in `docs/workspace-schema.json` `designLint.allowlist` (committed 2026-10-28 with `allowlist_reason`) makes the gate PASS today. Running `bun scripts/design-lint.ts --json` at the project root confirms: `token-usage` PASS (only 20 tolerated `1px` info findings), all other armed checks PASS/SKIP.

### 2.3 Configuration truth-up needed (KNOWN)

- `designLint.scanRoots` is `["templates/co-design/playground/src"]` — the common-template copy. That path does not exist in co-price, so the audit gate (audit.ts `checkDesignLint`) runs on the **conventional fallback** (`src/`, per U-20261026-006) and annotates the run. The lint sub-checks scan conventional `src` too. The gate works, but the configuration lies about it.
- design-lint discovers "token source" files only from the `app/` tree (absent here — UI is `src/app`) plus a shallow `/token/i` scan of project root and `docs/`. Today the only discovered token source is the placeholder scaffold `docs/design-tokens.template.css`. A token file under `src/` will not be auto-discovered; `designLint.tokenSources` exists (parsed since T-20261022-045/046) exactly for this.
- Upgrade behavior: `scripts/lib/upgrade-policy.ts` `mergeSettingsData` preserves project-only schema keys, so the 158-entry allowlist is durable project-evolved content — it shrinks only when this project deliberately shrinks it. Token adoption reduces schema divergence from the delivered template at the same time.

### 2.4 Known lint blind spot (KNOWN — state it, don't work around silently)

The color-function pattern is `\b(?:rgba?|hsla?)\(` and the px pattern uses a `(?<![\w-])` lookbehind. Inside Tailwind arbitrary values joined by underscores (`shadow-[0_0_20px_rgba(59,130,246,0.2)]`), `_rgba(` has no word boundary before it and `20px` is preceded by `_` — **those matches are invisible to the lint**. That is most of the ~110 gap between the text grep (951) and the ticket's 840. Consequence: gate-green is necessary but not sufficient; the migration tokenizes the shadow classes anyway (§5, Stage 3), and the residue policy in §5 Stage 4 covers what remains invisible.

### 2.5 Suspected latent defect (INFERRED — verify in Stage 1)

Components use `bg-primary/20`, `text-primary`, `border-primary/50` (e.g. `BEPAnalysisTab.tsx`). With no `@theme` block and no v3 config, Tailwind v4 has no `--color-primary` namespace entry, so those utilities likely generate no CSS (silent no-op). The Stage 1 bridge fixes this as a side effect; the verification step must confirm the utilities appear in the built CSS and the affected screens render as intended. Marked INFERRED: not runtime-verified in this investigation.

---

## 3. Goals / Non-goals

**Goals**

1. G1 — A single token source of truth for color, type size, radius (and glow shadows) that `docs/design.md` describes and `src/` consumes; value-preserving (no intended visual change except the §5 Stage-2 near-duplicate collapse, which needs owner sign-off).
2. G2 — Allowlist shrink in stages, enforced by the gate: 158 → residue ≤ 30 documented entries (default target; owner may set 0 with inline `design-token-exempt` comments instead).
3. G3 — Gate configuration tells the truth: `scanRoots: ["src"]`, `tokenSources: ["src/app/tokens.css"]`, no reliance on the conventional fallback.
4. G4 — `design-lint` green and `audit.ts` design-lint gate green at the end of every stage (no stage lands red).
5. G5 — Tailwind utilities (`bg-primary`, `text-label`, `rounded-card`, `shadow-glow-primary`) actually generate CSS — resolving §2.5.

**Non-goals**

- No visual redesign; no light/high-contrast theme (dark-only, see OQ-1); no motion-token work.
- No `tokens.json` + `compile-tokens` adoption (§4.3 records revisit triggers).
- No `docs/design/` component/pattern/icon registries in this effort (separate concern; co-newbiz precedent shows the value, but it is its own commission).
- No upstream change to design-lint's detector regex (workspace-root concern; candidate upstream ticket, §10).
- No changes to `src/generated/` (prisma artifacts — lint-excluded by policy and not UI).

---

## 4. Token model proposal

### 4.1 Options considered

| Option | Pro | Con | Decision |
|---|---|---|---|
| A. Full co-design model: project `tokens.json` + `compile-tokens` → generated `tokens.css`/`tokens.ts`, theme presets | Fleet-canonical (templates/co-design); typed TS constants; themes compiles to `[data-theme]`; compiler enforces theme invariance | Theme presets unused (single dark theme); TS constants have no consumer today; adds a generated-artifact regen step to a Next.js app that has none; 3-layer JSON indirection for ~40 semantic tokens the CSS already declares | Not chosen |
| B. Instantiated token CSS: `src/app/tokens.css` (3-layer scaffold from `docs/design-tokens.template.css`) + Tailwind v4 `@theme inline` bridge | Extends existing practice (globals.css custom properties) instead of replacing it; zero build machinery; same `--color-*`/`--text-*`/`--radius-*` conventions; lint discovers it via explicit `tokenSources`; co-newbiz precedent of scaffold-as-token-source generalized | No TS types, no compile-time theme-invariance check (moot: no themes); hand-maintained | **Chosen** |

### 4.2 The model (normative for implementation)

1. **`src/app/tokens.css`**, imported before `globals.css`, structured per the scaffold's 3 layers:
   - *Primitive*: `--color-onyx-{0..950}` (the collapsed neutral ramp), `--color-primary-{300,500,700}` etc., `--text-*` size ramp, `--radius-*`, `--shadow-glow-*`.
   - *Semantic*: `--background`, `--surface`, `--surface-2`, `--border`, `--text`, `--text-muted`, and **status bg/fg/border triplets** (`--success-bg/-fg/-border`, `--warning-*`, `--danger-*`, `--info-*`) per the triplet convention — co-price's dashboard status badges need all three roles, and design-lint v2.4.0's `token-role-misuse` check (fill/border as text = violation) is armed for it.
   - *Component*: only if a repeated composite emerges (e.g. `--panel-width`); do not pre-create.
2. **`globals.css` keeps consuming the same variable names**; its current `:root` declarations move into `tokens.css` (delete-and-reference, values unchanged). The existing `hsl(var(--primary-h)...)` triplet mechanics may stay — they are a legitimate primitive encoding — but the raw hex literals around them join the ramp.
3. **Tailwind v4 bridge** in `globals.css`: `@theme inline { --color-primary: var(--primary); --color-background: var(--background); --text-label: ...; --radius-card: ...; --shadow-glow-primary: ...; }` so utilities (`bg-primary/20`, `text-label`, `rounded-card`, `shadow-glow-primary`) generate CSS that references the runtime variables. The `inline` keyword is required for `var()`-referencing entries — verify generated CSS at Stage 1 (G5).
4. **Registration**: `docs/workspace-schema.json` `designLint` gains `tokenSources: ["src/app/tokens.css"]` and `scanRoots` becomes `["src"]` (G3). Do this in the first PR so every later stage is measured against honest config.
5. **`docs/design.md` remains the design-decision SSOT**; add a short "Token SSOT" subsection pointing at `src/app/tokens.css` (naming: token names follow `docs/design.md` role vocabulary — e.g. the 10px "Data Label" role becomes `--text-label`).

### 4.3 Why not tokens.json — revisit triggers

Adopt the co-design `tokens.json` + `compile-tokens` flow when any of these becomes true: (a) co-price declares a second theme (theme presets + invariance checks start earning their keep); (b) TypeScript code needs typed token constants; (c) tokens must be shared across projects. Until then the compiler is a second SSOT with no second consumer. This is a recorded decision, not an omission.

---

## 5. Migration plan

Value-preserving first: every mapping table maps raw → existing-or-new token **at the dominant current value**; the only intended pixel changes are the Stage-2 near-duplicate collapses (OQ-2). Stages are PR-sized and independently revertible. Each stage ends with `bun scripts/design-lint.ts --json` green and an allowlist delta.

**Stage 0 — Foundation (no UI change).**
Create `src/app/tokens.css` (3 layers; current `globals.css` `:root` values move in verbatim; add the neutral ramp and the type ramp; leave unused ramp steps in place — they are the vocabulary, not debt). Add the `@theme inline` bridge. Set `scanRoots: ["src"]`, `tokenSources: ["src/app/tokens.css"]`. Verify: build succeeds; `bg-primary` etc. appear in built CSS (§2.5 check); design-lint green; allowlist unchanged. Update `docs/design.md` token SSOT pointer.

**Stage 1 — Type scale (the 482).**
Mechanical codemod over `.tsx`: `text-[8px]→text-micro`, `text-[9px]→text-caption`, `text-[10px]→text-label` (the `docs/design.md` Data-Label role), `text-[11px]→text-small`. Exact names are the implementer's call within the design.md vocabulary (OQ-3); the mapping must be 1:1 by px value — no optical resizing. Files: dashboard tabs, admin, onboarding, copilot panel, `globals.css` data-label rule. Allowlist delta: remove `8px 9px 10px 11px 12px 13px 14px 15px` and friends as their last occurrences disappear. Visual spot-check per ADR-0070 on the dashboard family (§6).

**Stage 2 — Color/surface consolidation.**
(a) Page shells `bg-[#0a0a0b]` → `bg-background`; panels → `bg-surface`/`bg-surface-2`. (b) Collapse the onyx near-duplicates (§2.1 group 1) into the ramp — **this is the one intended visual change; get OQ-2 sign-off first**; default: canonical steps `#0a0a0b` (background) and `#1a1a1c` (raised), others fold to nearest step. (c) Accent/status literals → `bg-primary`, `border-primary`, `text-danger-fg`, status triplets; the `rgba(59,130,246,α)` overlays map to `/opacity` utilities or token-derived `hsla(var(--primary-h) ...)` already in use. (d) Runtime-dynamic inline styles (`LaborTab` `borderLeftColor`) → conditional classes with status-border utilities (no color-only encoding change: the accompanying icons/labels stay). Print-pipeline and scrollbar literals are documented exemptions, not tokens. Allowlist delta: remove the ~51 color entries as they exhaust.

**Stage 3 — Radii, shadows, layout dims.**
`rounded-[2rem|2.5rem|3rem|32px]` → `rounded-card/-panel` on `--radius-*`. `shadow-[0_0_Npx_rgba(...)]` (39, mostly lint-invisible per §2.4) → `shadow-glow-primary` etc. on `--shadow-glow-*` (box-shadow values belong in tokens; the glow parameterization collapses to 2–3 presets). Layout dims: semantic ones (`h-[46px]` inputs, panel heights/widths) → size tokens; **data-driven/dimensional literals stay raw with an inline `design-token-exempt: <reason>` comment** (chart geometry, the 1920px/1840px container constants that mirror `docs/design.md` layout architecture may instead become `--container-*` tokens). Allowlist delta: px entries 100–9999px leave as they exhaust.

**Stage 4 — Allowlist residue.**
Final sweep: every remaining allowlist entry must correspond to a live literal class with a reason; entries with no live occurrences are deleted (machine-checkable: re-run the lint with the entry removed — a clean pass proves it unused). Rewrite `allowlist_reason` to describe the residue classes (print pipeline, browser chrome, chart-internal values). Default target ≤ 30 entries; 0-with-inline-exemptions is the stricter alternative (OQ-4).

---

## 6. Validation

- **Gate**: `bun scripts/design-lint.ts --json` per PR; `token-usage` must be PASS (fail-count monotonically decreasing across stages); audit.ts design-lint gate green at every stage (G4). The allowlist-delta claim per stage is verified by the Stage-4 removal test (remove entry → still passes).
- **Visual spot-check protocol (ADR-0070 — applies: co-price is user-facing web UI)**: per stage that touches rendering, attach to the PR: rendered screenshots at **two breakpoints** (1920 desktop baseline per `docs/design.md` + 1280 sanity; the dashboard is desktop-first — declare 1280 as the second baseline rather than pretending mobile parity), and **one key interaction** (dashboard tab switch across the tab family; login/onboarding flow in Stage 2).
- **Accessibility (ADR-0065 — applies: user-facing feature work; WCAG 2.1 AA)**. Verification method: (1) value-preserving mapping means contrast ratios are unchanged *by construction*; the Stage-2 near-dup collapse is background-to-background (no fg/bg pair changes) but any collapsed value that participates in a text/background pair gets an explicit ratio re-check (≥ 4.5:1 — the 8/9/10px micro-labels are small text); (2) axe-core run via the `accessibility-audit` skill on the main dashboard and login after Stage 2; (3) confirm no status encoding becomes color-only in the Stage-2(d) refactor. Keyboard/screen-reader/motion surfaces are untouched by token substitution; the §2.5 utility fix, if it changes rendered states, is covered by the same axe run.

---

## 7. Sequencing (PR split)

| PR | Content | Gate condition to land |
|---|---|---|
| PR-1 | Stage 0: tokens.css + `@theme inline` bridge + schema truth-up (`scanRoots`/`tokenSources`) + design.md pointer | build green; lint green; allowlist count unchanged (158) |
| PR-2 | Stage 1: type-scale codemod + allowlist delta 1 | lint green; ADR-0070 evidence (dashboard) |
| PR-3 | Stage 2: color/surface + onyx collapse (post OQ-2) + allowlist delta 2 + axe run | lint green; ADR-0070 evidence; a11y results attached |
| PR-4 | Stage 3 + Stage 4: radii/shadows/dims + final allowlist residue + CHANGELOG | lint green; residue ≤ target; ADR-0070 evidence |

PR-2 and PR-3 are mechanical and parallelizable after PR-1; PR-4 depends on both. In-flight feature branches that add raw literals will start failing the gate as their values leave the allowlist — that is the designed enforcement, and the failure message already names the remedy; coordinate landing order rather than re-adding entries.

---

## 8. Risks

| Risk | Likelihood | Mitigation |
|---|---|---|
| `@theme inline` misconfigured → utilities silently absent (same failure mode as §2.5) | Medium | Stage-0 verification asserts the class exists in built CSS + ADR-0070 preview; never trust the class string alone |
| Codemod over template-string conditionals mangles classNames | Medium | 1:1 px mapping only; per-file review; the tab family gets full visual diff |
| Onyx collapse shifts pixels unintentionally | Medium | OQ-2 sign-off on collapsed values before PR-3; fg/bg pair contrast re-check |
| Allowlist removal breaks a branch that still uses an entry | Low | Stages shrink only entries whose last occurrence is gone in the same PR; Stage-4 removal test |
| Lint blind spot (§2.4) masks residual arbitrary values | Certain (known) | Tokenize shadows/dims anyway; residue policy covers the rest; upstream detector fix proposed separately (§10) |
| Scope creep into registries/redesign | Medium | §3 non-goals; new asks go to new tickets |

---

## 9. Out of scope

- Component/pattern/icon registries (`docs/design/*.registry.yaml`) — separate commission, co-newbiz-style.
- `tokens.json` + `compile-tokens` (§4.3 triggers).
- Any change to `src/generated/`, API routes, engines, or non-UI packages.
- Upstream design-lint detector change; new workspace policy.
- Visual redesign, theming, motion, iconography decisions.

---

## 10. Accessibility statement

ADR-0065 **applies** (user-facing feature development). Target: WCAG 2.1 AA. Affected areas: contrast (type-scale and color mappings), none for keyboard/screen-reader/motion (pure value substitution). Verification: construction-preserving contrast argument + explicit re-check of every pair touched by the Stage-2 collapse (≥ 4.5:1 for the 8–11px label roles) + axe-core (`accessibility-audit` skill) on dashboard and login after Stage 2, results attached to PR-3. Non-color status encoding is asserted unchanged in Stage 2(d).

## Scope & platform impact

Project-local (L2) design only: files under `Projects/co-price/**` (`src/app/tokens.css`, `src/app/globals.css`, `.tsx` UI sources, `docs/workspace-schema.json` `designLint` block, `docs/design.md`). No workspace-root scripts, no `templates/**`, no platform config changes — Claude Code / Antigravity / templates/common: **None** (justification: this is an in-project adoption of already-delivered tooling and already-delivered scaffold conventions).

---

## 11. Open questions for the project owner (defaults stated; silence = default)

- **OQ-1 — Themes**: co-price stays dark-only for the foreseeable future? *Default: yes* (theme presets stay out; §4.3 triggers recorded).
- **OQ-2 — Onyx collapse values**: fold `#0a0a0c/#0d0d0f/#0e0e12/#0f0f12/#080809` into `#0a0a0b` (background) and `#1a1a1c` (raised), keeping the canonical two-step ramp? *Default: yes* — imperceptible shift, needs explicit OK because it is the only intended pixel change.
- **OQ-3 — Type-token names**: `micro(8)/caption(9)/label(10)/small(11)`, with `label` matching the `docs/design.md` "Data Label" role? *Default: yes*; implementer may rename within the role vocabulary.
- **OQ-4 — Residue target**: allowlist ≤ 30 documented entries vs. 0 entries + inline `design-token-exempt` comments for everything residual? *Default: ≤ 30 documented entries* (schema-visible, reviewable in diffs).

## Approval gate

**This design ends here.** Implementation (Stage 0 onward) starts only after the project owner answers OQ-1..4 (or accepts the defaults) and the PM dispatches the executor. Per the Universal Design Gate (ADR-0074), register this document via `bun scripts/spec-register.ts --file docs/designs/2026-10-29-token-adoption-design.md --source manual --status <status>` at approval time.
