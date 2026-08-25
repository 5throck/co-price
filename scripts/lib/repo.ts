/**
 * Shared helpers for repository automation scripts (bun-run).
 * Replaces the former ps1/sh pair convention — TypeScript is the single
 * script language now (user directive 2026-08-25).
 */
import { execSync } from 'node:child_process';

export function sh(cmd: string, opts: { quiet?: boolean } = {}): string {
  return execSync(cmd, {
    encoding: 'utf8',
    stdio: opts.quiet ? ['pipe', 'pipe', 'ignore'] : ['pipe', 'pipe', 'inherit'],
  }) as string;
}

export function shOut(cmd: string): string {
  try {
    return execSync(cmd, { encoding: 'utf8', stdio: ['pipe', 'pipe', 'ignore'] }).trim();
  } catch {
    return '';
  }
}

export const today = (): string => new Date().toISOString().slice(0, 10);

export function currentBranch(): string {
  return shOut('git rev-parse --abbrev-ref HEAD');
}

/** Staged file list (empty string when none). */
export function stagedFiles(): string[] {
  return shOut('git diff --cached --name-only').split('\n').filter(Boolean);
}

export function pass(msg: string): void {
  console.log(`\x1b[32m[PASS]\x1b[0m ${msg}`);
}
export function fail(msg: string): void {
  console.log(`\x1b[31m[FAIL]\x1b[0m ${msg}`);
}
export function warn(msg: string): void {
  console.log(`\x1b[33m[WARN]\x1b[0m ${msg}`);
}
