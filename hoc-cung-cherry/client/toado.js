/* Hình mẫu "mặt phẳng tọa độ" (30/11/2026): lưới Oxy nhỏ, vẽ sẵn tối đa hai đường thẳng ax + by = c.
   Đọc tham số: toaDoFields (lib/latex.js).
   \hinhmau{toa-do}{x=-4,4; y=-4,4; dung=2,-1}                       chạm điểm có tọa độ cho trước
   \hinhmau{toa-do}{duong=x+y=3; duong=2x-y=0; dung=giao}            chạm giao điểm hai đường
   \hinhmau{toa-do}{duong=2x+y=4; dung=truc}                         chạm giao điểm của đường với hai trục
   Chạm vào đâu cũng chọn điểm lưới gần nhất (chat.js: gridPick); bàn phím: mũi tên dời, Enter chọn.
   Chạm chỉ để chọn, bấm Kiểm tra mới chấm (client/chonkiem.js). Điểm thứ i = p.the[i] = "x,y". */
import { ckTh, ckChon, ckCoChon, ckKiemChon, ckXongChon, ckR } from './chonkiem.js';

const TDO_W = 340, TDO_M = 22;
const tdoGeo = p => {
  const [x0, x1] = p.x, [y0, y1] = p.y, sx = x1 - x0, sy = y1 - y0, s = Math.min(36, (TDO_W - 2 * TDO_M - 4) / sx);
  const gx = (TDO_W - sx * s) / 2;
  return { x0, x1, y0, y1, sx, sy, s, gx, h: sy * s + 2 * TDO_M, px: x => gx + (x - x0) * s, py: y => TDO_M + (y1 - y) * s };
};
const tdoDung = p => p.dung.map(k => p.the.indexOf(k));
const tdoXY = (p, i) => p.the[i].split(',').map(Number);
const tdoMinus = v => String(v).replace('-', '−');

// Điểm lưới gần (x, y) trong hệ tọa độ SVG, -1 nếu ngoài lưới (chạm bằng tay thì tắt con trỏ bàn phím)
export function toaDoAt(p, x, y, state) {
  if (state) ckTh(state).kb = false;
  const g = tdoGeo(p), X = Math.round((x - g.gx) / g.s) + g.x0, Y = g.y1 - Math.round((y - TDO_M) / g.s);
  if (X < g.x0 || X > g.x1 || Y < g.y0 || Y > g.y1) return -1;
  return (Y - g.y0) * (g.sx + 1) + (X - g.x0);
}
// Phím trên lưới: mũi tên dời con trỏ (trả về -1), Enter/Space chọn điểm ở con trỏ (trả về chỉ số), phím khác: null
export function toaDoKey(p, state, key) {
  const th = ckTh(state), g = tdoGeo(p), n = g.sx + 1;
  th.kb = true;
  if (!(th.cur >= 0)) th.cur = toaDoAt(p, g.px(0), g.py(0));
  const dx = { ArrowLeft: -1, ArrowRight: 1 }[key] || 0, dy = { ArrowDown: -1, ArrowUp: 1 }[key] || 0;
  if (key === 'Enter' || key === ' ') return th.cur;
  if (!dx && !dy) return null;
  const X = Math.max(0, Math.min(g.sx, th.cur % n + dx)), Y = Math.max(0, Math.min(g.sy, Math.floor(th.cur / n) + dy));
  th.cur = Y * n + X;
  return -1;
}
export function toaDoPick(p, state, i) {
  const said = ckChon(state, i, p.dung.length);
  if (i >= 0) ckTh(state).cur = i;
  return said;
}
export const toaDoReady = (p, state) => ckCoChon(state);
export const toaDoCheck = (p, state) => ckKiemChon(state, tdoDung(p), i => p.the[i]);
export const toaDoFinish = (p, state) => ckXongChon(state, tdoDung(p));

// Đoạn của đường ax + by = c nằm trong khung [x0, x1] × [y0, y1], null nếu không cắt
function tdoClip([a, b, c], x0, x1, y0, y1) {
  const pts = [];
  const add = (x, y) => { if (x >= x0 - 1e-9 && x <= x1 + 1e-9 && y >= y0 - 1e-9 && y <= y1 + 1e-9 && !pts.some(q => Math.abs(q[0] - x) + Math.abs(q[1] - y) < 1e-9)) pts.push([x, y]); };
  if (b) { add(x0, (c - a * x0) / b); add(x1, (c - a * x1) / b); }
  if (a) { add((c - b * y0) / a, y0); add((c - b * y1) / a, y1); }
  return pts.length >= 2 ? pts.slice(0, 2) : null;
}

