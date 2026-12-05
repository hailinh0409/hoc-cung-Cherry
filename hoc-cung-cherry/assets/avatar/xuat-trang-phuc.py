# Trang phục cho sân khấu trang cá nhân (slot tp, client/items.js TP; client/ca-nhan.js skThan).
# Vào:
#   assets/avatar/tp/<k>.webp      1024x1800 nền trắng: Codex vẽ bộ đồ trên đầu a9 (cắt dưới cằm ở dòng 712), dáng theo thân a9.
#   assets/avatar/than/aN.webp     thân cả người của từng nhân vật (xuat-than.py), để lấy đầu và tóc dài.
#   assets/avatar/aN.webp          ảnh nửa người gốc (độ trong suốt của phần đầu).
# Ra: public/avatar/tp/<k>-aN.webp 640x1025, cùng khung với public/avatar/than/aN.webp (bỏ 160px trên).
# Cách ghép mỗi nhân vật:
#   1. Bộ đồ: nền trắng nối mép -> trong suốt; da (cổ, tay, chân) đổi từ da a9 sang da nhân vật.
#   2. Đầu nhân vật: ảnh gốc các dòng trên đường cắt (ngay dưới cằm). Dải 60 dòng sát đường cắt chỉ giữ da, nét viền, tóc
#      (bỏ cổ áo, mũ áo của bộ đồ cũ).
#   3. Tóc dài dưới cằm: lấy từ thân của nhân vật các điểm có màu tóc nối liền với tóc ở đường cắt, kèm nét viền sát bên.
# Chạy: python assets/avatar/xuat-trang-phuc.py [k ...]  (từ thư mục hoc-cung-cherry). Thêm --xem để ghép bảng xem thử.
import os, sys
import numpy as np
from collections import Counter
from PIL import Image, ImageDraw, ImageChops, ImageFilter
from scipy import ndimage

G = 'assets/avatar'; OUT = 'public/avatar/tp'; os.makedirs(OUT, exist_ok=True)
H = 1800; TREN = 160; CAT9 = 712
# Đường cắt dưới cằm từng nhân vật (đặt bằng mắt, xem bảng xem-tp/cam.png): ngay dưới đường hàm ở giữa, không chạm cổ áo cũ.
# Không nhỏ hơn 702 vì bộ đồ vẽ trên đầu a9 có nét cằm a9 đến dòng 701.
CAT = {1: 736, 2: 703, 3: 703, 4: 712, 5: 752, 6: 718, 7: 708, 8: 702, 9: 706, 10: 742, 11: 714, 12: 716}
VIEN = np.array([58, 26, 16])


def mode(px):
    return np.array(Counter(map(tuple, px.reshape(-1, 3))).most_common(1)[0][0], dtype=float)


def nen_trong(im, y0):
    """Ảnh RGB nền trắng -> mặt nạ alpha (0/255): trắng nối với mép trái, phải, dưới (từ dòng y0) là nền."""
    m = im.copy(); KEY = (255, 0, 255)
    for y in range(y0, H, 24):
        for x in (0, 1023):
            if sum(m.getpixel((x, y))) > 690: ImageDraw.floodfill(m, (x, y), KEY, thresh=40)
    for x in range(0, 1024, 24):
        if sum(m.getpixel((x, H - 1))) > 690: ImageDraw.floodfill(m, (x, H - 1), KEY, thresh=40)
    d = np.asarray(ImageChops.difference(m, Image.new('RGB', m.size, KEY)).convert('L'))
    m = d > 0
    lab, n = ndimage.label(m)          # bỏ đốm lẻ trên nền: chỉ giữ hình lớn nhất
    if n > 1:
        sz = ndimage.sum(m, lab, range(1, n + 1)); m = lab == (1 + int(np.argmax(sz)))
    return np.where(m, 255, 0).astype(np.uint8)


def nv(i):
    """Số liệu một nhân vật: da gốc, màu tóc, đường cắt dưới cằm."""
    goc = np.asarray(Image.open(f'{G}/a{i}.webp').convert('RGBA')).astype(int)
    da = mode(goc[600:640, 440:584, :3])
    toc = goc[230:330, 430:594]; toc = toc[toc[:, :, 3] > 250][:, :3]
    # màu tóc: bỏ màu gần nét viền (nếu không, vùng tóc lan theo nét viền khắp người)
    tocs = [np.array(c, dtype=float) for c, _ in Counter(map(tuple, toc)).most_common(8) if np.sqrt(((np.array(c) - VIEN) ** 2).sum()) > 40][:5]
    return dict(goc=goc, da=da, toc=tocs, cat=CAT[i])


def gan(px, mau, nguong):
    return np.sqrt(((px[..., :3].astype(float) - mau) ** 2).sum(-1)) < nguong


