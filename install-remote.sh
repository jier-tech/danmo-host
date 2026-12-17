#!/bin/sh
set -eu
umask 077
command -v node >/dev/null || { echo 'Install Node.js 20+ first.' >&2; exit 1; }
node -e 'if (Number(process.versions.node.split(".")[0]) < 20) process.exit(1)' ||
  { echo 'Node.js 20+ required.' >&2; exit 1; }
dir=$(mktemp -d)
trap 'rm -f "$dir/manager.cjs"; rmdir "$dir"' EXIT
curl -fsSL https://raw.githubusercontent.com/jier-tech/danmo-host/main/scripts/danmo-host.cjs -o "$dir/manager.cjs"
node "$dir/manager.cjs" install "$@"
if [ -z "${DANMO_HOST_DIR:-}" ]; then
  echo 'Manage with ~/.local/bin/danmo-host status'
  echo 'For the short command, add ~/.local/bin to PATH.'
fi
