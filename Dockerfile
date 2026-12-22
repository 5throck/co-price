# --- Stage 1: Dependencies ---
# Debian-based bun image: bun is glibc-linked, so the binary cannot be copied
# into alpine stages (exit 127: no ELF interpreter). Keep every stage glibc.
# BUN_VERSION mirrors toolchain.json `bun` (ADR-0109 Amendment 1); kept equal by `bun scripts/toolchain-check.ts --sync`.
ARG BUN_VERSION=1.5.0
# NODE_VERSION mirrors toolchain.json `node` (major); kept equal by `bun scripts/toolchain-check.ts --sync`.
ARG NODE_VERSION=26

FROM oven/bun:${BUN_VERSION} AS deps
WORKDIR /app

# better-sqlite3 compiles from source here (no prebuilt for this stack) —
# node-gyp needs python3, make and g++.
RUN apt-get update \
  && apt-get install -y --no-install-recommends python3 make g++ \
  && rm -rf /var/lib/apt/lists/*

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

# --- Stage 2: Builder ---
# node-slim (glibc) keeps native modules (better-sqlite3) and Prisma
# engines ABI-compatible with the deps stage. Verified on node 26 (2026-12-03): image
# builds, `prisma migrate deploy` applies, server answers /api/health and /login.
FROM node:${NODE_VERSION}-slim AS builder
COPY --from=deps /usr/local/bin/bun /usr/local/bin/bun
# bunx ships as a symlink in the bun image; recreate it (bun x <pkg>).
RUN ln -sf /usr/local/bin/bun /usr/local/bin/bunx
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# bun's deps stage compiles better-sqlite3 against bun's newer glibc (trixie);
# rebuild the native binding here so it matches the node-slim image (Debian glibc,
# the node ABI of the pinned major) at runtime. prebuild-install fetches a matching
# prebuilt when available, node-gyp compiles otherwise.
RUN apt-get update \
  && apt-get install -y --no-install-recommends python3 make g++ \
  && rm -rf /var/lib/apt/lists/* \
  && npm rebuild better-sqlite3

# Generate Prisma Client (Modern Rust-free provider)
RUN bunx prisma generate

# Environment variables must be present at build time for Next.js in some cases
ENV NEXT_TELEMETRY_DISABLED 1
RUN bun run build

# --- Stage 3: Runner ---
FROM node:${NODE_VERSION}-slim AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copy standalone output and static files
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/prisma ./prisma
# Prisma 7 loads its datasource URL from prisma.config.ts — required by the
# entrypoint's `prisma migrate deploy` (schema.prisma has no url of its own).
COPY --chown=nextjs:nodejs prisma.config.ts ./prisma.config.ts
# Entrypoint syncs the schema (prisma migrate deploy) before the server starts.
COPY --chown=nextjs:nodejs docker-entrypoint.sh ./docker-entrypoint.sh
# prisma CLI: global for the entrypoint. Symlink the global package into
# /app/node_modules so prisma.config.ts's `import "prisma/config"` resolves
# (a local npm install trips over standalone peer-dep conflicts).
# openssl satisfies the Prisma engine's libssl detection on slim images.
RUN apt-get update \
  && apt-get install -y --no-install-recommends openssl \
  && rm -rf /var/lib/apt/lists/* \
  && npm install -g prisma@7.10.0 \
  && mkdir -p node_modules \
  && ln -sf /usr/local/lib/node_modules/prisma node_modules/prisma

USER nextjs

EXPOSE 9981

ENV PORT 9981
ENV HOSTNAME "0.0.0.0"

# server.js is created by next build in standalone mode
ENTRYPOINT ["sh", "./docker-entrypoint.sh"]
