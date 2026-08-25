/**
 * sync-md.ts — update memory/MEMORY.md index.
 * Usage: bun scripts/sync-md.ts [YYYY-MM-DD] [summary]
 */
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { today } from './lib/repo';

const date = process.argv[2] ?? today();
const summary = process.argv[3] ?? 'update';
const file = 'memory/MEMORY.md';

if (!existsSync('memory')) mkdirSync('memory', { recursive: true });
if (!existsSync(file)) {
  writeFileSync(file, '# Memory Index\n', 'utf8');
}

const idx = readFileSync(file, 'utf8');
if (!idx.includes(`[${date}]`)) {
  appendFileSync(file, `| [${date}](${date}.md) | ${summary} |\n`, 'utf8');
  console.log(`📝 MEMORY.md index updated: ${date}`);
}
