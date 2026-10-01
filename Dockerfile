# --- Stage 1: Dependencies ---
FROM node:22-alpine AS deps
RUN apk add --no-cache libc6-compat
COPY --from=oven/bun:1 /usr/local/bin/bun /usr/local/bin/bun
WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

# --- Stage 2: Builder ---
FROM node:22-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Generate Prisma Client (Modern Rust-free provider)
RUN bunx prisma generate

# Environment variables must be present at build time for Next.js in some cases
ENV NEXT_TELEMETRY_DISABLED 1
RUN bun run build

# --- Stage 3: Runner ---
FROM node:22-alpine AS runner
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
# Entrypoint syncs the schema (prisma migrate deploy) before the server starts.
COPY --chown=nextjs:nodejs docker-entrypoint.sh ./docker-entrypoint.sh
# Install prisma globally to ensure all dependencies are present for the CLI
RUN bun add -g prisma@7.10.0

USER nextjs

EXPOSE 9981

ENV PORT 9981
ENV HOSTNAME "0.0.0.0"

# server.js is created by next build in standalone mode
COPY --from=oven/bun:1 /usr/local/bin/bun /usr/local/bin/bun
ENTRYPOINT ["sh", "./docker-entrypoint.sh"]
