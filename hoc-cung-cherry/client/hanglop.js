/* Hình mẫu "bảng hàng – lớp" (30/11/2026): các hàng (đơn vị … tỉ) gom theo lớp (đơn vị, nghìn, triệu, tỉ).
   Đọc tham số: hangLopFields (lib/latex.js).
   \hinhmau{hang-lop}{so=12045300; thao=xep}       kéo từng chữ số vào đúng ô hàng
   \hinhmau{hang-lop}{so=7305; thao=chon; hoi=tram} chạm ô của hàng được hỏi (hoặc chu=3: ô chứa chữ số 3)
   Chạm/kéo chỉ để chọn, bấm Kiểm tra mới chấm (client/chonkiem.js). Cột đánh số 0..cot-1 từ trái sang. */
import { ckTh, ckChon, ckCoChon, ckKiemChon, ckXongChon, ckDat, ckDuDat, ckKiemDat, ckXongDat, ckCls, ckR, ckSo } from './chonkiem.js';

const HL_W = 340;
const HL_HANG = { 'don-vi': ['Đơn', 'vị'], chuc: ['Chục'], tram: ['Trăm'], nghin: ['Nghìn'], 'chuc-nghin': ['Chục', 'nghìn'], 'tram-nghin': ['Trăm', 'nghìn'],
  trieu: ['Triệu'], 'chuc-trieu': ['Chục', 'triệu'], 'tram-trieu': ['Trăm', 'triệu'], ti: ['Tỉ'] };
const HL_KEY = ['don-vi', 'chuc', 'tram', 'nghin', 'chuc-nghin', 'tram-nghin', 'trieu', 'chuc-trieu', 'tram-trieu', 'ti'];
const HL_LOP = [['Lớp đơn vị', '#fff0f1'], ['Lớp nghìn', '#eef6ff'], ['Lớp triệu', '#fff3e2'], ['Lớp tỉ', '#eefaf0']];
const HL_ROW = [24, 36, 54]; // hàng chữ "lớp", hàng chữ "hàng", ô chữ số
const hlGeo = p => {
  const C = p.cot, cw = Math.min(58, (HL_W - 8) / C), x0 = (HL_W - cw * C) / 2, xep = p.thao === 'xep';
  const top = xep ? 46 : 6, bot = top + HL_ROW[0] + HL_ROW[1] + HL_ROW[2], rows = xep ? Math.ceil(p.the.length / 6) : 0;
  return { C, cw, x0, top, bot, cy: bot - HL_ROW[2] / 2, h: xep ? bot + 38 + (rows - 1) * 54 + 33 : bot + 8, x: c => x0 + (c + 0.5) * cw };
};
// chữ số cần có ở cột c ('' = cột trống bên trái số)
const hlDigit = (p, c) => p.so[c - (p.cot - p.so.length)] || '';
const hlDung = p => [p.the.indexOf(p.dung)];

export function hangLopPick(p, state, i, where, tap) {
  if (p.thao === 'chon') return hlDigit(p, i) ? ckChon(state, i, 1) : '';
  return ckDat(state, i, where, tap);
}
export const hangLopReady = (p, state) => p.thao === 'chon' ? ckCoChon(state) : ckDuDat(state, p.the.length);
export function hangLopCheck(p, state) {
  if (p.thao === 'chon') return ckKiemChon(state, hlDung(p), i => p.the[i]);
  return ckKiemDat(state, p.the.length, (i, c) => hlDigit(p, c) === p.the[i], i => p.the[i]);
}
export function hangLopFinish(p, state) {
  if (p.thao === 'chon') return ckXongChon(state, hlDung(p));
  ckXongDat(state, p.the.map((_, i) => p.cot - p.so.length + i));
}

