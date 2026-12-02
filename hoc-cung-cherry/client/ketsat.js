/* Hình mẫu "két sắt" (02/12/2026, trò Két sắt tiếp sức cuối bài; giao diện như trò ở Góc đố): 2–4 câu nối nhau,
   đáp số câu trước là dữ kiện câu sau. Mỗi câu chọn một số; đủ hết thì chấm: két chỉ báo câu ĐẦU TIÊN sai
   (đèn đỏ, Cherry nhắc theo \nhac{số câu}), các câu từ đó trở đi chọn lại. Đúng hết thì cửa két mở.
   \hinhmau{ket-sat}{cau=Thu gọn $2x\cdot 3xy$ được $ax^2y$. $a$ = ?|6|5,8; cau=Bậc của $ax^2y$?|3|2,6}
   Đọc tham số: ketSatFields (lib/latex.js) → {cau: [câu], chon: [[các số để chọn, đã xếp]], dap: [số đúng], the: ['1','2'…]}.
   data-tok = 10·câu + ô. state.th.at[c]: ô đã chọn của câu c (-1 chưa chọn); lock: các câu đã đúng; saiCau: câu vừa báo sai. */
import { ckTh } from './chonkiem.js';
import { ctHtmlToan, ctTroCss } from './ctsvg.js';

const KS_CSS = `
.ks2{display:grid;gap:8px}
.ks2-top{display:flex;align-items:center;gap:10px;padding:10px;border-radius:22px;background:#06262e}
.ks2-safe{flex:none;width:104px;height:88px}
.ks2-safe svg{display:block;overflow:visible}
.ks2-door{transform-box:fill-box;transform-origin:0% 50%}
.ks2.mo .ks2-door{animation:ks2-mo .8s cubic-bezier(.4,1.4,.6,1) .3s both}
.ks2.mo .ks2-dial{transform-box:fill-box;transform-origin:50% 50%;animation:ks2-xoay .5s both}
.ks2.mo .ks2-gem{animation:ks2-hien .5s .8s both}
.ks2-gem{opacity:0}
@keyframes ks2-mo{to{transform:scaleX(.12)}}
@keyframes ks2-xoay{to{transform:rotate(200deg)}}
@keyframes ks2-hien{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.ks2-l{fill:#33444c}.ks2-l.on{fill:#ffd23f}.ks2-l.ok{fill:#2fd18b}.ks2-l.bad{fill:#ef4b5f}
.ks2-ma{flex:1;display:flex;gap:6px;justify-content:center}
.ks2-o{flex:1;max-width:64px;height:54px;border-radius:12px;display:grid;place-items:center;background:#10343c;color:#ffd23f;font:900 24px "Nunito",sans-serif;box-shadow:inset 0 0 0 2.5px #ffd23f66}
.ks2-o.ok{box-shadow:inset 0 0 0 3px #2fd18b;color:#9ef0c6}
.ks2-o.bad{box-shadow:inset 0 0 0 3px #ef4b5f;animation:tro-rung .45s}
.ks2-o .ctq{font-family:"Nunito",sans-serif;font-weight:900}
.ks2-q{border-radius:18px;background:#fffaf2;color:#173b43;padding:8px 10px 10px;box-shadow:inset 0 -5px 0 #d9cdb3}
.ks2-q.ok{background:#e3f6ea;box-shadow:inset 0 -5px 0 #2fd18b}
.ks2-q.bad{box-shadow:inset 0 0 0 3px #ef4b5f,inset 0 -5px 0 #ef4b5f}
.ks2-de{display:flex;align-items:baseline;gap:8px;font:600 15px/1.4 "Be Vietnam Pro",system-ui,sans-serif}
.ks2-de b{flex:none;display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:#173b43;color:#fff;font:800 14px "Nunito",sans-serif}
.ks2-q.ok .ks2-de b{background:#1f8a57}
.ks2-de .ctq{font-size:17px}
.ks2-ch{display:flex;gap:8px;justify-content:center;margin-top:6px}
.ks2-c{min-width:64px;height:46px;padding:0 10px;border-radius:14px;display:grid;place-items:center;background:#fff;box-shadow:inset 0 0 0 2px #cfe3e5,inset 0 -4px 0 #0001;font-size:20px;cursor:pointer}
.ks2-c.on{background:#fff3c4;box-shadow:inset 0 0 0 3px #f0a400,inset 0 -4px 0 #d6a90b}
.ks2-q.ok .ks2-c.on{background:#1f8a57;color:#fff;box-shadow:inset 0 -4px 0 #0003}
@media (prefers-reduced-motion:reduce){.ks2.mo .ks2-door,.ks2.mo .ks2-dial,.ks2.mo .ks2-gem{animation-duration:.01s}}`;

const ksTh = (p, state) => { const th = ckTh(state); if (th.at.length !== p.cau.length) th.at = p.cau.map(() => -1); return th; };

