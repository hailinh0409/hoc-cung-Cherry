#!/bin/bash
export PATH="$PATH:/c/Users/Gigabyte/AppData/Roaming/npm"
cd "$(dirname "$0")"
mot(){
 IFS='|' read -r ten mota <<<"$1"
 [ -f "ra/$ten.png" ] && { echo "co roi $ten"; return; }
 P="Generate one image with your image generation tool.
STYLE: exactly the same art style as the attached reference characters a1.png and a2.png: cute chibi cartoon sticker, thick dark-brown outline (#3a1a10), flat colours with one soft shade, small glossy highlight on hair, round blush cheeks, small dot nose, same eye style. It must look like part of the same set. Do NOT copy their hair or clothes.
LAYOUT (very important): follow the attached guide khung-chuan.png exactly. Square image. Head+hair fits inside the blue circle, the face fits the green circle, chin on the green line, BOTH EYES CENTERED ON THE RED EYE LINE at the two red circles, head perfectly front-facing and upright (no tilt, no turn), body centered on the grey vertical line, shoulders on the purple arc and cut off flat at the bottom edge. Keep the top grey band completely EMPTY (no hair there). Do not draw any of the guide lines.
CHARACTER RULES: a Vietnamese secondary school student about 13-15 years old (teen, not a baby: slightly longer face, medium eyes, calm friendly closed-mouth smile). Eyes OPEN, looking at the viewer. NO glasses, NO hat, NO accessories, NO earrings. Hair must not stick up far above the head.
CHARACTER: $mota
OUTPUT: fully transparent background (real alpha PNG, no white, no checkerboard), 1024x1024.
Save the final image into the current directory as ra/$ten.png"
 codex exec --skip-git-repo-check -s workspace-write "$P" -i a1.png -i a2.png -i khung-chuan.png < /dev/null > "log-$ten.txt" 2>&1
 echo "xong $ten: $(ls -la ra/$ten.png 2>&1 | awk '{print $5}')"
}
export -f mot
grep . "$1" | xargs -d '\n' -P 4 -I{} bash -c 'mot "$@"' _ {}
