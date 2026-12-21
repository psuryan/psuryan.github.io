# Shared by the other scripts: puts the Node version Quartz asks for on PATH.
# Nothing is installed system-wide. Node lives in .tools/ inside this repo (git-ignored).
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"
NODE_VERSION="$(tr -d '[:space:]' < .node-version)"; NODE_VERSION="v${NODE_VERSION#v}"
export PATH="$ROOT/.tools/node/bin:$PATH"

node_ok() {
  command -v node >/dev/null 2>&1 && node -e '
    const want = process.argv[1].slice(1).split(".").map(Number)
    const have = process.versions.node.split(".").map(Number)
    process.exit(have[0] > want[0] || (have[0] === want[0] && have[1] >= want[1]) ? 0 : 1)
  ' "$NODE_VERSION"
}
