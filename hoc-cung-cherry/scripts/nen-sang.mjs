// Nền sáng (thầy chốt 14/12/2026): app mặc định nền sáng, máy để chế độ tối thì giữ giao diện xanh đậm như cũ.
// Giao diện gốc (client/*.css) là bản TỐI. Script này đọc mọi file CSS, đổi các màu "thuộc nền tối" sang bản sáng
// và ghi public/sang.css; app.html nạp file đó bằng <link media="(prefers-color-scheme: light)">, nên
// chế độ tối (hoặc máy cũ không biết chế độ sáng/tối) vẫn y như trước, và app.html chỉ nặng thêm một dòng.
//   Nền xanh đậm (đậm, ít sắc)      → xanh rất nhạt     | trắng trong suốt (lớp phủ)  → xanh đậm trong suốt
//   Chữ sáng (trắng, kem, xanh nhạt) → chữ xanh than     | chữ màu sáng (vàng, xanh lá) → cùng màu nhưng đậm hơn
//   Màu tươi (nút vàng, cam, xanh), thẻ kem, chữ đậm sẵn  → giữ nguyên
// Chữ chỉ đổi khi chính quy tắc đó không tô nền tươi/sáng (chữ trắng trên nút cam giữ trắng).
// public/sang.css nằm cuối <head>, sau CSS gốc của app.html, nên cùng bộ chọn là thắng. CSS chèn sau (moi.js, dau.js, q2.js)
// thì bộ chọn thêm ":root " phía trước để thắng.
// Chỗ tự đổi chưa đẹp sửa tay ở client/sang.css (nối cuối file).
import { readFileSync } from 'node:fs';
const R = f => readFileSync(new URL('../client/' + f, import.meta.url), 'utf8').replace(/\r\n/g, '\n');

// Thứ tự như trong trang: head.html, CSS ghép vào app.html, dau.css, CSS của moi.js, q2.css, khối <style> trong ca-nhan.js
export const NGUON = ['head.html', 'mathjax-svg.css', 'hinh-so.css', 'hinh-hoc.css', 'luoi.css', 'bieu-do.css',
  'app1.css', 'app2.css', 'responsive.css', 'lesson.css', 'chat.css', 'tuluan.css', 'tram.css', 'jbar.css', 'dau.css',
  'trang-chu.css', 'thu-thach.css', 'do-iq.css', 'duong-man.css', 'chuyen-toan.css', 'anh.css', 'de-cuon.css', 'q2.css', 'ca-nhan.js'];

// ---- màu: sRGB <-> OKLab
const lin = c => (c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
const gam = c => 255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
function toLab([r, g, b]) {
  r = lin(r); g = lin(g); b = lin(b);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}
function toRgb([L, a, b]) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s]
    .map(v => Math.max(0, Math.min(255, Math.round(gam(Math.max(0, Math.min(1, v)))))));
}
const TEN = { white: [255, 255, 255, 1], black: [0, 0, 0, 1] };
function doc(t) {
  if (TEN[t]) return TEN[t];
  if (t[0] === '#') {
    let h = t.slice(1); if (h.length <= 4) h = [...h].map(c => c + c).join('');
    return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)).concat(h.length === 8 ? parseInt(h.slice(6), 16) / 255 : 1);
  }
  const n = t.match(/[\d.]+%?/g).map(Number.parseFloat);
  return [n[0], n[1], n[2], n.length > 3 ? n[3] : 1];
}
const hex = v => v.toString(16).padStart(2, '0');
function viet([r, g, b], a) { return '#' + hex(r) + hex(g) + hex(b) + (a < 1 ? hex(Math.round(a * 255)) : ''); }
const MAU = /#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|\b(?:white|black)\b/g;
const TEAL = toLab([11, 70, 84]); // #0b4654, màu nền cũ: lớp phủ trắng đổi thành lớp phủ màu này
const HUE = Math.atan2(TEAL[2], TEAL[1]);
const VAR_CHU = { c: 'var(--d)', sun: '#9a7300', ok: '#178a58', coral: '#d4502f' };
const loai = t => { const [r, g, b, a] = doc(t), [L, A, B] = toLab([r, g, b]); return { L, A, B, C: Math.hypot(A, B), a }; };
const nhat = (c, k) => [c.A * k, c.B * k];
const tao = (L, ab, a) => viet(toRgb([L, ab[0], ab[1]]), a);

