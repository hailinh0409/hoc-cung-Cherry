/* Hình mẫu "luy-thua" (lũy thừa thành tích, 30/11/2026): vẽ SVG trong app.
   \hinhmau{luy-thua}{co=2; mu=5}                    thao=bung (mặc định): chạm 2⁵ để bung thành 2·2·2·2·2 (5 thừa số)
   \hinhmau{luy-thua}{co=a; mu=4; thao=gop}          a·a·a·a = a^□: chọn số mũ, bấm Kiểm tra
   \hinhmau{luy-thua}{co=3; mu=3,2; thao=nhan}       3³·3² = 3^□: chạm từng lũy thừa để bung, đếm thừa số, chọn số mũ
   \hinhmau{luy-thua}{co=x; mu=5,2; thao=chia}       x⁵ : x² = x^□: bung ra, các cặp thừa số giống nhau bị gạch, chọn số mũ
   Cơ số: số nguyên, số thập phân, chữ (a, x…) hoặc phân số 1/2. Tham số do lib/latex.js đọc (luyThuaFields):
   {co, thao, mu:[m] | [m,n], chon:[các số mũ để chọn], dap:'số mũ đúng'}.
   Trạng thái state.th = {open:[bung lũy thừa 1, 2], sel: ô số mũ đang chọn, wrongs, bad}. Chạm ô số mũ chỉ để chọn, Kiểm tra mới chấm. */

const LT_W = 340, LT_INK = '#14323a', LT_A = '#0f7a6e', LT_B = '#c2410c', LT_OK = '#1f8a57';
const ltEsc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LT_FONT = 'font-family="NewCM Toan, Times New Roman, Times, serif"';

// Cơ số: {kind: 'chu'|'so'|'ps', t (chữ hoặc số đã đổi − và dấu phẩy), a, b (tử, mẫu), neg}
export function ltBase(co) {
  const s = String(co || '').trim().replace(/−/g, '-').replace(/\\[dt]?frac\{(\d+)\}\{(\d+)\}/, '$1/$2').replace(/^\((.*)\)$/, '$1');
  let m;
  if (/^[a-zA-Z]$/.test(s)) return { kind: 'chu', t: s };
  if ((m = /^(-)?(\d+)\/(\d+)$/.exec(s))) return { kind: 'ps', neg: !!m[1], a: m[2], b: m[3] };
  if ((m = /^(-)?(\d+(?:[.,]\d+)?)$/.exec(s))) return { kind: 'so', neg: !!m[1], t: m[2].replace('.', ',') };
  return null;
}
const ltSpeakBase = b => b.kind === 'ps' ? (b.neg ? 'âm ' : '') + b.a + ' phần ' + b.b : (b.neg ? '−' : '') + b.t;
// Lũy thừa cần ngoặc quanh cơ số: số âm, phân số, số thập phân. Thừa số trong tích: chỉ số âm.
const ltParenPow = b => b.neg || b.kind === 'ps' || (b.kind === 'so' && b.t.includes(','));

