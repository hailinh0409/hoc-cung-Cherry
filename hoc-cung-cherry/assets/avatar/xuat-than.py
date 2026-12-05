# Ảnh cả người cho sân khấu trang cá nhân (client/ca-nhan.js, skNguoi).
# Vào: assets/avatar/than/aN.webp (1024x1536, Codex vẽ thêm thân dưới, nền trắng; 1024 dòng trên = ảnh gốc aN.webp).
# Ra: public/avatar/than/aN.webp 640x840 (bỏ 192px trên cùng, nền trong suốt).
# Chạy: python assets/avatar/xuat-than.py  (từ thư mục hoc-cung-cherry)
import os
from PIL import Image, ImageDraw, ImageChops
G='assets/avatar'; OUT='public/avatar/than'; os.makedirs(OUT, exist_ok=True)
for i in range(1, 13):
    n=f'a{i}'; src=f'{G}/than/{n}.webp'
    if not os.path.exists(src): print(n, 'thieu'); continue
    im=Image.open(src).convert('RGB'); assert im.size==(1024,1536), (n, im.size)
    # Nền trắng nối với mép ảnh -> trong suốt (tô loang từ mép trái, phải, dưới; không lấy điểm ở đường nối vì có thể trúng áo trắng)
    m=im.copy(); KEY=(255,0,255)
    for x in range(0,1024,32):
        for y in (1535,):
            if sum(m.getpixel((x,y)))>690: ImageDraw.floodfill(m,(x,y),KEY,thresh=40)
    for y in range(1024,1536,32):
        for x in (0,1023):
            if sum(m.getpixel((x,y)))>690: ImageDraw.floodfill(m,(x,y),KEY,thresh=40)
    a=Image.eval(ImageChops.difference(m, Image.new('RGB',m.size,KEY)).convert('L'), lambda v: 255 if v>0 else 0)
    out=im.convert('RGBA'); out.putalpha(a)
    goc=Image.open(f'{G}/{n}.webp').convert('RGBA')
    out.paste(goc.crop((0,0,1024,1024)),(0,0))   # phần trên giữ đúng ảnh gốc (cả độ trong suốt)
    out=out.crop((0,192,1024,1536)).resize((640,840), Image.LANCZOS)
    out.save(f'{OUT}/{n}.webp', quality=88, method=6)
    print(n, os.path.getsize(f'{OUT}/{n}.webp')//1024, 'KB')
