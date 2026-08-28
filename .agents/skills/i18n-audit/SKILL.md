---
name: i18n-audit
description: >-
  Verifies 16-locale structural parity against the en.json master and glossary
  synchronization; issues an L10N Parity Certificate when fully synced.
version: "2.0.0"
last_reviewed: "2026-08-25"
status: active
scope: co-price
owner: l10n-auditor
prerequisites: locales/*.json present; docs/glossary.md maintained
metadata:
  type: quality
  triggers:
    - "audit translations"
    - "i18n parity"
    - "locale keys changed"
---

# I18N Audit & Synchronization Protocol

This skill dictates how to ensure language parity and glossary synchronization across all locales.

## Trigger
Execute this chain whenever translation keys are added, removed, or modified, or when `glossary.md` changes.

## Steps
1. **Master Key Sync**: Extract all keys from `en.json` (Master).
2. **Type Generation**: (If applicable) Regenerate the TypeScript interfaces for the translation keys.
3. **Parity Check**: Run `i18n.test.ts` via Vitest to verify all other language JSONs have the exact same key tree as `en.json`.
4. **Glossary Validation**: Parse `docs/glossary.md` and ensure every term is properly mapped and translated in `glossary.json`.

## Output
Report any missing keys or glossary drift. If fully synced, issue a "L10N Parity Certificate".
