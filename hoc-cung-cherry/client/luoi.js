/* Hình mẫu "lưới ô vuông" (01/12/2026): đa giác theo đỉnh lưới, ô tô sẵn, trục đối xứng. Đọc tham số: lib/luoi.js (luoiFields).
   \hinhmau{luoi}{rong=6; cao=5; hinh=1,1 5,1 5,4 1,4; thao=to; dung=trong}          tô các ô trong hình (đếm diện tích)
   \hinhmau{luoi}{hinh=0,0 4,0 4,3 0,3; nhan=A,B,C,D; thao=chon; dung=AB,CD}         chạm cạnh/đỉnh
   \hinhmau{luoi}{hinh=1,1 5,1 5,4 1,4; thao=truc; truc=x=3|y=2.5|1,1 5,4}           chạm các trục đối xứng
   \hinhmau{luoi}{rong=6; cao=4; to=0-1,0 2,0-2; truc=x=3; thao=anh}                tô ô để được hình đối xứng qua trục
   \hinhmau{luoi}{hinh=1,1 4,1 5,3 2,3; thao=tam}                                    chạm tâm đối xứng
   Mọi thao tác: chạm chỉ để chọn (chạm lại để bỏ), bấm Kiểm tra mới chấm (client/chonkiem.js). Đối tượng thứ i = p.the[i],
   p.loai cho biết là ô ('o'), điểm ('diem'), đường ('duong') hay đỉnh/cạnh của hình ('hinh'). */
import { ckTh, ckChon, ckCoChon, ckKiemChon, ckXongChon, ckCls, ckEsc, ckR } from './chonkiem.js';

const LU_W = 340, LU_TO = ['#ffc98f', '#9ad8d6', '#c9b6f2'];
const luSo = k => k.split(',').map(Number);

export function luoiPick(p, state, i) {
  if (!p.loai || i < 0 || i >= p.the.length) return '';
  return ckChon(state, i, p.loai === 'o' ? p.the.length : p.dung.length); // ô: chọn bao nhiêu cũng được; điểm, đường: tối đa bằng số cái đúng
}
export const luoiReady = (p, state) => !!p.loai && ckCoChon(state);
export function luoiCheck(p, state) {
  if (!p.dem) return ckKiemChon(state, p.dung, i => p.the[i]);
  // tô đủ số ô (dang=chu-nhat/vuong: các ô tạo thành hình chữ nhật/vuông): sai thì giữ nguyên để sửa
  const th = ckTh(state), sel = th.sel, n = sel.length;
  th.bad = [];
  let key = n > p.dem ? 'thua' : n < p.dem ? 'thieu' : '';
  if (!key && p.dang) {
    const cs = sel.map(i => luSo(p.the[i])), xs = cs.map(c => c[0]), ys = cs.map(c => c[1]);
    const w = Math.max(...xs) - Math.min(...xs) + 1, h = Math.max(...ys) - Math.min(...ys) + 1;
    if (w * h !== n || (p.dang === 'vuong' && w !== h)) key = 'dang';
  }
  if (key) { th.wrongs++; return 'sai:' + key; }
  th.lock = sel.slice(); th.placed = sel.map(i => [i, i]); th.sel = [];
  state.correct = true;
  return '';
}
export function luoiFinish(p, state) { if (p.loai) ckXongChon(state, p.dung); }

