#!/usr/bin/env bash
# Regenerates README previews from the live index.html (driven by tokens.json -> tokens.css -> neumorphism.css).
#   assets/preview-{light,dark,high-contrast}.png      top showcase (1200x1150 viewport)
#   assets/preview-kit-{light,dark,high-contrast}.png  Basic UI Kit section (?view=kit, 1200x2400 viewport)
#   assets/preview-kit-modal-{light,dark}.png          Basic UI Kit with the modal dialog open (?modal=open)
set -euo pipefail
ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT_DIR"
mkdir -p assets

# Headless only: no run may reach a real display.
unset DISPLAY WAYLAND_DISPLAY XAUTHORITY
CHROME="${CHROME:-$(command -v google-chrome || command -v chromium)}"

PORT=18941
python3 -m http.server "$PORT" --bind 127.0.0.1 >/dev/null 2>&1 &
SERVER_PID=$!
trap 'kill "$SERVER_PID" 2>/dev/null || true' EXIT
sleep 0.5

CHROME_FLAGS=(--headless=new --no-sandbox --disable-gpu --force-device-scale-factor=2 --hide-scrollbars)
# Kit captures keep native scrollbars visible so the .neu-scroll styling is shown.
KIT_FLAGS=(--headless=new --no-sandbox --disable-gpu --force-device-scale-factor=2)

for THEME in light dark high-contrast; do
  "$CHROME" "${CHROME_FLAGS[@]}" --window-size=1200,1150 \
    --screenshot="assets/preview-${THEME}.png" \
    "http://127.0.0.1:${PORT}/index.html?theme=${THEME}&accent=orange" >/dev/null 2>&1
  echo "Captured assets/preview-${THEME}.png"

  "$CHROME" "${KIT_FLAGS[@]}" --window-size=1200,2400 \
    --screenshot="assets/preview-kit-${THEME}.png" \
    "http://127.0.0.1:${PORT}/index.html?theme=${THEME}&accent=orange&view=kit" >/dev/null 2>&1
  echo "Captured assets/preview-kit-${THEME}.png"
done

for THEME in light dark; do
  "$CHROME" "${KIT_FLAGS[@]}" --window-size=1200,1000 \
    --screenshot="assets/preview-kit-modal-${THEME}.png" \
    "http://127.0.0.1:${PORT}/index.html?theme=${THEME}&accent=orange&view=kit&modal=open" >/dev/null 2>&1
  echo "Captured assets/preview-kit-modal-${THEME}.png"
done
