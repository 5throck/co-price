// @version 1.1.0
/**
 * setup.ts — post-scaffold environment setup for the bun-only Node stack
 * (ADR-0001 Decision 4: bun install → prisma generate → prisma db push → hooks).
 *
 * Replaces the former multi-stack setup.ps1/.sh pair; this project has a single
 * TypeScript implementation run by bun (ADR-0036).
 *
 * Usage:
 *   bun run setup                      # full bootstrap
 *   bun scripts/setup.ts --dry-run     # print the plan, execute nothing
 *   bun scripts/setup.ts --skip-db     # install + generate + hooks, no schema push
 *
 * Safety: `prisma db push` mutates the configured database. Point DATABASE_URL at
 * a disposable database (the default `file:./prisma/dev.db` is local dev only) and
 * never run this against production; `--skip-db` / `--dry-run` avoid the write.
 */
import { existsSync } from 'node:fs';
import { pass, sh, warn } from './lib/repo';

const args = new Set(process.argv.slice(2));
const dryRun = args.has('--dry-run');
const skipDb = args.has('--skip-db');

console.log('=== co-price setup ===');

if (!existsSync('package.json')) {
  console.error('Run from the project root (package.json not found).');
  process.exit(1);
}

type Step = { label: string; cmd: string; mutatesDb?: boolean };

const steps: Step[] = [
  { label: 'Installing dependencies', cmd: 'bun install' },
  { label: 'Generating Prisma Client', cmd: 'bunx prisma generate' },
  { label: 'Synchronizing database schema', cmd: 'bunx prisma db push', mutatesDb: true },
  { label: 'Activating git hooks', cmd: 'git config core.hooksPath .githooks' },
];

const planned = steps.filter((s) => !(skipDb && s.mutatesDb));

if (dryRun) {
  console.log('▸ Dry run — the following commands would execute in order:');
  for (const s of planned) {
    console.log(`  - ${s.label}: ${s.cmd}${s.mutatesDb ? '  (mutates the database)' : ''}`);
  }
  if (skipDb) console.log('  (database steps skipped via --skip-db)');
  pass('Dry run complete — nothing executed.');
  process.exit(0);
}

if (skipDb) warn('--skip-db: prisma db push skipped; run it yourself once DATABASE_URL is set.');

for (const s of planned) {
  console.log(`▸ ${s.label}…`);
  try {
    sh(s.cmd);
  } catch {
    console.error(`[FAIL] step failed: ${s.cmd}`);
    process.exit(1);
  }
}

warn('Create .env from .env.sample and fill values (NEXTAUTH_SECRET etc.) if not present.');
pass('Setup complete — bun run dev');
