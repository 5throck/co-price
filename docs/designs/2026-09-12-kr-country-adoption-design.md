---
spec-id: 2026-09-12-kr-country-adoption-design
status: implemented
created: 2026-09-12
last_updated: 2026-09-12
---

# Design: Adopt the KR Country Profile (post-scaffold flip)

## 1. Problem

co-price was scaffolded region-neutral (`country=none`), so the fleet's Korean
jurisdiction assets were excluded: no `docs/countries/KR.md` profile, no
country-scoped `k-*` skills (KOSIS/ECOS/DART statistics and statute lookup that
pricing benchmarking work needs), and no KR env keys in `.env.sample`. The
2026-09-12 fleet inspection confirmed the posture was internally consistent but
 mismatched the engagement reality: pricing work anchored to the Republic of
Korea.

## 2. Decision

Flip to the KR country profile using the documented post-scaffold paths — no
re-scaffold:

1. **Country provenance**: `.claude/template-version.txt` `country=KR`;
   `docs/countries/ACTIVE.md` jurisdiction pointer in the scaffold format
   ("change by editing this file" is the sanctioned mechanism).
2. **Jurisdiction knowledge**: `docs/countries/KR.md` — pricing-domain
   adaptation of the fleet country-profile skeleton (KFTC/`공정거래법` pricing-
   conduct cautions: RPM, reference-price substantiation, competitor-agreement
   exposure; VAT display conventions; KOSIS/ECOS/DART mapping). `status: draft`
   until verified against primary statutes.
3. **Skill adoption**: the asset allowlist gate (upgrade-project v1.16.0) gates
   brand-new common skills on `variant.json skill_manifest.allowlist` — the six
   `k-*` skills are registered there (the documented adoption path), while the
   gate keeps blocking unregistered new skills.
4. **Env keys**: the upgrader's ENV_SAMPLE SYNC pass (v1.23.0) merges the KR
   country block into `.env.sample` country-aware; project-only keys are
   preserved by the merge.

## 3. Alternatives considered

- **Keep region-neutral, fetch KR data ad hoc**: rejected — loses the
  registry-managed skill/_env plumbing and leaves jurisdiction knowledge
  unversioned.
- **Re-scaffold with `--country KR`**: rejected — the project has engagement
  history; the flip paths above achieve the same end state.

## 4. Consequences

- `k-*` skills deploy to `skills/` and platform mirrors on the next upgrade;
  `KRX_API_KEY` / `ECOS_API_KEY` etc. are now *required* configuration for
  skills that hit those APIs (placeholders in `.env.sample`, real values live
  only in the operator's `.env`, which is gitignored).
- KR.md stays `draft`; a verification pass against primary statutes promotes it
  to `active` with `last_verified` set.

## 5. Testing

- Upgrade dry-run before apply: 6 × `k-*` NEW, unregistered new skills still
  SKIPped by the gate, 16/16 project keys preserved, Security bootstrap PASSED.
- `.env.sample` merge idempotence confirmed by a second upgrade run.
