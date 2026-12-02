/* Hình mẫu "thẻ gộp" (02/12/2026, trò Thẻ gộp đưa vào trạm): các thẻ đơn thức của một tổng; kéo thẻ chồng lên thẻ khác
   (hoặc chạm thẻ này rồi chạm thẻ kia) để gộp. Cùng phần biến: gộp, hệ số cộng lại (tổng 0 thì thành thẻ "0" mờ);
   khác phần biến: thẻ rung, Cherry nhắc theo \nhac{khac}{…}. Gộp hết các thẻ gộp được thì xong (màn theo bước tự chấm).
   \hinhmau{the-gop}{the=3x^2y, 5x^2y, 2xy^2, -xy^2, 4xy^2}
   Đọc tham số: theGopFields (lib/latex.js) → {the: [thẻ], c: [hệ số], v: [phần biến chuẩn], k: [số thứ tự loại], loai: [phần biến]}.
   state.th.at[i]: thẻ gốc của nhóm chứa thẻ i (gốc đứng yên chỗ cũ, thẻ kéo tới nhập vào gốc); th.pick: thẻ đang cầm. */
import { ckTh, ckCls, ckR } from './chonkiem.js';
import { ctSvg, ctRong, ctNoi } from './ctsvg.js';

const TG_W = 340, TG_H = 44, TG_GAP = 8, TG_ROW = 54;
const TG_FILL = ['#fff3e2', '#eef6ff', '#eefaf0', '#f4efff', '#fff0f1', '#e9f8f7'];
const TG_INK = ['#c2410c', '#1d64c4', '#1f8a57', '#6d3fd6', '#c81f3d', '#0f7a6e'];

// Viết một đơn thức từ hệ số và phần biến: 1·x²y → x^2y, −1·x²y → -x^2y, phần biến rỗng → số
export const tgViet = (c, v) => (v ? (c === 1 ? '' : c === -1 ? '-' : String(c)) + v : String(c));
const tgTh = (p, state) => {
  const th = ckTh(state);
  if (th.at.length !== p.the.length) th.at = p.the.map((_, i) => i);
  if (th.pick === undefined) th.pick = -1;
  return th;
};
// Các nhóm hiện có: [{r: gốc, ids, c: tổng hệ số, k: loại}] theo thứ tự thẻ gốc
function tgNhom(p, th) {
  const by = new Map();
  p.the.forEach((_, i) => { const r = th.at[i]; if (!by.has(r)) by.set(r, []); by.get(r).push(i); });
  return [...by.entries()].sort((a, b) => a[0] - b[0]).map(([r, ids]) => ({ r, ids, c: ids.reduce((s, i) => s + p.c[i], 0), k: p.k[r] }));
}
// Xong khi mỗi loại còn nhiều nhất một nhóm khác 0
const tgXong = (p, th) => { const dem = {}; for (const g of tgNhom(p, th)) if (g.c !== 0) dem[g.k] = (dem[g.k] || 0) + 1; return Object.values(dem).every(n => n <= 1); };

function tgGop(p, state, a, b) {
  const th = tgTh(p, state), ra = th.at[a], rb = th.at[b];
  th.pick = -1;
  if (ra === rb) return '';
  if (p.k[ra] !== p.k[rb]) { th.bad = [ra]; return 'sai:khac'; }
  th.at = th.at.map(r => (r === ra ? rb : r));
  th.placed.push([ra, rb]); // có gộp được thì chat.js bỏ lời nhắc cũ
  return '';
}
export function theGopPick(p, state, i, where, tap) {
  const th = tgTh(p, state);
  th.bad = [];
  if (state.correct || i < 0 || th.at[i] !== i) return '';
  const g = tgNhom(p, th).find(n => n.r === i);
  if (!g || g.c === 0) return ''; // thẻ 0 không gộp tiếp
  delete state.msg;
  if (tap) {
    if (th.pick < 0 || th.pick === i) { th.pick = th.pick === i ? -1 : i; return ''; }
    return tgGop(p, state, th.pick, i);
  }
  if (where < 0 || where === i || th.at[where] !== where) { th.pick = -1; return ''; }
  const dich = tgNhom(p, th).find(n => n.r === where);
  if (!dich || dich.c === 0) return '';
  return tgGop(p, state, i, where);
}
export const theGopReady = (p, state) => !state.correct && tgXong(p, tgTh(p, state));
export function theGopCheck(p, state) {
  const th = tgTh(p, state);
  th.pick = -1;
  if (!tgXong(p, th)) { th.wrongs++; return 'thieu'; }
  state.correct = true;
  return '';
}
export function theGopFinish(p, state) {
  const goc = {};
  state.th = { sel: [], at: p.the.map((_, i) => (goc[p.k[i]] ??= i)), lock: [], placed: [], wrongs: 0, bad: [], pick: -1 };
  state.correct = true;
}
// Biểu thức của các nhóm còn lại: 8x^2y + 5xy^2 (nhóm 0 bỏ; hết thì 0)
export function theGopBieuThuc(p, state) {
  const ns = tgNhom(p, tgTh(p, { ...state, th: state.th ? JSON.parse(JSON.stringify(state.th)) : undefined })).filter(g => g.c !== 0);
  if (!ns.length) return '0';
  return ns.map((g, j) => { const t = tgViet(Math.abs(g.c), p.v[g.r]); return j === 0 ? (g.c < 0 ? '-' : '') + t : (g.c < 0 ? ' - ' : ' + ') + t; }).join('');
}

