#!/usr/bin/env sh
set -eu

BROWSER="auto"
INSTALL_DIR="${XDG_DATA_HOME:-$HOME/.local/share}/danmo/host"
PURGE="0"

while [ "$#" -gt 0 ]; do
  case "$1" in
    --browser)
      BROWSER="${2:-auto}"
      shift 2
      ;;
    --browser=*)
      BROWSER="${1#--browser=}"
      shift
      ;;
    --install-dir)
      INSTALL_DIR="${2:-$INSTALL_DIR}"
      shift 2
      ;;
    --purge)
      PURGE="1"
      shift
      ;;
    *)
      echo "[danmo-host] Unknown argument: $1" >&2
      exit 1
      ;;
  esac
done

SCRIPT_DIR="$(CDPATH='' cd -- "$(dirname -- "$0")" && pwd)"
REGISTER_SCRIPT="$INSTALL_DIR/scripts/register-native-host.mjs"
if [ ! -f "$REGISTER_SCRIPT" ]; then
  REGISTER_SCRIPT="$SCRIPT_DIR/scripts/register-native-host.mjs"
fi

if [ -f "$REGISTER_SCRIPT" ] && command -v node >/dev/null 2>&1; then
  node "$REGISTER_SCRIPT" --uninstall --browser "$BROWSER"
else
  echo "[danmo-host] Could not find register-native-host.mjs or node." >&2
fi

if [ "$PURGE" = "1" ] && [ -d "$INSTALL_DIR" ]; then
  rm -rf "$INSTALL_DIR"
  echo "[danmo-host] Removed installed files: $INSTALL_DIR"
fi
