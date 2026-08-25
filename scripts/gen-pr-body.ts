/**
 * gen-pr-body.ts — structured PR body from the last commit + diff stat.
 * Usage: bun scripts/gen-pr-body.ts "commit message"   (markdown to stdout)
 *
 * Former AI mode (claude CLI) dropped in the TS port; deterministic template only.
 */
import { shOut } from './lib/repo';

const msg = process.argv[2] ?? '';
if (!msg) {
  console.error('Usage: bun scripts/gen-pr-body.ts "<commit message>"');
  process.exit(1);
}

let files = shOut('git diff --name-only HEAD~1 HEAD');
if (!files) files = shOut('git diff --cached --name-only');
if (!files) files = shOut('git show --name-only --format="" HEAD');

const fileList = files
  .split('\n')
  .filter(Boolean)
  .slice(0, 30)
  .map((f) => `- ${f}`)
  .join('\n');

const stat = shOut('git diff --stat HEAD~1 HEAD') || shOut('git diff --cached --stat');

console.log(`## ${msg.split('\n')[0]}

### Changed Files
${fileList || '- (none captured)'}

### Diff Stat
\`\`\`
${stat || '(unavailable)'}
\`\`\`

### Test Plan
- [ ] \`bun run test\` passes
- [ ] \`bun scripts/audit.ts\` passes

### Security Checklist
- [ ] No secrets or API keys committed
- [ ] No \`.env\` staged (\`.env.sample\` only)

---
Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>`);
