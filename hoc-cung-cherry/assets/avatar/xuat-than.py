# Ảnh cả người cho sân khấu trang cá nhân (client/ca-nhan.js, skNguoi).
# Vào: assets/avatar/than/aN.webp (1024x1800, nền trắng). Codex giữ nguyên đầu và cổ (770 dòng trên = ảnh gốc aN.webp),
#      vẽ lại từ cổ trở xuống theo tỉ lệ chibi cân đối (cao khoảng 3 đầu, vai hẹp, chân dài bằng thân). Thầy góp ý 05/12/2026.
# Ra: public/avatar/than/aN.webp 640x1025 (bỏ 160px trên cùng, nền trong suốt).
# Chạy: python assets/avatar/xuat-than.py  (từ thư mục hoc-cung-cherry)
import os
from PIL import Image, ImageDraw, ImageChops
G='assets/avatar'; OUT='public/avatar/than'; os.makedirs(OUT, exist_ok=True)
H=1800; CO=770; TREN=160
for i in range(1, 13):
    n=f'a{i}'; src=f'{G}/than/{n}.webp'
    if not os.path.exists(src): print(n, 'thieu'); continue
    im=Image.open(src).convert('RGB'); assert im.size==(1024,H), (n, im.size)
    # Nền trắng nối với mép trái, phải, dưới -> trong suốt (không lấy điểm ở đường nối vì có thể trúng áo trắng)
    m=im.copy(); KEY=(255,0,255)
    for y in range(CO,H,32):
        for x in (0,1023):
            if sum(m.getpixel((x,y)))>690: ImageDraw.floodfill(m,(x,y),KEY,thresh=40)
    for x in range(0,1024,32):
        if sum(m.getpixel((x,H-1)))>690: ImageDraw.floodfill(m,(x,H-1),KEY,thresh=40)
    a=Image.eval(ImageChops.difference(m, Image.new('RGB',m.size,KEY)).convert('L'), lambda v: 255 if v>0 else 0)
    out=im.convert('RGBA'); out.putalpha(a)
    goc=Image.open(f'{G}/{n}.webp').convert('RGBA')
    out.paste(goc.crop((0,0,1024,CO)),(0,0))   # đầu và cổ giữ đúng ảnh gốc (cả độ trong suốt)
    out=out.crop((0,TREN,1024,H)).resize((640,1025), Image.LANCZOS)
    out.save(f'{OUT}/{n}.webp', quality=88, method=6)
    print(n, os.path.getsize(f'{OUT}/{n}.webp')//1024, 'KB')
