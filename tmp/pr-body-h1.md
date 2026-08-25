# feat: H-1 — Reliability & Security Hardening (CI · xlsx pin · Origin guard · route boundaries)

## Summary
First Hardening PR from the design evaluation: closes the P0/P1 reliability and
security gaps surfaced by the internal assessment + external best-practice research
(OWASP session/CSRF guidance, rate-limit production patterns).

> Stacked on #49 (merged). CI will run on this very PR as its first live exercise.

## Changes

### CI pipeline (was: none)
`.github/workflows/ci.yml` — on every PR + main push:
`bun install --frozen-lockfile` → `bunx prisma generate` → **tsc --noEmit** →
**Vitest harness** → **scripts/audit.ts** → **production build**.
setup-bun@v2 with lockfile-based dependency cache; concurrency-canceled per ref.

### Supply-chain reproducibility
`xlsx` pinned from floating `xlsx-latest.tgz` to `xlsx-0.20.3` tarball.

### CSRF defense-in-depth (OWASP)
- New `src/lib/security/origin.ts`: Origin allowlist validation derived from
  `NEXTAUTH_URL` + `ALLOWED_ORIGINS`; headerless server-to-server calls still pass,
  malformed origins rejected.
- `/api/copilot/chat` POST validates before auth work — SameSite=Lax alone does not
  cover client-side CSRF or sibling-subdomain requests.

### Rate limiter productionization
429 responses now carry `Retry-After` + `X-RateLimit-Limit/Remaining`;
a 5-minute unref'd sweep prevents unbounded in-memory map growth.

### Route boundaries
Root `error.tsx` (client reset boundary, digest surfaced) and `loading.tsx`
skeleton — a thrown error no longer blanks sibling segments.

## Verification
| Gate | Result |
|---|---|
| `bunx tsc --noEmit` | ✅ 0 errors |
| `bun run test` | ✅ 102/102 (16 files) |
| `scripts/audit.ts` | ✅ pass |
| `bun run build` | ✅ exit 0 |
| GitHub Actions | runs on this PR — first live validation |

## Next (approved plan)
H-2 test deepening (Oracle/Invariants/PBT/adversarial) → H-3 feature refactor +
PDF report.
