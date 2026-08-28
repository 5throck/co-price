// @version 1.0.0
/**
 * Docker container entrypoint (TS port of the former docker-entrypoint.sh).
 * Runner stage executes it with bun (binary copied from oven/bun).
 */
import { spawnSync } from 'node:child_process';

console.log('Starting Docker Entrypoint...');

console.log('Syncing database schema...');
const push = spawnSync('bunx', ['prisma', 'db', 'push', '--accept-data-loss'], { stdio: 'inherit' });
if ((push.status ?? 1) === 0) {
  console.log('Database schema sync successful.');
} else {
  console.log('Database schema sync failed! Check logs.');
}

console.log('Starting Next.js server...');
const server = spawnSync('node', ['server.js'], { stdio: 'inherit' });
process.exit(server.status ?? 1);
