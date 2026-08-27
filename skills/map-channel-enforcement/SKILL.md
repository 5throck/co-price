---
name: map-channel-enforcement
description: >-
  Defines and enforces the Minimum Advertised Price (MAP) policy and channel-conflict
  rules for co-price: unilateral MAP setting, consistent 3-strikes enforcement,
  channel-specific assortment, and the "never undercut your own channel" rule. Notes
  that MAP is a documented guardrail not yet a KBEAUTY_PRICING_POLICIES field (roadmap).
version: "1.0.0"
last_reviewed: "2026-08-27"
status: active
scope: co-price
owner: pricing-strategist
prerequisites: a published channel roster and promotion calendar
metadata:
  type: process
  triggers:
    - "MAP policy"
    - "channel conflict"
    - "3-strikes enforcement"
---

# MAP & Channel Enforcement Skill

## Purpose
Prevent channel conflict and gray-market leakage through a clear, consistently enforced
MAP posture and rules of engagement.

## Procedure
1. **Define MAP** — the lowest *publicly advertised* price per SKU, set **unilaterally**
   and never negotiated with retailers. In-cart/checkout discounts remain the retailer's
   discretion (distinguish advertised vs selling price to avoid RPM exposure).
2. **Enforce uniformly** — identical treatment across all sellers (selective enforcement
   is the clearest legal risk). Monitor marketplace repricing algorithms (most breaches
   are algorithmic).
3. **3-strikes protocol**
   1. First violation — written notice + 48h cure window.
   2. Second (within 90 days) — suspend MDF access 30 days.
   3. Third (within 90 days) — 30-day supply restriction; continued → terminate authorized status.
4. **Authorized waivers** (e.g., Black Friday) — written, ≥ 14 days in advance, with
   explicit start/end dates and discount depth.
5. **Assortment & own-channel** — DTC owns highest-margin/LTV SKUs; retail gets a curated
   entry assortment; never let retail undercut DTC price. Hold the rules of engagement
   (direct-account list, deal-registration) written *before* conflict.
6. **Roadmap flag** — MAP is currently a documented guardrail only; implement as a
   corridor constraint field in `KBEAUTY_PRICING_POLICIES` when the policy surface lands.

## Output
A MAP price sheet (per SKU/UPC, effective/expiry, promo exceptions) and a violation
log feeding the Deal Desk process (`pricing-governance`).

## References
- `docs/channel-pricing-promotion-policy.md` §6 (MAP & channel conflict)
- `docs/pricing-governance-rules.md` §7 (enforcement protocol)
- Owner: `pricing-strategist`; schema guardrails co-owned by `security-auditor`
