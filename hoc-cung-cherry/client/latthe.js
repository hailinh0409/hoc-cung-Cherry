/* Hình mẫu "lật thẻ" (02/12/2026, trò Lật thẻ tìm cặp trong trạm; giao diện như trò ở Góc đố): các thẻ úp sọc hồng,
   chạm lật hai thẻ (lật 3D): đúng cặp thì cả hai ngửa xanh; lệch cặp thì hai thẻ viền đỏ, rung, Cherry nhắc theo
   \nhac{thẻ lật trước}; chạm tiếp thì hai thẻ úp lại. Tìm hết các cặp thì xong (màn theo bước tự chấm).
   \hinhmau{lat-the}{cap=2x\cdot 3xy|6x^2y; cap=-2x\cdot 3xy|-6x^2y; cap=x\cdot 4x|4x^2}
   Đọc tham số: latTheFields (lib/latex.js) → {the: [thẻ đã xếp chỗ], cap: [số thứ tự cặp của từng thẻ]}.
   state.th: open = [thẻ đang ngửa chưa ghép], lock = [thẻ đã ghép], bad = [thẻ lệch], moi = [thẻ vừa lật], dong = [thẻ vừa úp]. */
import { ckTh } from './chonkiem.js';
import { ctHtmlToan, ctNoi, ctTroCss } from './ctsvg.js';

const LT2_CSS = `
.lt2-bd{display:grid;gap:8px;padding:10px;border-radius:22px;background:#06262e;user-select:none;-webkit-user-select:none}
.lt2-c{position:relative;height:76px;border-radius:16px;perspective:700px;cursor:pointer;outline-offset:3px}
.lt2-in{position:absolute;inset:0;transform-style:preserve-3d;-webkit-transform-style:preserve-3d}
.lt2-c.up .lt2-in{transform:rotateY(180deg)}
.lt2-c.moi .lt2-in{animation:lt2-lat .38s ease-out both}
.lt2-c.dong .lt2-in{animation:lt2-up .32s ease-in both}
@keyframes lt2-lat{from{transform:rotateY(0)}to{transform:rotateY(180deg)}}
@keyframes lt2-up{from{transform:rotateY(180deg)}to{transform:rotateY(0)}}
.lt2-bk,.lt2-f{position:absolute;inset:0;border-radius:16px;display:flex;align-items:center;justify-content:center;backface-visibility:hidden;-webkit-backface-visibility:hidden;overflow:hidden}
.lt2-bk{background:repeating-linear-gradient(45deg,#ff6f91 0 9px,#ff86a3 9px 18px);box-shadow:inset 0 -6px 0 #0003;color:#fff;font:900 30px "Baloo 2",system-ui,sans-serif}
.lt2-bk b{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:#ffffff33}
.lt2-f{transform:rotateY(180deg);background:#fffaf2;color:#173b43;box-shadow:inset 0 -6px 0 #d9cdb3;font-size:21px;padding:0 6px}
.lt2-c.ok .lt2-f{background:#dff7e9;color:#14613c;box-shadow:inset 0 -6px 0 #2fd18b}
.lt2-c.ok .lt2-f::after{content:"✓";position:absolute;top:4px;right:8px;font:900 15px "Nunito",sans-serif;color:#1f8a57}
.lt2-c.bad .lt2-f{box-shadow:inset 0 0 0 4px #ef4b5f,inset 0 -6px 0 #ef4b5f;background:#fff0f1}
.lt2-c.bad{animation:tro-rung .45s}
.lt2-c.ok{cursor:default}
.lt2-dem{display:flex;justify-content:space-between;padding:0 4px;font:800 13px "Nunito",sans-serif;color:#a9d3d6}
@media (prefers-reduced-motion:reduce){.lt2-c.moi .lt2-in,.lt2-c.dong .lt2-in,.lt2-c.bad{animation:none}}`;

const lt2Th = state => { const th = ckTh(state); th.open ||= []; th.moi ||= []; th.dong ||= []; return th; };

export function latThePick(p, state, i, where, tap) {
  const th = lt2Th(state);
  th.moi = []; th.dong = [];
  if (state.correct || i < 0 || i >= p.the.length || th.lock.includes(i)) return '';
  delete state.msg;
  if (th.open.length >= 2) { th.dong = th.open.filter(j => j !== i); th.open = []; } // hai thẻ lệch đang ngửa: chạm tiếp thì úp lại
  th.bad = [];
  if (th.open.includes(i)) return '';
  th.open.push(i); th.moi = [i];
  th.luot = (th.luot || 0) + (th.open.length === 2 ? 1 : 0);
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
  state.th = { sel: [], at: [], lock: p.the.map((_, i) => i), placed: [], wrongs: 0, bad: [], open: [], moi: [], dong: [] };
  state.correct = true;
}

export function latThe(p, state = {}, { live = false } = {}) {
  ctTroCss('lat-the', LT2_CSS);
  const th = state.th || {}, open = th.open || [], lock = th.lock || [], moi = th.moi || [], dong = th.dong || [];
  const cols = p.the.length <= 6 ? 3 : 4, cap = new Set(p.cap).size, ghep = state.correct ? cap : lock.length / 2;
  let h = `<div class="lt2"><div class="lt2-bd" style="grid-template-columns:repeat(${cols},1fr)" role="group" aria-label="Lật thẻ tìm cặp bằng nhau">`;
  p.the.forEach((t, i) => {
    const ok = state.correct || lock.includes(i), up = ok || open.includes(i), bad = (th.bad || []).includes(i), act = live && !ok;
    const cls = 'lt2-c th-tok' + (act ? ' live' : '') + (up ? ' up' : '') + (ok ? ' ok' : '') + (bad ? ' bad' : '') +
      (moi.includes(i) && !state.correct ? ' moi' : '') + (dong.includes(i) ? ' dong' : '');
    h += `<div class="${cls}" data-tok="${i}"${act ? ` tabindex="0" role="button" aria-label="${up ? 'Thẻ ' + ctNoi(t) : 'Thẻ úp số ' + (i + 1)}"` : ''}>` +
      `<div class="lt2-in"><div class="lt2-bk"><b>?</b></div><div class="lt2-f">${ctHtmlToan(t)}</div></div></div>`;
  });
  h += `</div><div class="lt2-dem"><span>Đã ghép ${ghep}/${cap} cặp</span><span>${th.luot || 0} lượt lật</span></div></div>`;
  return `<div class="th-wrap tro-html">${h}</div>`;
}
