#!/usr/bin/env bash
# Renders site/og-card.html to site/og.png (1200x630 link-preview image).
set -euo pipefail
cd "$(dirname "$0")/../site"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1200,630 --virtual-time-budget=4000 \
  --screenshot="$PWD/og.png" "file://$PWD/og-card.html" >/dev/null 2>&1
echo "Rendered $PWD/og.png"
