/**
 * audit.ts — workspace standards check (single-language port of the former
 * audit.sh / audit.ps1 pair). Exit 0 = pass.
 *
 * Removed in this port: sh/ps1 "script parity" checks (the pair no longer exists).
 * Added: docs/<variant>.context.md presence check (workspace convention).
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fail, pass, warn } from './lib/repo';

let errors = 0;
const ok = (m: string) => pass(m);
const bad = (m: string) => {
  fail(m);
  errors++;
};

console.log('=== audit.ts — workspace standards check ===');

// 1. CHANGELOG.md
if (existsSync('CHANGELOG.md')) ok('CHANGELOG.md exists');
else bad('CHANGELOG.md missing');

// 2. CONSTITUTION accessible at project root (standalone variant)
if (existsSync('CONSTITUTION.md')) ok('CONSTITUTION.md accessible');
else bad('CONSTITUTION.md not found');

if (existsSync('CHANGELOG.md')) {
  const cl = readFileSync('CHANGELOG.md', 'utf8');
  if (cl.includes('[Unreleased]')) ok('CHANGELOG.md has [Unreleased]');
  else bad("CHANGELOG.md missing '[Unreleased]'");
}

// 3. docs/context.md + variant context pair
if (existsSync('docs/context.md')) {
  const ctx = readFileSync('docs/context.md', 'utf8');
  if (/^## Coding Guidelines/m.test(ctx)) ok('docs/context.md has ## Coding Guidelines');
  else bad("docs/context.md missing '## Coding Guidelines'");
} else {
  bad('docs/context.md missing');
}
if (existsSync('docs/co-price.context.md')) ok('docs/co-price.context.md present (variant layer)');
else bad('docs/co-price.context.md missing (variant context pair required)');

// 4. Agents
if (existsSync('AGENTS.md')) ok('AGENTS.md exists');
else bad('AGENTS.md missing');
const agentFiles = existsSync('agents') ? readdirSync('agents').filter((f) => f.endsWith('.md')) : [];
if (agentFiles.length > 0) ok(`agents/ has ${agentFiles.length} agent files`);
else bad('agents/ is empty or missing');

// 5. Env sample
if (existsSync('.env.sample')) ok('.env.sample exists');
else warn('.env.sample not found — add one if this project uses environment variables');

console.log(errors === 0 ? '\n✅ All checks passed.' : `\n❌ ${errors} check(s) failed.`);
process.exit(errors === 0 ? 0 : 1);
