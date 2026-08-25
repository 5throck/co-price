/**
 * pre-commit hook — ported from .githooks/pre-commit (bash) to TypeScript.
 * Invoked via the bash shim at .githooks/pre-commit.
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { shOut } from '../lib/repo';

const git = (args: string): string => {
  try {
    return execFileSync('git', args.split(' '), { encoding: 'utf8' });
  } catch {
    return '';
  }
};

const staged = shOut('git diff --cached --name-only').split('\n').filter(Boolean);
if (staged.length === 0 || staged.every((f) => f.startsWith('memory/'))) process.exit(0);

const today = new Date().toISOString().slice(0, 10);

// ── 1-A. Auto-date "Last Updated:" in staged markdown ───────────────────────
for (const f of staged.filter((f) => f.toLowerCase().endsWith('.md'))) {
  try {
    const c = readFileSync(f, 'utf8');
    if (/Last Updated: \d{4}-\d{2}-\d{2}/.test(c)) {
      writeFileSync(f, c.replace(/Last Updated: \d{4}-\d{2}-\d{2}/g, `Last Updated: ${today}`), 'utf8');
      execFileSync('git', ['add', f]);
    }
  } catch { /* deleted file etc. */ }
}

// ── 1-B. Auto-date [Unreleased] changelog bullets lacking a date stamp ──────
if (staged.includes('CHANGELOG.md')) {
  let cl = readFileSync('CHANGELOG.md', 'utf8');
  let inUnreleased = false;
  cl = cl
    .split('\n')
    .map((line) => {
      if (/^## \[Unreleased\]/.test(line)) inUnreleased = true;
      else if (/^## \[/.test(line)) inUnreleased = false;
      if (
        inUnreleased &&
        /^(\s*-\s+)/.test(line) &&
        !/^\s*-\s+\*\*\[\d{4}-\d{2}-\d{2}\]\*\*: /.test(line)
      ) {
        return line.replace(/^(\s*-\s+)/, `$1**[${today}]**: `);
      }
      return line;
    })
    .join('\n');
  writeFileSync('CHANGELOG.md', cl, 'utf8');
  execFileSync('git', ['add', 'CHANGELOG.md']);
}

// ── 2. Block .env staging ────────────────────────────────────────────────────
if (staged.some((f) => /^\.env$|^\.env\.[^s]|\/\.env$|\/\.env\.[^s]/.test(f))) {
  console.error('\x1b[31m[FAIL]\x1b[0m Attempt to commit .env file detected.');
  console.error('       Use .env.sample instead and add real files to .gitignore.');
  process.exit(1);
}

// ── 3. Documentation audit ───────────────────────────────────────────────────
{
  const r = spawnSync('bun', ['scripts/audit.ts'], { stdio: 'inherit' });
  if ((r.status ?? 1) !== 0) process.exit(1);
}

// ── 4. Secret scan (gitleaks preferred, regex fallback) ──────────────────────
console.log('\n=== Secret scan ===');
const hasGitleaks = spawnSync('gitleaks', ['version'], { stdio: 'ignore' }).status === 0;
if (hasGitleaks) {
  const args = ['protect', '--staged', '--no-banner', '--log-level', 'error'];
  if (exists('.gitleaks.toml')) args.push('--config', '.gitleaks.toml');
  const r = spawnSync('gitleaks', args, { stdio: 'inherit' });
  if ((r.status ?? 1) !== 0) {
    console.error('\x1b[31m[FAIL]\x1b[0m gitleaks detected potential secrets — commit blocked.');
    process.exit(1);
  }
  console.log('\x1b[32m[PASS]\x1b[0m gitleaks: no secrets detected');
} else {
  const diff = shOut('git diff --cached -U0');
  const added = diff.split('\n').filter((l) => l.startsWith('+') && !l.startsWith('+++'));
  const patterns: [string, RegExp][] = [
    ['Private key header', /-----BEGIN (RSA |EC |DSA |OPENSSH )?PRIVATE KEY/],
    ['AWS Access Key ID', /AKIA[0-9A-Z]{16}/],
    ['GitHub PAT (classic)', /ghp_[0-9a-zA-Z]{36}/],
    ['OpenAI API key', /sk-[0-9a-zA-Z]{48}/],
    ['Anthropic API key', /sk-ant-[0-9a-zA-Z_-]{90,}/],
    [
      'Generic secret assignment',
      /(password|passwd|secret|api_key|apikey|access_token|auth_token)\s*=\s*['"][^'"]{8,}['"]/,
    ],
  ];
  let found = 0;
  for (const line of added) {
    for (const [label, rx] of patterns) {
      if (rx.test(line)) {
        console.error(`\x1b[31m[FAIL]\x1b[0m Possible secret — ${label}`);
        found++;
      }
    }
  }
  if (found > 0) process.exit(1);
  console.log('\x1b[32m[PASS]\x1b[0m fallback secret scan: clean');
}

function exists(p: string): boolean {
  try {
    readFileSync(p);
    return true;
  } catch {
    return false;
  }
}
