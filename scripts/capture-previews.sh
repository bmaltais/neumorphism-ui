#!/usr/bin/env bash
set -euo pipefail
ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT_DIR"
mkdir -p assets

PORT=18941
python3 -m http.server "$PORT" --bind 127.0.0.1 >/dev/null 2>&1 &
SERVER_PID=$!
trap 'kill "$SERVER_PID" 2>/dev/null || true' EXIT
sleep 0.5

for THEME in light dark high-contrast; do
  google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars     --window-size=1200,1150 --force-device-scale-factor=2     --screenshot="assets/preview-${THEME}.png"     "http://127.0.0.1:${PORT}/index.html?theme=${THEME}&accent=orange" >/dev/null 2>&1
  echo "Captured assets/preview-${THEME}.png"
done