export function ketSatPick(p, state, k) {
  const th = ksTh(p, state), c = Math.floor(k / 10), o = k % 10;
  th.bad = []; th.saiCau = -1;
  if (state.correct || c >= p.cau.length || th.lock.includes(c) || o >= p.chon[c].length) return '';
  delete state.msg;
  th.at[c] = th.at[c] === o ? -1 : o;
  return '';
}
export const ketSatReady = (p, state) => !state.correct && ksTh(p, state).at.every(v => v >= 0);
export function ketSatCheck(p, state) {
  const th = ksTh(p, state);
  const sai = p.cau.findIndex((_, c) => p.chon[c][th.at[c]] !== p.dap[c]);
  if (sai < 0) { th.lock = p.cau.map((_, c) => c); state.correct = true; return ''; }
  th.lock = p.cau.map((_, c) => c).filter(c => c < sai);
  th.bad = [10 * sai + th.at[sai]]; th.saiCau = sai;
  for (let c = sai; c < p.cau.length; c++) th.at[c] = -1; // câu sai và các câu sau dựa vào nó: chọn lại
  th.wrongs++;
  return 'sai:' + (sai + 1);
}
export function ketSatFinish(p, state) {
  state.th = { sel: [], at: p.dap.map((d, c) => p.chon[c].indexOf(d)), lock: p.cau.map((_, c) => c), placed: [], wrongs: 0, bad: [] };
  state.correct = true;
}

// két: thân, cửa (mở thì thu về mép trái), núm, đèn mỗi câu, Quả Cherry vàng bên trong
function ksKet(n, den) {
  const g = Array.from({ length: n }, (_, c) => `<circle class="ks2-l ${den[c]}" cx="${52 - (n - 1) * 8 + c * 16}" cy="80" r="5"/>`).join('');
  return `<svg viewBox="0 0 104 88" width="104" height="88" aria-hidden="true">
    <rect x="2" y="2" width="100" height="72" rx="12" fill="#56707a"/><rect x="9" y="9" width="86" height="58" rx="8" fill="#22343b"/>
    <g class="ks2-gem"><circle cx="45" cy="40" r="9" fill="#ffc928" stroke="#9a5d00" stroke-width="1.6"/><circle cx="60" cy="41" r="9" fill="#ffc928" stroke="#9a5d00" stroke-width="1.6"/>
      <path d="M45 31C47 23 52 18 58 16M60 32C60 25 59 20 58 16" stroke="#7a4b0c" stroke-width="2" fill="none" stroke-linecap="round"/></g>
    <g class="ks2-door"><rect x="9" y="9" width="86" height="58" rx="8" fill="#8fa3ab"/><rect x="14" y="14" width="76" height="48" rx="6" fill="none" stroke="#6b7f86" stroke-width="2"/>
      <g class="ks2-dial"><circle cx="52" cy="38" r="15" fill="#d8e1e4" stroke="#263238" stroke-width="3"/><path d="M52 26V50M40 38H64" stroke="#263238" stroke-width="3" stroke-linecap="round"/></g>
      <rect x="80" y="32" width="6" height="14" rx="3" fill="#263238"/></g>${g}</svg>`;
}

export function ketSat(p, state = {}, { live = false } = {}) {
  ctTroCss('ket-sat', KS_CSS);
  const th = state.th || { at: [], lock: [], bad: [] }, mo = !!state.correct, n = p.cau.length;
  const at = c => (mo ? p.chon[c].indexOf(p.dap[c]) : th.at?.[c] ?? -1), lock = th.lock || [], sc = th.saiCau ?? -1;
  const den = p.cau.map((_, c) => (mo || lock.includes(c) ? 'ok' : c === sc ? 'bad' : at(c) >= 0 ? 'on' : ''));
  let h = `<div class="ks2${mo ? ' mo' : ''}"><div class="ks2-top"><div class="ks2-safe">${ksKet(n, den)}</div><div class="ks2-ma">` +
    p.cau.map((_, c) => { const o = at(c); return `<span class="ks2-o${den[c] === 'ok' ? ' ok' : den[c] === 'bad' ? ' bad' : ''}">${o >= 0 ? ctHtmlToan(p.chon[c][o]) : '?'}</span>`; }).join('') + '</div></div>';
  p.cau.forEach((cau, c) => {
    const done = mo || lock.includes(c);
    h += `<div class="ks2-q${done ? ' ok' : c === sc ? ' bad' : ''}"><div class="ks2-de"><b>${c + 1}</b><span>${cau.split('$').map((s, j) => (j % 2 ? ctHtmlToan(s) : s)).join('')}</span></div><div class="ks2-ch">`;
    p.chon[c].forEach((v, o) => {
      const on = at(c) === o, tok = 10 * c + o, act = live && !done;
      h += `<span class="ks2-c th-tok${act ? ' live' : ''}${on ? ' on' : ''}${(th.bad || []).includes(tok) ? ' tro-rung' : ''}" data-tok="${tok}"` +
        (act ? ` tabindex="0" role="button" aria-pressed="${on}" aria-label="Câu ${c + 1}: ${v}"` : '') + `>${ctHtmlToan(v)}</span>`;
    });
    h += '</div></div>';
  });
  return `<div class="th-wrap tro-html">${h}</div></div>`;
}
