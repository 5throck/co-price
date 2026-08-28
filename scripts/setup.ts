// @version 1.0.0
/**
 * setup.ts — post-scaffold environment setup (Node/bun stack port of the former
 * multi-stack setup.ps1/.sh pair; this project is Node-only).
 * Steps: bun install → prisma generate → prisma db push → git hooks → summary.
 * Usage: bun scripts/setup.ts
 */
import { existsSync } from 'node:fs';
import { sh, shOut, warn } from './lib/repo';

console.log('=== co-price setup ===');

if (!existsSync('package.json')) {
  console.error('Run from the project root.');
  process.exit(1);
}

// Optional flags
const skipLicense = process.argv.includes('--skip-license-check');

console.log('▸ Installing dependencies (bun install)…');
sh('bun install');

console.log('▸ Generating Prisma Client…');
sh('bunx prisma generate');

console.log('▸ Synchronizing database schema…');
sh('bunx prisma db push');

console.log('▸ Seeding database…');
sh('bunx prisma db seed');

console.log('▸ Activating git hooks…');
sh('git config core.hooksPath .githooks');

if (!skipLicense) {
  const licenses = shOut('bun pm ls 2>/dev/null | head -5');
  if (licenses) console.log('▸ Dependency tree snapshot:\n' + licenses.split('\n').slice(0, 5).join('\n'));
  else warn('license/dependency listing skipped (bun pm ls unavailable)');
}

warn('Create .env from .env.sample and fill values (NEXTAUTH_SECRET etc.).');
console.log('\n✅ Setup complete — bun run dev');
