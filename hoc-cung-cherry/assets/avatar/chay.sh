#!/bin/bash
# chay.sh <file viec>  : mỗi dòng  ten|guide|mau|mo ta   (mau: R = đỏ đổi màu được, F = màu cố định)
export PATH="$PATH:/c/Users/Gigabyte/AppData/Roaming/npm"
S="C:/Users/Gigabyte/AppData/Local/Temp/claude/9bfcb7dc0c26c3d1/e05f9746-e3b1-4c5b-a32e-cba8c01735cf/scratchpad/cx"
cd "$S"
mot(){
 IFS='|' read -r ten guide mau mota <<<"$1"
 [ -f "do2/$ten.png" ] && { echo "co roi $ten"; return; }
 if [ "$mau" = R ]; then MR="Main colour bright pure red (#e8414f) with its own lighter/darker shades; other details only white, light grey or dark brown. No other hues (the app recolours it later)."; else MR="Use natural, cheerful colours that suit the item."; fi
 if [ "$guide" = vien ]; then
  P="Generate one image with your image generation tool.
TASK: a decorative circular FRAME (ring) for a round profile avatar. The attached guide khung-vien.png shows the grey ring band where the frame must be drawn; the white centre must stay COMPLETELY EMPTY/transparent (the avatar photo goes there). Ring centred, outer edge touching the canvas edges, decorations may overlap the inner edge only slightly. Do not draw the guide text.
STYLE: same art style as attached mau-net.png: cute sticker style, thick dark-brown outline (#3a1a10), flat colours with soft shade and small highlights.
COLOUR RULE: $MR
OUTPUT: 1024x1024 PNG with real alpha transparency (no white, no checkerboard).
FRAME: $mota
Save the final image into the current directory as do2/$ten.png"
  IMGS="-i mau-net.png -i khung-vien.png"
 elif [ "$guide" = nen ]; then
  P="Generate one image with your image generation tool.
TASK: a square BACKGROUND illustration for a round profile avatar (a character bust will be placed in front of it, so keep the centre calm and not too busy, no people, no text). Fill the whole square, no transparency.
STYLE: same art style as attached mau-net.png: cute sticker style, soft flat colours, dark-brown outlines on objects.
OUTPUT: 1024x1024 PNG.
BACKGROUND: $mota
Save the final image into the current directory as do2/$ten.png"
  IMGS="-i mau-net.png"
 else
  G=ma-no-canh.png; [ "$guide" = mu ] && G=ma-no-canh-mu.png
  P="Generate one image with your image generation tool.
TASK: draw ONE wearable item for a cartoon avatar, positioned and scaled exactly as it would be worn by the grey mannequin in the attached guide $G (1024x1024). The grey silhouette is only a placement guide: the two red dots are the EYES, the blue line is the TOP OF THE HAIR$( [ "$guide" = mu ] && echo ', the green dashed line is where the LOWER EDGE of a hat must sit (the hat covers the hair down to that line, no gap above the hair)'). The final image must contain ONLY the item at that exact position and size, NOT the mannequin, NOT a person, NOT the dots or lines. Everything else fully transparent.
STYLE: exactly the art style of attached mau-net.png: cute chibi sticker, thick dark-brown outline (#3a1a10), flat colours with one soft shade and a small highlight. Front view, upright.
COLOUR RULE: $MR
OUTPUT: 1024x1024 PNG with real alpha transparency (no white, no checkerboard).
ITEM: $mota
Save the final image into the current directory as do2/$ten.png"
  IMGS="-i mau-net.png -i $G"
 fi
 codex exec --skip-git-repo-check -s workspace-write "$P" $IMGS < /dev/null > "log2-$ten.txt" 2>&1
 echo "xong $ten: $(ls -la do2/$ten.png 2>&1 | awk '{print $5}')"
}
export -f mot
grep -v '^#' "$1" | grep . | xargs -d '\n' -P 6 -I{} bash -c 'mot "$@"' _ {}
