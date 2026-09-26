# Operations Checklist (Runbook)

Operational runbook for deploying and running the co-price platform.
Audience: administrators and operators. For end-user workflows see
[`docs/user-guide.md`](user-guide.md); for the business SOP see
[`docs/commercial-operating-manual.md`](commercial-operating-manual.md).

---

## 1. First-Time Setup

- [ ] Install Bun ≥ 1.x and Node ≥ 20.
- [ ] `bun install`
- [ ] `cp .env.sample .env` and fill in:
  - `NEXTAUTH_SECRET` (generate with `openssl rand -base64 32`)
  - `NEXTAUTH_URL` (public base URL in production)
  - `DATABASE_URL` (SQLite file for dev; managed DB for production)
- [ ] `bunx prisma migrate deploy` (or `migrate dev` for a fresh dev DB)
- [ ] Seed the initial admin: `bunx prisma db seed`
  - Creates `super@sim.net` / `price` with `mustChangePassword: true`.
- [ ] **Immediately log in and change the seeded admin password.**
- [ ] (Optional) Configure the AI copilot flat quadruple in `.env` — see `.env.sample`:
  `CO_PRICE_LLM_PROVIDER` + `CO_PRICE_LLM_API_KEY` (required); `CO_PRICE_LLM_BASE_URL` /
  `CO_PRICE_LLM_MODEL` are optional registry-default overrides. (renamed from PRICE_AI_* per ADR-0091, 2026-09-26)
  Without them the Copilot panel returns `503 Copilot is not configured`;
  everything else works.

## 2. Verification After Deploy

- [ ] `GET /api/health` returns `{"database":"connected"}`.
- [ ] `bun run test` passes (146+ Vitest tests, incl. A=L+E ledger invariants).
- [ ] `bun run build` completes without errors.
- [ ] Register a throwaway user → approve it in `/admin/users` →
  create company → create project → load the K-Beauty sample →
  run a simulation → save two snapshots → compare them →
  run **Evaluation tab** (promotion netROI + cost-shock tornado).

## 3. Daily / Weekly Operations

| Frequency | Task | Where |
|---|---|---|
| Daily | Check `/api/health` and app logs | monitoring |
| Weekly | Review pending user approvals (`PENDING` queue) | `/admin/users` |
| Weekly | Review security advisories for dependencies | `bun pm ls` / audit |
| Weekly | Back up SQLite file / DB dump (see §4) | ops |
| Monthly | Rotate AI provider keys if used | `.env` (never committed) |
| Quarterly | Re-run full test suite and rebuild image | CI |

## 4. Backup & Restore

- SQLite (default): back up `prisma/dev.db` while the app is stopped, or use
  `sqlite3 .backup` for a hot copy. **The DB contains user credentials
  (bcrypt hashes) and all simulation state — treat backups as confidential.**
- Restore: stop app → replace DB file → `bunx prisma migrate deploy` →
  restart → verify `/api/health`.

## 5. User Lifecycle (Admin)

1. User self-registers at `/register` → status `PENDING`.
2. Admin reviews at `/admin/users` (search by name/email, filter by status).
3. Approve → user can sign in; Disable/Reject → sign-in blocked.
4. Admins must change the mandatory first-login password at
   `/admin/change-password`.

Admins have structural authority only — they cannot view or decrypt
user-generated financial simulations (tenant isolation via Prisma
`company.userId` scoping in every server action).

## 6. Incident Response

- **DB disconnected** (`/api/health` fails): check `DATABASE_URL` path and
  disk space; restart app after fixing.
- **Copilot 503**: `CO_PRICE_LLM_*` env vars missing/invalid — see `.env.sample`. (renamed from PRICE_AI_* per ADR-0091, 2026-09-26)
- **Login loop / 401 on actions**: `NEXTAUTH_SECRET` changed → all sessions
  invalidated; users just sign in again.
- **Simulation throws Zod guard error (GUA-*)**: the UI keeps the last valid
  results; the offending state violates a business guardrail — fix inputs in
  the relevant tab (see `docs/biz_logic.md`).

## 7. Change Management

- All changes go through PR-only sync; run `bun run test` before pushing.
- Core sync scripts (`scripts/dev-sync.ts`, `scripts/audit.ts`) must remain
  canonical — variant-specific checks belong in `scripts/audit-variant.ts`.
- Update `CHANGELOG.md` and, for business-rule changes, `docs/biz_logic.md`
  first (Harness order: spec → tests → code → audit).

## 8. Admin Master Data & User Deletion

- `/admin/master-data` — manage platform reference data: exchange rates
  (code/rate/benchmark date) and industry defaults (`MasterConfig` key-value
  JSON, e.g. `industry.fashion.targetMultiplier`). Users consume these as
  defaults; changing them does not alter saved simulations.
- User deletion (`/admin/users` → Delete) permanently removes the user and all
  associated companies, projects, and simulation data (FK cascade). Self-delete
  and deleting the last admin are blocked.
