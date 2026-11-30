# Bộ ảnh Cherry 7 biểu cảm (thầy vẽ bằng Codex, gửi 30/11–01/12/2026), nằm ở assets/cherry/<tên>.webp
# Nhúng vào app dạng PNG base64:
#   python scripts/cherry-anh.py
# Ghi hai hằng số, mỗi hằng số nằm giữa một cặp dòng đánh dấu:
#   client/art.js  : CHERRY_IMG  = {tên: ảnh toàn thân 300 px}  -> cherrySVG(tên), owlSVG
#   client/chat.js : CHERRY_FACE = {tên: khuôn mặt 128 px}      -> ô tròn cạnh lời Cherry (đổi theo tình huống)
# Dùng PNG (không dùng WebP) để iPhone cũ vẫn hiện được; giảm màu để file nhẹ.
# Vai của từng biểu cảm (xem chatMood trong client/chat.js):
#   chao: vẫy tay · khen: giơ ngón cái · y-tuong: bóng đèn · suy-nghi: tay chống cằm
#   dong-vien: mỉm cười chắp tay · vui: hai tay giơ cao · ngac-nhien: hai tay ôm má
import base64, io, re, json, pathlib
from PIL import Image

root = pathlib.Path(__file__).resolve().parent.parent
NAMES = ['chao', 'khen', 'y-tuong', 'suy-nghi', 'dong-vien', 'vui', 'ngac-nhien']

def b64(img, size):
    img = img.resize((size, size), Image.LANCZOS)
    q = img.quantize(colors=128, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE)
    buf = io.BytesIO(); q.save(buf, 'PNG', optimize=True)
    return 'data:image/png;base64,' + base64.b64encode(buf.getvalue()).decode()

full, face = {}, {}
for n in NAMES:
    im = Image.open(root / 'assets' / 'cherry' / f'{n}.webp').convert('RGBA')
    full[n] = b64(im, 300)
    face[n] = b64(im.crop((120, 230, 1010, 1120)), 128)

def put(path, name, val):
    p = root / path; s = p.read_text(encoding='utf-8')
    a, b = f'/*@@{name}@@*/', f'/*@@/{name}@@*/'
    line = f"{a}const {name}={json.dumps(val)};{b}"
    s = re.sub(re.escape(a) + '.*?' + re.escape(b), lambda m: line, s, flags=re.S) if a in s else line + '\n' + s
    p.write_text(s, encoding='utf-8')
    print(path, name, len(line) // 1024, 'KB')

put('client/art.js', 'CHERRY_IMG', full)
put('client/chat.js', 'CHERRY_FACE', face)
