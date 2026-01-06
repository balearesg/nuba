# --- Stage 1: Deps ---
    FROM node:20-slim AS deps
    ENV PNPM_HOME="/pnpm"
    ENV PATH="$PNPM_HOME:$PATH"
    RUN corepack enable && corepack prepare pnpm@latest --activate
    WORKDIR /app
    
    COPY package.json pnpm-lock.yaml ./
    # Instalamos todas las dependencias para el build
    RUN pnpm install --frozen-lockfile
    
    # --- Stage 2: Builder ---
    FROM deps AS builder
    WORKDIR /app
    COPY . .
    # Next.js build puede ser pesado en CPU/RAM. 
    # Limitamos la memoria de Node durante el build para no tumbar el host
    ENV NODE_OPTIONS="--max-old-space-size=2048"
    RUN pnpm run build
    
    # Limpiar cache después del build para reducir tamaño
    RUN pnpm store prune || true
    
    # --- Stage 3: Runner ---
    FROM node:20-slim AS runner
    WORKDIR /app
    ENV NODE_ENV=production
    
    # Instalamos PM2 para gestionar el proceso
    RUN npm install -g pm2
    
    # Creamos un usuario de sistema para seguridad
    RUN addgroup --system --gid 1001 nodejs
    RUN adduser --system --uid 1001 nextjs
    
    # Copiamos el output del standalone mode
    # Estos archivos son mucho más ligeros
    COPY --from=builder /app/public ./public
    COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
    COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
    COPY --chown=nextjs:nodejs healthcheck.cjs ./healthcheck.cjs
    
    # Configuramos PM2 para usar un directorio dentro de /app en lugar de ~/.pm2
    # Esto evita problemas de permisos con usuarios sin home directory
    ENV PM2_HOME=/app/.pm2
    
    # Creamos el directorio .pm2 con los permisos correctos antes de cambiar de usuario
    RUN mkdir -p /app/.pm2 && chown -R nextjs:nodejs /app/.pm2
    
    USER nextjs
    EXPOSE 3000
    
    # En modo standalone, Next genera un 'server.js'
    # Lo ejecutamos con PM2 para monitoreo y auto-restart
    CMD ["pm2-runtime", "server.js", "--name", "next-ssr", "--max-memory-restart", "800M"]