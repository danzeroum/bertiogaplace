#!/usr/bin/env bash
# ──────────────────────────────────────────────────────────────
# Setup rápido do Projeto Maré (primeira subida local)
# Requisitos: Git, Node 20+, Docker + Compose V2
# ──────────────────────────────────────────────────────────────
set -euo pipefail

echo "→ Verificando ferramentas..."
command -v git >/dev/null || { echo "Instale o Git primeiro."; exit 1; }
command -v docker >/dev/null || { echo "Instale Docker + Compose primeiro."; exit 1; }

if [ ! -f backend/.env ]; then
  echo "→ Criando backend/.env a partir do exemplo (edite com seus segredos!)";
  cp backend/.env.example backend/.env
fi

echo "→ Subindo containers (Postgres, Redis)..."
docker compose up -d db redis

echo "→ Aguardando banco pronto..."
sleep 3

echo "→ Gerando cliente Prisma e migrando banco de desenvolvimento..."
(cd backend && npm install && npx prisma migrate dev --name init || npx prisma db push)

echo "→ Aplicando semente de demonstração (dados fictícios de Bertioga)..."
docker exec -i $(docker ps -qf "label=com.docker.compose.service=db") psql -U mare -d mare < scripts/seed-bertioga.sql

echo ""
echo "✔ Ambiente pronto:"
echo "  • API:      http://localhost:3000/api/v1"
echo "  • Loja PWA: http://localhost:8000/bertioga-centrinho"
echo "  • Painel:   http://localhost:8000/op"
echo ""
echo "Próximo passo: rodar os serviços de aplicação:"
echo "  docker compose up api web --build"
