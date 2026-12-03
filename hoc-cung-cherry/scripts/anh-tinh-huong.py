# Ảnh tình huống (thầy chốt 03/12/2026: mọi bài có ảnh mở bài, Codex vẽ, không tốn lượt Claude).
#   python scripts/anh-tinh-huong.py <ảnh gốc.png> <mã bài> ["mô tả"]
# -> cắt khung 3:2, thu về 600x400, nén webp <= 25 KB vào public/tinh-huong/<mã>.webp (bản lưu ở assets/tinh-huong/),
#    rồi gắn \anh{tinh-huong/<mã>.webp}{mô tả} ngay trước lời \cherry đầu tiên của trạm 1 (nếu bài chưa có).
import pathlib, sys, re
sys.stdout.reconfigure(encoding='utf-8')
from PIL import Image

root = pathlib.Path(__file__).resolve().parent.parent
src, ma = sys.argv[1], sys.argv[2]
mota = sys.argv[3] if len(sys.argv) > 3 else ''
im = Image.open(src).convert('RGB')
w, h = im.size
if w / h > 1.5: nw = int(h * 1.5); im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
else: nh = int(w / 1.5); im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
im = im.resize((600, 400), Image.LANCZOS)
for d in ('public', 'assets'):
    (root / d / 'tinh-huong').mkdir(parents=True, exist_ok=True)
out = root / 'public' / 'tinh-huong' / f'{ma}.webp'
for q in (80, 72, 64, 56, 48, 40):
    im.save(out, 'WEBP', quality=q, method=6)
    if out.stat().st_size <= 24 * 1024: break
(root / 'assets' / 'tinh-huong' / f'{ma}.webp').write_bytes(out.read_bytes())
print(f'{ma}: {out.stat().st_size // 1024} KB (q={q})')
if mota:
    lop = re.match(r'k(\d+)', ma).group(1)
    tex = root / 'ngan-hang' / 'tram' / f'lop{lop}' / f'{ma}.tex'
    s = tex.read_text(encoding='utf8')
    if f'\\anh{{tinh-huong/{ma}.webp}}' in s: print('  đã có \\anh'); sys.exit()
    i = s.index('\\begin{tram}'); j = s.index('\n\\cherry{', i) + 1
    s = s[:j] + f'\\anh{{tinh-huong/{ma}.webp}}{{{mota}}}\n' + s[j:]
    tex.write_text(s, encoding='utf8', newline='\n')
    print('  đã gắn \\anh vào', tex.name)
