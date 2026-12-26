#!/usr/bin/env bash
set -euo pipefail

ACTIVE_BRANCH="$(git rev-parse --abbrev-ref HEAD)"
echo "[*] Redeploying branch: ${ACTIVE_BRANCH}"

docker compose down --volumes --remove-orphans --rmi local || true
bash deploy.sh
