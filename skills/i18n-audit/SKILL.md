# I18N Audit & Synchronization Protocol

This skill dictates how to ensure language parity and glossary synchronization across all locales.

## Trigger
Execute this chain whenever translation keys are added, removed, or modified, or when `GLOSSARY.md` changes.

## Steps
1. **Master Key Sync**: Extract all keys from `en.json` (Master).
2. **Type Generation**: (If applicable) Regenerate the TypeScript interfaces for the translation keys.
3. **Parity Check**: Run `i18n.test.ts` via Vitest to verify all other language JSONs have the exact same key tree as `en.json`.
4. **Glossary Validation**: Parse `src/docs/GLOSSARY.md` and ensure every term is properly mapped and translated in `glossary.json`.

## Output
Report any missing keys or glossary drift. If fully synced, issue a "L10N Parity Certificate".
