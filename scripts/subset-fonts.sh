#!/usr/bin/env bash
# Cuts our two variable fonts down to the weights, widths and characters the
# site uses, into src/assets/fonts/ (114 KB of fonts become about 43 KB).
# Needs fonttools with brotli: pip install fonttools brotli
# Rerun after using a weight or width outside these ranges.
set -euo pipefail
cd "$(dirname "$0")/.."

src=node_modules/@fontsource-variable
out=src/assets/fonts
work=node_modules/.cache/k3-fonts
# Keep in step with unicode-range in src/layouts/Base.astro.
chars='U+0020-007E,U+00A0,U+00A9,U+00B7,U+2013-2014,U+2018-201D,U+2026,U+2190-2193'

mkdir -p "$out" "$work"

fonttools varLib.instancer "$src/archivo/files/archivo-latin-wdth-normal.woff2" \
  wght=400:800 wdth=100:125 -o "$work/archivo.ttf"
pyftsubset "$work/archivo.ttf" --unicodes="$chars" --flavor=woff2 --no-hinting \
  --output-file="$out/archivo.woff2"

fonttools varLib.instancer "$src/martian-mono/files/martian-mono-latin-wght-normal.woff2" \
  wght=400:700 -o "$work/martian-mono.ttf"
pyftsubset "$work/martian-mono.ttf" --unicodes="$chars" --flavor=woff2 --no-hinting \
  --output-file="$out/martian-mono.woff2"

rm -r "$work"
ls -l "$out"
