/* Hình mẫu "ai nói sai" (02/12/2026, trò Ai nói sai? trong trạm): vài bạn cùng nói về một biểu thức; em đánh dấu
   ✓ (đúng) hoặc ✗ (sai) cho từng bạn. Đánh đủ thì chấm: bạn đánh sai rung, Cherry nhắc theo \nhac{tên bạn}.
   \hinhmau{noi-sai}{de=2x\cdot x^2y; ban=An: Thu gọn được $2x^3y$; ban=Bình: Hệ số là $2$; ban=!Chi: Bậc là $3$}
   Dấu ! trước tên: bạn ấy nói sai. Đọc tham số: noiSaiFields (lib/latex.js) → {de, ten: [tên], loi: [câu nói], sai: [true/false], the: [tên]}.
   Mỗi bạn hai nút: data-tok = 2·i (✓) hoặc 2·i + 1 (✗). state.th.at[i]: 0 = ✓, 1 = ✗, -1 = chưa đánh; lock: bạn đã chấm đúng. */
import { ckTh, ckR } from './chonkiem.js';
import { ctSvg } from './ctsvg.js';

const NS_W = 340, NS_ROW = 58, NS_TOP = 54;
const NS_MAU = ['#1d64c4', '#c2410c', '#1f8a57', '#6d3fd6', '#c81f3d'];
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
  const th = state.th || { at: [], lock: [], bad: [] }, H = NS_TOP + p.ten.length * NS_ROW + 2;
  let svg = `<svg class="th hs hs-ns" viewBox="0 0 ${NS_W} ${ckR(H)}" role="img" aria-label="Ai nói sai? Đánh dấu đúng hoặc sai cho từng bạn">`;
  svg += `<rect x="70" y="4" width="200" height="40" rx="20" fill="#10343c"/>` + ctSvg(p.de, NS_W / 2, 24, 20, { fill: '#ffd23f' });
  p.ten.forEach((ten, i) => {
    const y = NS_TOP + i * NS_ROW, col = NS_MAU[i % 5], v = state.correct ? (p.sai[i] ? 1 : 0) : th.at?.[i] ?? -1, done = state.correct || th.lock?.includes(i);
    svg += `<rect x="2" y="${y}" width="${NS_W - 4}" height="${NS_ROW - 8}" rx="14" fill="${done ? (p.sai[i] ? '#fff0f1' : '#eefaf0') : '#fffaf2'}" stroke="${done ? (p.sai[i] ? '#e5484d' : '#1f8a57') : '#e6dcc6'}" stroke-width="2"/>` +
      `<circle cx="26" cy="${y + 25}" r="17" fill="${col}"/><text x="26" y="${y + 31}" font-size="16" font-weight="800" text-anchor="middle" fill="#fff">${ten[0]}</text>` +
      `<text x="50" y="${y + 17}" font-size="11.5" font-weight="700" fill="#6b878d">${ten}</text>` +
      ctSvg(p.loi[i], 50, y + 31, 15, { anchor: 'start', chu: true, fill: '#173b43' });
    [['✓', '#1f8a57'], ['✗', '#e5484d']].forEach(([kt, mau], b) => {
      const x = NS_W - 88 + b * 44, on = v === b, tok = 2 * i + b, act = live && !done;
      svg += `<g class="th-tok hs-tok${act ? ' live' : ''}${(th.bad || []).includes(tok) ? ' shake' : ''}" data-tok="${tok}" style="transform:translate(${x + 18}px,${y + 25}px)"` +
        (act ? ` tabindex="0" role="button" aria-pressed="${on}" aria-label="${ten} nói ${b ? 'sai' : 'đúng'}"` : '') + '>' +
        `<rect class="hs-pad" x="-19" y="-19" width="38" height="38" rx="11" style="fill:${on ? mau : '#fff'};stroke:${mau};stroke-width:2"/>` +
        `<text y="7" font-size="20" font-weight="900" text-anchor="middle" fill="${on ? '#fff' : mau}">${kt}</text></g>`;
    });
  });
  return `<div class="th-wrap">${svg}</svg></div>`;
}
