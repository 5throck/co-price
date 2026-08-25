/**
 * Shared policy scope selector harness (price & terms tracks).
 */
import { describe, it, expect } from 'vitest';
import { scopeCoversChannel, scopeCoversTradeLine } from '../lib/engine/policy-scope';

describe('policy scope resolution', () => {
  it('all covers every channel and trade line', () => {
    const s = { all: true };
    expect(scopeCoversChannel(s, 'd2c')).toBe(true);
    expect(scopeCoversTradeLine(s, 'tl-9')).toBe(true);
  });
  it('channelIds / tradeLineIds restrict coverage', () => {
    const s = { channelIds: ['dept'] };
    expect(scopeCoversChannel(s, 'dept')).toBe(true);
    expect(scopeCoversChannel(s, 'd2c')).toBe(false);
    const t = { tradeLineIds: ['tl-1'] };
    expect(scopeCoversTradeLine(t, 'tl-1')).toBe(true);
    expect(scopeCoversTradeLine(t, 'tl-2')).toBe(false);
  });
});