export function toaDo(p, state = {}, { live = false } = {}) {
  const th = state.th || ckTh({}), g = tdoGeo(p), R = ckR, px = x => R(g.px(x)), py = y => R(g.py(y));
  const L = px(g.x0), Rt = px(g.x1), T = py(g.y1), B = py(g.y0);
  let svg = `<svg class="hs hs-td" viewBox="0 0 ${TDO_W} ${R(g.h)}" role="img" aria-label="Mặt phẳng tọa độ Oxy">` +
    `<rect x="${R(L - 12)}" y="${R(T - 12)}" width="${R(Rt - L + 24)}" height="${R(B - T + 24)}" rx="10" fill="#fff" stroke="#e4ecec"/>`;
  // lưới
  let grid = '';
  for (let x = g.x0; x <= g.x1; x++) if (x) grid += `M${px(x)} ${T}V${B}`;
  for (let y = g.y0; y <= g.y1; y++) if (y) grid += `M${L} ${py(y)}H${Rt}`;
  svg += `<path d="${grid}" stroke="#dbe7e8" stroke-width="1.2"/>`;
  // trục và mũi tên, nhãn x, y, O
  const ox = px(0), oy = py(0);
  svg += `<path d="M${R(L - 8)} ${oy}H${R(Rt + 13)}M${ox} ${R(B + 8)}V${R(T - 13)}" stroke="#14323a" stroke-width="2.2" stroke-linecap="round"/>` +
    `<path d="M${R(Rt + 6)} ${R(oy - 5)}L${R(Rt + 14)} ${oy}L${R(Rt + 6)} ${R(oy + 5)}M${R(ox - 5)} ${R(T - 6)}L${ox} ${R(T - 14)}L${R(ox + 5)} ${R(T - 6)}" stroke="#14323a" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<text class="hs-so hs-it" x="${R(Rt + 11)}" y="${R(oy - 8)}" font-size="16" text-anchor="middle">x</text>` +
    `<text class="hs-so hs-it" x="${R(ox + 13)}" y="${R(T - 4)}" font-size="16" text-anchor="middle">y</text>` +
    `<text class="hs-so hs-it hs-halo" x="${R(ox - 5)}" y="${R(oy + 14)}" font-size="13" text-anchor="end">O</text>`;
  // số trên trục (bỏ 0); nhãn trục tung đặt bên trái trục
  for (let x = g.x0; x <= g.x1; x++) if (x) svg += `<text class="hs-so hs-halo" x="${px(x)}" y="${R(oy + 14)}" font-size="12.5" text-anchor="middle">${tdoMinus(x)}</text>`;
  for (let y = g.y0; y <= g.y1; y++) if (y) svg += `<text class="hs-so hs-halo" x="${R(ox - 5)}" y="${R(py(y) + 4.5)}" font-size="12.5" text-anchor="end">${tdoMinus(y)}</text>`;
  // các đường thẳng (đường 1 xanh, đường 2 cam), tên d₁, d₂ khi có hai đường
  const COL = ['#2f80ed', '#f08a24'];
  p.duong.forEach((d, k) => {
    const e = 9 / g.s, seg = tdoClip(d, g.x0 - e, g.x1 + e, g.y0 - e, g.y1 + e); // không ra khỏi khung trắng
    if (!seg) return;
    const [[ax, ay], [bx, by]] = seg[0][0] <= seg[1][0] ? seg : [seg[1], seg[0]];
    svg += `<path d="M${px(ax)} ${py(ay)}L${px(bx)} ${py(by)}" stroke="${COL[k]}" stroke-width="3" stroke-linecap="round"/>`;
    if (p.duong.length > 1) {
      // tên đặt gần đầu mút bên phải (đường 2) hoặc bên trái (đường 1), lệch ra một chút
      const [ex, ey] = k ? [bx, by] : [ax, ay], [fx, fy] = k ? [ax, ay] : [bx, by], len = Math.hypot(fx - ex, fy - ey) || 1;
      const lx = g.px(ex + (fx - ex) * 0.7 / len), ly = g.py(ey + (fy - ey) * 0.7 / len);
      svg += `<text class="hs-so hs-it hs-halo" x="${R(lx)}" y="${R(ly - 8)}" font-size="15" fill="${COL[k]}" text-anchor="middle">d<tspan font-size="10.5" dy="3">${k + 1}</tspan></text>`;
    }
  });
  // gợi ý sau 2 lần chấm sai, điểm đang chọn, điểm đã đúng (kèm tọa độ), con trỏ bàn phím
  const dung = tdoDung(p);
  if (live && th.wrongs >= 2) for (const i of dung) if (!th.lock.includes(i)) { const [x, y] = tdoXY(p, i); svg += `<circle cx="${px(x)}" cy="${py(y)}" r="11" fill="none" stroke="#f08a24" stroke-width="3" stroke-dasharray="4 3"/>`; }
  for (const i of th.sel) { const [x, y] = tdoXY(p, i); svg += `<circle class="hs-pt${th.bad?.includes(i) ? ' shake' : ''}" cx="${px(x)}" cy="${py(y)}" r="7" fill="#e5484d" stroke="#fff" stroke-width="2"/>`; }
  for (const i of th.lock) {
    const [x, y] = tdoXY(p, i), right = x < g.x1 - 1;
    svg += `<circle cx="${px(x)}" cy="${py(y)}" r="7" fill="#e5484d" stroke="#fff" stroke-width="2"/>` +
      `<text class="hs-so hs-halo hs-coord" x="${R(g.px(x) + (right ? 10 : -10))}" y="${R(g.py(y) - 10)}" font-size="14" text-anchor="${right ? 'start' : 'end'}">(${tdoMinus(x)}; ${tdoMinus(y)})</text>`;
  }
  if (live && th.kb && th.cur >= 0) { const [x, y] = tdoXY(p, th.cur); svg += `<circle class="hs-cur" cx="${px(x)}" cy="${py(y)}" r="12"/>`; }
  if (live) svg += `<rect class="hs-grid live" x="${R(L - g.s / 2)}" y="${R(T - g.s / 2)}" width="${R(Rt - L + g.s)}" height="${R(B - T + g.s)}" rx="10" tabindex="0" role="button" aria-label="Lưới tọa độ: chạm để chọn điểm, hoặc dùng phím mũi tên rồi Enter"/>`;
  return `<div class="th-wrap">${svg}</svg></div>`;
}
