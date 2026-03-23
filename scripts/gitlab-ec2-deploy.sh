#!/usr/bin/env bash
# Executado na EC2 pelo GitLab deploy (argumentos posicionais — não usar em shell interativo).
set -euo pipefail

REG_USER="${1:?utilizador registry}"
REG_PASS="${2:?token registry}"
REGISTRY_URL="${3:?URL do registry}"
FULL_IMAGE="${4:?imagem:tag}"

echo "$REG_PASS" | docker login -u "$REG_USER" --password-stdin "$REGISTRY_URL"
docker pull "$FULL_IMAGE"
docker stop calculadora 2>/dev/null || true
docker rm calculadora 2>/dev/null || true
docker run -d \
  --name calculadora \
  --restart unless-stopped \
  -p 80:3000 \
  "$FULL_IMAGE"
