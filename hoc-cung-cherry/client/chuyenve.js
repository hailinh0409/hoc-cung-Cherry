/* Hình mẫu "chuyển vế" (08/12/2026, thầy chốt "Chơi mà học": công thức thành đồ chơi; docs/choi-ma-hoc/phuong-an.md mục 2b).
   \hinhmau{chuyen-ve}{pt=2x-7=x+5}
   Hai cột thẻ: vế trái | = | vế phải. Thẻ có ẩn màu xanh, thẻ số màu cam (mỗi khái niệm một màu). Em kéo thẻ sang vế kia
   (hoặc chạm thẻ), thẻ sang vế kia thì đổi dấu và nảy lên. Chuyển thẻ đã ở đúng vế (ẩn ở trái, số ở phải): thẻ rung,
   Cherry nhắc theo \nhac{dung-cho}. Hạng tử có ẩn ở trái, số ở phải là xong: hiện các dòng gộp và nghiệm.
   Dưới hai cột luôn có dòng phương trình đang có, để em đọc theo hàng ngang như trên vở.
   Đọc tham số: chuyenVeFields (lib/latex.js) → {c: [hệ số], v: [ẩn hoặc ''], ve: [0 trái | 1 phải], bien, a, b, the: ['0','1',…]}.
   state.th.side[i]: vế hiện tại của thẻ i; th.lan[i]: lần chuyển (thẻ vừa sang xếp cuối vế); th.moi: thẻ vừa chuyển.
   Chỗ thả: thẻ khác (vế của thẻ đó) hoặc nửa sân (data-tok 100 = trái, 101 = phải; client/chat.js lấy [data-tok] dưới ngón tay). */
import { ckTh } from './chonkiem.js';
import { ctTroCss } from './ctsvg.js';

const CV_CSS = `
.cv2{display:grid;gap:8px}
.cv2-bd{position:relative;display:grid;grid-template-columns:minmax(0,1fr) 34px minmax(0,1fr);grid-auto-flow:row dense;align-items:center;justify-items:center;gap:10px 6px;padding:16px 8px;border-radius:22px;background:#06262e;user-select:none;-webkit-user-select:none;touch-action:none;min-height:96px}
.cv2-z{position:absolute;top:0;bottom:0;width:50%;border-radius:22px}.cv2-z.l{left:0}.cv2-z.r{right:0}
.cv2-eq{grid-column:2;align-self:stretch;display:grid;place-items:center;color:#ffd23f;font:800 40px/1 "Baloo 2",Nunito,sans-serif;border-left:2px dashed #ffffff26;border-right:2px dashed #ffffff26;width:34px}
.cv2-t{position:relative;z-index:1;min-width:78px;height:54px;padding:4px 12px 0;border-radius:16px;display:grid;place-items:center;color:#fff;font:800 27px/1 "Baloo 2",Nunito,sans-serif;background:var(--c);box-shadow:inset 0 -6px 0 var(--d);cursor:grab}
.cv2-t.x{--c:#3aa8e0;--d:#2584b8}.cv2-t.so{--c:#ff9f1c;--d:#d67b00}
.cv2-t i{font-style:italic;font-family:"Baloo 2",Nunito,sans-serif;margin-left:1px}
.cv2-t.sel{box-shadow:0 0 0 4px #ffd23f,inset 0 -6px 0 var(--d)}
.cv2-t.drag{z-index:5;cursor:grabbing;opacity:.92;box-shadow:0 0 0 4px #ffd23f,0 10px 18px #0006}
.cv2-t.xong{cursor:default}
.cv2-0{position:relative;z-index:1;color:#ffffff66;font:800 27px/54px "Baloo 2",Nunito,sans-serif}
.cv2-l1,.cv2-kq{background:#fffaf2;color:#173b43;border-radius:18px;padding:8px 12px;text-align:center;box-shadow:inset 0 -5px 0 #d9cdb3;font:800 22px/1.5 "Baloo 2",Nunito,sans-serif}
.cv2-l1 small,.cv2-kq small{display:block;font:700 12.5px Nunito,system-ui,sans-serif;color:#6b878d}
.cv2 .xb{color:#2584b8}.cv2 .sb{color:#c46a00}.cv2 i{font-style:italic}
.cv2-kq b{display:block;color:#149c8c}`;

