/* Hình mẫu "đối xứng" (01/12/2026): các thẻ hình quen (chữ in hoa, lá, tim, bông tuyết, đa giác đều…), học sinh chạm
   các hình có trục đối xứng (hoi=truc) hoặc có tâm đối xứng (hoi=tam), bấm Kiểm tra mới chấm.
   \hinhmau{doi-xung}{hinh=A,N,H,S,la,tim; hoi=truc}
   Đọc tham số và thư viện hình: lib/luoi.js (doiXungFields, DX_HINH). Làm xong: hình đúng có viền đỏ, vẽ trục (nét đứt đỏ) hoặc tâm. */
import { ckChon, ckCoChon, ckKiemChon, ckXongChon, ckCls, ckEsc, ckR } from './chonkiem.js';
import { DX_HINH } from '../lib/luoi.js';

const DX_W = 340;
export const doiXungPick = (p, state, i) => i >= 0 && i < p.the.length ? ckChon(state, i, p.the.length) : '';
export const doiXungReady = (p, state) => ckCoChon(state);
export const doiXungCheck = (p, state) => ckKiemChon(state, p.dung, i => p.the[i]);
export const doiXungFinish = (p, state) => ckXongChon(state, p.dung);

// Một hình trong hộp 100 × 100; hien: vẽ thêm trục / tâm đối xứng
export function dxVe(name, hien = '') {
  const h = DX_HINH[name];
  if (!h) return '';
  let s = h.ve.map(([d, kieu, mau, w]) => kieu === 'n'
    ? `<path d="${d}" fill="none" stroke="${mau}" stroke-width="${w || 11}" stroke-linejoin="round" stroke-linecap="round"/>`
    : `<path d="${d}" fill="${mau}" stroke="#14323a" stroke-width="2.5" stroke-linejoin="round"/>`).join('');
  if (hien === 'truc') for (const [x1, y1, x2, y2] of h.truc) {
    // kéo trục ra sát mép hộp
    const dx = x2 - x1, dy = y2 - y1, ts = [];
    for (const [q, r] of [[-dx, x1 + 4], [dx, 104 - x1], [-dy, y1 + 4], [dy, 104 - y1]]) if (Math.abs(q) > 1e-9) ts.push([q, r / q]);
    const t0 = Math.max(...ts.filter(([q]) => q < 0).map(([, t]) => t)), t1 = Math.min(...ts.filter(([q]) => q > 0).map(([, t]) => t));
    s += `<path d="M${ckR(x1 + dx * t0)} ${ckR(y1 + dy * t0)}L${ckR(x1 + dx * t1)} ${ckR(y1 + dy * t1)}" stroke="#e5484d" stroke-width="3.5" stroke-dasharray="9 6" fill="none"/>`;
  }
  if (hien === 'tam' && h.tam) s += `<circle cx="${h.tam[0]}" cy="${h.tam[1]}" r="6" fill="#e5484d" stroke="#fff" stroke-width="2"/>`;
  return s;
}

export function doiXung(p, state = {}, { live = false } = {}) {
  const th = state.th || { sel: [], lock: [], bad: [], wrongs: 0 }, n = p.the.length;
  const cols = n <= 4 ? n : n <= 6 ? 3 : 4, gap = 8, w = Math.min(96, (DX_W - 8 - (cols - 1) * gap) / cols), rows = Math.ceil(n / cols);
  const H = rows * (w + gap) - gap + 8, k = (w - 16) / 100;
  let svg = `<svg class="hs dx" viewBox="0 0 ${DX_W} ${ckR(H)}" role="img" aria-label="Các hình">`;
  p.the.forEach((name, i) => {
    const r = Math.floor(i / cols), c = i % cols, inRow = Math.min(cols, n - r * cols);
    const x = (DX_W - inRow * w - (inRow - 1) * gap) / 2 + c * (w + gap), y = 4 + r * (w + gap);
    const sel = th.sel.includes(i), lock = th.lock.includes(i), glow = live && th.wrongs >= 2 && p.dung.includes(i);
    const ten = DX_HINH[name]?.ten || name;
    svg += `<g class="${ckCls(th, i, { live, sel, glow })} hh-tok" data-tok="${i}"${live && !lock ? ` tabindex="0" role="button" aria-pressed="${sel}" aria-label="${ckEsc(ten)}"` : ''}>` +
      `<rect class="dx-the" x="${ckR(x)}" y="${ckR(y)}" width="${ckR(w)}" height="${ckR(w)}" rx="12"/>` +
      `<g transform="translate(${ckR(x + 8)} ${ckR(y + 8)}) scale(${ckR(k)})" pointer-events="none">${dxVe(name, lock ? p.hoi : '')}</g></g>`;
  });
  return `<div class="th-wrap">${svg}</svg></div>`;
}
