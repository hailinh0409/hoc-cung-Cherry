/* Hình mẫu "tinh-buoc" (tính từng bước, 30/11/2026): vẽ SVG trong app.
   \hinhmau{tinh-buoc}{bt=12+3*(8-2)^2}
   Học sinh chạm phép tính được làm trước (chỉ để chọn), bấm Kiểm tra: đúng thì biểu thức thu gọn một bước
   (dòng mới "= …" hiện dưới), sai thì Cherry nhắc theo lí do (ngoac, mu, nhan, trai). Hết phép tính là xong.
   Trạng thái state.th = {steps:[mã phép đã làm], sel, wrongs, bad}; hình dựng lại bằng cách làm lại các bước từ đề. */
import { btParse, btOps, btCandidates, btReason, btStep, btDone, btSolve, btFracMode, btDecimal } from '../lib/bieu-thuc.js';

const TB_W = 340, TB_F = 30, TB_INK = '#14323a', TB_NEW = '#0f7a6e', TB_DONE = '#149c8c';
const tbEsc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const TB_SYM = { '+': '+', '-': '−', '*': '·', ':': ':' };
const TB_SAY = { '+': 'Phép cộng', '-': 'Phép trừ', '*': 'Phép nhân', ':': 'Phép chia', '^': 'Lũy thừa' };

// Các dòng: dòng 0 là đề, dòng i là sau i bước. Trả về [{tree, k}] (k = phép đã làm ở dòng đó, nếu có)
function tbLines(p, th) {
  const lines = [];
  let tree = btParse(p.bt);
  for (const k of th.steps || []) {
    lines.push({ tree, k });
    tree = btStep(tree, k);
  }
  lines.push({ tree });
  return lines;
}

// Dàn chữ một dòng (cỡ chữ TB_F): danh sách kí hiệu có bề rộng; span[k] = [kí hiệu đầu, kí hiệu cuối] của phép k (để gạch chân khi đã làm)
function tbLayout(tree, frac) {
  const F = TB_F, gl = [], span = {};
  let next = 0;
  const num = n => {
    const v = n.v, f = n.f || (v.d !== 1 && frac ? [v.n, v.d] : null);
    if (f) {
      const [a, b] = [Math.abs(f[0]), f[1]].map(String);
      if (f[0] < 0) gl.push({ kind: 'sign', w: F * .6, fresh: n.fresh });
      gl.push({ kind: 'frac', a, b, w: Math.max(a.length, b.length) * F * .38 + 8, fresh: n.fresh });
      return;
    }
    const t = v.d === 1 ? (v.n < 0 ? '−' : '') + Math.abs(v.n) : btDecimal(v) || (v.n / v.d).toFixed(2);
    gl.push({ kind: 'num', t, w: [...t].reduce((w, c) => w + F * (c === ',' ? .25 : c === '−' ? .56 : .5), 2), fresh: n.fresh });
  };
  const atom = x => {
    const st = gl.length;
    if (x.t === 'n') num(x);
    else if (x.t === 'g') {
      gl.push({ kind: 'br', t: x.br, w: F * .4 });
      seq(x.s);
      gl.push({ kind: 'br', t: { '(': ')', '[': ']', '{': '}' }[x.br], w: F * .4 });
    } else {
      atom(x.b);
      const k = next++, t = String(x.e);
      gl.push({ kind: 'sup', t, k, w: t.length * F * .32 + 6 });
      span[k] = [st, gl.length - 1];
    }
    return [st, gl.length - 1];
  };
  function seq(s) {
    let prev = null, pending = null;
    s.a.forEach((x, j) => {
      const r = atom(x);
      if (pending !== null) { span[pending] = [prev[0], r[1]]; pending = null; }
      prev = r;
      if (j < s.o.length) {
        const k = next++;
        gl.push({ kind: 'op', t: TB_SYM[s.o[j]], op: s.o[j], k, w: F * 1.3 });
        pending = k;
      }
    });
  }
  seq(tree);
  let x = 0;
  for (const g of gl) { g.x = x + g.w / 2; x += g.w; }
  return { gl, span, w: x, tall: gl.some(g => g.kind === 'frac') };
}

export function tinhBuocSpeak(tree, frac) {
  return tbLayout(tree, frac).gl.map(g => g.kind === 'frac' ? g.a + ' phần ' + g.b : g.kind === 'sup' ? ' mũ ' + g.t : g.kind === 'sign' ? '−' : g.t).join(' ').replace(/\s+/g, ' ');
}