def ghep(k, i, bo, bo_a, da9, bong9, N):
    cat = N['cat']; da = N['da']
    out = np.dstack([bo.copy().astype(float), bo_a.astype(float)])
    # 1. da a9 -> da nhân vật (da chính và bóng da), chỉ phần bộ đồ dưới đường cắt
    bong = np.clip(da * bong9 / da9, 0, 255)   # chỉ dùng để giữ dải da ở đường cắt
    # vùng da: lan từ lõi gần da a9 sang các điểm cùng sắc da nối liền (không bắt vải màu vàng, kaki...)
    # đổi màu theo tỉ lệ từng kênh da nhân vật / da a9: giữ đủ các mức bóng (bóng cằm, bóng tay)
    p = bo.astype(float); r_g = p[..., 0] - p[..., 1]; g_b = p[..., 1] - p[..., 2]
    sac = (r_g > 25) & (r_g < 100) & (g_b > 10) & (g_b < 55)
    ung = sac & gan(bo, da9, 90); ung[:cat] = False
    loi = gan(bo, da9, 18); loi[:cat] = False
    lab, _ = ndimage.label(loi); sz = ndimage.sum(loi, lab, range(1, lab.max() + 1))
    loi = np.isin(lab, 1 + np.nonzero(sz > 300)[0])
    y1 = min(cat + 30, 745)                      # cổ a9 (dưới 745 là cổ áo / thân áo)
    if y1 > cat: loi[cat:y1, 400:624] |= ung[cat:y1, 400:624]
    vung = ndimage.binary_propagation(loi, mask=ung)
    out[vung, :3] = np.clip(p[vung] * (da / da9), 0, 255)
    out[:cat, 3] = 0
    # 2. đầu nhân vật: dòng trên đường cắt
    g = N['goc'].astype(float)
    dau = np.zeros((H, 1024, 4)); dau[:1024] = g
    dau[cat:] = 0
    y0 = cat - 60
    band = dau[y0:cat]
    rg = band[..., 0] - band[..., 1]; gb = band[..., 1] - band[..., 2]
    giu = gan(band, da, 70) | gan(band, bong, 60) | gan(band, VIEN, 45) | ((rg > 25) & (rg < 110) & (gb > 5) & (gb < 60) & (band[..., 0] < 255))
    for c in N['toc']: giu |= gan(band, c, 30)
    band[~giu] = 0
    # 3. tóc dài dưới đường cắt (lấy từ thân của nhân vật)
    than = np.asarray(Image.open(f'{G}/than/a{i}.webp').convert('RGB')).astype(int)
    mt = np.zeros((H, 1024), bool)
    for c in N['toc']: mt |= gan(than, c, 34)
    mt &= ~gan(than, VIEN, 30)
    mt[:cat - 2] = False; mt[1500:] = False
    lab, n = ndimage.label(mt, structure=np.ones((3, 3)))
    hat = set(np.unique(lab[cat - 2:cat + 2])) - {0}
    toc = np.isin(lab, list(hat)) & (np.arange(H)[:, None] >= cat)
    if toc.any():
        gan_toc = ndimage.binary_dilation(toc, iterations=10)
        vien = gan_toc & gan(than, VIEN, 80) & (np.arange(H)[:, None] >= cat)
        toc = ndimage.binary_closing(toc | vien, iterations=2) & (gan_toc)
        dau[toc, :3] = than[toc]; dau[toc, 3] = 255
    # chồng: bộ đồ dưới, đầu và tóc trên
    a = dau[..., 3:4] / 255
    res = out.copy()
    res[..., :3] = dau[..., :3] * a + out[..., :3] * (1 - a)
    res[..., 3] = np.maximum(out[..., 3], dau[..., 3])
    im = Image.fromarray(res.clip(0, 255).astype(np.uint8), 'RGBA')
    return im.crop((0, TREN, 1024, H)).resize((640, 1025), Image.LANCZOS)


def main():
    xem = '--xem' in sys.argv
    ks = [a for a in sys.argv[1:] if not a.startswith('--')] or sorted(f[:-5] for f in os.listdir(f'{G}/tp') if f.endswith('.webp'))
    NV = {i: nv(i) for i in range(1, 13)}
    print('đường cắt:', {i: NV[i]['cat'] for i in NV})
    for k in ks:
        bo_im = Image.open(f'{G}/tp/{k}.webp').convert('RGB'); assert bo_im.size == (1024, H), (k, bo_im.size)
        bo = np.asarray(bo_im).astype(int); bo_a = nen_trong(bo_im, CAT9)
        da9 = NV[9]['da']
        # bóng da của bộ đồ: màu hay gặp nhất trong các điểm hơi tối hơn da a9, cùng sắc da
        # chỉ xét các điểm sát vùng da (tay, chân), để không lấy nhầm màu vải (vd quần kaki)
        b = bo[CAT9:]; d = np.sqrt(((b - da9) ** 2).sum(-1)); r_g = b[..., 0] - b[..., 1]; g_b = b[..., 1] - b[..., 2]
        loi = d < 18; lab, _ = ndimage.label(loi); sz = ndimage.sum(loi, lab, range(1, lab.max() + 1)); loi = np.isin(lab, 1 + np.nonzero(sz > 300)[0])
        vien = ndimage.binary_dilation(loi, iterations=8) & ~loi
        px = b[vien & (d > 18) & (d < 75) & (r_g > 40) & (r_g < 100) & (g_b > 15) & (g_b < 50)]
        bong9 = mode(px) if len(px) > 200 else da9 * np.array([.86, .74, .72])
        bang = []
        for i in range(1, 13):
            im = ghep(k, i, bo, bo_a, da9, bong9, NV[i])
            im.save(f'{OUT}/{k}-a{i}.webp', quality=86, method=6); bang.append(im)
        print(k, 'bóng da', bong9.astype(int), sum(os.path.getsize(f'{OUT}/{k}-a{i}.webp') for i in range(1, 13)) // 1024, 'KB / 12 ảnh')
        if xem:
            W = Image.new('RGBA', (12 * 200, 320), (30, 60, 90, 255))
            for j, im in enumerate(bang): W.alpha_composite(im.resize((200, 320)), (j * 200, 0))
            os.makedirs('xem-tp', exist_ok=True); W.convert('RGB').save(f'xem-tp/{k}.png')


main()
