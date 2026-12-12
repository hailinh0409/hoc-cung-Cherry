# Logic g?c t? ../../xuat-trang-phuc.py, gi? nguy?n khung 1024 ? 1800.
from collections import Counter
from pathlib import Path

import numpy as np
from PIL import Image, ImageChops, ImageDraw
from scipy import ndimage

G = Path(__file__).resolve().parents[2]
H = 1800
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


def ghep(i, bo, bo_a, da9, bong9, N):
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
    out[:cat, :, 3] = 0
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
    # Ghép với alpha của cả hai ảnh. Khi lớp áo đã cắt bỏ đầu a9,
    # màu ẩn dưới alpha bằng 0 không được lẫn vào mép tóc a1.
    outfit = Image.fromarray(out.clip(0, 255).astype(np.uint8), 'RGBA')
    head = Image.fromarray(dau.clip(0, 255).astype(np.uint8), 'RGBA')
    return Image.alpha_composite(outfit, head)


