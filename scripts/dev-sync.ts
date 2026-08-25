/**
 * dev-sync.ts — full pipeline: memlog → sync-md → changelog → audit → commit → PR.
 * Single-language port of the former dev-sync.ps1/.sh pair.
 * Usage: bun scripts/dev-sync.ts "feat: description"
 */
import { appendFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { sh, shOut, stagedFiles, currentBranch } from './lib/repo';
import { spawnSync } from 'node:child_process';

const msg = process.argv[2] ?? 'chore: update';
const date = new Date().toISOString().slice(0, 10);

// ── 1. Daily session log ─────────────────────────────────────────────────────
if (!existsSync('memory')) sh('mkdir memory'); // mkdir -p equivalent handled by fs below
const files = stagedFiles().join(', ');
{
  const sep = existsSync(`memory/${date}.md`) ? '\n---\n\n' : '';
  const block = `${sep}## ${msg}\n- **Files**: ${files}\n- **Purpose**: \n- **Decisions**: \n- **Issues**: None\n`;
  appendFileSync(`memory/${date}.md`, block, 'utf8');
}

// ── 2. MEMORY.md index ───────────────────────────────────────────────────────
spawnSync('bun', ['scripts/sync-md.ts', date, msg], { stdio: 'inherit' });

// ── 3. CHANGELOG auto-add (only when [Unreleased] has no entries) ───────────
if (existsSync('CHANGELOG.md')) {
  const cl = readFileSync('CHANGELOG.md', 'utf8');
  const m = /## \[Unreleased\]([\s\S]*?)(?=\n## |\n### |$)/.exec(cl);
  const section = m?.[1] ?? '';
  if (!/^\s*[-*]/m.test(section) && !/^### /m.test(section)) {
    const category = msg.startsWith('feat')
      ? '### Added'
      : msg.startsWith('fix')
        ? '### Fixed'
        : msg.startsWith('revert')
          ? '### Removed'
          : '### Changed';
    writeFileSync(
      'CHANGELOG.md',
      cl.replace(/## \[Unreleased\]/, `## [Unreleased]\n\n${category}\n- **[${date}]**: ${msg}`),
      'utf8',
    );
    console.log(`📝 Auto-added changelog entry: ${msg}`);
  }
}

// ── 4. Audit gate ────────────────────────────────────────────────────────────
const audit = spawnSync('bun', ['scripts/audit.ts'], { stdio: 'inherit' });
if ((audit.status ?? 1) !== 0) process.exit(1);

// ── 5. Branch ────────────────────────────────────────────────────────────────
let branch = currentBranch();
if (branch === 'main' || branch === 'master') {
  const slug = msg
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '-')
    .replace(/-{2,}/g, '-')
    .slice(0, 40)
    .replace(/-+$/, '');
  branch = `pr/${new Date().toISOString().replace(/\D/g, '').slice(0, 14)}-${slug}`;
  sh(`git checkout -b ${branch}`);
} else {
  console.log(`ℹ️  Already on branch '${branch}' — committing here.`);
}

// ── 6. Sensitive-file guard ─────────────────────────────────────────────────
const untracked = shOut('git ls-files --others --exclude-standard');
const sensitive = untracked.split('\n').filter((f) =>
  /\.(pem|key|p12|pfx|jks|keystore)$|^\.env(\.[^sa]|$)|credentials\.json|service.?account\.json|secrets\.ya?ml/.test(f),
);
if (sensitive.length > 0) {
  console.error('❌ Potentially sensitive untracked files — refusing git add -A:');
  sensitive.forEach((f) => console.error('   ' + f));
  process.exit(1);
}

sh('git add -A', { quiet: true });
sh(`git commit -m "${msg.replace(/"/g, '\\"')}\n\nCo-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>"`, {
  quiet: true,
});
sh(`git push -u origin ${branch}`);

// ── 7. PR ────────────────────────────────────────────────────────────────────
const body = shOut(`bun scripts/gen-pr-body.ts "${msg.replace(/"/g, '\\"')}"`);
if (body) {
  const tmp = 'tmp/pr-body-auto.md';
  writeFileSync(tmp, body, 'utf8');
  const pr = spawnSync('gh', ['pr', 'create', '--title', msg, '--body-file', tmp], {
    encoding: 'utf8',
  });
  process.stdout.write(pr.stdout ?? '');
} else {
  const pr = spawnSync('gh', ['pr', 'create', '--fill'], { encoding: 'utf8' });
  process.stdout.write(pr.stdout ?? '');
}
