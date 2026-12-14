#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CHROME_BIN="${CHROME_BIN:-google-chrome}"

"$CHROME_BIN" \
  --headless \
  --disable-gpu \
  --no-sandbox \
  --no-pdf-header-footer \
  --print-to-pdf="$ROOT_DIR/public/cv.pdf" \
  "file://$ROOT_DIR/cv/cv.html"

echo "Built $ROOT_DIR/public/cv.pdf"
