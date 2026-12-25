#!/bin/sh
# Turns the captures of the app (public/shots/v4, PNG at 2x) into the files the site serves: WebP in a few widths,
# in public/shots/v5. They are made ahead, so no visitor waits while an image is resized for them, and they are cached
# for good (next.config.mjs). After retaking a capture, raise the folder's number here and in src/lib/shots.ts.
# Needs cwebp (brew install webp).
set -eu
cd "$(dirname "$0")/../public/shots"
OUT=v5
encode() { # source, width
  name=${1#v4/}; to="$OUT/${name%.png}-$2.webp"
  mkdir -p "$(dirname "$to")"
  cwebp -quiet -m 6 -q 84 -sharp_yuv -resize "$2" 0 "$1" -o "$to"
}
for f in v4/*.png v4/dark/*.png; do
  case "$(basename "$f")" in
    *-card.png | rail.png) continue ;;
    m-*) for w in 480 860; do encode "$f" "$w"; done ;;
    *) for w in 828 1280 1920 2560; do encode "$f" "$w"; done ;;
  esac
done
du -sh "$OUT"
