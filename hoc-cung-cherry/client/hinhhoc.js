/* Hình mẫu "hình học phẳng" (30/11/2026): vẽ SVG từ tọa độ (không TikZ). Đọc tham số: lib/hinhhoc.js.
   \hinhmau{hinh-hoc}{diem=A(0,0),B(4,0),C(1,3); doan=AB,BC,CA; goc=ABC:1,BAC:2; thao=chon; dung=goc:ABC}
   Tự co theo khung (viewBox rộng 340, tính từ tọa độ), nhãn điểm tự đặt ra phía ít nét nhất.
   thao=chon: chạm chỉ để chọn (đổi được) điểm/đoạn/tia/đường/góc, bấm Kiểm tra mới chấm (client/chonkiem.js):
   cái sai trả lại, cái đúng giữ (tô đỏ); sai từ 2 lần thì cái đúng có viền cam gợi ý. Đối tượng thứ i = p.the[i]. */
import { ckTh, ckChon, ckCoChon, ckKiemChon, ckXongChon, ckCls, ckEsc, ckR } from './chonkiem.js';

const HH_W = 340, HH_M = 30, HH_HMAX = 300, HH_PAD = 22;
const HH_TO = ['#9ad8d6', '#ffc98f', '#c9b6f2'];
const hhDung = p => p.dung.map(k => p.the.indexOf(k));

export const hinhHocPick = (p, state, i) => p.thao === 'chon' ? ckChon(state, i, p.dung.length) : '';
export const hinhHocReady = (p, state) => p.thao === 'chon' && ckCoChon(state);
export const hinhHocCheck = (p, state) => ckKiemChon(state, hhDung(p), i => p.the[i]);
export const hinhHocFinish = (p, state) => { if (p.thao === 'chon') ckXongChon(state, hhDung(p)); };

