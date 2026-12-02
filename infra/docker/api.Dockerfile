# Estagio 1 - instalacao completa (inclui devDeps para gerar prisma/client e buildar)
FROM node:20-alpine AS builder
WORKDIR /app
COPY backend/package*.json ./
RUN npm ci
COPY backend/prisma ./prisma
COPY backend ./
RUN npx prisma generate && npm run build

# Estagio 2 - imagem final enxuta com dependencias de producao somente
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

COPY backend/package*.json ./
RUN npm ci --omit=dev && rm -rf /root/.npm

# Artefatos gerados no estagio de build (cliente Prisma + transpiled JS)
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=builder /app/node_modules/@prisma ./node_modules/@prisma
COPY --from=builder /app/node_modules/.package-lock.json ./node_modules/.package-lock.json

USER node
EXPOSE 3000
CMD ["node", "dist/main.js"]
