# copilot-onrails-audit Skill Lifecycle

## Created

2026-12-09

## Phase History

| Date | From | To | Reason | Approver |
|------|------|----|--------|----------|
| 2026-12-09 | - | active | Created to close the ADR-0003 dangling reference — ADR-0003 Consequences, `GEMINI.md`, `CLAUDE.md`, and `agents/cpa-auditor.md` all name this verification skill. Encodes the drills already present in `src/__tests__/ai/copilot_transport.test.ts` plus the route-level critic-gate drill (`copilot_critic_gate.test.ts`). | pm |

## Acceptance Criteria

### Active Phase

- [x] Skill purpose documented in `skills/copilot-onrails-audit/SKILL.md`
- [x] Owner assigned: cpa-auditor
- [x] Type classification: quality
- [x] Trigger phrases registered in frontmatter metadata
- [x] Registered in `skills/SKILLS.md` and `docs/VERSION_MANIFEST.md`
- [x] Declared in `variant.json → skill_manifest.variant_specific`
- [x] Mirror propagated to the platform skill directories

## Dependencies

- Owner agent: cpa-auditor (security-auditor countersigns injection boundaries)
- Catalog entry: [`skills/SKILLS.md`](../../skills/SKILLS.md)
- Encoded drills: `src/__tests__/ai/copilot_transport.test.ts`, `src/__tests__/ai/copilot_critic_gate.test.ts`
