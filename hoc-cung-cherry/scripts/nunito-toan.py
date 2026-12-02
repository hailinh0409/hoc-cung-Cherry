# Tạo "Nunito Toán" (public/phong/nunito-toan-<nét>.woff2): thêm ký hiệu Toán còn thiếu vào Nunito (giấy phép SIL OFL),
# vẽ theo độ dày nét dấu trừ của chính Nunito. Chỉ giữ ký hiệu Toán; app khai báo chung họ "Nunito" kèm unicode-range (client/head.html).
# Chạy: python scripts/nunito-toan.py <Nunito[wght].ttf>   (tải từ https://github.com/google/fonts/tree/main/ofl/nunito)
# Cần: fonttools, skia-pathops, brotli.
import sys, math
sys.stdout.reconfigure(encoding='utf-8')
import pathops
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib.tables._g_l_y_f import GlyphComponent
from fontTools import subset

SRC = sys.argv[1] if len(sys.argv) > 1 else 'Nunito[wght].ttf'
import tempfile, os
TMP = tempfile.mkdtemp()
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'phong')
# ký hiệu Nunito đã có sẵn trong file đầy đủ (Google Fonts không gửi kèm)
CO_SAN = '≠≤≥√∞π∑∫≈∆ΔΩ±×÷−°′″²³¹⁴₁₂½¼¾∅'

def P():
    return pathops.Path()

def poly(pts, closed=False):
    p = P(); p.moveTo(*pts[0])
    for q in pts[1:]: p.lineTo(*q)
    if closed: p.close()
    return p

def curve(segs):
    """segs: [('M',x,y),('L',x,y),('C',x1,y1,x2,y2,x,y),('Z',)]"""
    p = P()
    for s in segs:
        if s[0] == 'M': p.moveTo(*s[1:])
        elif s[0] == 'L': p.lineTo(*s[1:])
        elif s[0] == 'C': p.cubicTo(*s[1:])
        elif s[0] == 'Z': p.close()
    return p

def stroke(p, w, cap=pathops.LineCap.ROUND_CAP, join=pathops.LineJoin.ROUND_JOIN):
    q = P(); q.addPath(p); q.stroke(w, cap, join, 4); q.convertConicsToQuads(0.5); q.simplify(); return q

def union(*ps):
    return pathops.op(ps[0], union(*ps[1:]), pathops.PathOp.UNION) if len(ps) > 1 else ps[0]

def diff(a, b):
    return pathops.op(a, b, pathops.PathOp.DIFFERENCE)

def glyph_path(gs, name, tf=(1, 0, 0, 1, 0, 0)):
    p = P(); pen = p.getPen()
    gs[name].draw(TransformPen(pen, tf)); p.simplify(); return p

def to_glyph(p):
    tt = TTGlyphPen(None); p.draw(Cu2QuPen(tt, 1.0, reverse_direction=False)); return tt.glyph()

def bounds(p):
    return p.bounds  # (xMin,yMin,xMax,yMax)

def spans(p, y):
    """các khoảng tô đặc khi cắt glyph bằng đường ngang y"""
    band = poly([(-2000, y - .5), (3000, y - .5), (3000, y + .5), (-2000, y + .5)], True)
    q = pathops.op(p, band, pathops.PathOp.INTERSECTION)
    out = []
    for c in q.contours:
        b = c.bounds; out.append((b[0], b[2]))
    return sorted(out)

