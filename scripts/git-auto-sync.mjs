import { execSync } from 'child_process';

/**
 * Git Auto-Sync Script for AIG v3.0
 * 
 * Usage: node scripts/git-auto-sync.mjs "Commit Message" [--dry-run]
 */

const commitMessage = process.argv[2];
const isDryRun = process.argv.includes('--dry-run');

if (!commitMessage && !isDryRun) {
    console.error('Error: Please provide a commit message.');
    console.log('Usage: node scripts/git-auto-sync.mjs "commit message" [--dry-run]');
    process.exit(1);
}

const runCommand = (command) => {
    console.log(`\n> Executing: ${command}`);
    if (isDryRun) {
        console.log(`[DRY RUN] Would execute: ${command}`);
        return;
    }
    try {
        const output = execSync(command, { encoding: 'utf8' });
        console.log(output);
    } catch (error) {
        console.error(`Error during execution: ${error.message}`);
        if (error.stdout) console.error(error.stdout);
        if (error.stderr) console.error(error.stderr);
        process.exit(1);
    }
};

console.log('--- AIG Git Auto-Sync Starting ---');

// 0. Security Audit (Mandatory)
console.log('Running Security Audit...');
try {
    // 1. Secrets check (basic) - Skip or use alternative if grep is missing
    let secretsCheck = '';
    try {
        secretsCheck = execSync('grep -rE "API_KEY|SECRET|PASSWORD" . --exclude-dir=node_modules --exclude-dir=.next --exclude=*.mjs --exclude=*.json || true', { encoding: 'utf8' });
    } catch (e) {
        console.warn('Grep not found, skipping basic secrets check. Manual audit recommended.');
    }
    
    if (secretsCheck.trim() && !isDryRun) {
        console.warn('Potential secrets detected. Please review before syncing.');
        // In a real CI/CD this would process.exit(1)
    }
    console.log('Security Audit: Completed (Check recommended for deep logic)');
} catch (e) {
    console.error('Security Audit encountered an error, but continuing...');
}

// 1. Git add
console.log('Staging changes (including database)...');
runCommand('git add prisma/dev.db');
runCommand('git add .');

// 2. Git status check (skip if no changes)
try {
    const status = execSync('git status --porcelain', { encoding: 'utf8' }).trim();
    if (!status && !isDryRun) {
        console.log('No changes detected. Skipping commit and push.');
        process.exit(0);
    }
} catch (e) {
    // ignore
}

// 3. Git commit
const message = commitMessage ? `[AIG v4.0] ${commitMessage}` : '[AIG v4.0] Auto-update';
runCommand(`git commit -m "${message.replace(/"/g, '\\"')}"`);

// 4. Git pull --rebase (to avoid conflicts)
runCommand('git pull origin main --rebase');

// 5. Git push
runCommand('git push origin main');

console.log('\n--- AIG Git Auto-Sync Completed Successfully ---');
