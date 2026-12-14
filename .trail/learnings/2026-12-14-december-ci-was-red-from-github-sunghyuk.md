---
title: "December CI was red from GitHub billing, not code — and main had no required checks"
author: SungHyuk
date: 2026-12-14
branch: main
id: l-6b03dd60
scope: repo
status: active
src: agent
touches:
  - ".github/workflows/ci.yml"
  - ".github/workflows/auto-merge.yml"
  - scripts/setup-github-branch-protection.ts
---

## Decided
- The December CI outage was an account-level GitHub Actions billing block, not a code or test failure. Making the repo public lifted it: a fresh `workflow_dispatch` CI run and re-runs of previously failed runs all came back green.
- Registered six required status checks on `main` with `bun scripts/setup-github-branch-protection.ts --repo 5throck/co-price --check "<job name>"`. This is what makes the auto-merge workflow true to its own comment, which assumed branch protection was already gating merges.

## Tried and ruled out
- Reading billing state from the API to confirm the block: `gh api user/settings/billing/actions` returns 404 because the gh token carries only gist/read:org/repo/workflow scopes. Diagnosed from run data instead.
- Reading failed-job logs: none exist for this failure mode. A billing-blocked job has zero executed steps and dies in 2-7s, so `gh run view --log-failed` has nothing to show. The signature is `steps: []` on every failing job plus the "job was not started because recent account payments have failed" annotation; that annotation is the whole diagnosis.
- Requiring every CI job: the `Unit Tests (os)` job is conditional (its job-level `if` reads the declared OS test legs), so requiring it would leave PRs waiting forever. Left out of the required list on purpose.
- Re-running failed `Delete Merged Branches` runs whose head branch is already deleted: pointless once `delete_branch_on_merge=true` handles the common case.

## Watch out
- Required check contexts are the job `name:` values in `.github/workflows/ci.yml`, not the job ids (`audit`, `unit-tests`, ...). Renaming a job's `name:` makes every PR wait forever, because the old context can never be satisfied. Update the protection list in the same change that renames a CI job.
- A repo with no required status checks merges red PRs; that is how a CI outage turns into months of unverified merges instead of a blocked queue. `auto-merge.yml` does not change this — it arms native auto-merge, and native auto-merge waits only for checks that protection requires, so with an empty required list it merges immediately.
- Repo-level `delete_branch_on_merge` and a dedicated sweep workflow overlap; the sweep exists for the cases the setting does not cover, so keep the setting on rather than relying on the sweep.

In the code:
- `scripts/setup-github-branch-protection.ts` PUTs `{required_status_checks: {strict: false, checks: [{context}]}, enforce_admins: false, required_pull_request_reviews: null, restrictions: null}` and PATCHes `delete_branch_on_merge=true, allow_auto_merge=true`.
- Required contexts: Documentation Audit, Dependency Audit, Secret Scan, Unit Tests, App Build, Migration Drift Gate. Not required: `Unit Tests (os)`.
- Verify with `gh api repos/<owner>/<repo>/branches/main/protection --jq '.required_status_checks.contexts'`.
- Diagnose a suspect run with `gh api repos/<owner>/<repo>/actions/runs/<id>/jobs --jq '[.jobs[]|{name, steps:(.steps|length), started_at, completed_at}]'`.
