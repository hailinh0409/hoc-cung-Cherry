/* Hình mẫu "chọn cụm chữ" (01/12/2026): một câu chia cụm, học sinh chạm cụm để chọn rồi bấm Kiểm tra.
   \hinhmau{chon-chu}{cau=Nếu|hai đường thẳng phân biệt cùng song song với một đường thẳng thứ ba|thì|chúng song song với nhau; nhan=GT; dung=2}
   \hinhmau{chon-chu}{cau=Nếu|hai góc đối đỉnh|thì|chúng bằng nhau; nhom=GT:2; nhom=KL:4}
   Nhiều nhóm: hàng nút trên cùng chọn "bút" (GT, KL…), chạm cụm thì cụm mang màu bút đó, chạm lại thì bỏ.
   Cụm có $…$ vẽ công thức (client/ctsvg.js). Đọc tham số: lib/luoi.js (chonChuFields) → {cau, nhan, vao (nhóm của từng cụm, -1 = không),
   the ('1', '2'… cho \nhac), dung (các cụm thuộc một nhóm)}. state.th: {sel (cụm đã tô chưa chấm), lock, lab (nhóm đang tô), brush}. */
import { ckTh, ckEsc, ckR } from './chonkiem.js';
import { ctSvg, ctRong } from './ctsvg.js';

const CC_W = 340, CC_F = 16, CC_LH = 48, CC_BTN = 100; // data-tok của nút bút = 100 + nhóm
const CC_MAU = [['#dcebff', '#1d64c4'], ['#ffe6cc', '#c2410c'], ['#dcf5e3', '#1f8a57']];

const ccLab = (th, i) => (th.lab && th.lab[i] >= 0 ? th.lab[i] : -1);
export function chonChuPick(p, state, i) {
  if (state.correct) return '';
  const th = ckTh(state);
  th.lab ||= [];
  th.bad = [];
  if (i >= CC_BTN) { if (i - CC_BTN < p.nhan.length) th.brush = i - CC_BTN; return ''; }
  if (i < 0 || i >= p.cau.length || th.lock.includes(i)) return '';
  delete state.msg;
  const b = th.brush || 0;
  th.lab[i] = ccLab(th, i) === b ? -1 : b;
  th.sel = p.cau.map((_, k) => k).filter(k => ccLab(th, k) >= 0 && !th.lock.includes(k));
  return '';
}
export const chonChuReady = (p, state) => !state.correct && !!state.th?.sel.length;
export function chonChuCheck(p, state) {
  const th = ckTh(state), bad = [];
  th.lab ||= [];
  for (const i of th.sel) { if (p.vao[i] === ccLab(th, i)) th.lock.push(i); else { bad.push(i); th.lab[i] = -1; } }
  th.sel = []; th.bad = bad; th.placed = th.lock.map(i => [i, i]);
  if (bad.length) { th.wrongs++; return 'sai:' + p.the[bad[0]]; }
  if (p.dung.every(i => th.lock.includes(i))) { state.correct = true; return ''; }
  th.wrongs++;
  return 'thieu';
}
export function chonChuFinish(p, state) {
  state.th = { sel: [], at: [], lock: p.dung.slice(), placed: p.dung.map(i => [i, i]), lab: p.vao.slice(), brush: 0, wrongs: 0, bad: [] };
  state.correct = true;
}

