# syntax=docker/dockerfile:1
# Imagen de producción: México Explorer (Next.js 15, output standalone).
# En la fase de build se ejecuta generate:data para materializar destinations.json (México 100)
# desde scripts/ antes de next build, igual que en desarrollo local.

# --- Etapa 1: dependencias + datos + compilación ---
FROM node:20-alpine AS builder

WORKDIR /app

# Compatibilidad con binarios Node en Alpine (p. ej. algunas dependencias nativas)
RUN apk add --no-cache libc6-compat

COPY package.json package-lock.json ./

RUN npm ci

COPY . .

# Regenera lib/data/destinations.json desde seeds-80 + gen-destinations (Zod-validado)
RUN npm run generate:data

RUN npm run build

# --- Etapa 2: solo artefactos de ejecución ---
FROM node:20-alpine AS runner

WORKDIR /app

RUN apk add --no-cache libc6-compat

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["node", "server.js"]
