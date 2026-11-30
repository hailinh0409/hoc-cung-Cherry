# Ảnh Cherry (thầy gửi 30/11/2026, assets/cherry.webp) -> nhúng vào app dạng PNG base64
#   python scripts/cherry-anh.py
# Ghi hai hằng số giữa các dòng đánh dấu:
#   client/art.js  : CHERRY_IMG  (toàn thân, 360 px)   -> owlSVG (màn chào, bản đồ, lý thuyết…)
#   client/chat.js : CHERRY_FACE (khuôn mặt, 128 px)   -> CHAT_AVATAR (ô tròn cạnh lời Cherry)
# Dùng PNG (không WebP) cho máy iPhone cũ; giảm màu để file nhẹ.
import base64, io, re, pathlib
from PIL import Image

root = pathlib.Path(__file__).resolve().parent.parent
im = Image.open(root / 'assets' / 'cherry.webp').convert('RGBA')

def b64(img, size):
    img = img.resize((size, size), Image.LANCZOS)
    q = img.quantize(colors=128, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE)
    buf = io.BytesIO(); q.save(buf, 'PNG', optimize=True)
    return 'data:image/png;base64,' + base64.b64encode(buf.getvalue()).decode()

full = b64(im, 360)
face = b64(im.crop((120, 230, 1010, 1120)), 128)

def put(path, name, val):
    p = root / path; s = p.read_text(encoding='utf-8')
    a, b = f'/*@@{name}@@*/', f'/*@@/{name}@@*/'
    line = f"{a}const {name}='{val}';{b}"
    s = re.sub(re.escape(a) + '.*?' + re.escape(b), lambda m: line, s, flags=re.S) if a in s else line + '\n' + s
    p.write_text(s, encoding='utf-8')
    print(path, name, len(val) // 1024, 'KB')

put('client/art.js', 'CHERRY_IMG', full)
put('client/chat.js', 'CHERRY_FACE', face)
