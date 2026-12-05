# Xuất ảnh Sân khấu (Codex vẽ, 05/12/2026): python xuat.py <thư mục ảnh png gốc>
#  c-*.png (cảnh 1024x1024)  -> public/san-khau/c-*.webp (720) + c-*-n.webp (160, ô nhỏ cửa hàng)
#  p-*.png (đạo cụ, nền trong suốt) -> cắt sát, vuông, public/san-khau/p-*.webp (256)
#  mep.png (mép sân khấu 1536x512, che đường cắt ảnh nhân vật): xuất tay 05/12 thành public/san-khau/mep.webp (05/12 lần 2: chỉ lấy dải y 340..470 = đèn chân + viền rèm, rộng 900)
#  a*.webp nhân vật 1024 (assets/avatar) -> public/avatar/lon/a*.webp (640) cho sân khấu
#  Bản gốc nén lưu ở assets/san-khau/ để vẽ lại cỡ khác khi cần.
import sys, os, glob
from PIL import Image
import numpy as np
APP = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SRC = sys.argv[1]; PUB = APP + '/public/san-khau'; GOC = APP + '/assets/san-khau'
os.makedirs(PUB, exist_ok=True); os.makedirs(APP + '/public/avatar/lon', exist_ok=True)
for f in sorted(glob.glob(SRC + '/*.png')):
    n = os.path.basename(f)[:-4]; im = Image.open(f)
    if n.startswith('c-'):
        im = im.convert('RGB'); im.save(f'{GOC}/{n}.webp', 'WEBP', quality=88, method=6)
        im.resize((720, 720), Image.LANCZOS).save(f'{PUB}/{n}.webp', 'WEBP', quality=80, method=6)
        im.resize((160, 160), Image.LANCZOS).save(f'{PUB}/{n}-n.webp', 'WEBP', quality=78, method=6)
    elif n.startswith('p-'):
        im = im.convert('RGBA'); A = np.array(im)
        if A[:, :, 3].min() > 200: print('!! khong trong suot:', n)
        ys, xs = np.where(A[:, :, 3] > 20); x0, y0, x1, y1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
        im = im.crop((x0, y0, x1, y1)); w, h = im.size; s = max(w, h) + 16
        sq = Image.new('RGBA', (s, s), (0, 0, 0, 0)); sq.paste(im, ((s - w) // 2, (s - h) // 2))
        sq.save(f'{GOC}/{n}.webp', 'WEBP', quality=88, method=6)
        sq.resize((256, 256), Image.LANCZOS).save(f'{PUB}/{n}.webp', 'WEBP', quality=82, method=6)
    print('xong', n)
for f in sorted(glob.glob(APP + '/assets/avatar/a*.webp')):
    n = os.path.basename(f)
    Image.open(f).convert('RGBA').resize((640, 640), Image.LANCZOS).save(APP + '/public/avatar/lon/' + n, 'WEBP', quality=82, method=6)
