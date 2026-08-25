/**
 * Shared scope selectors for price/pricing configuration entities.
 * PRICE track scopes resolve against channels; TERMS track may also bind to
 * trade lines.
 */
import { z } from 'zod';

export const scopeSchema = z.object({
  all: z.boolean().optional(),
  channelIds: z.array(z.string()).optional(),
  tradeLineIds: z.array(z.string()).optional(),
});
export type PolicyScope = z.infer<typeof scopeSchema>;

export function scopeCoversChannel(scope: PolicyScope, channelId: string): boolean {
  if (scope.all) return true;
  return Array.isArray(scope.channelIds) ? scope.channelIds.includes(channelId) : false;
}

export function scopeCoversTradeLine(scope: PolicyScope, tradeLineId: string): boolean {
  if (scope.all) return true;
  return Array.isArray(scope.tradeLineIds) ? scope.tradeLineIds.includes(tradeLineId) : false;
}
