#!/usr/bin/env bash
set -euo pipefail

APP_DIR="/var/haiti-app"
REPLICAS=${REPLICAS:-4}
cd "$APP_DIR"

echo "[deploy] Building new image..."
docker compose build app

echo "[deploy] Starting rolling update (${REPLICAS} replicas)..."
# Docker Swarm-style rolling update via compose
docker compose up -d --scale app="$REPLICAS" --no-recreate nginx redis

# Rolling restart: remplace les instances une par une
OLD_CONTAINERS=$(docker compose ps -q app)
for container in $OLD_CONTAINERS; do
  echo "[deploy] Cycling container $container..."
  docker compose up -d --scale app="$((REPLICAS + 1))" --no-recreate

  # Attend que le nouveau soit healthy avant de retirer l'ancien
  for i in $(seq 1 12); do
    HEALTHY=$(docker compose ps app | grep -c "healthy" || true)
    if [ "$HEALTHY" -ge "$REPLICAS" ]; then break; fi
    echo "[deploy]   Waiting for healthy instances ($HEALTHY/$REPLICAS)... ($i/12)"
    sleep 5
  done

  docker stop "$container" && docker rm "$container"
  docker compose up -d --scale app="$REPLICAS" --no-recreate
done

echo "[deploy] Reloading nginx..."
docker compose exec nginx nginx -s reload

echo "[deploy] Verifying via load balancer..."
for i in $(seq 1 10); do
  if curl -sf http://localhost:18080/api/health > /dev/null 2>&1; then
    echo "[deploy] Health check passed."
    break
  fi
  echo "[deploy] Attempt $i/10 — waiting 5s..."
  sleep 5
done

echo "[deploy] Pruning unused images..."
docker image prune -f

echo "[deploy] Done. ${REPLICAS} instances running behind Nginx."
