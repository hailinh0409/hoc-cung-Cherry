/* Hình mẫu "thẻ gộp" (02/12/2026, trò Thẻ gộp trong trạm; giao diện như trò Thẻ đại số ở Góc đố): các thẻ đơn thức màu
   trên sân tối; kéo thẻ chồng lên thẻ khác (hoặc chạm thẻ này rồi chạm thẻ kia) để gộp. Cùng phần biến: gộp, hệ số cộng lại,
   thẻ nảy lên và có số đếm thẻ đã gộp (tổng 0 thành thẻ "0" mờ); khác phần biến: thẻ rung, Cherry nhắc theo \nhac{khac}.
   Gộp hết các thẻ gộp được thì xong (màn theo bước tự chấm).
   \hinhmau{the-gop}{the=3x^2y, 5x^2y, 2xy^2, -xy^2, 4xy^2}
   Đọc tham số: theGopFields (lib/latex.js) → {the: [thẻ], c: [hệ số], v: [phần biến chuẩn], k: [số thứ tự loại], loai: [phần biến]}.
   state.th.at[i]: thẻ gốc của nhóm chứa thẻ i (gốc đứng yên chỗ cũ, thẻ kéo tới nhập vào gốc); th.pick: thẻ đang cầm; th.moi: nhóm vừa gộp. */
import { ckTh } from './chonkiem.js';
import { ctHtmlToan, ctNoi, ctTroCss } from './ctsvg.js';

const TG_MAU = [['#3aa8e0', '#2584b8'], ['#2fb787', '#1f8a63'], ['#ff9f1c', '#d67b00'], ['#8d7bff', '#6a57e0'], ['#ff5d8f', '#d93e70'], ['#2c91a5', '#1a697b']];
const TG_CSS = `
.tg2{display:grid;gap:8px}
.tg2-bd{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;padding:14px 10px;border-radius:22px;background:#06262e;user-select:none;-webkit-user-select:none;touch-action:none}
.tg2-t{position:relative;min-width:84px;height:60px;padding:0 12px;border-radius:16px;display:grid;place-items:center;background:var(--c);color:#fff;box-shadow:inset 0 -6px 0 var(--d),0 4px 0 -1px #0004;font-size:23px;cursor:grab;touch-action:none}
.tg2-t.sel{box-shadow:0 0 0 4px #ffd23f,inset 0 -6px 0 var(--d)}
.tg2-t.drag{z-index:5;cursor:grabbing;opacity:.92;box-shadow:0 0 0 4px #ffd23f,0 10px 18px #0006}
.tg2-t.zero{background:#ffffff14;color:#ffffff88;box-shadow:inset 0 0 0 2px #ffffff33;cursor:default}
.tg2-t.an{visibility:hidden}
.tg2-t em{position:absolute;top:-8px;right:-8px;min-width:24px;height:24px;padding:0 5px;border-radius:12px;background:#ffd23f;color:#3a2a00;font:900 13px/24px "Nunito",sans-serif;font-style:normal}
.tg2-kq{background:#fffaf2;color:#173b43;border-radius:18px;padding:8px 12px;text-align:center;box-shadow:inset 0 -5px 0 #d9cdb3}
.tg2-kq small{display:block;font:700 12.5px "Be Vietnam Pro",system-ui,sans-serif;color:#6b878d}
.tg2-kq .ctq{font-size:24px}`;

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
  th.moi = [rb];
  return '';
}
export function theGopPick(p, state, i, where, tap) {
  const th = tgTh(p, state);
  th.bad = []; th.moi = [];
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
  ctTroCss('the-gop', TG_CSS);
  const th = state.th ? state.th : { at: p.the.map((_, i) => i), pick: -1, lock: [], bad: [] };
  if (th.at.length !== p.the.length) th.at = p.the.map((_, i) => i);
  const pick = th.pick >= 0 ? th.pick : -1, ns = tgNhom(p, th), moi = th.moi || [];
  // mỗi thẻ ban đầu giữ một chỗ (thẻ đã nhập nhóm thì ẩn nhưng vẫn chiếm chỗ): các thẻ khác không xô lệch
  let h = `<div class="tg2"><div class="tg2-bd" role="group" aria-label="Gộp các thẻ đơn thức">`;
  p.the.forEach((t0, i) => {
    const g = ns.find(n => n.r === i);
    if (!g) { h += `<span class="tg2-t an" aria-hidden="true">${ctHtmlToan(t0)}</span>`; return; }
    const t = g.c === 0 ? '0' : tgViet(g.c, p.v[i]), zero = g.c === 0, act = live && !zero && !state.correct, [c, d] = TG_MAU[g.k % 6];
    h += `<span class="tg2-t th-tok${act ? ' live' : ''}${zero ? ' zero' : ''}${pick === i ? ' sel' : ''}${(th.bad || []).includes(i) ? ' tro-rung' : ''}${moi.includes(i) ? ' tro-nay' : ''}" style="--c:${c};--d:${d}" data-tok="${i}"${act ? ' data-keo="1"' : ''}` +
      (act ? ` tabindex="0" role="button" aria-pressed="${pick === i}" aria-label="Thẻ ${ctNoi(t)}${g.ids.length > 1 ? ', đã gộp ' + g.ids.length + ' thẻ' : ''}"` : '') + '>' +
      ctHtmlToan(t) + (g.ids.length > 1 && !zero ? `<em>${g.ids.length}</em>` : '') + '</span>';
  });
  h += `</div><div class="tg2-kq"><small>Tổng các thẻ đang có</small>${ctHtmlToan(theGopBieuThuc(p, { th }))}</div>`;
  return `<div class="th-wrap tro-html">${h}</div></div>`;
}