// ---- hình học nhỏ trên tọa độ SVG
const hhSub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const hhAdd = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
const hhLen = a => Math.hypot(a[0], a[1]);
const hhUnit = a => { const l = hhLen(a) || 1; return [a[0] / l, a[1] / l]; };
const hhP = a => ckR(a[0]) + ' ' + ckR(a[1]);
// Các điểm trên cung tâm O, từ A tới tia OB (cung nhỏ; lon: cung lớn), bán kính OA
function hhCungPts(O, A, B, lon, n = 24) {
  const u = hhSub(A, O), r = hhLen(u), w = hhSub(B, O), a0 = Math.atan2(u[1], u[0]);
  let d = Math.atan2(w[1], w[0]) - a0;
  d = Math.atan2(Math.sin(d), Math.cos(d));
  if (lon) d = d > 0 ? d - 2 * Math.PI : d + 2 * Math.PI;
  return Array.from({ length: n + 1 }, (_, k) => [O[0] + r * Math.cos(a0 + d * k / n), O[1] + r * Math.sin(a0 + d * k / n)]);
}
// Đoạn thẳng P + t·d (t trong [t0, t1]) cắt trong hình chữ nhật [x0, y0, x1, y1]: [ta, tb] hoặc null (Liang–Barsky)
function hhClipT(P, d, [x0, y0, x1, y1], t0 = -Infinity, t1 = Infinity) {
  for (const [q, r] of [[-d[0], P[0] - x0], [d[0], x1 - P[0]], [-d[1], P[1] - y0], [d[1], y1 - P[1]]]) {
    if (Math.abs(q) < 1e-12) { if (r < 0) return null; continue; }
    const t = r / q;
    if (q < 0) t0 = Math.max(t0, t); else t1 = Math.min(t1, t);
  }
  return t0 <= t1 ? [t0, t1] : null;
}
const hhDistPS = (q, a, b) => {
  const d = hhSub(b, a), l2 = d[0] * d[0] + d[1] * d[1], t = l2 ? Math.max(0, Math.min(1, ((q[0] - a[0]) * d[0] + (q[1] - a[1]) * d[1]) / l2)) : 0;
  return hhLen(hhSub(q, hhAdd(a, d, t)));
};
// khoảng cách từ hộp chữ [x0, y0, x1, y1] tới đoạn ab (0 nếu cắt)
function hhDistBS(B, a, b) {
  if (hhClipT(a, hhSub(b, a), B, 0, 1)) return 0;
  const cs = [[B[0], B[1]], [B[2], B[1]], [B[0], B[3]], [B[2], B[3]]];
  const inB = q => Math.max(B[0] - q[0], 0, q[0] - B[2]) ** 2 + Math.max(B[1] - q[1], 0, q[1] - B[3]) ** 2;
  return Math.min(...cs.map(c => hhDistPS(c, a, b)), Math.sqrt(inB(a)), Math.sqrt(inB(b)));
}
// Tên điểm như MathJax: chữ nghiêng, số là chỉ số dưới, phẩy là dấu phẩy trên (A′)
const hhTen = t => { const [, c, d, q] = /^([A-Za-z])(\d?)('*)$/.exec(t) || [, t, '', '']; return ckEsc(c) + (d ? `<tspan font-size="11" dy="4" font-style="normal">${d}</tspan>` : '') + (q ? `<tspan${d ? ' dy="-4"' : ''}>${'′'.repeat(q.length)}</tspan>` : ''); };
const hhTenW = t => (/^[MWmw]/.test(t) ? 15 : 12.5) + (/\d/.test(t) ? 6 : 0) + (t.match(/'/g) || []).length * 5;

function hhGeo(p) {
  const at = {};
  for (const d of p.diem) at[d.ten] = [d.x, d.y];
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  const grow = (x, y) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); };
  for (const d of p.diem) grow(d.x, d.y);
  for (const c of p.tron) { const [x, y] = at[c.o]; grow(x - c.r, y - c.r); grow(x + c.r, y + c.r); }
  // đường thẳng vượt qua hai điểm của nó một chút (chừa chỗ cho tên đường, tên điểm ở hai đầu)
  for (const l of p.duong) { const [ax, ay] = at[l.a], [bx, by] = at[l.b], k = l.ten ? 0.3 : 0.15; grow(ax - (bx - ax) * k, ay - (by - ay) * k); grow(bx + (bx - ax) * k, by + (by - ay) * k); }
  for (const c of p.cung || []) for (const q of hhCungPts(at[c.o], at[c.a], at[c.b], c.lon)) grow(q[0], q[1]);
  if (!(x1 >= x0)) { x0 = y0 = 0; x1 = y1 = 1; }
  const w = Math.max(x1 - x0, 1e-6), h = Math.max(y1 - y0, 1e-6);
  const s = Math.min((HH_W - 2 * HH_M) / w, (HH_HMAX - 2 * HH_M) / h, 90);
  const gx = (HH_W - w * s) / 2, H = Math.max(h * s + 2 * HH_M, 90), gy = (H - h * s) / 2;
  const px = ([x, y]) => [gx + (x - x0) * s, gy + (y1 - y) * s];
  const P = {};
  for (const k in at) P[k] = px(at[k]);
  const clip = [Math.max(4, gx - HH_PAD), Math.max(4, gy - HH_PAD), Math.min(HH_W - 4, gx + w * s + HH_PAD), Math.min(H - 4, gy + h * s + HH_PAD)];
  return { s, H, P, clip };
}

// Mọi nét của hình (trên tọa độ SVG): shape[khóa] để tô khi chọn, obs = các đoạn nhỏ để nhãn né
function hhShapes(p, g) {
  const { P } = g, shape = {}, obs = [], marks = [];
  const seg = (k, a, b) => { shape[k] = { seg: [a, b], dut: (p.dut || []).includes(k) }; obs.push([a, b]); };
  for (const [a, b] of p.doan) seg('doan.' + a + b, P[a], P[b]);
  for (const [o, x] of p.tia) {
    const d = hhSub(P[x], P[o]), t = hhClipT(P[o], d, g.clip, 0);
    seg('tia.' + o + x, P[o], hhAdd(P[o], d, t ? Math.max(t[1], 1) : 1));
  }
  for (const l of p.duong) {
    const d = hhSub(P[l.b], P[l.a]), t = hhClipT(P[l.a], d, g.clip) || [0, 1];
    seg('duong.' + l.a + l.b, hhAdd(P[l.a], d, Math.min(t[0], 0)), hhAdd(P[l.a], d, Math.max(t[1], 1)));
  }
  // góc: cung (nhiều cung lồng nhau, góc vuông là ô vuông). Góc chứa góc khác cùng đỉnh thì cung xa hơn.
  const gocs = p.goc.map(q => {
    const O = P[q.o], u = hhUnit(hhSub(P[q.a], O)), w = hhUnit(hhSub(P[q.b], O));
    const th = Math.acos(Math.max(-1, Math.min(1, u[0] * w[0] + u[1] * w[1]))), cross = u[0] * w[1] - u[1] * w[0];
    return { q, O, u, w, th, sweep: cross > 0 ? 1 : 0, a0: Math.atan2(u[1], u[0]), side: Math.min(hhLen(hhSub(P[q.a], O)), hhLen(hhSub(P[q.b], O))) };
  });
  const inside = (G, v) => { // tia v nằm trong góc G (kể cả cạnh)
    const a = Math.atan2(v[1], v[0]);
    let d = (a - G.a0) * (G.sweep ? 1 : -1);
    d = ((d % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
    return d <= G.th + 1e-6;
  };
  for (const G of gocs) {
    G.lvl = gocs.filter(H => H !== G && H.q.o === G.q.o && H.th < G.th - 1e-6 && inside(G, H.u) && inside(G, H.w)).length;
    let r = 25 + 13 * G.lvl;
    r = Math.max(r, Math.min(15 / G.th, 46));
    G.r = Math.max(10, Math.min(r, G.side * 0.45 + 13 * G.lvl));
    const at = (rr, v) => hhAdd(G.O, v, rr), arc = rr => `M${hhP(at(rr, G.u))}A${ckR(rr)} ${ckR(rr)} 0 0 ${G.sweep} ${hhP(at(rr, G.w))}`;
    G.out = G.r + (G.q.v ? 0 : Math.max(0, G.q.n - 1) * 4);
    if (G.q.v) {
      const q = Math.min(13, G.side * 0.3), c = hhAdd(at(q, G.u), G.w, q);
      G.d = `M${hhP(at(q, G.u))}L${hhP(c)}L${hhP(at(q, G.w))}`;
      G.out = q * 1.4;
      obs.push([at(q, G.u), c], [c, at(q, G.w)]);
    } else {
      G.d = Array.from({ length: G.q.n }, (_, k) => arc(G.r + k * 4)).join('');
      for (let k = 0; k < Math.max(1, G.q.n); k++) for (let j = 0; j < 6; j++) { // góc :0 cũng chừa chỗ (cung mờ khi chạm chọn)
        const rot = (v, t) => [v[0] * Math.cos(t) - v[1] * Math.sin(t), v[0] * Math.sin(t) + v[1] * Math.cos(t)], sg = G.sweep ? 1 : -1;
        obs.push([at(G.r + k * 4, rot(G.u, sg * G.th * j / 6)), at(G.r + k * 4, rot(G.u, sg * G.th * (j + 1) / 6))]);
      }
    }
    // vùng tô khi chọn (hình quạt) và vùng chạm (quạt rộng hơn, ≥ 44)
    const fan = rr => `M${hhP(G.O)}L${hhP(at(rr, G.u))}A${ckR(rr)} ${ckR(rr)} 0 0 ${G.sweep} ${hhP(at(rr, G.w))}Z`;
    G.hl = fan(G.out + 5);
    G.hitR = Math.max(G.out + 14, Math.min(Math.max(G.out + 20, 46), G.side * 0.6)); // không lấn sang góc ở đỉnh kế bên
    G.hit = fan(G.hitR);
    shape['goc.' + G.q.a + G.q.o + G.q.b] = { goc: G };
  }
  // gạch cạnh bằng nhau, mũi tên song song (ở giữa AB, theo chiều A → B)
  for (const [key, list] of [['canh', p.canh], ['songsong', p.songsong]]) for (const m of list) {
    const A = P[m.a], B = P[m.b], d = hhUnit(hhSub(B, A)), nr = [-d[1], d[0]];
    // ở giữa AB; chỗ giữa vướng nét khác (vd cát tuyến cắt đường song song) thì dời dọc AB tới chỗ thoáng nhất
    const offLine = q => Math.abs((q[0] - A[0]) * nr[0] + (q[1] - A[1]) * nr[1]) > 0.5;
    const near = obs.filter(([u, v]) => offLine(u) || offLine(v)), dots = Object.values(P);
    const clear = t => { const q = hhAdd(A, hhSub(B, A), t); return Math.min(...near.map(([u, v]) => hhDistPS(q, u, v)), ...dots.map(o => hhLen(hhSub(q, o)))); };
    let t = 0.5;
    if (clear(t) < 30) for (const x of [0.4, 0.6, 0.3, 0.7, 0.22, 0.78]) if (clear(x) > clear(t) + 0.5) t = x;
    const M = hhAdd(A, hhSub(B, A), t);
    for (let k = 0; k < m.n; k++) {
      if (key === 'canh') {
        const c = hhAdd(M, d, (k - (m.n - 1) / 2) * 4.5);
        marks.push(`M${hhP(hhAdd(c, nr, -6.5))}L${hhP(hhAdd(c, nr, 6.5))}`);
        obs.push([hhAdd(c, nr, -6.5), hhAdd(c, nr, 6.5)]);
      } else {
        const tip = hhAdd(M, d, (k - (m.n - 1) / 2) * 6 + 3), b = hhAdd(tip, d, -6.5);
        marks.push(`M${hhP(hhAdd(b, nr, 5))}L${hhP(tip)}L${hhP(hhAdd(b, nr, -5))}`);
        obs.push([hhAdd(b, nr, 5), tip], [tip, hhAdd(b, nr, -5)]);
      }
    }
  }
  // đường tròn
  const trons = p.tron.map(c => {
    const O = P[c.o], R = c.r * g.s;
    for (let j = 0; j < 36; j++) obs.push([hhAdd(O, [Math.cos(j * Math.PI / 18), Math.sin(j * Math.PI / 18)], R), hhAdd(O, [Math.cos((j + 1) * Math.PI / 18), Math.sin((j + 1) * Math.PI / 18)], R)]);
    return [O, R];
  });
  // cung tròn rời: đường gấp khúc ngắn làm chỗ né cho nhãn; vẽ bằng lệnh A
  const cungs = (p.cung || []).map(c => {
    const pts = hhCungPts(P[c.o], P[c.a], P[c.b], c.lon), r = hhLen(hhSub(P[c.a], P[c.o]));
    for (let j = 0; j < pts.length - 1; j++) obs.push([pts[j], pts[j + 1]]);
    const u = hhSub(pts[0], P[c.o]), w = hhSub(pts.at(-1), P[c.o]), a0 = Math.atan2(u[1], u[0]);
    let d = Math.atan2(pts[1][1] - P[c.o][1], pts[1][0] - P[c.o][0]) - a0;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    return { d: `M${hhP(pts[0])}A${ckR(r)} ${ckR(r)} 0 ${c.lon ? 1 : 0} ${d > 0 ? 1 : 0} ${hhP(pts.at(-1))}`, dut: c.dut, w };
  });
  for (const d of p.diem) if (!d.an) shape['diem.' + d.ten] = { pt: P[d.ten] };
  return { shape, obs, marks, gocs, trons, cungs };
}

// Đặt nhãn: thử các hướng quanh điểm neo, chọn hướng ít đè nét/nhãn khác, không ra ngoài khung, ưu tiên hướng ra ngoài hình
// q nằm trong hình quạt của góc G (bán kính tới cung ngoài cùng + 5)
function hhInFan(G, q) {
  const v = hhSub(q, G.O), l = hhLen(v);
  if (l > G.out + 5 || l < 1e-6) return false;
  let d = (Math.atan2(v[1], v[0]) - G.a0) * (G.sweep ? 1 : -1);
  d = ((d % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
  return d < G.th;
}
function hhPlace(anchors, w, h, dirs, gap, ctx, away) {
  let best = null;
  const list = typeof anchors[0] === 'number' ? [anchors] : anchors;
  for (const anchor of list) for (const [u, ring] of dirs.flatMap(u => ctx.ring ? [[u, 0], [u, ctx.ring]] : [[u, 0]])) {
    const dist = gap + ring + Math.abs(u[0]) * w / 2 + Math.abs(u[1]) * h / 2, c = hhAdd(anchor, u, dist);
    const B = [c[0] - w / 2, c[1] - h / 2, c[0] + w / 2, c[1] + h / 2];
    let pen = 0;
    for (const [a, b] of ctx.obs) { const d = hhDistBS(B, a, b); if (d < 3) pen += 30 + (3 - d) * 8; }
    for (const [q, r] of ctx.dots) { if (q === list[0]) continue; const d = hhDistBS(B, q, q) - r; if (d < 2) pen += 40; }
    for (const D of ctx.boxes) {
      if (B[0] < D[2] + 2 && D[0] < B[2] + 2 && B[1] < D[3] + 2 && D[1] < B[3] + 2) pen += 80;
      else if (B[0] < D[2] + 7 && D[0] < B[2] + 7 && B[1] < D[3] + 5 && D[1] < B[3] + 5) pen += 25; // sát nhãn khác: đọc dính chữ
    }
    pen += 12 * (Math.max(0, 2 - B[0]) + Math.max(0, B[2] - HH_W + 2) + Math.max(0, 2 - B[1]) + Math.max(0, B[3] - ctx.H + 2));
    // nhãn không nằm trong vùng cung góc (che cung, che chỗ chạm chọn góc)
    for (const G of ctx.fans) if ([[c[0], c[1]], [B[0], B[1]], [B[2], B[1]], [B[0], B[3]], [B[2], B[3]]].some(q => hhInFan(G, q))) pen += 35;
    if (ring) pen += 8;
    if (away) pen -= 6 * (u[0] * away[0] + u[1] * away[1]);
    if (!best || pen < best.pen - 1e-9) best = { pen, c, B };
  }
  ctx.boxes.push(best.B);
  return best.c;
}
const HH_DIRS = Array.from({ length: 16 }, (_, k) => [Math.cos(k * Math.PI / 8), Math.sin(k * Math.PI / 8)]);

export function hinhHoc(p, state = {}, { live = false } = {}) {
  const th = state.th || ckTh({}), g = hhGeo(p), R = ckR, { P } = g;
  const { shape, obs, marks, gocs, trons, cungs } = hhShapes(p, g);
  const chon = p.thao === 'chon', dung = chon ? hhDung(p) : [];
  const vis = p.diem.filter(d => !d.an);
  const ctx = { fans: gocs, obs, dots: vis.filter(d => !d.nho).map(d => [P[d.ten], 4]), boxes: [], H: g.H };
  const cen = vis.reduce((c, d) => [c[0] + P[d.ten][0] / vis.length, c[1] + P[d.ten][1] / vis.length], [0, 0]);
  let svg = `<svg class="hs hh" viewBox="0 0 ${HH_W} ${R(g.H)}" role="img" aria-label="Hình vẽ ${ckEsc(vis.map(d => d.ten).join(', '))}">`;
  // vùng tô nhạt
  p.to.forEach((poly, k) => { svg += `<path d="M${poly.map(n => hhP(P[n])).join('L')}Z" fill="${HH_TO[k % 3]}" fill-opacity=".38"/>`; });
  // lớp tô dưới nét: đang chọn (vàng), đã đúng (đỏ nhạt), gợi ý (cam đứt), vừa sai (nhấp nháy)
  const under = (i, cls) => {
    const sh = shape[p.the[i]];
    if (!sh) return '';
    if (sh.seg) return `<path class="${cls}" d="M${hhP(sh.seg[0])}L${hhP(sh.seg[1])}" stroke-width="10" stroke-linecap="round" fill="none"/>`;
    if (sh.goc) return `<path class="${cls}" d="${sh.goc.hl}"/>`;
    return `<circle class="${cls}" cx="${R(sh.pt[0])}" cy="${R(sh.pt[1])}" r="10"/>`;
  };
  if (chon) {
    if (live && th.wrongs >= 2) for (const i of dung) if (!th.lock.includes(i)) svg += under(i, 'hh-glow');
    for (const i of th.sel) svg += under(i, 'hh-sel');
    for (const i of th.lock) svg += under(i, 'hh-done');
    for (const i of th.bad || []) svg += under(i, 'hh-bad');
  }
  // đường tròn, nét, gạch/mũi tên, cung góc
  for (const [O, r] of trons) svg += `<circle cx="${R(O[0])}" cy="${R(O[1])}" r="${R(r)}" class="hh-net" fill="none"/>`;
  const lineD = Object.values(shape).filter(s => s.seg && !s.dut).map(s => `M${hhP(s.seg[0])}L${hhP(s.seg[1])}`).join('');
  if (lineD) svg += `<path class="hh-net" d="${lineD}" fill="none" stroke-linecap="round"/>`;
  const dutD = Object.values(shape).filter(s => s.seg && s.dut).map(s => `M${hhP(s.seg[0])}L${hhP(s.seg[1])}`).join('');
  if (dutD) svg += `<path class="hh-net hh-dut" d="${dutD}" fill="none" stroke-dasharray="7 5"/>`;
  for (const c of cungs) svg += `<path class="hh-net${c.dut ? ' hh-dut' : ''}" d="${c.d}" fill="none" stroke-linecap="round"${c.dut ? ' stroke-dasharray="7 5"' : ''}/>`;
  if (marks.length) svg += `<path class="hh-mark" d="${marks.join('')}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  for (const G of gocs) {
    if (G.q.n || G.q.v) svg += `<path class="hh-cung" d="${G.d}" fill="none"/>`;
    else if (live && chon && shape['goc.' + G.q.a + G.q.o + G.q.b]) svg += `<path class="hh-cung hh-ghost" d="M${hhP(hhAdd(G.O, G.u, G.r))}A${R(G.r)} ${R(G.r)} 0 0 ${G.sweep} ${hhP(hhAdd(G.O, G.w, G.r))}" fill="none"/>`;
  }
  // nét đã chấm đúng: tô đỏ lên trên
  if (chon) for (const i of th.lock) {
    const sh = shape[p.the[i]];
    if (sh?.seg) svg += `<path class="hh-ok" d="M${hhP(sh.seg[0])}L${hhP(sh.seg[1])}" fill="none" stroke-linecap="round"/>`;
    else if (sh?.goc) svg += `<path class="hh-ok hh-okc" d="${sh.goc.q.n || sh.goc.q.v ? sh.goc.d : `M${hhP(hhAdd(sh.goc.O, sh.goc.u, sh.goc.r))}A${R(sh.goc.r)} ${R(sh.goc.r)} 0 0 ${sh.goc.sweep} ${hhP(hhAdd(sh.goc.O, sh.goc.w, sh.goc.r))}`}" fill="none"/>`;
  }
  // nhãn: số đo góc, tên điểm, rồi tên đường thẳng (né nét và nhãn đã đặt)
  let labels = '';
  for (const G of gocs) if (G.q.nhan) {
    // trên tia phân giác của góc; vướng nét (vd tia phân giác thật) thì lệch về một cạnh
    const w = 8 * [...G.q.nhan].length + 4, sg = G.sweep ? 1 : -1;
    const dirs = [0.5, 0.32, 0.68, 0.2, 0.8].map(f => { const t = sg * G.th * f; return [G.u[0] * Math.cos(t) - G.u[1] * Math.sin(t), G.u[0] * Math.sin(t) + G.u[1] * Math.cos(t)]; });
    const c = hhPlace(G.O, w, 13, dirs, G.out + 4, ctx);
    labels += `<text class="hs-so hs-halo hh-do" x="${R(c[0])}" y="${R(c[1] + 4.5)}" font-size="14" text-anchor="middle">${ckEsc(G.q.nhan)}</text>`;
  }
  for (const d of vis) {
    const A = P[d.ten], away = hhLen(hhSub(A, cen)) > 1 ? hhUnit(hhSub(A, cen)) : null;
    ctx.ring = Math.max(0, ...gocs.filter(G => G.O === A).map(G => G.out + 2)); // quanh đỉnh góc: thử cả vòng ngoài cung
    const c = hhPlace(A, hhTenW(d.ten), 14, HH_DIRS, d.nho ? 3 : 5, ctx, away);
    ctx.ring = 0;
    labels += `<text class="hs-so hs-it hs-halo" x="${R(c[0])}" y="${R(c[1] + 5.5)}" font-size="17" text-anchor="middle">${hhTen(d.ten)}</text>`;
  }
  for (const l of p.duong) if (l.ten) {
    const [a, b] = shape['duong.' + l.a + l.b].seg, d = hhUnit(hhSub(b, a)), nr = [-d[1], d[0]];
    const c = hhPlace([hhAdd(b, d, -10), hhAdd(a, d, 10)], hhTenW(l.ten), 14, [nr, [-nr[0], -nr[1]]], 4, ctx); // sau tên điểm: điểm được ưu tiên chỗ
    labels += `<text class="hs-so hs-it hs-halo" x="${R(c[0])}" y="${R(c[1] + 5.5)}" font-size="17" text-anchor="middle">${hhTen(l.ten)}</text>`;
  }
  // chấm điểm (tên chữ thường là tên tia/đường: không chấm); điểm đã đúng chấm đỏ to
  for (const d of vis) if (!d.nho) {
    const ok = chon && th.lock.includes(p.the.indexOf('diem.' + d.ten));
    svg += `<circle cx="${R(P[d.ten][0])}" cy="${R(P[d.ten][1])}" r="${ok ? 5 : 3.2}" fill="${ok ? '#e5484d' : '#14323a'}"${ok ? ' stroke="#fff" stroke-width="1.5"' : ''}/>`;
  }
  svg += labels;
  // vùng chạm (chỉ khi đang làm): đoạn/tia/đường (dải rộng 44, bỏ hai đầu), góc (quạt, góc nhỏ nằm trên), điểm (tròn r = 22) trên cùng
  if (live && chon) {
    const tok = (i, inner, name) => {
      if (i < 0 || th.lock.includes(i)) return '';
      const sel = th.sel.includes(i);
      return `<g class="${ckCls(th, i, { live, sel })} hh-tok" data-tok="${i}" tabindex="0" role="button" aria-pressed="${sel}" aria-label="${ckEsc(name)}">${inner}</g>`;
    };
    const NAME = { diem: 'Điểm', doan: 'Đoạn thẳng', tia: 'Tia', duong: 'Đường thẳng', goc: 'Góc' };
    const items = p.the.map((k, i) => ({ k, i, sh: shape[k], name: NAME[k.split('.')[0]] + ' ' + k.split('.')[1] }));
    for (const { i, sh, name } of items) if (sh?.seg) {
      const [a, b] = sh.seg, L = hhLen(hhSub(b, a)), d = hhUnit(hhSub(b, a)), cut = Math.min(20, L / 4), nr = [-d[1] * 22, d[0] * 22];
      const a1 = hhAdd(a, d, cut), b1 = hhAdd(b, d, -cut);
      svg += tok(i, `<path class="hs-hit" d="M${hhP(hhAdd(a1, nr))}L${hhP(hhAdd(b1, nr))}L${hhP(hhAdd(b1, nr, -1))}L${hhP(hhAdd(a1, nr, -1))}Z"/>`, name);
    }
    for (const { i, sh, name } of items.filter(o => o.sh?.goc).sort((x, y) => y.sh.goc.hitR - x.sh.goc.hitR)) svg += tok(i, `<path class="hs-hit" d="${sh.goc.hit}"/>`, name);
    for (const { i, sh, name } of items) if (sh?.pt) svg += tok(i, `<circle class="hs-hit" cx="${R(sh.pt[0])}" cy="${R(sh.pt[1])}" r="22"/>`, name);
  }
  return `<div class="th-wrap">${svg}</svg></div>`;
}