export function hangLop(p, state = {}, { live = false } = {}) {
  const th = state.th || ckTh({}), g = hlGeo(p), xep = p.thao === 'xep', T = g.top;
  const slots = Array.from({ length: g.C }, (_, c) => [ckR(g.x0 + c * g.cw), T, ckR(g.cw), g.bot - T]);
  let svg = `<svg class="th hs hs-hl" viewBox="0 0 ${HL_W} ${ckR(g.h)}" role="img" aria-label="Bảng hàng và lớp"${xep ? ` data-slots='${JSON.stringify(slots)}'` : ''}>`;
  if (xep) svg += `<text class="hs-so" x="${HL_W / 2}" y="32" font-size="27" text-anchor="middle">${p.so.replace(/\B(?=(\d{3})+$)/g, ' ')}</text>`;
  const y1 = T + HL_ROW[0], y2 = y1 + HL_ROW[1];
  // khối lớp: nền màu, tên lớp
  for (let lop = 0; lop * 3 < g.C; lop++) {
    const c1 = g.C - 1 - lop * 3, c0 = Math.max(0, c1 - 2), x = g.x0 + c0 * g.cw, w = (c1 - c0 + 1) * g.cw, [name, fill] = HL_LOP[lop];
    const fs = ckR(Math.min(11.5, (w - 6) / (name.length * 0.56))), cx = ckR(x + w / 2);
    svg += `<rect x="${ckR(x)}" y="${T}" width="${ckR(w)}" height="${g.bot - T}" fill="${fill}"/>` + (fs >= 9.5
      ? `<text class="hs-txt" x="${cx}" y="${T + 16}" font-size="${fs}" text-anchor="middle">${name}</text>`
      : `<text class="hs-txt" x="${cx}" y="${T + 10}" font-size="9.5" text-anchor="middle">${name.slice(0, 3)}</text><text class="hs-txt" x="${cx}" y="${T + 21}" font-size="9.5" text-anchor="middle">${name.slice(4)}</text>`); // cột lẻ (lớp tỉ): hai dòng
  }
  // tên hàng (hai dòng), đường kẻ
  for (let c = 0; c < g.C; c++) {
    const r = g.C - 1 - c, [a, b] = HL_HANG[HL_KEY[r]], x = ckR(g.x(c));
    if (!p.an) svg += b ? `<text class="hs-txt hs-hang" x="${x}" y="${y1 + 15}" text-anchor="middle">${a}</text><text class="hs-txt hs-hang" x="${x}" y="${y1 + 29}" text-anchor="middle">${b}</text>`
      : `<text class="hs-txt hs-hang" x="${x}" y="${y1 + 22}" text-anchor="middle">${a}</text>`;
    if (c) svg += `<path d="M${ckR(g.x0 + c * g.cw)} ${r % 3 === 2 ? T : y1}V${g.bot}" stroke="${r % 3 === 2 ? '#14323a' : '#b9cdd0'}" stroke-width="${r % 3 === 2 ? 2 : 1.2}"/>`;
  }
  const x1 = ckR(g.x0 + g.C * g.cw);
  svg += `<path d="M${ckR(g.x0)} ${y1}H${x1}M${ckR(g.x0)} ${y2}H${x1}" stroke="#b9cdd0" stroke-width="1.2"/>` +
    `<rect x="${ckR(g.x0)}" y="${T}" width="${ckR(g.C * g.cw)}" height="${g.bot - T}" rx="8" fill="none" stroke="#14323a" stroke-width="2"/>`;
  if (xep) {
    const m = p.the.length, perRow = Math.min(6, m);
    p.the.forEach((d, i) => {
      const placed = th.at[i] >= 0, done = th.lock.includes(i), row = Math.floor(i / 6), inRow = Math.min(perRow, m - row * 6);
      const [x, y] = placed ? [g.x(th.at[i]), g.cy] : [HL_W / 2 + (i % 6 - (inRow - 1) / 2) * 52, g.bot + 38 + row * 54];
      const w = placed ? Math.min(40, g.cw - 5) : 40;
      svg += `<g class="${ckCls(th, i, { live, set: placed })}" data-tok="${i}" style="transform:translate(${ckR(x)}px,${ckR(y)}px)"${live && !done ? ` tabindex="0" role="button" aria-label="Chữ số ${d}"` : ''}>` +
        `<rect class="hs-pad" x="${ckR(-w / 2)}" y="-23" width="${ckR(w)}" height="46" rx="10"/>${ckSo(d, 0, 0, 26)}</g>`;
    });
  } else {
    const ans = hlDung(p)[0];
    for (let c = 0; c < g.C; c++) {
      const d = hlDigit(p, c);
      if (!d) continue;
      const sel = th.sel.includes(c), glow = live && th.wrongs >= 2 && c === ans, w = ckR(g.cw - 6);
      svg += `<g class="${ckCls(th, c, { live, sel, glow })}" data-tok="${c}" style="transform:translate(${ckR(g.x(c))}px,${ckR(g.cy)}px)"${live && !th.lock.includes(c) ? ` tabindex="0" role="button" aria-pressed="${sel}" aria-label="Ô chữ số ${d}"` : ''}>` +
        `<rect class="hs-pad hs-cell" x="${ckR(-w / 2)}" y="-24" width="${w}" height="48" rx="8"/>${ckSo(d, 0, 0, 28)}</g>`;
    }
  }
  return `<div class="th-wrap">${svg}</svg></div>`;
}