def build(wght):
    f = TTFont(SRC)
    f = instantiateVariableFont(f, {'wght': wght})
    gs = f.getGlyphSet(); cm = f.getBestCmap()
    mb = BoundsPen(gs); gs['minus'].draw(mb)
    T = mb.bounds[3] - mb.bounds[1]          # độ dày nét ngang của dấu trừ
    AX = (mb.bounds[3] + mb.bounds[1]) / 2   # trục toán (giữa dấu trừ)
    t = T / 2
    L, R = mb.bounds[0] + t, mb.bounds[2] - t  # tâm nét trái/phải trong ô 600
    CAP = 705; XH = 484
    new = {}  # tên glyph -> (unicode, path, advance)

    def add(name, uni, path, adv=600):
        new[name] = (uni, path, adv)

    # ∈ ⊂ ⊆ ∉
    top, bot = 524 - t, 50 + t          # như dấu <
    r = (top - bot) / 2; cy = (top + bot) / 2; k = .5523
    def openC(top, bot, x0=L, x1=R):
        r = (top - bot) / 2; cy = (top + bot) / 2; cx = x0 + r
        return curve([('M', x1, top), ('L', cx, top),
                      ('C', cx - r * k, top, x0, cy + r * k, x0, cy),
                      ('C', x0, cy - r * k, cx - r * k, bot, cx, bot), ('L', x1, bot)])
    sub = stroke(openC(top, bot), T)
    add('subset_', 0x2282, sub)
    sub_line = curve([('M', L, cy), ('L', R - 30, cy)])
    elem = union(sub, stroke(sub_line, T))
    add('element_', 0x2208, elem)
    slash = stroke(poly([(190, -20 + t), (410, 594 - t)]), T * .92)
    add('notelement_', 0x2209, union(elem, slash))
    # ⊆: ⊂ nhỏ lại + gạch dưới như ≤
    le = glyph_path(gs, 'lessequal'); lb = bounds(le)
    under = stroke(poly([(L, lb[1] + t), (R, lb[1] + t)]), T)
    add('reflexsubset_', 0x2286, union(stroke(openC(lb[3] - t, lb[1] + T + 50 + t), T), under))
    # ∪ ∩
    def cup(top, bot):
        r = (R - L) / 2; cx = (L + R) / 2
        return curve([('M', L, top), ('L', L, bot + r), ('C', L, bot + r - r * k, cx - r * k, bot, cx, bot),
                      ('C', cx + r * k, bot, R, bot + r - r * k, R, bot + r), ('L', R, top)])
    add('union_', 0x222A, stroke(cup(top, bot), T))
    def cap_(top, bot):
        r = (R - L) / 2; cx = (L + R) / 2
        return curve([('M', L, bot), ('L', L, top - r), ('C', L, top - r + r * k, cx - r * k, top, cx, top),
                      ('C', cx + r * k, top, R, top - r + r * k, R, top - r), ('L', R, bot)])
    add('intersection_', 0x2229, stroke(cap_(top, bot), T))
    # ≡ ∥ ⊥ ∠ △
    add('equivalence_', 0x2261, union(*[stroke(poly([(L, AX + d), (R, AX + d)]), T) for d in (-T * 1.7, 0, T * 1.7)]))
    add('parallel_', 0x2225, union(*[stroke(poly([(x, t), (x, 714 - t)]), T) for x in (300 - T * 1.15, 300 + T * 1.15)]))
    add('perpendicular_', 0x22A5, union(stroke(poly([(300, t), (300, CAP - t)]), T), stroke(poly([(L, t), (R, t)]), T)))
    add('angle_', 0x2220, stroke(poly([(R, CAP - t - 40), (L, t), (R, t)]), T))
    add('whiteuptriangle_', 0x25B3, stroke(poly([(340, CAP - t), (t + 20, t), (680 - t - 20, t)], True), T * .9), 680)
    # → ⇒ ⇔
    W = 760; l0, r0 = t + 30, W - t - 30
    hd = 150
    add('arrowright_', 0x2192, union(stroke(poly([(l0, AX), (r0 - 10, AX)]), T), stroke(poly([(r0 - hd, AX + hd), (r0, AX), (r0 - hd, AX - hd)]), T)), W)
    g2 = T * 0.95
    def dbl(x0, x1): return [poly([(x0, AX + g2), (x1, AX + g2)]), poly([(x0, AX - g2), (x1, AX - g2)])]
    hd2 = 210
    head_r = poly([(r0 - hd2, AX + hd2), (r0, AX), (r0 - hd2, AX - hd2)])
    head_l = poly([(l0 + hd2, AX + hd2), (l0, AX), (l0 + hd2, AX - hd2)])
    add('arrowdblright_', 0x21D2, union(*[stroke(q, T) for q in dbl(l0, r0 - g2 * 1.05) + [head_r]]), W)
    W2 = 900; r2 = W2 - t - 30
    head_r2 = poly([(r2 - hd2, AX + hd2), (r2, AX), (r2 - hd2, AX - hd2)])
    add('arrowdblboth_', 0x21D4, union(*[stroke(q, T) for q in dbl(l0 + g2 * 1.05, r2 - g2 * 1.05) + [head_r2, head_l]]), W2)
    # ℕ ℤ ℚ ℝ: rạch một khe giữa nét đứng/chéo (kiểu chữ kép)
    def stem_centers(p, ys, pick):
        pts = []
        for y in ys:
            s = spans(p, y)
            if s: a, b = pick(s); pts.append(((a + b) / 2, y, b - a))
        return pts
    def dbl_letter(src, uni, pick, y0, y1, n=24):
        p = glyph_path(gs, src); b = bounds(p)
        ys = [y0 + (y1 - y0) * i / (n - 1) for i in range(n)]
        pts = stem_centers(p, ys, pick)
        w = min(q[2] for q in pts)
        slit = stroke(poly([(x, y) for x, y, _ in pts]), w * .26)
        add('dbl' + src + '_', uni, diff(p, slit), gs[src].width)
        return p
    def slit_letter(src, uni, slit_center_path, y_meas):
        p = glyph_path(gs, src)
        sp = spans(p, y_meas)[0]; w = sp[1] - sp[0]
        add('dbl' + src + '_', uni, diff(p, stroke(slit_center_path(sp), w * .24)), gs[src].width)
    # ℕ ℝ: khe thẳng đứng giữa nét đứng trái
    for src, uni in (('N', 0x2115), ('R', 0x211D)):
        slit_letter(src, uni, lambda sp: poly([((sp[0] + sp[1]) / 2, 75), ((sp[0] + sp[1]) / 2, CAP - 75)]), 200)
    # ℚ: cung tròn bên trái lòng chữ
    pq = glyph_path(gs, 'Q'); qb = bounds(pq); qy = (CAP + 0) / 2
    qs = spans(pq, qy)[0]; qx = (qs[0] + qs[1]) / 2; qcx = (qb[0] + qb[2]) / 2
    rx = qcx - qx; ry = (CAP / 2) - (qs[1] - qs[0]) / 2
    arc = [(qcx - rx * math.cos(a), qy + ry * math.sin(a)) for a in [math.radians(d) for d in range(-50, 51, 5)]]
    slit_letter('Q', 0x211A, lambda sp: poly(arc), qy)
    # ℤ: khe thẳng dọc nét chéo
    pz = glyph_path(gs, 'Z')
    za, zb = spans(pz, CAP * .35)[0], spans(pz, CAP * .65)[0]
    p1 = ((za[0] + za[1]) / 2, CAP * .35); p2 = ((zb[0] + zb[1]) / 2, CAP * .65)
    dx = (p2[0] - p1[0]) / (p2[1] - p1[1])
    ya, yb = 150, CAP - 150
    slit_letter('Z', 0x2124, lambda sp: poly([(p1[0] + (ya - p1[1]) * dx, ya), (p1[0] + (yb - p1[1]) * dx, yb)]), CAP * .5)
    # α β
    alpha = union(
        stroke(curve([('M', 250, XH - t), ('C', 140, XH - t, L + 10, 360, L + 10, 242), ('C', L + 10, 120, 140, t, 250, t),
                      ('C', 360, t, 410, 150, 430, 242), ('C', 450, 330, 480, 420, 520, XH - t + 20)]), T),
        stroke(curve([('M', 250, XH - t), ('C', 360, XH - t, 410, 330, 430, 242), ('C', 450, 150, 480, t, 540, t + 10)]), T))
    add('alpha_', 0x03B1, alpha, 610)
    sx = L + 10
    beta = stroke(curve([('M', sx, -190 + t), ('L', sx, 520), ('C', sx, 620, 190, 714 - t, 280, 714 - t),
                         ('C', 370, 714 - t, 430, 650, 430, 560), ('C', 430, 470, 370, 410, 270, 410),
                         ('C', 410, 410, 480, 340, 480, 235), ('C', 480, 120, 400, t, 290, t),
                         ('C', 220, t, 170, 40, sx, 110)]), T)
    add('beta_', 0x03B2, beta, 570)
    # ⁿ: n thu nhỏ như số mũ, làm đậm cho bằng nét ⁴
    nn = glyph_path(gs, 'n', (0.6, 0, 0, 0.6, 10, 282))
    fb = BoundsPen(gs); gs['four.dnom'].draw(fb)
    nb = stroke(nn, T * 0.16, pathops.LineCap.ROUND_CAP); add('nsuperior_', 0x207F, union(nn, nb), int(gs['n'].width * .6 + 30))
    for nm, src, uni in (('plussuperior_', 'plus', 0x207A), ('minussuperior_', 'minus', 0x207B)):
        q = glyph_path(gs, src, (0.6, 0, 0, 0.6, 0, 325))
        add(nm, uni, union(q, stroke(q, T * 0.16)), 380)
    tl = glyph_path(gs, 'asciitilde'); tb = bounds(tl); tw = gs['asciitilde'].width
    sc = 1.3; cx0 = (tb[0] + tb[2]) / 2; cy0 = (tb[1] + tb[3]) / 2
    tl2 = glyph_path(gs, 'asciitilde', (-sc, 0, 0, sc, tw / 2 + sc * cx0, AX - sc * cy0))
    add('reversedtilde_', 0x223D, tl2, tw)
    # ∛: dấu căn + số 3 nhỏ ở móc
    rad = glyph_path(gs, 'radical')
    three = glyph_path(gs, 'three.dnom', (0.78, 0, 0, 0.78, -10, 300))
    cut = stroke(three, T * .5)
    add('cuberoot_', 0x221B, union(diff(rad, cut), three), 600)

    # ghi vào font
    glyf = f['glyf']; hmtx = f['hmtx']; order = f.getGlyphOrder()
    for name, (uni, p, adv) in new.items():
        g = to_glyph(p); glyf[name] = g
        b = bounds(p); hmtx[name] = (int(round(adv)), int(round(b[0])))
    # ⅓ ghép như ½
    from fontTools.ttLib.tables._g_l_y_f import Glyph
    g = Glyph(); g.numberOfContours = -1; g.components = []
    for n, x, y in (('one.dnom', 0, 282), ('fraction', 396, 0), ('three.dnom', 607, 0)):
        c = GlyphComponent(); c.glyphName = n; c.x = x; c.y = y; c.flags = 0; g.components.append(c)
    glyf['onethird_'] = g; hmtx['onethird_'] = hmtx['onehalf']
    new['onethird_'] = (0x2153, None, 0)
    f.setGlyphOrder(glyf.glyphOrder)
    for tb in f['cmap'].tables:
        if tb.isUnicode():
            for name, (uni, _, _) in new.items():
                if uni <= 0xFFFF or tb.format == 12: tb.cmap[uni] = name
    if 'post' in f: f['post'].formatType = 3.0
    for k in ('GSUB', 'GPOS', 'GDEF'):  # không cần cho ký hiệu, tránh lỗi bảng
        pass
    # đổi tên họ phông (OFL: bản sửa đổi đặt tên khác)
    for rec in f['name'].names:
        if rec.nameID in (1, 4, 16, 21):
            rec.string = 'Nunito Toan'
        elif rec.nameID in (3, 6, 20):
            rec.string = 'NunitoToan-' + str(wght)
    tmp = os.path.join(TMP, f'full-{wght}.ttf'); f.save(tmp)
    # cắt chỉ lấy ký hiệu Toán
    unis = [u for u, _, _ in new.values()] + [ord(c) for c in CO_SAN]
    opt = subset.Options(); opt.flavor = 'woff2'; opt.layout_features = []; opt.name_IDs = ['*']; opt.notdef_outline = True
    ft = TTFont(tmp); s = subset.Subsetter(opt); s.populate(unicodes=unis); s.subset(ft)
    out = os.path.join(OUT, f'nunito-toan-{wght}.woff2'); ft.flavor = 'woff2'; ft.save(out)
    print(wght, 'T=', round(T), 'kb', round(os.path.getsize(out) / 1024, 1), 'glyph mới', len(new))
    return [chr(u) for u, _, _ in new.values()]

if __name__ == '__main__':
    for w in (700, 800, 900):
        moi = build(w)
    print('unicode-range:', ','.join('U+%04X' % ord(c) for c in sorted(set(moi + list(CO_SAN)))))
