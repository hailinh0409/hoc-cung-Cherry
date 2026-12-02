/* Hình mẫu "két sắt" (02/12/2026, trò Két sắt tiếp sức cuối bài): 2–4 câu nối nhau, đáp số câu trước là dữ kiện câu sau.
   Mỗi câu chọn một số trong vài ô; đủ hết thì chấm: két chỉ báo câu ĐẦU TIÊN sai (Cherry nhắc theo \nhac{số câu}),
   các câu từ đó trở đi phải chọn lại. Đúng hết thì két mở.
   \hinhmau{ket-sat}{cau=Thu gọn $2x\cdot 3xy$ được $ax^2y$. $a$ = ?|6|5,8; cau=Bậc của $ax^2y$?|3|2,6}
   Đọc tham số: ketSatFields (lib/latex.js) → {cau: [câu], chon: [[các số để chọn, đã xếp]], dap: [số đúng], the: ['1','2'…]}.
   data-tok = 10·câu + ô. state.th.at[c]: ô đã chọn của câu c (-1 chưa chọn); lock: các câu đã đúng. */
import { ckTh, ckR } from './chonkiem.js';
import { ctSvg, ctRong } from './ctsvg.js';

const KS_W = 340, KS_TOP = 92, KS_ROW = 92;
const ksTh = (p, state) => { const th = ckTh(state); if (th.at.length !== p.cau.length) th.at = p.cau.map(() => -1); return th; };

export function ketSatPick(p, state, k) {
  const th = ksTh(p, state), c = Math.floor(k / 10), o = k % 10;
  th.bad = [];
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
  th.bad = [10 * sai + th.at[sai]];
  for (let c = sai; c < p.cau.length; c++) th.at[c] = -1; // câu sai và các câu sau dựa vào nó: chọn lại
  th.wrongs++;
  return 'sai:' + (sai + 1);
}
export function ketSatFinish(p, state) {
  state.th = { sel: [], at: p.dap.map((d, c) => p.chon[c].indexOf(d)), lock: p.cau.map((_, c) => c), placed: [], wrongs: 0, bad: [] };
  state.correct = true;
}

export function ketSat(p, state = {}, { live = false } = {}) {
  const th = state.th || { at: [], lock: [], bad: [] }, n = p.cau.length, H = KS_TOP + n * KS_ROW;
  const mo = !!state.correct, at = c => (mo ? p.chon[c].indexOf(p.dap[c]) : th.at?.[c] ?? -1);
  let svg = `<svg class="th hs hs-ks" viewBox="0 0 ${KS_W} ${ckR(H)}" role="img" aria-label="Két sắt ${n} mắt xích">`;
  // két: cửa + ô mã (mỗi câu một ô); mở thì cửa hé, ô mã xanh
  svg += `<rect x="20" y="6" width="300" height="76" rx="14" fill="#6b7f86"/><rect x="26" y="12" width="288" height="64" rx="10" fill="${mo ? '#2fd18b' : '#455a61'}"/>` +
    `<circle cx="62" cy="44" r="20" fill="#cfd8dc" stroke="#263238" stroke-width="3"/><path d="M62 28V60M46 44H78" stroke="#263238" stroke-width="3" stroke-linecap="round"${mo ? ' transform="rotate(45 62 44)"' : ''}/>`;
  const bw = Math.min(56, (200 - (n - 1) * 8) / n);
  p.cau.forEach((_, c) => {
    const x = 104 + c * (bw + 8), o = at(c), v = o >= 0 ? p.chon[c][o] : '';
    svg += `<rect x="${ckR(x)}" y="22" width="${ckR(bw)}" height="44" rx="9" fill="#10343c" stroke="${th.lock?.includes(c) || mo ? '#2fd18b' : '#ffd23f'}" stroke-width="2"/>` +
      (v !== '' ? ctSvg(v, x + bw / 2, 44, 20, { fill: '#ffd23f' }) : `<text x="${ckR(x + bw / 2)}" y="51" font-size="20" text-anchor="middle" fill="#ffffff55">?</text>`);
  });
  p.cau.forEach((cau, c) => {
    const y = KS_TOP + c * KS_ROW, done = mo || th.lock?.includes(c);
    svg += `<rect x="2" y="${y}" width="${KS_W - 4}" height="${KS_ROW - 8}" rx="14" fill="${done ? '#eefaf0' : '#fffaf2'}" stroke="${done ? '#1f8a57' : '#e6dcc6'}" stroke-width="2"/>` +
      `<circle cx="22" cy="${y + 20}" r="12" fill="${done ? '#1f8a57' : '#173b43'}"/><text x="22" y="${y + 25}" font-size="13" font-weight="800" text-anchor="middle" fill="#fff">${c + 1}</text>` +
      ctSvg(cau, 42, y + 20, 15, { anchor: 'start', chu: true, fill: '#173b43' });
    const m = p.chon[c].length, cw = 64, x0 = (KS_W - (m * cw + (m - 1) * 10)) / 2;
    p.chon[c].forEach((v, o) => {
      const x = x0 + o * (cw + 10) + cw / 2, on = at(c) === o, tok = 10 * c + o, act = live && !done;
      svg += `<g class="th-tok hs-tok${act ? ' live' : ''}${on && !done ? ' sel' : ''}${(th.bad || []).includes(tok) ? ' shake' : ''}" data-tok="${tok}" style="transform:translate(${ckR(x)}px,${y + 58}px)"` +
        (act ? ` tabindex="0" role="button" aria-pressed="${on}" aria-label="Câu ${c + 1}: ${v}"` : '') + '>' +
        `<rect class="hs-pad" x="${-cw / 2}" y="-19" width="${cw}" height="38" rx="11" style="fill:${on ? (done ? '#1f8a57' : '#fff3c4') : '#fff'};stroke:${on ? (done ? '#1f8a57' : '#f0a400') : '#cfe3e5'};stroke-width:2"/>` +
        ctSvg(v, 0, 0, Math.min(18, 18 * (cw - 10) / Math.max(1, ctRong(v, 18))), { fill: on && done ? '#fff' : '#173b43' }) + '</g>';
    });
  });
  return `<div class="th-wrap">${svg}</svg></div>`;
}