function ltBaseW(b, F, paren) {
  let w = b.kind === 'chu' ? F * .5 : b.kind === 'ps' ? Math.max(b.a.length, b.b.length) * F * .4 + 6 : [...b.t].reduce((s, c) => s + (c === ',' ? F * .25 : F * .5), 0);
  if (b.neg) w += F * .55;
  if (paren) w += F * (b.kind === 'ps' ? .9 : .7);
  return w;
}
// Vẽ cơ số, x là mép trái, y là đường chân chữ
function ltBaseSvg(b, x, y, F, col, paren) {
  const tall = b.kind === 'ps';
  let s = '', cx = x;
  const pw = F * (tall ? .45 : .35), pf = tall ? F * 1.6 : F;
  if (paren) { s += `<text x="${cx + pw / 2}" y="${y + (tall ? F * .22 : 0)}" text-anchor="middle" font-size="${pf}" ${LT_FONT} fill="${col}">(</text>`; cx += pw; }
  if (b.neg) { s += `<text x="${cx + F * .27}" y="${y - (tall ? F * .3 : 0)}" text-anchor="middle" font-size="${F}" ${LT_FONT} fill="${col}">−</text>`; cx += F * .55; }
  if (b.kind === 'ps') {
    const w = Math.max(b.a.length, b.b.length) * F * .4 + 6, fz = F * .72, bar = y - F * .32;
    s += `<text x="${cx + w / 2}" y="${bar - F * .14}" text-anchor="middle" font-size="${fz}" ${LT_FONT} fill="${col}">${b.a}</text>` +
      `<path d="M${cx + 2} ${bar}H${cx + w - 2}" stroke="${col}" stroke-width="${Math.max(1.5, F / 16)}"/>` +
      `<text x="${cx + w / 2}" y="${bar + fz * .9}" text-anchor="middle" font-size="${fz}" ${LT_FONT} fill="${col}">${b.b}</text>`;
    cx += w;
  } else {
    const w = ltBaseW({ ...b, neg: false }, F, false);
    s += `<text x="${cx + w / 2}" y="${y}" text-anchor="middle" font-size="${F}" ${LT_FONT}${b.kind === 'chu' ? ' font-style="italic"' : ''} fill="${col}">${ltEsc(b.t)}</text>`;
    cx += w;
  }
  if (paren) { s += `<text x="${cx + pw / 2}" y="${y + (tall ? F * .22 : 0)}" text-anchor="middle" font-size="${pf}" ${LT_FONT} fill="${col}">)</text>`; cx += pw; }
  return { s, w: cx - x };
}
// Lũy thừa: cơ số + số mũ nhỏ nâng lên. e = chuỗi số mũ, hoặc null để vẽ ô trống □ (box: {fill, stroke, t})
function ltPowW(b, e, F) { return ltBaseW(b, F, ltParenPow(b)) + (e === null ? F * .8 : String(e).length * F * .34 + 4); }
function ltPowSvg(b, e, x, y, F, col, ecol, box) {
  const base = ltBaseSvg(b, x, y, F, col, ltParenPow(b));
  const up = b.kind === 'ps' ? F * .95 : F * .5, ef = F * .62, ex = x + base.w + 2;
  let s = base.s;
  if (e === null) {
    const bw = F * .7, bh = F * .8;
    s += `<rect x="${ex}" y="${y - up - bh * .8}" width="${bw}" height="${bh}" rx="4" fill="${box.fill}" stroke="${box.stroke}" stroke-width="2"${box.t ? '' : ' stroke-dasharray="4 3"'}/>`;
    if (box.t) s += `<text x="${ex + bw / 2}" y="${y - up - bh * .12}" text-anchor="middle" font-size="${ef}" ${LT_FONT} font-weight="700" fill="${box.col || LT_INK}">${ltEsc(box.t)}</text>`;
    return { s, w: base.w + F * .8 };
  }
  s += `<text x="${ex + String(e).length * F * .17}" y="${y - up}" text-anchor="middle" font-size="${ef}" ${LT_FONT} fill="${ecol || col}">${ltEsc(e)}</text>`;
  return { s, w: base.w + String(e).length * F * .34 + 4 };
}
// Tích n thừa số; trả về vị trí từng thừa số (để gạch, vẽ ngoặc nhọn)
function ltProdW(b, n, F, dot) { return n * ltBaseW(b, F, b.neg) + (n - 1) * dot; }
function ltProdSvg(b, n, x, y, F, col, dot, { anim = false, strike = [] } = {}) {
  let s = '', cx = x;
  const at = [];
  for (let i = 0; i < n; i++) {
    const f = ltBaseSvg(b, cx, y, F, col, b.neg);
    const st = anim ? ` class="lt-in" style="animation-delay:${i * 90}ms"` : '';
    s += `<g${st}>${f.s}</g>`;
    at.push([cx, cx + f.w]);
    if (strike.includes(i)) s += `<path d="M${cx - 1} ${y + 3}L${cx + f.w + 1} ${y - F * .78}" stroke="#e5484d" stroke-width="2.4" stroke-linecap="round"/>`;
    cx += f.w;
    if (i < n - 1) { s += `<text x="${cx + dot / 2}" y="${y}" text-anchor="middle" font-size="${F}" ${LT_FONT} fill="${col}"${anim ? ` class="lt-in" style="animation-delay:${i * 90 + 45}ms"` : ''}>·</text>`; cx += dot; }
  }
  return { s, w: cx - x, at };
}
const ltBrace = (x1, x2, y, label, col) => {
  const m = (x1 + x2) / 2;
  // ngoặc cần ít nhất 28 đơn vị (hai đầu cong 7 + mũi giữa 12): ôm một thừa số hẹp (x) thì nới đều hai bên, tâm giữ nguyên
  // (thầy báo 02/12/2026: ngoặc dưới một chữ x bị gập méo)
  if (x2 - x1 < 28) { x1 = m - 14; x2 = m + 14; }
  return `<path d="M${x1} ${y}q0 7 7 7H${m - 6}q6 0 6 6q0-6 6-6H${x2 - 7}q7 0 7-7" fill="none" stroke="${col}" stroke-width="2" stroke-linecap="round"/>` +
    `<text class="lt-cap" x="${m}" y="${y + 30}" text-anchor="middle" fill="${col}">${ltEsc(label)}</text>`;
};
const ltText = (x, y, t, F, col = LT_INK) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${F}" ${LT_FONT} fill="${col}">${t}</text>`;
const ltTok = (k, cls, x, y, w, h, label, inner, pressed) =>
  `<g class="th-tok lt-tok live${cls}" data-tok="${k}" tabindex="0" role="button"${pressed === undefined ? '' : ` aria-pressed="${pressed}"`} aria-label="${ltEsc(label)}">` +
  `<rect class="th-pad" x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/>${inner}</g>`;
