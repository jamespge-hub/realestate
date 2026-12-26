#!/usr/bin/env bash
# Compact copies of the site's code for visitors. The files in site/ stay readable and are the ones to edit.
# usage: scripts/build_live.sh <esbuild> <out folder>. Makes a full copy of site/ with the .js and .css files compacted; names and addresses do not change.
set -euo pipefail
ES=$1; OUT=$2; HERE=$(cd "$(dirname "$0")/.." && pwd)
rm -rf "$OUT"; cp -r "$HERE/site" "$OUT"
for f in "$OUT"/*.js; do n=$(basename "$f"); [ "$n" = g3.js ] && continue   # g3.js is a library, already compact
  "$ES" "$HERE/site/$n" --minify --charset=utf8 --target=esnext --legal-comments=none --log-level=error --outfile="$f" --allow-overwrite
  # the backup loader swaps this exact text, single quotes included
  sed -i "s#\"\./jp\.js\"#'./jp.js'#g" "$f"
done
for f in "$OUT"/*.css; do n=$(basename "$f"); "$ES" "$HERE/site/$n" --minify --charset=utf8 --target=esnext --log-level=error --outfile="$f" --allow-overwrite; done
