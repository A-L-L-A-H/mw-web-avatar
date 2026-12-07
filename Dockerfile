# Stage 1: Install dependencies
FROM oven/bun:1.4.5-alpine AS deps
WORKDIR /app
COPY package.json bun.lock ./
COPY packages/avatar-db/package.json ./packages/avatar-db/
COPY packages/avatar-ui/package.json ./packages/avatar-ui/
COPY packages/web/package.json ./packages/web/
RUN bun install --frozen-lockfile

# Stage 2: Build
FROM oven/bun:1.4.5-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN bun run ui:build && bun run build

# Stage 3: Production image
FROM oven/bun:1.4.5-alpine AS runner
WORKDIR /app

RUN addgroup -g 1001 -S appgroup && adduser -S appuser -u 1001
USER appuser

COPY --from=builder --chown=appuser:appgroup /app/node_modules ./node_modules
COPY --from=builder --chown=appuser:appgroup /app/packages/web/.next/standalone ./packages/web/.next/standalone
COPY --from=builder --chown=appuser:appgroup /app/packages/web/.next/static ./packages/web/.next/static
COPY --from=builder --chown=appuser:appgroup /app/packages/web/public ./packages/web/public
COPY --from=builder --chown=appuser:appgroup /app/package.json ./

ENV NODE_ENV=production
ENV PORT=3001
ENV HOSTNAME=0.0.0.0
EXPOSE 3001

HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3001/api/health || exit 1

CMD ["bun", "packages/web/.next/standalone/server.js"]