// nền / viền / bóng: trả màu mới hoặc null (giữ)
function doiNen(t, kieu) {
  const c = loai(t);
  // lớp phủ trắng mỏng (nền ô trên nền tối) → lớp phủ xanh mỏng. Trắng đục (≥ 40%) là ô sáng đặt trên thẻ màu
  // (vd hộp Lời giải #fff9 trong phiếu nhận xét, 14/12/2026 thầy báo bị đổi thành xanh than): giữ nguyên.
  if (c.a < 1 && c.L > 0.9 && c.C < 0.04) return c.a >= 0.4 ? null : viet(toRgb(TEAL), Math.min(1, c.a * (kieu === 'vien' ? 1.4 : 1.1)));
  if (c.a < 1 && c.L < 0.35) { // đen trong suốt: bóng nhạt bớt; lớp tối mỏng làm nền ô → xanh nhạt trong suốt; màn che (đậm) giữ
    if (kieu === 'bong') return tao(c.L, [c.A, c.B], c.a * 0.45);
    return c.a <= 0.35 ? viet(toRgb(TEAL), c.a * 0.4) : null;
  }
  if (c.L < 0.6 && c.C < 0.1) { // nền xanh đậm
    let L = Math.min(0.985, Math.max(0.88, 0.985 - (c.L - 0.2) * 0.25));
    if (kieu === 'vien') L -= 0.08; else if (kieu === 'bong') L -= 0.1;
    return tao(L, nhat(c, 0.3), c.a);
  }
  return null;
}
function doiChu(t) {
  const c = loai(t);
  if (c.L <= 0.62) return null;
  if (c.C < 0.08) {
    const ab = c.C > 0.015 ? [Math.cos(Math.atan2(c.B, c.A)) * 0.045, Math.sin(Math.atan2(c.B, c.A)) * 0.045] : [Math.cos(HUE) * 0.045, Math.sin(HUE) * 0.045];
    return tao(0.31 + (1 - c.L) * 0.8, ab, c.a);
  }
  return tao(0.52, nhat(c, 0.9), c.a);
}
// nền "tươi/sáng" của chính quy tắc: có thì giữ màu chữ
function nenGiu(v) {
  if (/var\(--(bg|bg2)\)/.test(v)) return false;
  if (/var\(--/.test(v)) return true;
  const m = v.match(MAU); if (!m) return false;
  return m.some(t => doiNen(t, 'nen') === null && loai(t).a > 0.5 && !(loai(t).L < 0.35));
}

// ---- đọc CSS (bỏ chú thích, tách khối theo ngoặc)
function tach(s) {
  const out = []; let i = 0;
  while (i < s.length) {
    const j = s.indexOf('{', i); if (j < 0) break;
    const sel = s.slice(i, j).trim(); let d = 1, k = j + 1;
    for (; k < s.length && d; k++) { if (s[k] === '{') d++; else if (s[k] === '}') d--; }
    out.push({ sel, body: s.slice(j + 1, k - 1) }); i = k;
  }
  return out;
}
function khai(body) {
  const out = []; let d = 0, cur = '';
  for (const ch of body) { if (ch === '(') d++; else if (ch === ')') d--; if (ch === ';' && !d) { out.push(cur); cur = ''; } else cur += ch; }
  if (cur.trim()) out.push(cur);
  return out.map(x => { const i = x.indexOf(':'); return i < 0 ? null : [x.slice(0, i).trim(), x.slice(i + 1).trim()]; }).filter(Boolean);
}
const truoc = (sel, len) => !len ? sel : sel.split(',').map(p => { p = p.trim(); return /^html/.test(p) ? p.replace(/^html/, 'html:root') : /^:root/.test(p) ? ':root' + p : ':root ' + p; }).join(',');
// Trả [thuộc tính, giá trị mới | null] cho mọi khai báo thuộc nhóm màu (null: giữ như gốc nhưng vẫn "đặt" thuộc tính đó)
const NHOM = /^(background(-color|-image)?|border(-(top|right|bottom|left))?(-color)?|outline(-color)?|box-shadow|color|-webkit-text-fill-color|caret-color|text-shadow)$/;
function doiKhoi(body, ngoai) {
  const ds = khai(body);
  const giu = ds.some(([p, v]) => /^background(-color|-image)?$/.test(p) && nenGiu(v));
  const moi = [];
  for (const [p, v] of ds) {
    let f = null;
    if (/^background(-color|-image)?$/.test(p)) f = t => doiNen(t, 'nen');
    else if (/^(border(-(top|right|bottom|left))?(-color)?|outline(-color)?)$/.test(p)) f = t => doiNen(t, 'vien');
    else if (p === 'box-shadow') f = t => doiNen(t, 'bong');
    else if (/^(color|-webkit-text-fill-color|caret-color)$/.test(p)) f = giu ? () => null : doiChu;
    else if (p === 'text-shadow') f = t => { const c = loai(t); return c.L < 0.35 ? tao(1, [0, 0], c.a * 0.5) : null; };
    if (!f) { if (ngoai) moi.push([p, v]); else if (NHOM.test(p)) moi.push([p, null]); continue; }
    let doi = false; let nv = v.replace(MAU, t => { const r = f(t); if (r) { doi = true; return r; } return t; });
    if (f === doiChu) nv = nv.replace(/var\(--(c|sun|ok|coral)\)/g, (_, k) => { doi = true; return VAR_CHU[k]; }); // chữ màu tươi trên nền sáng: bản đậm
    moi.push([p, doi || ngoai ? nv : null]);
  }
  return moi;
}
// Gom mọi khai báo theo thứ tự trong trang. Quy tắc gốc phía sau cùng bộ chọn đặt lại thuộc tính đó thì bỏ bản đổi phía trước
// (sang.css đứng cuối trang nên bản đổi cũ sẽ đè sai lên quy tắc sau, vd .rcard nền tối rồi .rcard thẻ kem).
const chung = (p, q) => p === q || p.startsWith(q + '-') || q.startsWith(p + '-');
function chay(css, len, ctx, items, khung) {
  for (const { sel, body } of tach(css)) {
    if (/prefers-color-scheme/.test(sel)) continue; // khối riêng cho chế độ tối: bỏ
    if (/^@(media|supports)/.test(sel)) { chay(body, len, sel.replace(/\s+/g, ' '), items, khung); continue; }
    if (/^@keyframes/.test(sel)) { // chép cả khung, đổi màu nền/chữ
      const fr = tach(body), k = fr.map(f => f.sel + '{' + doiKhoi(f.body, true).map(d => d.join(':')).join(';') + '}').join('');
      if (k !== fr.map(f => f.sel + '{' + khai(f.body).map(d => d.join(':')).join(';') + '}').join('')) khung.push(sel + '{' + k + '}');
      continue;
    }
    if (sel[0] === '@') continue;
    const s = sel.replace(/\s+/g, ' ');
    for (const [p, v] of doiKhoi(body, false)) items.push({ ctx, sel: s, len, p, v });
  }
}
function viet2(items) {
  const song = items.map(() => true);
  const theo = new Map();
  items.forEach((it, i) => {
    const k = it.ctx + '|' + it.sel, ds = theo.get(k) || [];
    for (const j of ds) if (song[j] && chung(items[j].p, it.p)) song[j] = false;
    ds.push(i); theo.set(k, ds);
  });
  let out = '', cur = null;
  const dong = () => { if (cur) out += (cur.ctx ? cur.ctx + '{' : '') + truoc(cur.sel, cur.len) + '{' + cur.d.join(';') + '}' + (cur.ctx ? '}' : '') + '\n'; };
  items.forEach((it, i) => {
    if (!song[i] || it.v === null) return;
    if (cur && cur.ctx === it.ctx && cur.sel === it.sel && cur.len === it.len) { cur.d.push(it.p + ':' + it.v); return; }
    dong(); cur = { ctx: it.ctx, sel: it.sel, len: it.len, d: [it.p + ':' + it.v] };
  });
  dong();
  return out;
}
export function nenSang() {
  const items = [], khung = [];
  for (const f of NGUON) {
    let c = R(f);
    if (/\.(html|js)$/.test(f)) c = c.slice(c.indexOf('<style>') + 7, c.indexOf('</style>'));
    chay(c.replace(/\/\*[\s\S]*?\*\//g, ''), NGUON.indexOf(f) >= NGUON.indexOf('dau.css'), '', items, khung);
  }
  return viet2(items) + khung.join('\n') + '\n' + R('sang.css');
}
