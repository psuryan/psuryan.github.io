#!/usr/bin/env bash
# One-time setup on a new machine. Safe to run again.
set -euo pipefail
source "$(dirname "${BASH_SOURCE[0]}")/env.sh"

if ! node_ok; then
  case "$(uname -s)-$(uname -m)" in
    Darwin-arm64) P=darwin-arm64 ;; Darwin-x86_64) P=darwin-x64 ;;
    Linux-x86_64) P=linux-x64 ;; Linux-aarch64) P=linux-arm64 ;;
    *) echo "Install Node $NODE_VERSION or newer, then run this again."; exit 1 ;;
  esac
  echo "Downloading Node $NODE_VERSION into .tools/ (this repo only)"
  F="node-$NODE_VERSION-$P.tar.gz"; D="$(mktemp -d)"; trap 'rm -rf "$D"' EXIT
  curl -fsSL "https://nodejs.org/dist/$NODE_VERSION/$F" -o "$D/$F"
  curl -fsSL "https://nodejs.org/dist/$NODE_VERSION/SHASUMS256.txt" -o "$D/sums"
  (cd "$D" && grep " $F\$" sums | shasum -a 256 -c -)
  rm -rf .tools/node && mkdir -p .tools/node
  tar -xzf "$D/$F" -C .tools/node --strip-components=1
fi
npm ci --no-audit --no-fund
echo "Ready. Run ./scripts/preview.sh"
