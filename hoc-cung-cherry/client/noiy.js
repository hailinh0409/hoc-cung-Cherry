/* Hình mẫu "nối ý" (03/12/2026, thầy đề xuất: dạng tính rồi ghép thì nối ý hay hơn lật thẻ, vì học sinh nhìn thấy cả hai cột).
   Hai cột thẻ mở sẵn: chạm một thẻ cột trái rồi một thẻ cột phải (hoặc ngược lại). Đúng cặp thì vẽ đường nối, hai thẻ xanh;
   lệch thì hai thẻ viền đỏ, rung, Cherry nhắc theo \nhac{thẻ cột trái}. Nối hết thì xong (màn theo bước tự chấm).
   \hinhmau{noi-y}{cap=x\in\mathbb{N}, x<3|3; cap=x\in\mathbb{N}^*, x<3|2; cap=x\in\mathbb{N}, x\le 3|4}
   Đọc tham số: noiYFields (lib/latex.js) → {trai: [thẻ trái theo thứ tự], phai: [thẻ phải đã xáo], dung: [chỉ số thẻ phải của từng thẻ trái]}.
   Thẻ: trái i có data-tok = i, phải j có data-tok = n + j. state.th: chon = data-tok đang chọn, noi = [[i, j]] đã nối, bad = [i, j] vừa lệch. */
import { ckTh } from './chonkiem.js';
import { ctHtmlToan, ctNoi, ctTroCss } from './ctsvg.js';

const NY_H = 64, NY_GAP = 8;
// [viền và đường nối, nền ô, chữ]: xanh lá, xanh dương, tím, cam, hồng
const NY_MAU = [['#2fb874', '#dff7e9', '#14613c'], ['#3b8bea', '#e2efff', '#174a8c'], ['#9b5de5', '#f1e8ff', '#5a2a99'], ['#f08c00', '#fff1dc', '#8a4b00'], ['#e8467c', '#ffe6ef', '#8f1d48']];
const NY_CSS = `
.ny-bd{display:grid;grid-template-columns:1fr 46px 1fr;padding:10px;border-radius:22px;background:#06262e;user-select:none;-webkit-user-select:none}
.ny-cot{display:grid;gap:${NY_GAP}px}
.ny-c{height:${NY_H}px;border-radius:14px;background:#fffaf2;color:#173b43;box-shadow:inset 0 -5px 0 #d9cdb3;display:flex;align-items:center;justify-content:center;font-size:19px;padding:0 6px;cursor:pointer;outline-offset:3px;transition:transform .12s}
.ny-c.chon{box-shadow:inset 0 0 0 3px #ffb020,inset 0 -5px 0 #e09a10;transform:translateY(-2px)}
.ny-c.ok{background:#dff7e9;color:#14613c;box-shadow:inset 0 -5px 0 #2fd18b;cursor:default}
.ny-c.bad{box-shadow:inset 0 0 0 3px #ef4b5f,inset 0 -5px 0 #ef4b5f;background:#fff0f1;animation:tro-rung .45s}
.ny-svg{width:46px;display:block;overflow:visible}
.ny-dem{display:flex;justify-content:space-between;padding:0 4px;font:800 13px "Nunito",sans-serif;color:#a9d3d6}
@media (prefers-reduced-motion:reduce){.ny-c.bad{animation:none}}`;

const nyTh = state => { const th = ckTh(state); th.noi ||= []; if (th.chon === undefined) th.chon = -1; return th; };

export function noiYPick(p, state, k) {
  const th = nyTh(state), n = p.trai.length;
  if (state.correct || k < 0 || k >= 2 * n) return '';
  const trai = k < n, idx = trai ? k : k - n;
  if (th.noi.some(([i, j]) => (trai ? i : j) === idx)) return ''; // thẻ đã nối
  delete state.msg; th.bad = [];
  if (th.chon < 0 || (th.chon < n) === trai) { th.chon = th.chon === k ? -1 : k; return ''; } // chọn (hoặc đổi chọn) cùng cột
  const i = trai ? idx : th.chon, j = trai ? th.chon - n : idx;
  th.chon = -1;
  if (p.dung[i] === j) { th.noi.push([i, j]); th.lock.push(i, n + j); th.placed.push([i, j]); return ''; }
  th.bad = [i, n + j]; th.wrongs++;
  return 'sai:' + p.trai[i];
}
export const noiYReady = (p, state) => !state.correct && nyTh(state).noi.length === p.trai.length;
export function noiYCheck(p, state) {
  if (nyTh(state).noi.length < p.trai.length) return 'thieu';
  state.correct = true;
  return '';
}
export function noiYFinish(p, state) {
  const n = p.trai.length;
  state.th = { sel: [], at: [], lock: [], placed: [], wrongs: 0, bad: [], chon: -1, noi: p.dung.map((j, i) => [i, j]) };
  state.th.lock = state.th.noi.flatMap(([i, j]) => [i, n + j]);
  state.correct = true;
}

export function noiY(p, state = {}, { live = false } = {}) {
  ctTroCss('noi-y', NY_CSS);
  const th = state.th || {}, n = p.trai.length;
  const noi = state.correct ? p.dung.map((j, i) => [i, j]) : th.noi || [], bad = th.bad || [], chon = th.chon ?? -1;
  // mỗi cặp đã nối một màu (thầy dặn 03/12/2026: đường nối và hai ô cùng màu)
  const cap = k => noi.findIndex(([i, j]) => (k < n ? i === k : j === k - n));
  const the = (t, k) => {
    const c = cap(k), ok = c >= 0, act = live && !ok, m = ok ? NY_MAU[c % NY_MAU.length] : null;
    const cls = 'ny-c th-tok' + (act ? ' live' : '') + (ok ? ' ok' : '') + (chon === k && !ok ? ' chon' : '') + (bad.includes(k) ? ' bad' : '');
    const st = m ? ` style="background:${m[1]};color:${m[2]};box-shadow:inset 0 0 0 3px ${m[0]},inset 0 -5px 0 ${m[0]}"` : '';
    return `<div class="${cls}" data-tok="${k}"${st}${act ? ` tabindex="0" role="button" aria-pressed="${chon === k}" aria-label="${k < n ? 'Cột trái' : 'Cột phải'}: ${ctNoi(t)}"` : ''}>${ctHtmlToan(t)}</div>`;
  };
  const cao = n * NY_H + (n - 1) * NY_GAP, y = r => r * (NY_H + NY_GAP) + NY_H / 2;
  const duong = noi.map(([i, j], c) => `<line x1="0" y1="${y(i)}" x2="46" y2="${y(j)}" stroke="${NY_MAU[c % NY_MAU.length][0]}" stroke-width="5" stroke-linecap="round"/>`).join('');
  let h = `<div class="ny"><div class="ny-bd" role="group" aria-label="Nối mỗi thẻ cột trái với thẻ cột phải">`;
  h += `<div class="ny-cot">${p.trai.map((t, i) => the(t, i)).join('')}</div>`;
  h += `<svg class="ny-svg" viewBox="0 0 46 ${cao}" height="${cao}" aria-hidden="true">${duong}</svg>`;
  h += `<div class="ny-cot">${p.phai.map((t, j) => the(t, n + j)).join('')}</div>`;
  h += `</div><div class="ny-dem"><span>Đã nối ${noi.length}/${n}</span><span>Chạm một thẻ trái rồi một thẻ phải</span></div></div>`;
  return `<div class="th-wrap tro-html">${h}</div>`;
}