export function tinhBuoc(p, state = {}, { live = false } = {}) {
  const th = state.th || { steps: [], wrongs: 0 };
  let lines;
  try { lines = tbLines(p, th); } catch (e) { lines = [{ tree: btParse(p.bt) }]; }
  const frac = btFracMode(lines[0].tree);
  const last = lines.length - 1, done = btDone(lines[last].tree);
  const cand = live && !done ? btCandidates(lines[last].tree) : [];
  const glow = new Set(th.wrongs >= 2 ? cand : []);
  const lays = lines.map(line => tbLayout(line.tree, frac));
  // Cùng một cỡ chữ cho mọi dòng; dòng dài nhất vừa khung (chừa cột "=" bên trái), cả khối nằm giữa
  const maxW = Math.max(...lays.map(L => L.w)), k = Math.min(1, (TB_W - 44 - 6) / maxW);
  const x0 = Math.max(44, (TB_W - maxW * k) / 2 + (lines.length > 1 ? 12 : 0));
  const F = TB_F * k, sz = v => (v * k).toFixed(1);
  let y = 6, body = '';
  lines.forEach((line, i) => {
    const L = lays[i], h = (L.tall ? 86 : 58) * Math.max(k, .8), base = y + h / 2 + F * .34;
    const X = gx => +(x0 + gx * k).toFixed(1);
    const hl = line.k !== undefined && L.span[line.k] ? L.span[line.k] : null;
    const isLive = live && i === last && !done;
    let row = '', toks = '', supToks = '';
    if (i) row += `<text x="${x0 - 22}" y="${base}" text-anchor="middle" font-size="${sz(TB_F)}" fill="${TB_INK}">=</text>`;
    if (hl) {
      // phần được tính ở bước kế: gạch chân xanh; số mới ở dòng sau in đậm xanh
      const a = L.gl[hl[0]], b = L.gl[hl[1]], yl = base + (L.tall ? F * .75 : F * .3);
      row += `<path d="M${X(a.x - a.w / 2) + 1} ${yl}H${X(b.x + b.w / 2) - 1}" stroke="${TB_DONE}" stroke-width="3" stroke-linecap="round"/>`;
    }
    L.gl.forEach((g, gi) => {
      const on = hl && gi >= hl[0] && gi <= hl[1];
      const col = g.fresh && i ? TB_NEW : on ? TB_DONE : TB_INK;
      const wt = (g.fresh && i) || (done && i === last && i) ? ' font-weight="700"' : '';
      const cx = X(g.x);
      if (g.kind === 'frac') {
        const fz = sz(TB_F * .74), bar = base - F * .3;
        row += `<g fill="${col}"${wt}><text x="${cx}" y="${(bar - F * .14).toFixed(1)}" text-anchor="middle" font-size="${fz}">${g.a}</text>` +
          `<path d="M${(cx - g.w * k / 2 + 3).toFixed(1)} ${bar.toFixed(1)}H${(cx + g.w * k / 2 - 3).toFixed(1)}" stroke="${col}" stroke-width="2"/>` +
          `<text x="${cx}" y="${(bar + F * .7).toFixed(1)}" text-anchor="middle" font-size="${fz}">${g.b}</text></g>`;
      } else if (g.kind === 'sup') {
        const t = `<text x="${cx}" y="${(base - F * .48).toFixed(1)}" text-anchor="middle" font-size="${sz(TB_F * .6)}" fill="${col}"${wt}>${tbEsc(g.t)}</text>`;
        if (isLive) supToks += tbTok(g, cx, base - F * .7, Math.max(22, g.w * k + 6), 26, 46, 48, t, glow, th);
        else row += t;
      } else {
        const tallBr = g.kind === 'br' && L.tall;
        const yy = base + (g.kind === 'sign' ? -F * .3 : 0) + (tallBr ? F * .28 : 0);
        const t = `<text x="${cx}" y="${yy.toFixed(1)}" text-anchor="middle" font-size="${sz(tallBr ? TB_F * 1.5 : TB_F)}" fill="${col}"${wt}>${tbEsc(g.kind === 'sign' ? '−' : g.t)}</text>`;
        if (g.kind === 'op' && isLive) toks += tbTok(g, cx, base - F * .32, Math.max(28, g.w * k - 4), 36, Math.max(40, g.w * k + 6), 50, t, glow, th);
        else row += t;
      }
    });
    // ô chạm vẽ sau chữ; lũy thừa vẽ trước phép để phép trong ngoặc (8 − 2)² được ưu tiên khi chạm sát nhau
    body += row + supToks + toks;
    y += h;
  });
  const H = Math.ceil(y + 8);
  return `<div class="th-wrap"><svg class="th tb" viewBox="0 0 ${TB_W} ${H}" role="group" aria-label="Tính từng bước: ${tbEsc(tinhBuocSpeak(lines[0].tree, frac))}">${body}</svg></div>`;
}

function tbTok(g, cx, cy, pw, ph, hw, hh, glyph, glow, th) {
  const cls = 'th-tok tb-tok live' + (th.sel === g.k ? ' sel' : '') + (glow.has(g.k) ? ' glow' : '') + (th.bad === g.k ? ' bad' : '');
  return `<g class="${cls}" data-tok="${g.k}" tabindex="0" role="button" aria-pressed="${th.sel === g.k}" aria-label="${TB_SAY[g.op || '^']}">` +
    `<rect x="${cx - hw / 2}" y="${cy - hh / 2}" width="${hw}" height="${hh}" fill="transparent"/>` +
    `<rect class="th-pad" x="${cx - pw / 2}" y="${cy - ph / 2}" width="${pw}" height="${ph}" rx="8"/>${glyph}</g>`;
}

// Chạm: chỉ chọn (đổi được), chưa chấm
export function tinhBuocPick(p, state, i) {
  const th = state.th ||= { steps: [], wrongs: 0 };
  if (state.correct) return '';
  th.sel = i; th.bad = -1;
  return '';
}
export const tinhBuocCan = (p, state) => !state.correct && state.th?.sel >= 0;
// Kiểm tra phép đã chọn: '' nếu đúng (làm một bước), 'sai:<lí do>' nếu chưa đến lượt phép đó
export function tinhBuocCheck(p, state) {
  const th = state.th ||= { steps: [], wrongs: 0 };
  const k = th.sel;
  th.sel = -1;
  if (!(k >= 0) || state.correct) return '';
  const lines = tbLines(p, th), tree = lines.at(-1).tree;
  if (btCandidates(tree).includes(k)) {
    th.steps.push(k); th.bad = -1;
    if (btDone(btStep(tree, k))) state.correct = true;
    return '';
  }
  th.bad = k; th.wrongs = (th.wrongs || 0) + 1;
  return 'sai:' + (btReason(tree, k) || 'trai');
}
export function tinhBuocFinish(p, state) {
  const steps = btSolve(btParse(p.bt));
  state.th = { steps: steps.slice(0, -1).map(s => s.k), wrongs: 0, sel: -1 };
  state.correct = true;
}