// Bề rộng ước lượng của chữ thường (Be Vietnam Pro) cỡ F
const ccChuRong = (t, F) => [...t].reduce((w, c) => w + (c === ' ' ? .27 : /[iíìỉĩịjlltfr'.,:;!|()]/.test(c) ? .31 : /[mwMW]/.test(c) ? .84 :
  /[0-9]/.test(c) ? .57 : c !== c.toLowerCase() ? .67 : .55), 0) * F * 1.12;
// Một từ: chữ lẫn công thức $…$
const ccDoan = t => t.split('$').map((s, i) => ({ math: i % 2 === 1, s })).filter(d => d.s);
const ccTuRong = (t, F) => ccDoan(t).reduce((w, d) => w + (d.math ? ctRong(d.s, F + 1) : ccChuRong(d.s, F)), 0);
// Tách cụm thành từ (dấu cách trong $…$ không tách)
function ccTach(s) {
  const out = [];
  let cur = '', math = false;
  for (const c of s) {
    if (c === '$') math = !math;
    if (/\s/.test(c) && !math) { if (cur) out.push(cur); cur = ''; } else cur += c;
  }
  if (cur) out.push(cur);
  return out;
}
// Xếp chữ thành dòng: mỗi cụm là một hoặc vài mảnh (khi cụm xuống dòng)
function ccXep(p, F, top) {
  const L = 6, RR = CC_W - 6, PAD = 7, GAP = 6, sp = F * 0.27, words = [], frags = [];
  let x = L, line = 0;
  p.cau.forEach((chunk, ci) => {
    const ws = ccTach(chunk).map(t => ({ t, w: ccTuRong(t, F) }));
    let fx = null;
    ws.forEach((wd, j) => {
      const need = (fx === null ? PAD : sp) + wd.w + (j === ws.length - 1 ? PAD : 0);
      if (x + need > RR && x > L) {
        if (fx !== null) frags.push({ ci, line, x0: fx, x1: x + PAD });
        line++; x = L; fx = null;
      }
      if (fx === null) { fx = x; x += PAD; } else x += sp;
      words.push({ ci, line, x, t: wd.t });
      x += wd.w;
    });
    frags.push({ ci, line, x0: fx ?? x, x1: x + PAD });
    x += PAD + GAP;
  });
  const y = l => top + l * CC_LH;
  return { words: words.map(w => ({ ...w, y: y(w.line) })), frags: frags.map(f => ({ ...f, y: y(f.line) })), H: y(line + 1) };
}

export function chonChu(p, state = {}, { live = false } = {}) {
  const th = state.th || { sel: [], lock: [], lab: [], bad: [], wrongs: 0 }, R = ckR;
  const many = p.nhan.length > 1, legend = many || p.nhan[0] !== 'Chọn';
  const top = legend ? 50 : 4, F = CC_F, { words, frags, H } = ccXep(p, F, top);
  let svg = `<svg class="hs cc" viewBox="0 0 ${CC_W} ${R(H + 4)}" role="group" aria-label="Các cụm chữ">`;
  // hàng nhóm: nhiều nhóm và đang làm thì là nút chọn bút
  if (legend) {
    const ws = p.nhan.map(t => Math.max(56, ccChuRong(t, 16) + 30)), tot = ws.reduce((s, w) => s + w, 0) + (ws.length - 1) * 10;
    let x = (CC_W - tot) / 2;
    p.nhan.forEach((t, g) => {
      const [nhat, dam] = CC_MAU[g % 3], act = live && many && (th.brush || 0) === g;
      const body = `<rect x="${R(x)}" y="4" width="${R(ws[g])}" height="40" rx="20" fill="${act ? dam : nhat}" stroke="${dam}" stroke-width="${act ? 3 : 2}"/>` +
        `<text class="cc-nhom" x="${R(x + ws[g] / 2)}" y="29.5" font-size="16" text-anchor="middle" fill="${act ? '#fff' : dam}">${ckEsc(t)}</text>`;
      svg += live && many ? `<g class="th-tok hs-tok hh-tok live" data-tok="${CC_BTN + g}" tabindex="0" role="button" aria-pressed="${act}" aria-label="Bút ${ckEsc(t)}">${body}</g>` : body;
      x += ws[g] + 10;
    });
  }
  // các cụm: nền theo trạng thái (chưa tô, đang tô, đã đúng), chữ ở trên
  p.cau.forEach((_, ci) => {
    const lab = ccLab(th, ci), lock = th.lock.includes(ci), [nhat, dam] = lab >= 0 ? CC_MAU[lab % 3] : ['#fff', '#cfe3e5'];
    const glow = live && th.wrongs >= 2 && p.dung.includes(ci) && !lock, shake = (th.bad || []).includes(ci);
    const stroke = glow ? '#f08a24' : lab >= 0 ? dam : '#cfe3e5', sw = glow || lock ? 3 : 2, dash = lab >= 0 && !lock ? ' stroke-dasharray="6 4"' : '';
    let g = '';
    for (const f of frags.filter(q => q.ci === ci))
      g += `<rect x="${R(f.x0)}" y="${R(f.y + 4)}" width="${R(f.x1 - f.x0)}" height="40" rx="9" fill="${lock ? nhat : lab >= 0 ? nhat : '#fff'}" stroke="${stroke}" stroke-width="${sw}"${dash}/>`;
    // chữ thường liền nhau trên một dòng: một <text> có dấu cách thật (chữ không dính nhau dù phông rộng hơn ước lượng)
    let run = null;
    const flush = () => { if (run) g += `<text class="cc-chu" x="${R(run.x)}" y="${R(run.y + 29.5)}" font-size="${F}">${ckEsc(run.s)}</text>`; run = null; };
    for (const w of words.filter(q => q.ci === ci)) {
      if (!w.t.includes('$')) {
        if (run && run.line === w.line) run.s += ' ' + w.t;
        else { flush(); run = { x: w.x, y: w.y, line: w.line, s: w.t }; }
        continue;
      }
      flush();
      let x = w.x;
      for (const d of ccDoan(w.t)) {
        g += d.math ? ctSvg(d.s, x, w.y + 24, F + 1, { anchor: 'start' })
          : `<text class="cc-chu" x="${R(x)}" y="${R(w.y + 29.5)}" font-size="${F}">${ckEsc(d.s)}</text>`;
        x += d.math ? ctRong(d.s, F + 1) : ccChuRong(d.s, F);
      }
    }
    flush();
    const can = live && !lock;
    svg += `<g class="th-tok hs-tok hh-tok cc-cum${can ? ' live' : ''}${shake ? ' shake' : ''}" data-tok="${ci}"${can ? ` tabindex="0" role="button" aria-pressed="${lab >= 0}" aria-label="${ckEsc(p.cau[ci].replace(/\$/g, ''))}"` : ''}>${g}</g>`;
  });
  return `<div class="th-wrap">${svg}</svg></div>`;
}
