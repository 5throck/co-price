---
name: pricing-governance
description: >-
  Operates the discount authority matrix, price corridors (target / guidance floor /
  absolute floor), give-get rules, and the Deal Desk exception process for co-price.
  Ensures every below-standard price is approved, time-bound, and logged, and that
  guardrails (GUA-*) are enforced before any snapshot is promoted.
version: "1.0.0"
last_reviewed: "2026-08-27"
status: active
scope: co-price
owner: pricing-strategist
prerequisites: a draft TradeTerm / ConsumerPricePlan under review
metadata:
  type: process
  triggers:
    - "discount governance"
    - "authority matrix"
    - "exception log"
---

# Pricing Governance Skill

## Purpose
Turn the policy (`channel-pricing-promotion-policy.md`) and rules
(`pricing-governance-rules.md`) into day-to-day control of discounts and exceptions.

## Procedure
1. **Classify the request** against the authority matrix
   (self-serve / desk-managed / senior exception).
2. **Corridor check** — confirm price lands within target; if between target and
   guidance floor, require delegated approval; below absolute floor requires
   `finance-strategy-lead` (CFO-equivalent) sign-off.
3. **Give-get** — every exception needs a quid pro quo (volume / term / early pay /
   reference rights) and a mandatory expiry date.
4. **Discount taxonomy** — tag the concession type (promotional / volume / strategic /
   channel rebate / payment-terms / make-good / service credit) so leakage stays visible.
5. **Deal Desk process** — Deal Desk is a cross-functional **process** (no simulator
   component), owned by `engagement-director` with the log held by `cpa-auditor`.
   Exceptions are reviewed via ScenarioLibrary / WhatIfPanel and expire if not re-justified.
6. **Enforce guardrails** — before promoting a snapshot, confirm `GUA-*` (mix ±0.001,
   cost floor, stack 40% cap) are green.

## Output
An approved/denied decision with a logged exception (who / why / until when) and the
guardrail status. Stage 6 (pre-validation) user gate consumes this before promotion.

## References
- `docs/pricing-governance-rules.md` §1–§5 (matrix, corridors, give-get, taxonomy, log)
- `docs/channel-pricing-promotion-policy.md` §2 (ownership)
- Engine guardrails: `GUA-01`, `GUA-03`, `GUA-PW1`, `GUA-PW2`
