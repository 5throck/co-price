# Design: pre-push gitleaks explicit-config backport (RT-05)

- **Status**: Accepted — implemented in this change. Verification evidence in §6.
- **Author**: patch-engineer (dispatched via PM Gateway)
- **Date**: 2026-10-31
- **Scope**: `scripts/hooks/pre-push.ts` (one hunk + one import + header bump to 1.6.1), `scripts/SCRIPTS.md` (registry row bump to 1.6.1, required by lifecycle Check A / pre-commit check 6), and `bun.lock` (transitive `fast-uri` 3.1.8 → 3.1.9). No other files.
- **Provenance**: Backport of the fleet fix tracked as upstream ticket **U-20261028-018** (template v1.7.0). This project is on template **0.22.1** (oldest in the fleet), whose template-managed `pre-push.ts` is v1.6.0 and lacks the fix.

---

## 1. Problem (context)

The fleet security scan (finding **RT-05**, Medium) found that this repo's `scripts/hooks/pre-push.ts` v1.6.0 invokes gitleaks as:

```ts
await $`gitleaks detect --redact --log-opts=${shellEscapeRevListArgs(revListArgs)}`;
```

without passing `--config`. gitleaks then uses implicit config discovery, which can miss the dot-named `.gitleaks.toml` at the repo root and silently deviate from its reviewed allowlist — so a push-time scan may run a *different* policy than the commit-time scan (`pre-commit.ts` already passes `--config` explicitly, the guard shape this backport mirrors). Newer templates ship the fix as v1.7.0 (upstream ticket U-20261028-018); co-price lags at 0.22.1 and would only receive it at the next template upgrade, leaving the window open indefinitely.

## 2. Change

Minimal hunk backport of the v1.7.0 guard (exact shape of the co-security v1.7.0 implementation, `scripts/hooks/pre-push.ts` ~L209):

```ts
const gitleaksArgs = ['detect', '--redact'];
if (existsSync('.gitleaks.toml')) gitleaksArgs.push('--config', '.gitleaks.toml');
gitleaksArgs.push('--log-opts', shellEscapeRevListArgs(revListArgs));
await $`gitleaks ${gitleaksArgs}`;
```

- `--config .gitleaks.toml` is appended **only** when the file exists at the repo root (`existsSync` guard, `import { existsSync } from "node:fs"` added), so the hook does not break in repositories without a config.
- The allowlist-validated `--log-opts` token (single `--log-opts=` value from `shellEscapeRevListArgs`) is preserved verbatim.
- The hunk is marked `// LOCAL-PATCH(upstream-request: U-20261028-018): backport of v1.7.0 explicit-config guard to the 0.22.1 tree; remove at next template upgrade` so template reconciliation can retire it when v1.7.0 arrives via upgrade.

Oppportunistic in-range dependency bump (SC-03): `bun update fast-uri` 3.1.8 → 3.1.9 clears 2 moderate + 2 low advisories (GHSA-w74x-v6f9-j3xg, GHSA-wjr9-j795-jxcr, GHSA-xhq7-xmqj-769h, GHSA-333x-w4r6-6crp). `@vitest/*` advisories are deliberately NOT touched (dev-only moderates; major-version risk not warranted).

## 3. What is intentionally NOT changed

- `@version` header bumps **1.6.0 → 1.6.1** (a local-patch version strictly below upstream v1.7.0, so template state is never misrepresented as the fleet fix) with a `LOCAL-PATCH upstream U-20261028-018` version-history entry. The companion `scripts/SCRIPTS.md` registry row bumps to 1.6.1 with the same note — the lifecycle Check A gate requires file header == registry version, and pre-commit check 6 requires SCRIPTS.md staged with any `scripts/*.ts` change. The LOCAL-PATCH marker (both in the hunk and the header) remains the reconciliation signal that the next template upgrade retires.
- The regex fallback path (gitleaks-not-installed) is untouched.
- Pre-existing `next`/`undici`/`zod`/`vite` audit findings are out of scope (reported to PM separately).

## 4. Rollback

Revert the hunk (`git revert` of this commit), or take the next template upgrade (which supersedes the file wholesale to v1.7.0 and retires the LOCAL-PATCH marker). The `fast-uri` lockfile line reverts with the same commit; no schema/data/runtime surface is touched.

## 5. Alternatives considered

- **Wait for template upgrade**: the 0.22.1 tree is the fleet's oldest; no upgrade is scheduled imminently, and the push-time policy deviation is live now.
- **Bump the file to v1.7.0 wholesale**: would drag in unrelated v1.7.0 deltas and muddy template reconciliation; the minimal hunk with an explicit marker is the auditable middle path.

## 6. Verification (executed 2026-10-31)

- Simulated push with raw SHAs (`refs/heads/main <HEAD> refs/heads/main <HEAD~3>` piped to `bun scripts/hooks/pre-push.ts`): gitleaks ran via the new args array — `3 commits scanned … no leaks found`, `✅ Secret scan passed`, pipeline proceeded to the audit stage. Parity check: the pre-bump v1.6.0 hook produces identical behavior on the same input (both pass the scan stage; the only audit failure is the pre-existing skill-graph drift of §7). Note: `shellEscapeRevListArgs`' strict validator (present identically in v1.6.0) rejects `~N`-suffixed OIDs — real git pre-push always passes raw SHAs; first simulation attempts that used suffixed OIDs were simulation artifacts, not regressions.
- `bun audit`: fast-uri advisories cleared; totals moved only by the fast-uri delta; no new findings.
- `gitleaks detect --config .gitleaks.toml --no-git`: no new findings versus the known pre-existing local-file hits.

## 7. Known pre-existing condition (not caused by this change)

The lifecycle audit (`bun scripts/audit.ts --lifecycle-only`) reports skill-graph drift (`docs/skill-graph.json` stale, extra node `agent:agent:root/pm`). The working tree carries unrelated uncommitted modifications to `agents/pm.md`/`CLAUDE.md` (stale partial template patch, pre-existing per dispatch constraints); the drift is re-checked against clean HEAD in the landing worktree.
