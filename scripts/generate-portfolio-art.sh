#!/usr/bin/env bash
set -euo pipefail

repo_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
image_bin="${OLLAMA_IMAGE_BIN:-$HOME/.local/opt/ollama-0.32.5/ollama}"
image_host="127.0.0.1:11435"
model_store="${OLLAMA_MODELS:-$HOME/.ollama/models}"

if [[ ! -x "$image_bin" ]]; then
  echo "Ollama 0.32.5 image runner missing at $image_bin" >&2
  exit 1
fi

server_version="$(curl -fsS "http://$image_host/api/version" 2>/dev/null || true)"
if [[ -n "$server_version" && "$server_version" != *'"0.32.5"'* ]]; then
  echo "Port 11435 is in use by a different Ollama version: $server_version" >&2
  exit 1
fi
if [[ -z "$server_version" ]]; then
  OLLAMA_HOST="$image_host" OLLAMA_MODELS="$model_store" "$image_bin" serve > /tmp/ollama-image-runner.log 2>&1 &
  runner_pid=$!
  trap 'kill "$runner_pid" 2>/dev/null || true' EXIT
  for _ in {1..40}; do
    if curl -fsS "http://$image_host/api/version" >/dev/null 2>&1; then break; fi
    sleep 0.25
  done
fi

prompt="${1:-Vertical editorial art for a software engineer portfolio. A precision machine in cobalt blue anodized aluminum, pale ceramic, optical glass, and fine orange signal cables, floating in a deep midnight blue architectural space. Premium industrial photography, restrained composition, no people, no text, no logos.}"
mkdir -p "$repo_dir/public/generated"
cd "$repo_dir/public/generated"
OLLAMA_HOST="$image_host" OLLAMA_MODELS="$model_store" "$image_bin" run x/flux2-klein:latest "$prompt"
