# KR Profile & LLM Config Standardization — co-newbiz Model (co-price)

- **Date**: 2026-09-26
- **Status**: Approved (one-design-doc convention, ADR-0074; fleet standard per ADR-0091)

## Background & Change

Fleet standardization to the co-newbiz configuration model (ADR-0091): (1) variant.json gains `country_config` (machine-readable country adoption); (2) KR.md normalized + verified via the adopted region-profiles layer (status → active); (3) `region-profiles/` adopted (KR.yaml + _schema.yaml + _validate.ts, 12 provenance sections); (4) LLM env keys renamed `PRICE_AI_*` → `CO_PRICE_LLM_*` per the `<PROJ>_LLM_*` fleet convention (app code + tests updated together).

## Verification

`bun region-profiles/_validate.ts` green; AI env tests 5/5; zero PRICE_AI_ references; audit green.
