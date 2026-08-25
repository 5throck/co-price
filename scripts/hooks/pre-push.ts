/**
 * pre-push hook — audit gate + block direct pushes to main/master.
 */
import { spawnSync } from 'node:child_process';
import { currentBranch } from '../lib/repo';

console.log('=== pre-push audit ===');
const r = spawnSync('bun', ['scripts/audit.ts'], { stdio: 'inherit' });
if ((r.status ?? 1) !== 0) {
  console.log('\n\x1b[31m❌ Audit failed — push blocked.\x1b[0m');
  process.exit(1);
}

const branch = currentBranch();
if (branch === 'main' || branch === 'master') {
  console.log(`\n\x1b[31m❌ Direct push to '${branch}' is blocked. Use a PR branch.\x1b[0m`);
  console.log('   bun scripts/dev-sync.ts "feat: ..."');
  process.exit(1);
}
