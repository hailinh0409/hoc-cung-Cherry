/* Hình mẫu "lật thẻ" (02/12/2026, trò Lật thẻ tìm cặp trong trạm): các thẻ úp, mỗi cặp là một phép tính và kết quả của nó.
   Chạm lật hai thẻ: đúng cặp thì cả hai ngửa luôn (xanh); lệch cặp thì hai thẻ ngửa đỏ, Cherry nhắc theo \nhac{thẻ lật trước},
   chạm tiếp thì úp lại. Tìm hết các cặp thì xong (màn theo bước tự chấm).
   \hinhmau{lat-the}{cap=2x\cdot 3xy|6x^2y; cap=-2x\cdot 3xy|-6x^2y; cap=x\cdot 4x|4x^2}
   Đọc tham số: latTheFields (lib/latex.js) → {the: [thẻ đã xếp chỗ], cap: [số thứ tự cặp của từng thẻ]}.
   state.th: open = [thẻ đang ngửa chưa ghép], lock = [thẻ đã ghép], bad = [thẻ lệch vừa lật]. */
import { ckTh, ckR } from './chonkiem.js';
import { ctSvg, ctRong, ctNoi } from './ctsvg.js';

const LT2_W = 340, LT2_H = 66, LT2_GAP = 8;
const lt2Th = state => { const th = ckTh(state); th.open ||= []; return th; };

export function latThePick(p, state, i, where, tap) {
  const th = lt2Th(state);
  if (state.correct || i < 0 || i >= p.the.length || th.lock.includes(i)) return '';
  delete state.msg;
  if (th.open.length >= 2) th.open = []; // hai thẻ lệch đang ngửa: chạm tiếp thì úp lại
  th.bad = [];
  if (th.open.includes(i)) return '';
  th.open.push(i);
  if (th.open.length < 2) return '';
  const [a, b] = th.open;
  if (p.cap[a] === p.cap[b]) { th.lock.push(a, b); th.placed.push([a, b]); th.open = []; return ''; }
  th.bad = [a, b];
  th.wrongs++;
  return 'sai:' + p.the[a];
}
export const latTheReady = (p, state) => !state.correct && lt2Th(state).lock.length === p.the.length;
export function latTheCheck(p, state) {
  const th = lt2Th(state);
  if (th.lock.length < p.the.length) return 'thieu';
  state.correct = true;
  return '';
}
export function latTheFinish(p, state) {
  state.th = { sel: [], at: [], lock: p.the.map((_, i) => i), placed: [], wrongs: 0, bad: [], open: [] };
  state.correct = true;
}

export function latThe(p, state = {}, { live = false } = {}) {
  const th = state.th || { lock: [], open: [], bad: [] }, open = th.open || [], lock = th.lock || [];
  const n = p.the.length, cols = n <= 6 ? 3 : 4, rows = Math.ceil(n / cols);
  const cw = (LT2_W - 8 - (cols - 1) * LT2_GAP) / cols, H = 8 + rows * (LT2_H + LT2_GAP);
  let svg = `<svg class="th hs hs-lt2" viewBox="0 0 ${LT2_W} ${ckR(H)}" role="img" aria-label="Lật thẻ tìm cặp bằng nhau">`;
  p.the.forEach((t, i) => {
    const r = Math.floor(i / cols), c = i % cols, x = 4 + c * (cw + LT2_GAP) + cw / 2, y = 4 + r * (LT2_H + LT2_GAP) + LT2_H / 2;
    const up = state.correct || lock.includes(i) || open.includes(i), ok = state.correct || lock.includes(i), bad = (th.bad || []).includes(i);
    const act = live && !state.correct && !lock.includes(i);
    const fill = ok ? '#e3f6ea' : bad ? '#ffe9ea' : up ? '#fffaf2' : '#2c91a5', stroke = ok ? '#1f8a57' : bad ? '#e5484d' : up ? '#f0a400' : '#1a697b';
    let F = 18;
    const tw = ctRong(t, F);
    if (tw > cw - 14) F = Math.max(12, F * (cw - 14) / tw);
    svg += `<g class="th-tok hs-tok${act ? ' live' : ''}${bad ? ' shake' : ''}" data-tok="${i}" style="transform:translate(${ckR(x)}px,${ckR(y)}px)"` +
      (act ? ` tabindex="0" role="button" aria-label="${up ? 'Thẻ ' + ctNoi(t) : 'Thẻ úp số ' + (i + 1)}"` : '') + '>' +
      `<rect class="hs-pad" x="${ckR(-cw / 2)}" y="${-LT2_H / 2}" width="${ckR(cw)}" height="${LT2_H}" rx="12" style="fill:${fill};stroke:${stroke};stroke-width:${up ? 2.5 : 2}"/>` +
      (up ? ctSvg(t, 0, 0, ckR(F), { fill: ok ? '#1f6b44' : '#173b43' })
        : `<circle r="14" fill="#ffffff2e"/><text y="8" font-size="22" font-weight="800" text-anchor="middle" fill="#fffaf2">?</text>`) + '</g>';
  });
  return `<div class="th-wrap">${svg}</svg></div>`;
}