export function theGop(p, state = {}, { live = false } = {}) {
  const th = state.th ? state.th : { at: p.the.map((_, i) => i), pick: -1, lock: [], bad: [] };
  if (th.at.length !== p.the.length) th.at = p.the.map((_, i) => i);
  const pick = th.pick >= 0 ? th.pick : -1, ns = tgNhom(p, th);
  // chỗ cố định của từng thẻ (theo thẻ ban đầu): thẻ đi nhập nhóm thì để trống chỗ, các thẻ khác không xô lệch
  const F = 19, w = p.the.map(t => Math.max(56, ctRong(t, F) + 26));
  const rows = [[]];
  let used = 0;
  p.the.forEach((_, i) => { if (rows.at(-1).length && used + TG_GAP + w[i] > TG_W - 8) { rows.push([]); used = 0; } used += (rows.at(-1).length ? TG_GAP : 0) + w[i]; rows.at(-1).push(i); });
  const home = {};
  rows.forEach((row, l) => { const tot = row.reduce((s, i) => s + w[i], 0) + TG_GAP * (row.length - 1); let x = (TG_W - tot) / 2; for (const i of row) { home[i] = [x + w[i] / 2, 8 + TG_H / 2 + l * TG_ROW]; x += w[i] + TG_GAP; } });
  const top = 8 + rows.length * TG_ROW, H = top + 46;
  // chỗ thả: mỗi thẻ gốc còn gộp được là một ô (chỉ số = số thứ tự thẻ); thẻ khác ô rỗng ngoài khung
  const slots = p.the.map((_, i) => { const g = ns.find(n => n.r === i); if (!g || g.c === 0) return [-99, -99, 0, 0]; const [x, y] = home[i]; return [ckR(x - w[i] / 2 - 4), ckR(y - TG_H / 2 - 4), ckR(w[i] + 8), TG_H + 8]; });
  let svg = `<svg class="th hs hs-tg" viewBox="0 0 ${TG_W} ${ckR(H)}" role="img" aria-label="Gộp các thẻ đơn thức" data-slots='${JSON.stringify(slots)}'>`;
  for (const g of ns) {
    const [x, y] = home[g.r], t = g.c === 0 ? '0' : tgViet(g.c, p.v[g.r]), ink = TG_INK[g.k % 6], cw = Math.max(56, ctRong(t, F) + 26);
    const zero = g.c === 0, act = live && !zero && !state.correct;
    svg += `<g class="${ckCls(th, g.r, { live: act, sel: pick === g.r })}${zero ? ' tg-zero' : ''}" data-tok="${g.r}" style="transform:translate(${ckR(x)}px,${ckR(y)}px)"` +
      (act ? ` tabindex="0" role="button" aria-pressed="${pick === g.r}" aria-label="Thẻ ${ctNoi(t)}${g.ids.length > 1 ? ', đã gộp ' + g.ids.length + ' thẻ' : ''}"` : '') + '>' +
      `<rect class="hs-pad" x="${ckR(-cw / 2)}" y="${-TG_H / 2}" width="${ckR(cw)}" height="${TG_H}" rx="12" style="fill:${zero ? '#f1f1ee' : TG_FILL[g.k % 6]};stroke:${pick === g.r ? '#f0a400' : zero ? '#d6d6cf' : ink};stroke-width:${pick === g.r ? 3.5 : 2.2}"/>` +
      (g.ids.length > 1 && !zero ? `<circle cx="${ckR(cw / 2 - 4)}" cy="${-TG_H / 2 + 4}" r="9" fill="${ink}"/><text x="${ckR(cw / 2 - 4)}" y="${-TG_H / 2 + 8}" font-size="11" font-weight="800" fill="#fff" text-anchor="middle">${g.ids.length}</text>` : '') +
      ctSvg(t, 0, 0, F, { fill: zero ? '#a3a39b' : ink }) + '</g>';
  }
  // dòng kết quả: tổng các thẻ đang còn
  svg += `<path d="M24 ${ckR(top - 2)}H${TG_W - 24}" stroke="#d9cfb8" stroke-width="1.5" stroke-dasharray="5 5"/>` +
    ctSvg('= ' + theGopBieuThuc(p, { th }), TG_W / 2, top + 22, 20, { fill: '#173b43' });
  return `<div class="th-wrap">${svg}</svg></div>`;
}