// Thu nhỏ một hàng cho vừa khung (giữ tâm)
const ltFit = (s, w, cx, cy, max = LT_W - 16) => w <= max ? s : `<g transform="translate(${cx} ${cy}) scale(${(max / w).toFixed(3)}) translate(${-cx} ${-cy})">${s}</g>`;

export function luyThua(p, state = {}, { live = false } = {}) {
  const th = state.th || { open: [], wrongs: 0 };
  const b = ltBase(p.co) || { kind: 'chu', t: 'a' }, [m, n = 0] = p.mu || [2];
  const open = i => state.correct || !!(th.open || [])[i];
  let s = '', H;
  const say = ltSpeakBase(b);
  if (p.thao === 'bung' || !p.thao) {
    const tall = b.kind === 'ps';
    H = tall ? 214 : 180;
    const F = 46, w = ltPowW(b, String(m), F), x = LT_W / 2 - w / 2, y = tall ? 90 : 72;
    const pow = ltPowSvg(b, String(m), x, y, F, LT_INK, '#f08a24').s;
    if (live && !open(0)) s += ltTok(0, ' lt-hint', x - 16, y - (tall ? 84 : 58), w + 32, tall ? 104 : 76, say + ' mũ ' + m + ': chạm để bung', pow);
    else s += pow;
    if (open(0)) {
      const PF = 30, dot = 15, pw = ltProdW(b, m, PF, dot), eqw = 26, tot = eqw + pw, x0 = LT_W / 2 - tot / 2, py = tall ? 160 : 136;
      const pr = ltProdSvg(b, m, x0 + eqw, py, PF, LT_INK, dot, { anim: !state.correct || live });
      let row = ltText(x0 + 9, py, '=', PF) + pr.s + ltBrace(pr.at[0][0], pr.at[m - 1][1], py + (tall ? PF * .75 : 8), m + ' thừa số', '#c2410c');
      s += ltFit(row, tot, LT_W / 2, py);
    }
    return `<div class="th-wrap"><svg class="th lt" viewBox="0 0 ${LT_W} ${H}" role="group" aria-label="${ltEsc(say + ' mũ ' + m)}">${s}</svg></div>`;
  }
  // Ô số mũ kết quả: trống, đang chọn (vàng), đúng (xanh)
  const pick = th.sel >= 0 ? p.chon[th.sel] : null;
  const box = state.correct ? { fill: '#e3f6ec', stroke: LT_OK, t: p.dap, col: LT_OK }
    : pick !== null ? { fill: '#fff3c4', stroke: '#e0a800', t: pick } : { fill: '#fff8e6', stroke: '#f0c36b' };
  const F = 32, ps = b.kind === 'ps', y1 = ps ? 72 : 58;
  let row = '', x = 0;
  const part = (svg, w) => { row += svg(x); x += w; };
  if (p.thao === 'gop') {
    H = 196;
    const dot = 15, pw = ltProdW(b, m, F, dot);
    let at;
    part(xx => { const r = ltProdSvg(b, m, xx, y1, F, LT_INK, dot); at = r.at; return r.s; }, pw);
    part(xx => ltText(xx + 22, y1, '=', F), 44);
    const rw = ltPowW(b, null, F);
    part(xx => ltPowSvg(b, null, xx, y1, F, LT_INK, null, box).s, rw);
    const x0 = LT_W / 2 - x / 2;
    let g = `<g transform="translate(${x0} 0)">${row}${state.correct ? ltBrace(at[0][0], at[m - 1][1], y1 + (ps ? F * .75 : 10), m + ' thừa số', LT_OK) : ''}</g>`;
    s += ltFit(g, x, LT_W / 2, y1);
  } else {
    // nhan, chia: hàng 1 là phép tính, hàng 2 là các thừa số khi bung
    H = ps ? 284 : 250;
    const sym = p.thao === 'chia' ? ':' : '·', cols = [LT_A, LT_B];
    const w0 = ltPowW(b, String(m), F), w1 = ltPowW(b, String(n), F), sw = 40, eq = 46, rw = ltPowW(b, null, F);
    const tot = w0 + sw + w1 + eq + rw, x0 = LT_W / 2 - tot / 2;
    const powTok = (i, e, xx, w) => {
      const svg = ltPowSvg(b, e, xx, y1, F, cols[i], cols[i]).s;
      return live && !open(i) ? ltTok(i, ' lt-hint', xx - 8, y1 - (ps ? 64 : 44), w + 16, ps ? 82 : 58, say + ' mũ ' + e + ': chạm để bung', svg) : svg;
    };
    let r1 = powTok(0, String(m), x0, w0) + ltText(x0 + w0 + sw / 2, y1, sym, F) + powTok(1, String(n), x0 + w0 + sw, w1) +
      ltText(x0 + w0 + sw + w1 + eq / 2, y1, '=', F) + ltPowSvg(b, null, x0 + w0 + sw + w1 + eq, y1, F, LT_INK, null, box).s;
    // tất cả ô chạm (lũy thừa) cần ≥ 40 px: hàng 1 không thu nhỏ quá 0,85
    s += ltFit(r1, tot, LT_W / 2, y1);
    if (open(0) || open(1)) {
      const PF = 28, dot = 13, par = p.thao === 'chia' ? 11 : 0, y2 = ps ? 156 : 126, bo = ps ? PF * .75 : 8;
      const pw0 = ltProdW(b, m, PF, dot), pw1 = ltProdW(b, n, PF, dot);
      const tw = par * 4 + pw0 + pw1 + 26, xs = LT_W / 2 - tw / 2;
      const cancel = p.thao === 'chia' && open(0) && open(1);
      let r2 = '', cx = xs;
      const grp = (i, k, pw, strike) => {
        if (!open(i)) { r2 += `<text x="${cx + (par * 2 + pw) / 2}" y="${y2}" text-anchor="middle" class="lt-cap" fill="${cols[i]}">…</text>`; cx += par * 2 + pw; return null; }
        if (par) r2 += ltText(cx + par / 2, y2, '(', PF, cols[i]); cx += par;
        const pr = ltProdSvg(b, k, cx, y2, PF, cols[i], dot, { anim: true, strike });
        r2 += pr.s; const range = [pr.at[0][0], pr.at[k - 1][1]]; cx += pw;
        if (par) r2 += ltText(cx + par / 2, y2, ')', PF, cols[i]); cx += par;
        return range;
      };
      const strike0 = cancel ? Array.from({ length: n }, (_, i) => m - 1 - i) : [], strike1 = cancel ? Array.from({ length: n }, (_, i) => i) : [];
      const g0 = grp(0, m, pw0, strike0);
      r2 += ltText(cx + 13, y2, sym, PF); cx += 26;
      const g1 = grp(1, n, pw1, strike1);
      if (g0) r2 += ltBrace(g0[0], g0[1], y2 + bo, String(m), cols[0]);
      if (g1) r2 += ltBrace(g1[0], g1[1], y2 + bo, String(n), cols[1]);
      s += ltFit(r2, tw, LT_W / 2, y2);
    }
  }
  // Hàng ô số mũ để chọn
  const k = p.chon.length, cw = 56, gap = 16, cy = H - 58, cx0 = LT_W / 2 - (k * cw + (k - 1) * gap) / 2;
  p.chon.forEach((v, i) => {
    const x1 = cx0 + i * (cw + gap), sel = th.sel === i;
    const right = state.correct && v === p.dap;
    const lbl = `<text class="th-lbl" x="${x1 + cw / 2}" y="${cy + 31}" text-anchor="middle">${ltEsc(v)}</text>`;
    if (live && !state.correct) s += ltTok(10 + i, (sel ? ' sel' : '') + (th.bad === 10 + i ? ' bad' : '') + (th.wrongs >= 2 && v === p.dap ? ' glow' : ''), x1, cy, cw, 46, 'Số mũ ' + v, lbl, sel);
    else s += `<g class="th-tok lt-tok${right ? ' ok' : ''}"><rect class="th-pad" x="${x1}" y="${cy}" width="${cw}" height="46" rx="12"/>${lbl}</g>`;
  });
  const label = say + ' mũ ' + m + (n ? (p.thao === 'chia' ? ' chia ' : ' nhân ') + say + ' mũ ' + n : '');
  return `<div class="th-wrap"><svg class="th lt" viewBox="0 0 ${LT_W} ${H}" role="group" aria-label="${ltEsc(p.thao === 'gop' ? 'Tích ' + m + ' thừa số ' + say : label)}">${s}</svg></div>`;
}

// Chạm: lũy thừa (0, 1) thì bung ra; ô số mũ (10 + i) thì chọn, chưa chấm
export function luyThuaPick(p, state, i) {
  const th = state.th ||= { open: [], wrongs: 0 };
  if (state.correct) return '';
  th.bad = -1;
  if (i < 10) {
    (th.open ||= [])[i] = true;
    if (p.thao === 'bung' || !p.thao) state.correct = true;
  } else th.sel = i - 10;
  return '';
}
export const luyThuaCan = (p, state) => !state.correct && state.th?.sel >= 0 && p.thao !== 'bung';
export function luyThuaCheck(p, state) {
  const th = state.th ||= { open: [], wrongs: 0 };
  const v = p.chon?.[th.sel];
  if (v === undefined || state.correct) return '';
  if (v === p.dap) { state.correct = true; th.open = [true, true]; return ''; }
  th.bad = 10 + th.sel; th.sel = -1; th.wrongs = (th.wrongs || 0) + 1;
  return 'sai:' + v;
}
export function luyThuaFinish(p, state) {
  state.th = { open: [true, true], wrongs: 0, sel: p.chon ? p.chon.indexOf(p.dap) : -1 };
  state.correct = true;
}
