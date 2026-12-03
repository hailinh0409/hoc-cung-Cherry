/* Hình mẫu "ai nói sai" (02/12/2026, trò Ai nói sai? trong trạm; giao diện như trò ở Góc đố): vài bạn cùng nói về
   một biểu thức; em đánh dấu ✓ (đúng) hoặc ✗ (sai) cho từng bạn. Đánh đủ thì chấm: bạn đánh sai rung, Cherry nhắc theo \nhac{tên bạn}.
   \hinhmau{noi-sai}{de=2x\cdot x^2y; ban=An: Thu gọn được $2x^3y$; ban=Bình: Hệ số là $2$; ban=!Chi: Bậc là $3$}
   Dấu ! trước tên: bạn ấy nói sai. Đọc tham số: noiSaiFields (lib/latex.js) → {de, ten: [tên], loi: [câu nói], sai: [true/false], the: [tên]}.
   Mỗi bạn hai nút: data-tok = 2·i (✓) hoặc 2·i + 1 (✗). state.th.at[i]: 0 = ✓, 1 = ✗, -1 = chưa đánh; lock: bạn đã chấm đúng. */
import { ckTh } from './chonkiem.js';
import { ctHtmlToan, ctTroCss } from './ctsvg.js';

const NS_MAU = ['#3aa8e0', '#ff7a59', '#2fb787', '#8d7bff', '#ff5d8f'];
const NS_CSS = `
.ns2{display:grid;gap:8px}
.ns2-de{background:#06262e;color:#ffd23f;border-radius:20px;padding:8px 14px 10px;text-align:center}
.ns2-de small{display:block;font:700 12.5px "Be Vietnam Pro",system-ui,sans-serif;color:#a9d3d6}
.ns2-de .ctq{font-size:30px}
.ns2-p{display:flex;align-items:center;gap:10px;min-height:64px;padding:8px 8px 8px 8px;border-radius:18px;background:#fffaf2;color:#173b43;box-shadow:inset 0 -5px 0 #d9cdb3}
.ns2-p.dung{background:#e3f6ea;box-shadow:inset 0 0 0 3px #2fd18b,inset 0 -5px 0 #2fd18b}
.ns2-p.sai{background:#fff0f1;box-shadow:inset 0 0 0 3px #ef4b5f,inset 0 -5px 0 #ef4b5f}
.ns2-av{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font:900 22px "Nunito",sans-serif;color:#fff;background:var(--c);box-shadow:inset 0 -4px 0 #0002}
.ns2-q{flex:1;min-width:0;font:600 15px/1.35 "Be Vietnam Pro",system-ui,sans-serif}
.ns2-q b{display:block;font:800 13px/1.2 "Baloo 2",system-ui,sans-serif;color:#6b878d}
.ns2-q .ctq{font-size:17px}
.ns2-k{flex:none;width:46px;height:46px;border-radius:14px;display:grid;place-items:center;font:900 22px "Nunito",sans-serif;cursor:pointer;background:#fff;box-shadow:inset 0 0 0 2.5px var(--m),inset 0 -4px 0 #0001;color:var(--m)}
.ns2-k.on{background:var(--m);color:#fff;box-shadow:inset 0 -4px 0 #0003}
.ns2-k.tro-rung{animation:tro-rung .45s}
.ns2-mk{flex:none;width:64px;text-align:center;font:900 13px/1.15 "Baloo 2",sans-serif}
.ns2-p.dung .ns2-mk{color:#1f8a57}.ns2-p.noi-sai .ns2-mk{color:#d93a4b}`;

const nsTh = (p, state) => { const th = ckTh(state); if (th.at.length !== p.ten.length) th.at = p.ten.map(() => -1); return th; };

export function noiSaiPick(p, state, k) {
  const th = nsTh(p, state), i = k >> 1, v = k & 1;
  th.bad = [];
  if (state.correct || i >= p.ten.length || th.lock.includes(i)) return '';
  delete state.msg;
  th.at[i] = th.at[i] === v ? -1 : v;
  return '';
}
export const noiSaiReady = (p, state) => !state.correct && nsTh(p, state).at.every(v => v >= 0);
export function noiSaiCheck(p, state) {
  const th = nsTh(p, state), bad = [];
  p.ten.forEach((_, i) => {
    if (th.lock.includes(i)) return;
    if (th.at[i] === (p.sai[i] ? 1 : 0)) th.lock.push(i);
    else { bad.push(i); th.at[i] = -1; }
  });
  th.bad = bad.map(i => 2 * i + (p.sai[i] ? 0 : 1)); // rung đúng nút em đã chọn sai
  if (bad.length) { th.wrongs++; return 'sai:' + p.ten[bad[0]]; }
  state.correct = true;
  return '';
}
export function noiSaiFinish(p, state) {
  state.th = { sel: [], at: p.sai.map(s => (s ? 1 : 0)), lock: p.ten.map((_, i) => i), placed: [], wrongs: 0, bad: [] };
  state.correct = true;
}

export function noiSai(p, state = {}, { live = false } = {}) {
  ctTroCss('noi-sai', NS_CSS);
  const th = state.th || { at: [], lock: [], bad: [] };
  let h = `<div class="ns2"><div class="ns2-de"><small>${p.ten.length} bạn cùng nói về</small>${ctHtmlToan(p.de)}</div>`;
  p.ten.forEach((ten, i) => {
    const done = state.correct || (th.lock || []).includes(i), v = done ? (p.sai[i] ? 1 : 0) : (th.at?.[i] ?? -1);
    // ô chấm xong luôn xanh: em đã chấm đúng bạn này (thầy chỉ ra 03/12/2026: ô đỏ trông như em làm sai);
    // nhãn bên phải mới nói lời bạn đúng hay sai
    h += `<div class="ns2-p${done ? ' dung' + (p.sai[i] ? ' noi-sai' : '') : ''}"><span class="ns2-av" style="--c:${NS_MAU[i % 5]}">${ten[0]}</span>` +
      `<span class="ns2-q"><b>${ten}</b>${p.loi[i].split('$').map((s, j) => (j % 2 ? ctHtmlToan(s) : s)).join('')}</span>`;
    if (done) h += `<span class="ns2-mk">${p.sai[i] ? '✗ Nói sai' : '✓ Nói đúng'}</span>`;
    else [['✓', '#1f8a57', 'đúng'], ['✗', '#ef4b5f', 'sai']].forEach(([kt, m, doc], b) => {
      const tok = 2 * i + b, act = live;
      h += `<span class="ns2-k th-tok${act ? ' live' : ''}${v === b ? ' on' : ''}${(th.bad || []).includes(tok) ? ' tro-rung' : ''}" style="--m:${m}" data-tok="${tok}"` +
        (act ? ` tabindex="0" role="button" aria-pressed="${v === b}" aria-label="${ten} nói ${doc}"` : '') + `>${kt}</span>`;
    });
    h += '</div>';
  });
  return `<div class="th-wrap tro-html">${h}</div></div>`;
}
