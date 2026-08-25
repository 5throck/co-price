/**
 * commit-msg hook — auto-log a memory session entry for every direct commit.
 * Receives the commit message file path as argv[2].
 */
import { appendFileSync, existsSync, mkdirSync } from 'node:fs';
import { readFileSync } from 'node:fs';
import { shOut, today } from '../lib/repo';

const file = process.argv[2];
if (!file) process.exit(0);

const raw = readFileSync(file, 'utf8');
const lines = raw.split('\n');
const first = (lines[0] ?? '').trimEnd();
const body = lines
  .slice(1)
  .join('\n')
  .replace(/^[\s\S]*?\n\s*\n/, '') // skip to after first blank line
  .split('\n')
  .filter((l) => !l.startsWith('#'))
  .map((l) => l.trim())
  .filter(Boolean)
  .slice(0, 5);

if (!first || /^(Merge|WIP|fixup!|squash!)/.test(first)) process.exit(0);

const staged = shOut('git diff --cached --name-only').split('\n').filter(Boolean);
const files = staged.filter((f) => !f.startsWith('memory/'));

const decisions = body.filter((l) => /decided:|choice:|selected:|chose:|why:|because/i.test(l)).slice(0, 2);

const date = today();
if (!existsSync('memory')) mkdirSync('memory', { recursive: true });

const entry = `

## ${first}

**Summary**: ${body[0] ?? '(see commit message)'}

**Files Changed** (${files.length} file${files.length === 1 ? '' : 's'}): ${files.join(', ')}

${decisions.length > 0 ? `**Decisions**: ${decisions.join(' | ')}` : '**Decisions**: —'}

**Issues**: None
`;
appendFileSync(`memory/${date}.md`, entry, 'utf8');
