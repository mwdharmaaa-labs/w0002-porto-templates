#!/usr/bin/env bash
set -euo pipefail

echo "=========================================="
echo "[*] Porto Template - Deploy"
echo "=========================================="

detect_budget() {
  local mem_avail_kb total_cpus
  mem_avail_kb="$(awk '/MemAvailable:/ {print $2}' /proc/meminfo)"
  total_cpus="$(nproc)"
  CONTAINER_MEM_MB=$(( mem_avail_kb / 1024 / 2 ))
  CONTAINER_CPUS="$(awk -v c="$total_cpus" 'BEGIN { v = c * 0.5; if (v < 1.0) v = 1.0; printf "%.2f", v }')"

  if [ "$CONTAINER_MEM_MB" -lt 512 ]; then
    echo "[x] Insufficient free memory (${CONTAINER_MEM_MB}MB budget < 512MB floor)."
    exit 1
  fi

  export CONTAINER_CPUS CONTAINER_MEM_MB
  echo "[*] Resource budget (50% free cap): ${CONTAINER_CPUS} CPUs, ${CONTAINER_MEM_MB}MB RAM"
}

if [ ! -f .env ]; then
  cp .env.example .env
  echo "[*] Created .env from .env.example"
fi

detect_budget

echo "[*] Building and starting container..."
docker compose up --build -d

echo "[*] Waiting for healthcheck..."
for i in $(seq 1 30); do
  if curl -sf "http://127.0.0.1:${HOST_PORT:-3000}/" >/dev/null 2>&1; then
    echo "[OK] Application ready at http://127.0.0.1:${HOST_PORT:-3000}"
    exit 0
  fi
  sleep 1
done

echo "[x] Healthcheck timed out."
docker compose logs --tail=50
exit 1
