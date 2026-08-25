/**
 * Computation Ledger — every engine-computed figure gets a citable calc_id.
 * The copilot may cite ONLY numbers from this menu (ADR-0003 on-rails rule).
 */
import type { LedgerEntry, LedgerItem } from './types';

export interface ComputationLedger {
  entries: LedgerEntry[];
  /** Prompt-facing menu: the ONLY numbers the model may cite. */
  menuText(): string;
  resolve(id: string): LedgerEntry | undefined;
}

let seq = 0;

function nextId(): string {
  seq += 1;
  return `calc_${String(seq).padStart(4, '0')}`;
}

export function createLedger(items: LedgerItem[]): ComputationLedger {
  const entries: LedgerEntry[] = items.map((it) => ({ ...it, id: nextId() }));
  return {
    entries,
    menuText() {
      if (entries.length === 0) return '(no computed figures available)';
      return entries
        .map((e) => `- ${e.id}: ${e.label} = ${formatNumber(e.value)}${e.unit ? ` ${e.unit}` : ''}`)
        .join('\n');
    },
    resolve(id) {
      return entries.find((e) => e.id === id);
    },
  };
}

/** Canonical number rendering used by both the menu and the critic. */
export function formatNumber(v: number): string {
  const dp = Math.abs(v) >= 100 ? 2 : 4;
  let s = v.toFixed(dp);
  if (s.includes('.')) {
    s = s.replace(/0+$/, '').replace(/\.$/, '');
  }
  return s;
}

/** Reset sequence — test isolation only. */
export function resetLedgerSequenceForTests(): void {
  seq = 0;
}
