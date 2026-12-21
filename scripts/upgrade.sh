#!/usr/bin/env bash
# Replaces the Quartz engine with another release: ./scripts/upgrade.sh v5.6.0
# Your content, theme, config and custom.scss are not touched. Nothing is committed.
set -euo pipefail
source "$(dirname "${BASH_SOURCE[0]}")/env.sh"
TAG="${1:?Say which release, for example: ./scripts/upgrade.sh v5.6.0}"
if [ -n "$(git status --porcelain)" ]; then echo "Commit or stash your changes first."; exit 1; fi

T="$(mktemp -d)"; trap 'rm -rf "$T"' EXIT
git clone -q --depth 1 --branch "$TAG" -c advice.detachedHead=false https://github.com/jackyzha0/quartz "$T/q"
rsync -a --delete --exclude styles/custom.scss --exclude .quartz-cache "$T/q/quartz/" quartz/
for f in package.json package-lock.json tsconfig.json globals.d.ts index.d.ts .node-version .npmrc \
         .prettierrc .prettierignore LICENSE.txt CHANGELOG.md quartz.config.default.yaml; do
  [ -f "$T/q/$f" ] && cp "$T/q/$f" "$f"
done
./scripts/setup.sh
export PATH="$ROOT/.tools/node/bin:$PATH"
npx tsc --noEmit
npx quartz build
echo
echo "Quartz $TAG builds. Look at it with ./scripts/preview.sh, then commit, or undo with: git checkout . && ./scripts/setup.sh"