const cvTh = (p, state) => {
  const th = ckTh(state);
  if (!th.side || th.side.length !== p.c.length) { th.side = [...p.ve]; th.lan = p.c.map(() => 0); th.n = 0; }
  return th;
};
// Vế đúng của thẻ: ẩn ở trái (0), số ở phải (1)
const cvDich = (p, i) => (p.v[i] ? 0 : 1);
// Hệ số đang hiện: sang vế kia thì đổi dấu
const cvHs = (p, th, i) => (th.side[i] === p.ve[i] ? p.c[i] : -p.c[i]);
const cvXong = (p, th) => p.c.every((_, i) => th.side[i] === cvDich(p, i));
// Thẻ của một vế theo thứ tự: thẻ gốc theo chỗ cũ, thẻ vừa sang xếp cuối
const cvVe = (p, th, k) => p.c.map((_, i) => i).filter(i => th.side[i] === k).sort((a, b) => (th.lan[a] - th.lan[b]) || (a - b));
const cvSo = (c, v, dau) => { const a = Math.abs(c), s = v && a === 1 ? '' : String(a); return (dau ? (c < 0 ? '−' : '+') : c < 0 ? '−' : '') + s + (v ? `<i>${v}</i>` : ''); };
// Một vế thành chữ: 2x − 7, vế rỗng là 0
const cvViet = (p, th, k) => {
  const ids = cvVe(p, th, k);
  if (!ids.length) return '0';
  return ids.map((i, j) => { const c = cvHs(p, th, i), cl = p.v[i] ? 'xb' : 'sb', t = cvSo(c, p.v[i], false).replace(/^−/, ''); return (j === 0 ? (c < 0 ? '−' : '') : c < 0 ? ' − ' : ' + ') + `<span class="${cl}">${t}</span>`; }).join('');
};

export function chuyenVePick(p, state, i, where, tap) {
  const th = cvTh(p, state);
  th.bad = []; th.moi = [];
  if (state.correct || !(i >= 0 && i < p.c.length)) return '';
  let den;
  if (tap) den = 1 - th.side[i];
  else if (where === 100 || where === 101) den = where - 100;
  else if (where >= 0 && where < p.c.length) den = th.side[where];
  else return '';
  if (den === th.side[i]) return '';
  delete state.msg;
  if (th.side[i] === cvDich(p, i)) { th.bad = [i]; th.wrongs++; return 'sai:dung-cho'; }
  th.side[i] = den; th.lan[i] = ++th.n; th.placed.push(i); th.moi = [i];
  return '';
}
export const chuyenVeReady = (p, state) => !state.correct && cvXong(p, cvTh(p, state));
export function chuyenVeCheck(p, state) {
  const th = cvTh(p, state);
  if (!cvXong(p, th)) { th.wrongs++; return 'thieu'; }
  state.correct = true;
  return '';
}
export function chuyenVeFinish(p, state) {
  const th = cvTh(p, state);
  p.c.forEach((_, i) => { if (th.side[i] !== cvDich(p, i)) { th.side[i] = cvDich(p, i); th.lan[i] = ++th.n; } });
  th.moi = []; th.bad = [];
  state.correct = true;
}

export function chuyenVe(p, state = {}, { live = false } = {}) {
  ctTroCss('chuyen-ve', CV_CSS);
  const th = state.th && state.th.side ? state.th : { side: [...p.ve], lan: p.c.map(() => 0), n: 0, bad: [], moi: [] };
  const moi = th.moi || [], bad = th.bad || [], xong = !!state.correct;
  let h = `<div class="cv2"><div class="cv2-bd" role="group" aria-label="Chuyển vế: kéo hoặc chạm thẻ để đưa sang vế kia">` +
    `<span class="cv2-z l" data-tok="100" aria-hidden="true"></span><span class="cv2-z r" data-tok="101" aria-hidden="true"></span><span class="cv2-eq" style="grid-row:1/span ${Math.max(1, cvVe(p, th, 0).length, cvVe(p, th, 1).length)}" aria-hidden="true">=</span>`;
  for (const k of [0, 1]) {
    const ids = cvVe(p, th, k);
    if (!ids.length) h += `<span class="cv2-0" style="grid-column:${k ? 3 : 1}">0</span>`;
    for (const i of ids) {
      const c = cvHs(p, th, i), act = live && !xong;
      h += `<span class="cv2-t ${p.v[i] ? 'x' : 'so'} th-tok${act ? ' live' : ' xong'}${bad.includes(i) ? ' tro-rung' : ''}${moi.includes(i) ? ' tro-nay' : ''}" style="grid-column:${k ? 3 : 1}" data-tok="${i}"${act ? ' data-keo="1"' : ''}` +
        (act ? ` tabindex="0" role="button" aria-label="Thẻ ${c < 0 ? 'trừ ' : 'cộng '}${Math.abs(c)}${p.v[i] ? ' ' + p.v[i] : ''} ở vế ${k ? 'phải' : 'trái'}"` : '') + `><span>${cvSo(c, p.v[i], true)}</span></span>`;
    }
  }
  h += `</div><div class="cv2-l1"><small>Phương trình đang có</small>${cvViet(p, th, 0)} = ${cvViet(p, th, 1)}</div>`;
  if (xong) {
    const x = `<i class="xb">${p.bien}</i>`, kq = p.b / p.a;
    const dong = p.a === 1 ? [] : [`${p.a === -1 ? '−' : p.a}${x} = ${p.b < 0 ? '−' : ''}<span class="sb">${Math.abs(p.b)}</span>`]; // a = 1 thì dòng nghiệm là đủ
    h += `<div class="cv2-kq"><small>Thu gọn từng vế rồi tìm ${p.bien}</small>${dong.map(d => `<span>${d}</span>`).join('<br>')}<b>Nghiệm: ${p.bien} = ${String(kq).replace('-', '−')}</b></div>`;
  }
  return `<div class="th-wrap tro-html">${h}</div></div>`;
}
