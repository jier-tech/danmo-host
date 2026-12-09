#!/usr/bin/env sh
set -eu

EXTENSION_ID=""
BROWSER="auto"
INSTALL_DIR="${XDG_DATA_HOME:-$HOME/.local/share}/danmo/host"
REPO="${DANMO_HOST_REPO:-}"
REF="main"
BASE_URL=""
IN_PLACE="0"
SKIP_VERIFY="0"

while [ "$#" -gt 0 ]; do
  case "$1" in
    --extension-id)
      EXTENSION_ID="${2:-}"
      shift 2
      ;;
    --extension-id=*)
      EXTENSION_ID="${1#--extension-id=}"
      shift
      ;;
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
    --repo)
      REPO="${2:-}"
      shift 2
      ;;
    --ref)
      REF="${2:-main}"
      shift 2
      ;;
    --base-url)
      BASE_URL="${2:-}"
      shift 2
      ;;
    --in-place)
      IN_PLACE="1"
      shift
      ;;
    --skip-verify)
      SKIP_VERIFY="1"
      shift
      ;;
    *)
      echo "[danmo-host] Unknown argument: $1" >&2
      exit 1
      ;;
  esac
done

if ! command -v node >/dev/null 2>&1; then
  echo "[danmo-host] Node.js (>= 20) is required. Install Node.js first (e.g. 'brew install node' or https://nodejs.org/)." >&2
  exit 1
fi

NODE_VERSION="$(node -v)"
NODE_MAJOR="$(printf '%s' "$NODE_VERSION" | sed -E 's/^v([0-9]+).*/\1/')"
if [ "$NODE_MAJOR" -lt 20 ]; then
  echo "[danmo-host] Node.js >= 20 is required (found $NODE_VERSION)." >&2
  exit 1
fi
echo "[danmo-host] Using Node.js $NODE_VERSION ($(command -v node))"

if [ -z "$EXTENSION_ID" ] && [ -t 0 ]; then
  printf 'Enter your 32-character Chrome Extension ID: '
  read -r EXTENSION_ID
fi

if ! printf '%s' "$EXTENSION_ID" | grep -Eq '^[a-p]{32}$'; then
  echo "[danmo-host] Invalid Chrome Extension ID '$EXTENSION_ID'. Pass --extension-id <32-char-id>." >&2
  exit 1
fi

SCRIPT_DIR=""
if [ -n "${0:-}" ] && [ -f "$0" ]; then
  SCRIPT_DIR="$(CDPATH='' cd -- "$(dirname -- "$0")" && pwd)"
fi

if [ -n "$SCRIPT_DIR" ] && [ -f "$SCRIPT_DIR/dist/remote-gateway.cjs" ] && [ "$IN_PLACE" = "1" ]; then
  TARGET_DIR="$SCRIPT_DIR"
  echo "[danmo-host] Installing in-place from $TARGET_DIR"
else
  TARGET_DIR="$INSTALL_DIR"
  mkdir -p "$TARGET_DIR/dist" "$TARGET_DIR/scripts"

  if [ -n "$SCRIPT_DIR" ] && [ -f "$SCRIPT_DIR/dist/remote-gateway.cjs" ]; then
    echo "[danmo-host] Copying standalone bundle to $TARGET_DIR"
    cp "$SCRIPT_DIR/dist/remote-gateway.cjs" "$TARGET_DIR/dist/remote-gateway.cjs"
    if [ -f "$SCRIPT_DIR/dist/remote-gateway.meta.json" ]; then
      cp "$SCRIPT_DIR/dist/remote-gateway.meta.json" "$TARGET_DIR/dist/remote-gateway.meta.json"
    fi
    cp "$SCRIPT_DIR/scripts/register-native-host.mjs" "$TARGET_DIR/scripts/register-native-host.mjs"
    cp "$SCRIPT_DIR/scripts/verify-native-launcher.mjs" "$TARGET_DIR/scripts/verify-native-launcher.mjs"
  else
    if [ -z "$BASE_URL" ]; then
      if [ -z "$REPO" ]; then
        echo "[danmo-host] Remote install requires --repo '<owner>/danmo-host' (or --base-url '<url>')." >&2
        exit 1
      fi
      BASE_URL="https://raw.githubusercontent.com/$REPO/$REF"
    fi
    CLEAN_BASE="${BASE_URL%/}"
    echo "[danmo-host] Downloading standalone Native Host from $CLEAN_BASE"
    curl -fsSL "$CLEAN_BASE/dist/remote-gateway.cjs" -o "$TARGET_DIR/dist/remote-gateway.cjs"
    curl -fsSL "$CLEAN_BASE/dist/remote-gateway.meta.json" -o "$TARGET_DIR/dist/remote-gateway.meta.json" || true
    curl -fsSL "$CLEAN_BASE/scripts/register-native-host.mjs" -o "$TARGET_DIR/scripts/register-native-host.mjs"
    curl -fsSL "$CLEAN_BASE/scripts/verify-native-launcher.mjs" -o "$TARGET_DIR/scripts/verify-native-launcher.mjs"
  fi
fi

if [ "$SKIP_VERIFY" = "1" ]; then
  node "$TARGET_DIR/scripts/register-native-host.mjs" --extension-id "$EXTENSION_ID" --browser "$BROWSER"
else
  node "$TARGET_DIR/scripts/register-native-host.mjs" --extension-id "$EXTENSION_ID" --browser "$BROWSER" --verify-install
fi

echo ""
echo "[danmo-host] Done! Installed at: $TARGET_DIR"
echo "[danmo-host] Return to Chrome side panel and click \"Verify and connect\"."