// Đoạn P + t·d cắt trong hình chữ nhật B: [ta, tb] (Liang–Barsky)
function luClip(P, d, [x0, y0, x1, y1]) {
  let t0 = -Infinity, t1 = Infinity;
  for (const [q, r] of [[-d[0], P[0] - x0], [d[0], x1 - P[0]], [-d[1], P[1] - y0], [d[1], y1 - P[1]]]) {
    if (Math.abs(q) < 1e-12) { if (r < 0) return null; continue; }
    const t = r / q;
    if (q < 0) t0 = Math.max(t0, t); else t1 = Math.min(t1, t);
  }
  return t0 <= t1 ? [t0, t1] : null;
}
const luP = q => ckR(q[0]) + ' ' + ckR(q[1]);
// Dải chạm dọc đoạn ab (bỏ hai đầu một đoạn cut), nửa bề rộng hw
function luDai(a, b, hw, cut) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [-d[1] * hw, d[0] * hw];
  const a1 = [a[0] + d[0] * cut, a[1] + d[1] * cut], b1 = [b[0] - d[0] * cut, b[1] - d[1] * cut];
  return `M${luP([a1[0] + n[0], a1[1] + n[1]])}L${luP([b1[0] + n[0], b1[1] + n[1]])}L${luP([b1[0] - n[0], b1[1] - n[1]])}L${luP([a1[0] - n[0], a1[1] - n[1]])}Z`;
}
// Tên điểm kiểu MathJax (chữ nghiêng, số là chỉ số dưới, phẩy là dấu phẩy trên)
const luTen = t => { const [, c, d, q] = /^([A-Za-z])(\d?)('*)$/.exec(t) || [, t, '', '']; return ckEsc(c) + (d ? `<tspan font-size="11" dy="4" font-style="normal">${d}</tspan>` : '') + (q ? `<tspan${d ? ' dy="-4"' : ''}>${'′'.repeat(q.length)}</tspan>` : ''); };

export function luoiGeo(p) {
  const u = Math.min(44, 312 / p.rong, 300 / p.cao), gw = p.rong * u, gh = p.cao * u;
  const x0 = (LU_W - gw) / 2, y0 = 24, H = y0 + gh + 24 + (p.thao === 'to' ? 26 : 0);
  return { u, x0, y0, gw, gh, H, X: ([x, y]) => [x0 + x * u, y0 + (p.cao - y) * u] };
}

export function luoi(p, state = {}, { live = false } = {}) {
  const th = state.th || ckTh({}), g = luoiGeo(p), { u, x0, y0, gw, gh, X } = g, R = ckR;
  const on = !!p.loai, dung = on ? p.dung : [];
  const box = [x0 - 10, y0 - 10, x0 + gw + 10, y0 + gh + 10];
  let svg = `<svg class="hs lu" viewBox="0 0 ${LU_W} ${R(g.H)}" role="img" aria-label="Lưới ô vuông ${p.rong} × ${p.cao}">`;
  // ô tô sẵn
  for (const k of p.o) { const [x, y] = luSo(k), [sx, sy] = X([x, y + 1]); svg += `<rect x="${R(sx)}" y="${R(sy)}" width="${R(u)}" height="${R(u)}" fill="#9ad8d6"/>`; }
  // ô chạm được (tô ô, hoàn thiện hình đối xứng): nằm dưới nét lưới
  if (p.loai === 'o') p.the.forEach((k, i) => {
    const [x, y] = luSo(k), [sx, sy] = X([x, y + 1]), sel = th.sel.includes(i), lock = th.lock.includes(i);
    if (!live && !sel && !lock) return;
    const glow = live && !p.dem && th.wrongs >= 2 && dung.includes(i);
    svg += `<g class="${ckCls(th, i, { live, sel, glow })} hh-tok" data-tok="${i}"${live && !lock ? ` tabindex="0" role="button" aria-pressed="${sel}" aria-label="Ô cột ${x + 1}, hàng ${y + 1}"` : ''}>` +
      `<rect class="lu-o" x="${R(sx + 1)}" y="${R(sy + 1)}" width="${R(u - 2)}" height="${R(u - 2)}" rx="3"/></g>`;
  });
  // nét lưới
  let grid = '';
  for (let x = 0; x <= p.rong; x++) grid += `M${R(x0 + x * u)} ${R(y0)}V${R(y0 + gh)}`;
  for (let y = 0; y <= p.cao; y++) grid += `M${R(x0)} ${R(y0 + y * u)}H${R(x0 + gw)}`;
  svg += `<g pointer-events="none"><path d="${grid}" class="lu-luoi" fill="none"/><rect x="${R(x0)}" y="${R(y0)}" width="${R(gw)}" height="${R(gh)}" class="lu-vien" fill="none"/>`;
  // đa giác (tô nhạt; lúc tô ô thì nhạt hơn để thấy ô)
  p.hinh.forEach((poly, k) => { svg += `<path d="M${poly.map(q => luP(X(q))).join('L')}Z" fill="${LU_TO[k % 3]}" fill-opacity="${p.thao === 'to' ? 0.18 : 0.4}" class="lu-hinh"/>`; });
  // ảnh của hình qua trục (thao=anh chon=dinh) khi đã xong
  if (p.anh && state.correct) svg += `<path d="M${p.anh.map(q => luP(X(q))).join('L')}Z" fill="#e5484d" fill-opacity=".18" class="lu-anh"/>`;
  // các đường: trục cho sẵn (thao=anh, xem) hoặc đường ứng viên (thao=truc)
  const seg = L => {
    const a = X(L.a), b = X(L.b), d = [b[0] - a[0], b[1] - a[1]], t = luClip(a, d, box) || [0, 1];
    return [[a[0] + d[0] * t[0], a[1] + d[1] * t[0]], [a[0] + d[0] * t[1], a[1] + d[1] * t[1]]];
  };
  const segs = p.truc.map(seg);
  segs.forEach(([a, b], i) => { svg += `<path d="M${luP(a)}L${luP(b)}" class="${p.thao === 'truc' ? 'lu-ung' : 'lu-truc'}" fill="none"/>`; });
  svg += '</g>';
  // lớp tô dưới (đang chọn, đã đúng, gợi ý, vừa sai) cho điểm, đường, đỉnh/cạnh
  const P = {}; // vị trí SVG của từng đối tượng không phải ô
  if (p.loai === 'diem') p.the.forEach((k, i) => { P[i] = { pt: X(luSo(k)) }; });
  if (p.loai === 'duong') segs.forEach((s, i) => { P[i] = { seg: s }; });
  if (p.loai === 'hinh') p.the.forEach((k, i) => {
    const d = p.dinh.find(v => v.ten === k), c = p.canh.find(e => e.ten === k);
    P[i] = d ? { pt: X(d.at) } : { seg: [X(c.a), X(c.b)] };
  });
  const under = (i, cls) => !P[i] ? '' : P[i].pt ? `<circle class="${cls}" cx="${R(P[i].pt[0])}" cy="${R(P[i].pt[1])}" r="11"/>` :
    `<path class="${cls}" d="M${luP(P[i].seg[0])}L${luP(P[i].seg[1])}" stroke-width="12" stroke-linecap="round" fill="none"/>`;
  if (on && p.loai !== 'o') {
    let lay = '';
    if (live && th.wrongs >= 2) for (const i of dung) if (!th.lock.includes(i)) lay += under(i, 'hh-glow');
    for (const i of th.sel) lay += under(i, 'hh-sel');
    for (const i of th.lock) lay += under(i, 'hh-done');
    for (const i of th.bad || []) lay += under(i, 'hh-bad');
    svg += `<g pointer-events="none">${lay}</g>`;
  }
  // nét của hình (trên lớp tô), cái đã đúng tô đỏ
  let top = '';
  p.hinh.forEach(poly => { top += `<path d="M${poly.map(q => luP(X(q))).join('L')}Z" class="lu-net" fill="none" stroke-linejoin="round"/>`; });
  if (p.anh && state.correct) top += `<path d="M${p.anh.map(q => luP(X(q))).join('L')}Z" class="hh-ok" fill="none" stroke-linejoin="round"/>`;
  for (const i of on ? th.lock : []) if (P[i]?.seg) top += `<path class="hh-ok" d="M${luP(P[i].seg[0])}L${luP(P[i].seg[1])}" fill="none" stroke-linecap="round"/>`;
  // tên đường ứng viên (a, b, c…) ở đầu đường, ngoài lưới
  if (p.thao === 'truc') segs.forEach(([a, b], i) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
    const end = b[1] < a[1] - 1 || (Math.abs(b[1] - a[1]) <= 1 && b[0] > a[0]) ? b : a, s = end === b ? 1 : -1;
    const c = [Math.max(10, Math.min(LU_W - 10, end[0] + d[0] * s * 9)), Math.max(10, Math.min(g.H - 6, end[1] + d[1] * s * 9))];
    top += `<text class="hs-so hs-it hs-halo" x="${R(c[0])}" y="${R(c[1] + 5)}" font-size="17" text-anchor="middle">${p.the[i]}</text>`;
  });
  // điểm ứng viên tâm đối xứng: vòng tròn rỗng; điểm đã chọn đúng: chấm đỏ
  if (p.thao === 'tam') p.the.forEach((_, i) => { if (!th.lock.includes(i)) top += `<circle cx="${R(P[i].pt[0])}" cy="${R(P[i].pt[1])}" r="5" class="lu-ung-diem"/>`; });
  for (const i of on && p.loai !== 'duong' ? th.lock : []) if (P[i]?.pt) top += `<circle cx="${R(P[i].pt[0])}" cy="${R(P[i].pt[1])}" r="5" fill="#e5484d" stroke="#fff" stroke-width="1.5"/>`;
  if (p.loai === 'diem' && p.thao === 'anh') for (const i of th.sel) top += `<circle cx="${R(P[i].pt[0])}" cy="${R(P[i].pt[1])}" r="4" fill="#14323a"/>`;
  // đỉnh có tên: chấm + tên, đặt ra phía ngoài hình
  const cen = q => { const all = p.hinh.flat(); return all.length ? [all.reduce((s, v) => s + v[0], 0) / all.length, all.reduce((s, v) => s + v[1], 0) / all.length] : q; };
  const label = (t, q, ok) => {
    const A = X(q), C = X(cen(q)), v = [A[0] - C[0], A[1] - C[1]], l = Math.hypot(...v) || 1;
    const c = [Math.max(9, Math.min(LU_W - 9, A[0] + v[0] / l * 14)), Math.max(10, Math.min(g.H - 4, A[1] + v[1] / l * 14))];
    return (ok ? '' : `<circle cx="${R(A[0])}" cy="${R(A[1])}" r="3.2" fill="#14323a"/>`) +
      `<text class="hs-so hs-it hs-halo" x="${R(c[0])}" y="${R(c[1] + 5.5)}" font-size="17" text-anchor="middle">${luTen(t)}</text>`;
  };
  for (const d of p.dinh) top += label(d.ten, d.at, p.loai === 'hinh' && th.lock.includes(p.the.indexOf(d.ten)));
  // tên đỉnh ảnh (A′, B′…) khi đã xong
  if (p.anh && state.correct) p.anh.forEach((q, j) => { const d = p.dinh.find(v => v.k === 0 && v.j === j); if (d && !p.hinh[0].some(r => r[0] === q[0] && r[1] === q[1])) top += label(d.ten + "'", q, true); });
  // số ô đã tô (thao=to)
  if (p.thao === 'to') {
    const n = th.sel.length + th.lock.length, y = y0 + gh + 30;
    top += `<rect x="${R(LU_W / 2 - 34)}" y="${R(y - 8)}" width="16" height="16" rx="3" class="lu-o-mau"/>` +
      `<text class="hs-so" x="${R(LU_W / 2 - 10)}" y="${R(y + 6)}" font-size="18">${n}<tspan class="hs-txt" font-size="15" dx="5">ô</tspan></text>`;
  }
  svg += `<g pointer-events="none">${top}</g>`;
  // vùng chạm (đang làm): đường/cạnh là dải dọc nét, điểm là vòng tròn (điểm nằm trên)
  if (live && on && p.loai !== 'o') {
    const tok = (i, inner, name) => {
      if (th.lock.includes(i)) return '';
      const sel = th.sel.includes(i);
      return `<g class="${ckCls(th, i, { live, sel })} hh-tok" data-tok="${i}" tabindex="0" role="button" aria-pressed="${sel}" aria-label="${ckEsc(name)}">${inner}</g>`;
    };
    const name = i => p.loai === 'duong' ? 'Đường ' + p.the[i] : p.loai === 'hinh' ? (p.dinh.some(d => d.ten === p.the[i]) ? 'Đỉnh ' : 'Cạnh ') + p.the[i] : 'Điểm ' + p.the[i];
    for (const i in P) if (P[i].seg) {
      const [a, b] = P[i].seg, L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      svg += tok(+i, `<path class="hs-hit" d="${luDai(a, b, 18, p.loai === 'hinh' ? Math.min(16, L / 4) : 0)}"/>`, name(+i));
    }
    const r = p.thao === 'anh' ? Math.min(20, u / 2) : 20;
    for (const i in P) if (P[i].pt) svg += tok(+i, `<circle class="hs-hit" cx="${R(P[i].pt[0])}" cy="${R(P[i].pt[1])}" r="${R(r)}"/>`, name(+i));
  }
  return `<div class="th-wrap">${svg}</svg></div>`;
}
