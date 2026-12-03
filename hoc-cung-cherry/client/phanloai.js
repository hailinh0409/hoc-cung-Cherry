/* Hình mẫu "phân loại thẻ" (01/12/2026): 2–7 ô có nhãn, kéo các thẻ biểu thức vào đúng ô.
   \hinhmau{phan-loai}{o=$(A+B)^2$: x^2+6x+9, 4+4y+y^2; o=$A^2-B^2$: x^2-9; o=$(A-B)^2$: 1-2a+a^2}
   Đọc tham số: phanLoaiFields (lib/latex.js) → {o: [nhãn ô], the: [thẻ, theo thứ tự hàng chờ], vao: [ô đúng của từng thẻ]}.
   Kéo thẻ vào ô, hoặc chạm thẻ rồi chạm ô; chạm thẻ đã đặt thì nó về hàng chờ. Chỉ để chọn: bấm Kiểm tra mới chấm,
   thẻ sai về hàng chờ, thẻ đúng giữ (client/chonkiem.js). state.th.pick: thẻ đang cầm (chạm), -1 nếu không. */
import { ckTh, ckDuDat, ckKiemDat, ckXongDat, ckCls, ckR } from './chonkiem.js';
import { ctSvg, ctRong, ctDoanRong, ctNoi } from './ctsvg.js';

const PL_W = 340, PL_H = 40, PL_LINE = 44, PL_HEAD = 32, PL_BOX = 100; // data-tok của ô = 100 + số thứ tự ô
const PL_FILL = ['#fff0f1', '#eef6ff', '#fff3e2', '#eefaf0', '#f4efff', '#e9f8f7', '#fdf2fa'];
const PL_INK = ['#c81f3d', '#1d64c4', '#c2410c', '#1f8a57', '#6d3fd6', '#0f7a6e', '#b02a72'];

// Cỡ chữ và bề rộng thẻ: vừa ô (chữ nhỏ dần, tối thiểu 12)
function plCard(t, maxW) {
  let F = 18, tw = ctRong(t, F);
  if (tw + 20 > maxW) { F = Math.max(12, F * (maxW - 20) / tw); tw = ctRong(t, F); }
  return { F, w: Math.max(44, tw + 20) };
}
// Xếp thẻ thành dòng trong bề rộng W (từ trái, hoặc căn giữa từng dòng): [{i, x (tâm), line}]
function plFlow(items, W, gap, center) {
  const lines = [[]];
  let used = 0;
  for (const it of items) {
    if (lines.at(-1).length && used + gap + it.w > W) { lines.push([]); used = 0; }
    used += (lines.at(-1).length ? gap : 0) + it.w;
    lines.at(-1).push(it);
  }
  const out = [];
  lines.forEach((ln, l) => {
    const tot = ln.reduce((s, it) => s + it.w, 0) + gap * (ln.length - 1);
    let x = center ? (W - tot) / 2 : 0;
    for (const it of ln) { out.push({ i: it.i, x: x + it.w / 2, line: l }); x += it.w + gap; }
  });
  return { pos: out, lines: items.length ? lines.length : 0 };
}
function plGeo(p, th, live) {
  const n = p.o.length, cards0 = p.the.map(t => plCard(t, 1e9));
  const cols = n <= 3 ? n : n === 4 || cards0.some(c => c.w > 100) ? 2 : 3;
  const bw = (PL_W - 8 - (cols - 1) * 6) / cols;
  const cards = p.the.map(t => plCard(t, bw - 8));
  const at = i => (th.at[i] >= 0 ? th.at[i] : -1);
  const boxes = [], pos = {};
  let y = 4;
  for (let r = 0; r * cols < n; r++) {
    const row = [];
    for (let c = 0; c < cols && r * cols + c < n; c++) {
      const k = r * cols + c, inner = bw - 8;
      const cur = plFlow(p.the.map((_, i) => ({ i, w: cards[i].w })).filter(it => at(it.i) === k), inner, 4, false);
      const exp = plFlow(p.the.map((_, i) => ({ i, w: cards[i].w })).filter(it => p.vao[it.i] === k), inner, 4, false);
      row.push({ k, x: 4 + c * (bw + 6), cur, L: Math.max(1, cur.lines, exp.lines) });
    }
    const h = PL_HEAD + Math.max(...row.map(b => b.L)) * PL_LINE + 4;
    for (const b of row) {
      boxes[b.k] = { x: b.x, y, w: bw, h };
      for (const q of b.cur.pos) pos[q.i] = [b.x + 4 + q.x, y + PL_HEAD + q.line * PL_LINE + PL_H / 2];
    }
    y += h + 6;
  }
  const bot = y - 6, all = th.at && p.the.every((_, i) => at(i) >= 0);
  // hàng chờ: chỗ cố định của từng thẻ (không nhảy khi thẻ khác đi); làm xong mà không còn thao tác thì bỏ hàng chờ
  const tray = plFlow(p.the.map((_, i) => ({ i, w: cards[i].w })), PL_W - 8, 6, true), top = bot + 12;
  const home = {};
  for (const q of tray.pos) home[q.i] = [4 + q.x, top + 24 + q.line * 48];
  const H = all && !live ? bot + 4 : top + tray.lines * 48 + 4;
  return { boxes, cards, pos, home, H };
}

