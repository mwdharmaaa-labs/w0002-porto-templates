#!/usr/bin/env bash
set -euo pipefail

IMAGE_TAG="porto-template-test:ephemeral"

cleanup() {
  docker image rm -f "$IMAGE_TAG" >/dev/null 2>&1 || true
  docker builder prune -f >/dev/null 2>&1 || true
}
trap cleanup EXIT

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
  echo "[*] Test budget (50% free cap): ${CONTAINER_CPUS} CPUs, ${CONTAINER_MEM_MB}MB RAM"
}

echo "=========================================="
echo "[*] Porto Template - Containerized Test"
echo "=========================================="

detect_budget

echo "[*] Running typecheck and unit tests inside Docker..."
docker build --target test -t "$IMAGE_TAG" .

echo "[*] Verifying production build inside Docker..."
docker build --target builder -t "${IMAGE_TAG}-build" .
docker image rm -f "${IMAGE_TAG}-build" >/dev/null 2>&1 || true

echo "[OK] Typecheck, unit tests, and production build passed."
