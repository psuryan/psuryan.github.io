#!/usr/bin/env bash
# Builds the site and serves it at http://localhost:8080. Reloads as you edit. Ctrl+C stops it.
set -euo pipefail
source "$(dirname "${BASH_SOURCE[0]}")/env.sh"
[ -d node_modules ] || ./scripts/setup.sh
exec npx quartz build --serve --port "${1:-8080}"