export function phanLoaiPick(p, state, i, where, tap) {
  const th = ckTh(state);
  th.bad = [];
  if (state.correct) return '';
  if (i >= PL_BOX) { // chạm ô: đặt thẻ đang cầm vào ô
    const c = th.pick >= 0 ? th.pick : -1;
    if (c < 0) return 'keo';
    th.pick = -1;
    if (th.lock.includes(c)) return '';
    delete state.msg;
    th.at[c] = i - PL_BOX;
    return '';
  }
  if (th.lock.includes(i)) return '';
  delete state.msg;
  if (tap) {
    if (th.at[i] >= 0) { th.at[i] = -1; th.pick = -1; return ''; } // chạm thẻ đã đặt: về hàng chờ
    th.pick = th.pick === i ? -1 : i; // chạm thẻ ở hàng chờ: cầm lên (chạm lại thì bỏ)
    return '';
  }
  th.pick = -1;
  th.at[i] = where >= 0 && where < p.o.length ? where : -1;
  return '';
}
export const phanLoaiReady = (p, state) => ckDuDat(state, p.the.length);
export function phanLoaiCheck(p, state) {
  ckTh(state).pick = -1;
  return ckKiemDat(state, p.the.length, (i, k) => p.vao[i] === k, i => p.the[i]);
}
export const phanLoaiFinish = (p, state) => ckXongDat(state, p.vao);

export function phanLoai(p, state = {}, { live = false } = {}) {
  const th = state.th || ckTh({}), g = plGeo(p, th, live), pick = th.pick >= 0 ? th.pick : -1;
  // Nhãn ô: MỘT cỡ chữ chung cho mọi ô (cỡ của nhãn chật nhất), không co từng nhãn một (học thử k8-b1 01/12/2026: chữ to nhỏ lệch nhau)
  const FO = Math.min(17, ...g.boxes.map((b, k) => { const lw = ctDoanRong(p.o[k], 17, true); return lw > b.w - 12 ? Math.max(11, 17 * (b.w - 12) / lw) : 17; }));
  const slots = g.boxes.map(b => [ckR(b.x), ckR(b.y), ckR(b.w), ckR(b.h)]);
  let svg = `<svg class="th hs hs-pl" viewBox="0 0 ${PL_W} ${ckR(g.H)}" role="img" aria-label="Phân loại thẻ vào ${p.o.length} ô" data-slots='${JSON.stringify(slots)}'>`;
  g.boxes.forEach((b, k) => {
    const ink = PL_INK[k % 7], glow = live && pick >= 0 && th.wrongs >= 2 && p.vao[pick] === k;
    svg += `<rect x="${ckR(b.x)}" y="${ckR(b.y)}" width="${ckR(b.w)}" height="${ckR(b.h)}" rx="12" fill="${PL_FILL[k % 7]}" stroke="${glow ? '#f08a24' : ink}" stroke-width="${glow ? 4 : 2.5}"${live && pick >= 0 && !glow ? ' stroke-dasharray="7 4"' : ''}/>` +
      `<path d="M${ckR(b.x + 8)} ${ckR(b.y + PL_HEAD - 2)}H${ckR(b.x + b.w - 8)}" stroke="${ink}" stroke-opacity=".35" stroke-width="1.5"/>` +
      ctSvg(p.o[k], b.x + b.w / 2, b.y + PL_HEAD / 2 - 1, ckR(FO), { fill: ink, chu: true });
    // cả ô là chỗ chạm (đặt thẻ đang cầm); không có transform nên không kéo được ô
    if (live) svg += `<g class="th-tok hs-tok live pl-box" data-tok="${PL_BOX + k}" tabindex="0" role="button" aria-label="Ô ${ctNoi(p.o[k])}"><rect class="hs-hit" x="${ckR(b.x)}" y="${ckR(b.y)}" width="${ckR(b.w)}" height="${ckR(b.h)}" rx="12"/></g>`;
  });
  p.the.forEach((t, i) => {
    const placed = th.at[i] >= 0, [x, y] = placed && g.pos[i] ? g.pos[i] : g.home[i], c = g.cards[i], done = th.lock.includes(i);
    svg += `<g class="${ckCls(th, i, { live, sel: pick === i, set: placed })}" data-tok="${i}" style="transform:translate(${ckR(x)}px,${ckR(y)}px)"${live && !done ? ` tabindex="0" role="button" aria-pressed="${pick === i}" aria-label="Thẻ ${ctNoi(t)}"` : ''}>` +
      `<rect class="hs-pad" x="${ckR(-c.w / 2)}" y="${-PL_H / 2}" width="${ckR(c.w)}" height="${PL_H}" rx="10"/>${ctSvg(t, 0, 0, ckR(c.F))}</g>`;
  });
  return `<div class="th-wrap">${svg}</svg></div>`;
}
