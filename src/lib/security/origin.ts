/**
 * CSRF defense-in-depth for state-changing API routes (OWASP guidance):
 * SameSite=Lax alone does not cover GET-mutations, client-side CSRF, or
 * sibling-subdomain requests. This helper validates the Origin header against
 * an explicit allowlist derived from NEXTAUTH_URL + ALLOWED_ORIGINS.
 *
 * Requests without an Origin header (curl / server-to-server) pass — callers
 * that need stricter behavior can require its presence via `requireOrigin`.
 */
export function isAllowedOrigin(req: Request, opts: { requireOrigin?: boolean } = {}): boolean {
  const origin = req.headers.get('origin');
  if (!origin) return !opts.requireOrigin;

  let originHost: string;
  try {
    originHost = new URL(origin).host;
  } catch {
    return false;
  }

  const allowed = new Set<string>();
  const nextAuth = process.env.NEXTAUTH_URL;
  if (nextAuth) {
    try {
      allowed.add(new URL(nextAuth).host);
    } catch { /* misconfigured env — other entries may still allow */ }
  }
  for (const entry of (process.env.ALLOWED_ORIGINS ?? '').split(',')) {
    const trimmed = entry.trim();
    if (!trimmed) continue;
    try {
      allowed.add(new URL(trimmed.includes('://') ? trimmed : `https://${trimmed}`).host);
    } catch { /* skip malformed entry */ }
  }
  // Local development fallback when no explicit config exists.
  if (allowed.size === 0) {
    const host = req.headers.get('host');
    if (host) allowed.add(host);
  }

  return allowed.has(originHost);
}
