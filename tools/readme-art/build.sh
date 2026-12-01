#!/usr/bin/env bash
# Regenerates docs/assets/readme/<lang>/ for every language in i18n.json.
# Needs: python3 + Pillow + numpy, Node + Playwright, and `npm i @fontsource/noto-sans-{jp,kr,tc}` in a fonts dir.
set -euo pipefail
cd "$(dirname "$0")"
ART=../../docs/assets/readme
FONTS=${FONTS:-./node_modules/@fontsource}
TMP=$(mktemp -d)
python3 prep.py "$ART" "$TMP/base"
node render.cjs "$TMP/base" "$TMP/out" "$FONTS"
python3 finalize.py "$TMP/out"
for d in "$TMP"/out/*/; do l=$(basename "$d"); mkdir -p "$ART/$l"; cp "$d"/* "$ART/$l/"; done
