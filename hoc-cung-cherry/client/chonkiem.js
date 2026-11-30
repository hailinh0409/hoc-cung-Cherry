/* Luồng "chọn rồi mới chấm" cho các hình mẫu trục số chia phần, bảng hàng – lớp, mặt phẳng tọa độ (30/11/2026).
   Chạm/kéo chỉ để CHỌN (đổi được), bấm "Kiểm tra" ở dock mới chấm (chat.js gọi check của hình).
   state.th = { sel: [mục đang chọn], at: [chỗ của từng thẻ, -1 = khay], lock: [mục đã chấm đúng],
                placed: [[mục, chỗ]] (các mục đã chấm đúng), wrongs: số lần chấm sai, bad: [mục vừa sai] } */

import { soRong } from '../lib/latex.js';

export const ckTh = state => state.th ||= { sel: [], at: [], lock: [], placed: [], wrongs: 0, bad: [] };
export const ckEsc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Chạm mục i: đang chọn thì bỏ, chưa thì chọn. Tối đa max mục (tính cả mục đã chấm đúng); quá thì bỏ mục chọn sớm nhất.
export function ckChon(state, i, max) {
  const th = ckTh(state);
  th.bad = [];
  if (state.correct || th.lock.includes(i) || i < 0) return '';
  delete state.msg;
  const k = th.sel.indexOf(i);
  if (k >= 0) th.sel.splice(k, 1);
  else {
    th.sel.push(i);
    while (th.sel.length && th.lock.length + th.sel.length > max) th.sel.shift();
  }
  return '';
}
export const ckCoChon = state => !state.correct && !!state.th?.sel.length;
// Chấm các mục đang chọn. dung: các mục đúng; key(i): khóa của mục cho \nhac.
// Trả về 'sai:khóa' (có mục sai, mục sai bị bỏ chọn), 'thieu' (đúng nhưng chưa đủ) hoặc '' (xong).
export function ckKiemChon(state, dung, key) {
  const th = ckTh(state), wrong = th.sel.filter(i => !dung.includes(i));
  for (const i of th.sel) if (dung.includes(i) && !th.lock.includes(i)) th.lock.push(i);
  th.placed = th.lock.map(i => [i, i]);
  th.sel = [];
  th.bad = wrong;
  if (wrong.length) { th.wrongs++; return 'sai:' + key(wrong[0]); }
  if (dung.every(i => th.lock.includes(i))) { state.correct = true; return ''; }
  th.wrongs++;
  return 'thieu';
}
export function ckXongChon(state, dung) {
  state.th = { sel: [], at: [], lock: dung.slice(), placed: dung.map(i => [i, i]), wrongs: 0, bad: [] };
  state.correct = true;
}

// Thả thẻ i vào chỗ where (-1 = ngoài, thẻ về khay). Chỗ đã có thẻ khác (chưa chấm) thì thẻ đó về khay.
// Chạm (tap) một thẻ còn ở khay: nhắc kéo.
export function ckDat(state, i, where, tap) {
  const th = ckTh(state);
  th.bad = [];
  if (state.correct || th.lock.includes(i)) return '';
  const cur = th.at[i] >= 0 ? th.at[i] : -1;
  if (tap) return cur >= 0 ? '' : 'keo';
  if (where >= 0 && th.lock.some(j => th.at[j] === where)) return ''; // chỗ đã chấm đúng: giữ nguyên
  delete state.msg;
  if (where >= 0) th.at.forEach((w, j) => { if (w === where && j !== i) th.at[j] = -1; });
  th.at[i] = where;
  return '';
}
export const ckDuDat = (state, n) => !state.correct && Array.from({ length: n }, (_, i) => state.th?.at[i]).every(w => w >= 0);
// Chấm mọi thẻ đã đặt: ok(i, chỗ) đúng thì khóa lại, sai thì về khay.
export function ckKiemDat(state, n, ok, key) {
  const th = ckTh(state), bad = [];
  for (let i = 0; i < n; i++) {
    if (th.lock.includes(i)) continue;
    if (th.at[i] >= 0 && ok(i, th.at[i])) th.lock.push(i);
    else { bad.push(i); th.at[i] = -1; }
  }
  th.placed = th.lock.map(i => [i, th.at[i]]);
  th.bad = bad;
  if (bad.length) { th.wrongs++; return 'sai:' + key(bad[0]); }
  state.correct = true;
  return '';
}
export function ckXongDat(state, at) {
  state.th = { sel: [], at: at.slice(), lock: at.map((_, i) => i), placed: at.map((w, i) => [i, w]), wrongs: 0, bad: [] };
  state.correct = true;
}
// Lớp CSS chung của một thẻ/mục: live (còn thao tác được), sel (đang chọn), set (đã đặt, chưa chấm), done (đã chấm đúng), glow, shake
export function ckCls(th, i, { live, sel, set, glow }) {
  const done = th.lock?.includes(i);
  return 'th-tok hs-tok' + (done ? ' done' : '') + (sel ? ' sel' : '') + (set && !done ? ' set' : '') +
    (glow && !done ? ' glow' : '') + (th.bad?.includes(i) ? ' shake' : '') + (live && !done ? ' live' : '');
}
export const ckR = v => Math.round(v * 100) / 100;
// Một số viết như MathJax (chữ serif, dấu trừ dài, phân số tử/mẫu chồng, thập phân dấu phẩy), tâm (cx, cy)
export function ckSo(s, cx, cy, size = 17) {
  s = String(s).replace('.', ',');
  const neg = /^[-−]/.test(s), body = neg ? s.slice(1) : s, [a, b] = body.split('/');
  if (b === undefined) return `<text class="hs-so" x="${ckR(cx)}" y="${ckR(cy + size * 0.35)}" font-size="${size}" text-anchor="middle">${neg ? '−' : ''}${ckEsc(body)}</text>`;
  const W = soRong(s, size), mw = neg ? 0.62 * size : 0, fw = W - mw, left = cx - W / 2, fx = left + mw + fw / 2, f = ckR(size * 0.78);
  return (neg ? `<text class="hs-so" x="${ckR(left + mw / 2)}" y="${ckR(cy + size * 0.28)}" font-size="${size}" text-anchor="middle">−</text>` : '') +
    `<text class="hs-so" x="${ckR(fx)}" y="${ckR(cy - 3.5)}" font-size="${f}" text-anchor="middle">${ckEsc(a)}</text>` +
    `<path class="hs-bar" d="M${ckR(fx - fw / 2 + 1.5)} ${ckR(cy)}H${ckR(fx + fw / 2 - 1.5)}"/>` +
    `<text class="hs-so" x="${ckR(fx)}" y="${ckR(cy + 3.5 + f * 0.7)}" font-size="${f}" text-anchor="middle">${ckEsc(b)}</text>`;
}
