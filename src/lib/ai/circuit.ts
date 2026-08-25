/**
 * Per-provider circuit breaker (closed → open → half-open).
 * Trips on repeated transient failures; honors Retry-After hints.
 * In-memory by design: single Next.js server instance.
 */
export type CircuitState = 'closed' | 'open' | 'half_open';

export interface CircuitOptions {
  /** consecutive failures before opening */
  failureThreshold?: number;
  /** open-state cooldown before allowing a probe (ms) */
  cooldownMs?: number;
  now?: () => number;
}

interface Entry {
  state: CircuitState;
  consecutiveFailures: number;
  openedAt: number;
  probeInFlight: boolean;
}

const DEFAULTS = { failureThreshold: 3, cooldownMs: 30_000 };

export class CircuitBreaker {
  private readonly entries = new Map<string, Entry>();
  private readonly opts: Required<Omit<CircuitOptions, 'now'>> & { now: () => number };

  constructor(opts: CircuitOptions = {}) {
    const { failureThreshold = DEFAULTS.failureThreshold, cooldownMs = DEFAULTS.cooldownMs, now = Date.now } = opts;
    this.opts = { failureThreshold, cooldownMs, now };
  }

  private entryFor(id: string): Entry {
    let e = this.entries.get(id);
    if (!e) {
      e = { state: 'closed', consecutiveFailures: 0, openedAt: 0, probeInFlight: false };
      this.entries.set(id, e);
    }
    return e;
  }

  getState(id: string): CircuitState {
    const e = this.entryFor(id);
    if (e.state === 'open') {
      if (this.opts.now() - e.openedAt >= this.opts.cooldownMs) {
        e.state = 'half_open';
        e.probeInFlight = false;
      }
    }
    return e.state;
  }

  /** Whether an attempt may proceed right now. Half-open allows a single probe. */
  canAttempt(id: string): boolean {
    const s = this.getState(id);
    if (s === 'closed') return true;
    if (s === 'open') return false;
    const e = this.entryFor(id);
    if (!e.probeInFlight) {
      e.probeInFlight = true;
      return true;
    }
    return false;
  }

  onSuccess(id: string): void {
    const e = this.entryFor(id);
    e.state = 'closed';
    e.consecutiveFailures = 0;
    e.openedAt = 0;
    e.probeInFlight = false;
  }

  onFailure(id: string, retryAfterMs?: number): void {
    const e = this.entryFor(id);
    e.consecutiveFailures += 1;
    if (e.state === 'half_open' || e.consecutiveFailures >= this.opts.failureThreshold) {
      e.state = 'open';
      // A provider-supplied Retry-After extends the default cooldown when longer.
      const cooldown = Math.max(this.opts.cooldownMs, retryAfterMs ?? 0);
      e.openedAt = this.opts.now() - (this.opts.cooldownMs - cooldown);
      e.probeInFlight = false;
    }
  }
}
