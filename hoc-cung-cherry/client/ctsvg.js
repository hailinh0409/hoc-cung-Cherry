/* Công thức ngắn vẽ thẳng trong SVG, kiểu MathJax (01/12/2026): biến nghiêng, số đứng, số mũ nhỏ nâng lên,
   dấu + − = cách hai bên. Dùng cho thẻ/nhãn của tap-hop, phan-loai, dien-tich.
   Viết: x^2+6x+9, (A+B)^2, 2^{10}, a(b+c), Ư(12), BC(4,6), \sqrt{2} hoặc √2, \pi, 3\cdot 4, \le, \ne.
   Chuỗi có $…$ thì phần ngoài $ là chữ thường (vd "Số $\ne 0$"); không có $ thì cả chuỗi là công thức.
   Máy cũ (Safari 12) không có baseline-shift: số mũ nâng bằng dy rồi hạ lại. */

const CT_TEX = [[/\\left|\\right|\\,|\\;|\\!/g, ''], [/\\cdot/g, '·'], [/\\times/g, '×'], [/\\sqrt\s*\[\s*3\s*\]\s*\{([^{}]*)\}/g, '∛\uE000$1\uE001'], [/\\sqrt\s*\{([^{}]*)\}/g, '√\uE000$1\uE001'], [/\\sqrt\s*(\w)/g, '√\uE000$1\uE001'],
  [/\\d?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, '$1/$2'], [/\\pi\b/g, 'π'], [/\\le(q)?\b/g, '≤'], [/\\ge(q)?\b/g, '≥'], [/\\ne(q)?\b/g, '≠'],
  [/\\parallel\b/g, '∥'], [/\\perp\b/g, '⊥'], [/\\widehat\s*\{([^{}]*)\}/g, '∠$1'], [/\\circ\b/g, '°'], [/\\in\b/g, '∈'], [/\\notin\b/g, '∉'], [/\\cap\b/g, '∩'], [/\\cup\b/g, '∪'], [/\\pm\b/g, '±'], [/\\mathbb\s*\{?([NZQR])\}?/g, (_, c) => ({ N: 'ℕ', Z: 'ℤ', Q: 'ℚ', R: 'ℝ' })[c]],
  [/\\([{}])/g, (_, c) => (c === '{' ? '\uE002' : '\uE003')], [/\\%/g, '%'], [/(\^\{?)?\*/g, (m, p) => (p ? m : '·')], [/\\(?:text|mathrm)\s*\{([^{}]*)\}/g, '$1'], [/\\mid\b/g, '∣']];
const CT_OP = new Set(['+', '−', '=', '·', ':', '<', '>', '≤', '≥', '≠', '±', '∈', '∉', '∩', '∪', '×', '∥', '⊥', '∣']);
const ctEsc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// √2, √x viết thẳng (không \sqrt{…}): căn phủ số hoặc một chữ ngay sau. Phạm vi dưới căn đánh dấu bằng \uE000 … \uE001
export const ctTex = s => CT_TEX.reduce((t, [a, b]) => t.replace(a, b), String(s ?? '').trim())
  .replace(/([√∛])(?!\uE000)(\d+(?:[.,]\d+)?|[A-Za-zπ])/g, '$1\uE000$2\uE001').replace(/-/g, '−');
const CT_BO = s => s.replace(/[\uE000\uE001]/g, '').replace(/\uE002/g, '{').replace(/\uE003/g, '}'); // bỏ dấu phạm vi căn (đếm, đọc)

// Tách công thức thành mảnh {t, sup, it (nghiêng), op (dấu hai ngôi, có cách hai bên)}
export function ctPieces(src, { it = true } = {}) {
  const s = ctTex(src), out = [];
  let rad = false;
  const push = (t, sup) => {
    if (sup && t === '*') t = '∗'; // ℕ^*: dấu sao toán (giữa dòng) như MathJax, không dùng * chữ vốn đã nằm cao (03/12/2026)
    const prev = out.length ? out[out.length - 1] : null;
    // dấu trừ/cộng đứng đầu, sau ngoặc mở hoặc sau một dấu khác: dấu một ngôi, không cách
    const unary = (t === '−' || t === '+' || t === '±') && (!prev || prev.op || /[(\[{,;]/.test(prev.t));
    out.push({ t, sup, op: CT_OP.has(t) && !unary && !sup, it: false, rad });
  };
  const run = (str, sup) => {
    for (let i = 0; i < str.length; i++) {
      const c = str[i];
      if (c === '^') {
        let e;
        if (str[i + 1] === '{') { let d = 1, j = i + 2; for (; j < str.length && d; j++) { if (str[j] === '{') d++; else if (str[j] === '}') d--; } e = str.slice(i + 2, j - 1); i = j - 1; }
        else if (/\d/.test(str[i + 1] || '')) { e = /^\d+/.exec(str.slice(i + 1))[0]; i += e.length; }
        else { e = str[i + 1] || ''; i++; }
        run(e, true);
        continue;
      }
      if (c === '\uE000') { rad = true; continue; }
      if (c === '\uE001') { rad = false; if (out.length) out[out.length - 1].radEnd = true; continue; }
      if (c === '\uE002' || c === '\uE003') { push(c === '\uE002' ? '{' : '}', sup); continue; } // \{ \} của tập hợp: giữ ngoặc
      if (c === '{' || c === '}' || c === '\\') continue;
      if (c === ' ') continue;
      push(c, sup);
    }
  };
  run(s, false);
  // chữ Latin/Hy Lạp nghiêng; cụm từ hai chữ in hoa trở lên (BC, ƯC, BCNN) và chữ Ư thì đứng
  for (let i = 0; i < out.length; i++) {
    const q = out[i];
    if (!/^[A-Za-zα-ωπ]$/.test(q.t)) continue;
    const up = c => c && /^[A-ZĐƯ]$/.test(c.t) && c.sup === q.sup;
    q.it = it && !(/[A-Z]/.test(q.t) && (up(out[i - 1]) || up(out[i + 1])));
  }
  return out;
}
const ctW = (c, it) => /[0-9]/.test(c) ? .5 : /[(),;\[\]|]/.test(c) ? (c === ',' || c === ';' ? .28 : .34) : /[mwMW]/.test(c) ? .8 :
  /[ijlft]/.test(c) ? .32 : /[A-ZĐƯℕℤℚℝ]/.test(c) ? .7 : c === '√' || c === '∛' ? .62 : c === '·' ? .3 : CT_OP.has(c) ? .62 : it ? .5 : .52;
const CT_SUP = .68, CT_RISE = .42, CT_GAP = .2;
// Bề rộng ước lượng (đơn vị SVG) của công thức cỡ F
// Cả công thức là MỘT phân số (thẻ tap-hop, phan-loai: 1/2, -3/4, 5/-7, \frac{2}{3}): vẽ phân số đứng (03/12/2026)
const CT_PS1 = /^\s*(?:\\d?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}|(-?\d+(?:,\d+)?|-?[a-zA-Z])\s*\/\s*(-?\d+(?:,\d+)?|[a-zA-Z]))\s*$/;
const ctPs = s => { const m = String(s ?? '').match(CT_PS1); return m ? [m[1] ?? m[3], m[2] ?? m[4]] : null; };
const CT_PSF = .78;
export function ctRong(src, F = 18, o) {
  const ps = ctPs(src);
  if (ps) return Math.max(ctRong(ps[0], F * CT_PSF, o), ctRong(ps[1], F * CT_PSF, o)) + .3 * F;
  return ctPieces(src, o).reduce((w, q) => w + ctW(q.t, q.it) * (q.sup ? CT_SUP : 1) * F + (q.op ? 2 * CT_GAP * F : 0) + (q.radEnd ? .06 * F : 0), 0);
}
// Các <tspan> của công thức (đặt trong một <text text-anchor="middle">): số mũ nâng bằng dy, dấu cách bằng dx
export function ctSpans(src, F = 18, o, lead = 0) {
  let s = '', up = false, gap = lead, prevIt = false;
  for (const q of ctPieces(src, o)) {
    if (q.op) gap += CT_GAP * F + (prevIt ? .06 * F : 0); // chữ nghiêng đứng trước dấu: thêm chút cách
    const dy = q.sup !== up ? ` dy="${+(q.sup ? -CT_RISE * F : CT_RISE * F).toFixed(2)}"` : '';
    const dx = gap ? ` dx="${+gap.toFixed(2)}"` : '';
    const can = q.t === '√' || q.t === '∛';
    s += `<tspan${dy}${dx}${q.it ? ' font-style="italic"' : ''}${can ? ` class="ct-can" fill-opacity="0" data-f="${F}"${q.t === '∛' ? ' data-ba="1"' : ''}` : ''}${q.radEnd ? ' class="ct-ce"' : ''}${q.sup ? ` font-size="${+(F * CT_SUP).toFixed(2)}"` : ''}>${ctEsc(q.t === '∛' ? '√' : q.t)}</tspan>`;
    prevIt = q.it;
    gap = q.op ? CT_GAP * F : 0; // khoảng sau dấu: cộng vào mảnh kế tiếp (tspan rỗng bị máy cũ bỏ qua)
    up = q.sup;
  }
  return s;
}
// Đoạn có $…$: [{math, t}]; không có $ thì cả chuỗi là công thức
// chu: chuỗi không có $ là chữ thường (nhãn ô phan-loai: "Hữu tỉ")
export function ctDoan(src, chu = false) {
  const s = String(src ?? '');
  if (!s.includes('$')) return [{ math: !chu, t: s }];
  return s.split('$').map((t, i) => ({ math: i % 2 === 1, t })).filter(d => d.t.trim());
}
const CT_TXT = .56; // bề rộng trung bình một chữ thường (Be Vietnam Pro đậm) theo cỡ chữ
export function ctDoanRong(src, F = 18, chu = false) {
  return ctDoan(src, chu).reduce((w, d) => w + (d.math ? ctRong(d.t, F) : [...d.t.trim()].length * CT_TXT * F) + 3, -3);
}
// Một dòng công thức (hoặc chữ lẫn công thức), tâm (cx, cy). cls: lớp của <text> (mặc định hs-so: chữ toán serif)
export function ctSvg(src, cx, cy, F = 18, { cls = 'hs-so', fill = '', anchor = 'middle', chu = false } = {}) {
  const parts = ctDoan(src, chu);
  const ps = parts.length === 1 && parts[0].math && anchor === 'middle' ? ctPs(parts[0].t) : null;
  if (ps) { // phân số đứng: tử, gạch ngang, mẫu
    const f = F * CT_PSF, w = Math.max(ctRong(ps[0], f), ctRong(ps[1], f)) / 2 + .12 * F, mau = fill || '#1d3b45';
    return `<g class="ct-ps">${ctSvg(ps[0], cx, cy - .5 * F, f, { cls, fill, anchor })}<line x1="${+(cx - w).toFixed(2)}" y1="${+cy.toFixed(2)}" x2="${+(cx + w).toFixed(2)}" y2="${+cy.toFixed(2)}" stroke="${mau}" stroke-width="${+(F * .07).toFixed(2)}" stroke-linecap="round"/>${ctSvg(ps[1], cx, cy + .52 * F, f, { cls, fill, anchor })}</g>`;
  }
  const body = parts.map((d, i) => d.math ? ctSpans(d.t, F, undefined, i ? 3 : 0)
    : `<tspan class="hs-txt"${i ? ' dx="3"' : ''} font-size="${+(F * .86).toFixed(2)}"${fill ? ` style="fill:${fill}"` : ''}>${ctEsc(d.t.trim())}</tspan>`).join('');
  // màu đặt bằng style: lớp .hs-so trong CSS có fill riêng, đè thuộc tính fill (02/12/2026: chữ vàng trên nền tối bị thành màu mực)
  return `<text class="${cls}" x="${+cx.toFixed(2)}" y="${+(cy + F * .35).toFixed(2)}" font-size="${F}" text-anchor="${anchor}"${fill ? ` fill="${fill}" style="fill:${fill}"` : ''}>${body}</text>`;
}
// HTML (dòng chữ dưới hình): số mũ thành <sup>
export const ctHtml = src => ctEsc(ctTex(src).replace(/\uE002/g, '{').replace(/\uE003/g, '}')).replace(/\^\{([^}]*)\}|\^(\d+|.)/g, (_, a, b) => `<sup>${a ?? b}</sup>`)
  .replace(/\uE000/g, '<span class="ct-rb">').replace(/\uE001/g, '</span>');
// Lời đọc cho máy đọc màn hình: "x mũ 2 cộng 1"
export const ctNoi = src => CT_BO(ctTex(String(src ?? '').replace(/\$/g, ''))).replace(/√/g, ' căn ').replace(/∛/g, ' căn bậc ba ').replace(/\^\{([^}]*)\}|\^(\d+|.)/g, (_, a, b) => ' mũ ' + (a ?? b) + ' ').replace(/\s+/g, ' ').trim();

/* Dấu căn (02/12/2026, thầy báo √ không có gạch trên): chữ √ để trong suốt giữ chỗ; khi hình đã vào trang,
   đo vị trí thật của các chữ dưới căn rồi vẽ MỘT nét liền: móc căn + gạch trên phủ hết phần dưới căn, cùng màu chữ.
   Dùng chung cho mọi hình vẽ bằng ctSvg/ctSpans (phân loại, tập hợp, diện tích, thẻ gộp…); vẽ rồi thì không vẽ lại. */
export function ctCanVe(root) {
  if (!root || !root.querySelectorAll) return;
  for (const c of root.querySelectorAll('tspan.ct-can:not([data-ve])')) {
    const text = c.closest('text');
    if (!text || !text.getStartPositionOfChar) continue;
    const sp = [...text.querySelectorAll('tspan')], i0 = sp.indexOf(c);
    let iE = i0 + 1;
    while (iE < sp.length && !sp[iE].classList.contains('ct-ce')) iE++;
    if (iE >= sp.length) continue;
    try {
      const F = +c.getAttribute('data-f') || 18, a = c.getStartPositionOfChar(0), b = c.getEndPositionOfChar(0);
      const last = sp[iE], e = last.getEndPositionOfChar(last.getNumberOfChars() - 1);
      if (!(b.x > a.x)) continue; // chưa dàn chữ (hình đang ẩn): để lần sau
      const hasSup = sp.slice(i0 + 1, iE + 1).some(t => t.hasAttribute('font-size'));
      const B = a.y, top = B - (hasSup ? 1.16 : .8) * F, L = a.x, Rt = b.x, r = v => +v.toFixed(2);
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('d', `M${r(L + .04 * F)} ${r(B - .3 * F)}L${r(L + .17 * F)} ${r(B - .38 * F)}L${r(L + .36 * F)} ${r(B + .14 * F)}L${r(Rt - .02 * F)} ${r(top)}L${r(e.x + .05 * F)} ${r(top)}`);
      const fill = getComputedStyle(text).fill;
      p.setAttribute('fill', 'none');
      p.setAttribute('stroke', fill && fill !== 'none' ? fill : 'currentColor');
      p.setAttribute('stroke-width', String(r(.065 * F)));
      p.setAttribute('stroke-linejoin', 'round');
      p.setAttribute('stroke-linecap', 'round');
      p.setAttribute('class', 'ct-can-ve');
      text.parentNode.insertBefore(p, text.nextSibling);
      if (c.getAttribute('data-ba')) { // căn bậc ba: số 3 nhỏ ở móc
        const t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        t.setAttribute('x', r(L + .1 * F)); t.setAttribute('y', r(B - .42 * F)); t.setAttribute('font-size', r(.5 * F));
        t.setAttribute('text-anchor', 'middle'); t.setAttribute('class', text.getAttribute('class') || ''); t.setAttribute('fill', p.getAttribute('stroke'));
        t.textContent = '3'; text.parentNode.insertBefore(t, p.nextSibling);
      }
      c.setAttribute('data-ve', '1');
    } catch (err) { /* hình chưa hiện: lần sau vẽ */ }
  }
}
// Tự vẽ khi hình mới vào trang (một bộ theo dõi cho cả app)
if (typeof document !== 'undefined' && typeof MutationObserver !== 'undefined' && !globalThis.__ctCanObs) {
  let q = 0;
  globalThis.__ctCanObs = new MutationObserver(() => { cancelAnimationFrame(q); q = requestAnimationFrame(() => ctCanVe(document.body)); });
  const go = () => { globalThis.__ctCanObs.observe(document.body, { childList: true, subtree: true }); ctCanVe(document.body); };
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
}

/* Công thức HTML cho thẻ trò chơi (02/12/2026, trò trong trạm làm giống artifact): chữ có chân kiểu SGK,
   biến nghiêng, số mũ, dấu cách quanh phép tính, dấu căn vẽ một nét kéo theo chiều cao, gạch trên phủ phần dưới căn. */
const CTQ_RAD = '<svg viewBox="0 0 10 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0.5 12.5L2.6 11L5.2 19.2L9.6 0.8L10.6 0.8" fill="none" stroke="currentColor" stroke-width="1.6" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>';
// Thẻ có chữ (03/12/2026): "Có $2$ trục", "Nợ 5 nghìn" — phần chữ giữ dấu cách, chữ đứng;
// chỉ phần trong $…$ (hoặc cả thẻ khi không có chữ) mới vẽ như công thức.
const CTQ_CHU = /\p{L}{2,}/u;
export function ctHtmlToan(src) {
  const s = String(src ?? '');
  if (s.includes('$')) return `<span class="ctq">${s.split('$').map((p, j) => (j % 2 ? ctHtmlCt(p) : p ? `<span class="ctq-chu">${ctEsc(p)}</span>` : '')).join('')}</span>`;
  if (/\s/.test(s.trim()) && CTQ_CHU.test(s) && !/\\[a-zA-Z]/.test(s)) return `<span class="ctq"><span class="ctq-chu">${ctEsc(s)}</span></span>`;
  return ctHtmlCt(s);
}
// Phân số đứng trong thẻ (thầy chỉ ra 03/12/2026: thẻ hay hiện 1/2 thay vì phân số):
// \frac{a}{b}, \dfrac{a}{b} và a/b (a là số không dấu hoặc một chữ; b có thể âm). Dấu trừ đứng trước giữ ở ngoài: −1/2.
const CT_PS_G = /\\d?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}|(\d+(?:,\d+)?|[a-zA-Z])\s*\/\s*(-?\d+(?:,\d+)?|[a-zA-Z])/g;
const CT_OP1 = /^\s*(\+|-|−|=|:|<|>|\\cdot|\\le|\\ge|\\ne|\\times)\s*$/;
function ctHtmlCt(src) {
  // \overline{2ab}: số viết bằng chữ số, gạch ngang phía trên
  if (/\\overline\s*\{/.test(src)) return `<span class="ctq">${String(src).split(/\\overline\s*\{([^{}]*)\}/).map((p, j) => (!p ? '' : j % 2 ? `<span class="ctq-ol">${ctHtmlCt(p)}</span>` : ctHtmlCt(p))).join('')}</span>`;
  const s0 = String(src ?? '');
  CT_PS_G.lastIndex = 0;
  if (CT_PS_G.test(s0)) {
    CT_PS_G.lastIndex = 0;
    const out = []; let k = 0, m;
    while ((m = CT_PS_G.exec(s0))) {
      if (m.index > k) out.push({ t: s0.slice(k, m.index) });
      out.push({ ps: [m[1] ?? m[3], m[2] ?? m[4]] });
      k = m.index + m[0].length;
    }
    if (k < s0.length) out.push({ t: s0.slice(k) });
    return `<span class="ctq">${out.map((d, i) => d.ps
      ? `<span class="ctq-ps"><span>${ctHtmlCt(d.ps[0])}</span><span>${ctHtmlCt(d.ps[1])}</span></span>`
      : CT_OP1.test(d.t) && i > 0 && i < out.length - 1 ? `<span class="ctq-op">${ctEsc(ctTex(d.t))}</span>` : d.t.trim() ? ctHtmlCt(d.t) : '').join('')}</span>`;
  }
  let h = '', mo = 0;
  for (const q of ctPieces(src)) {
    if (q.t === '√' || q.t === '∛') { h += `<span class="ctq-rt">${q.t === '∛' ? '<sup class="ctq-ba">3</sup>' : ''}<span class="ctq-rs">${CTQ_RAD}</span><span class="ctq-rb">`; mo++; continue; }
    let t = ctEsc(q.t);
    if (q.it) t = `<i>${t}</i>`;
    if (q.sup) t = `<sup>${t}</sup>`;
    if (q.op) t = `<span class="ctq-op">${t}</span>`;
    h += t;
    if (q.radEnd && mo) { h += '</span></span>'; mo--; }
  }
  return `<span class="ctq">${h}${'</span></span>'.repeat(mo)}</span>`;
}
// CSS của một trò: chỉ chèn một lần, khi file trò được tải (không gói vào app.html)
export function ctTroCss(id, css) {
  if (typeof document === 'undefined' || document.getElementById('css-' + id)) return;
  const st = document.createElement('style');
  st.id = 'css-' + id;
  st.textContent = '.ctq{display:inline-block;white-space:nowrap;font-family:"NewCM Toan","Latin Modern Math","STIX Two Math","Cambria Math","Times New Roman",serif;font-weight:400;line-height:1.15}' +
    '.ctq i{font-style:italic}.ctq-ps{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;font-size:.9em;line-height:1.08;margin:0 .1em}.ctq-ps>span:last-child{border-top:.08em solid currentColor;padding:0 .12em;align-self:stretch;text-align:center}.ctq-ol{display:inline-block;border-top:.07em solid currentColor;padding-top:.04em}.ctq-chu{white-space:pre-wrap;font-family:"Nunito",system-ui,sans-serif;font-weight:800;font-size:.86em}.ctq sup{font-size:.68em;vertical-align:.5em;line-height:0;margin-left:.02em}.ctq-op{margin:0 .2em}' +
    '.ctq-rt{display:inline-flex;flex-direction:row;align-items:stretch;vertical-align:middle;margin-left:.04em}.ctq-rs{display:block;flex:none;width:.55em;min-height:1.1em}' +
    '.ctq-rs svg{display:block;width:100%;height:100%;overflow:visible}.ctq-rb{display:inline-block;border-top:.08em solid currentColor;padding:.05em .08em 0 .04em}' +
    '.ctq-ba{font-size:.5em;margin-right:-.5em;vertical-align:.9em}' +
    '@keyframes tro-rung{0%,100%{transform:translateX(0)}20%{transform:translateX(-7px)}40%{transform:translateX(7px)}60%{transform:translateX(-5px)}80%{transform:translateX(4px)}}' +
    '@keyframes tro-nay{0%{transform:scale(.6)}60%{transform:scale(1.12)}100%{transform:scale(1)}}' +
    '.tro-rung{animation:tro-rung .45s}.tro-nay{animation:tro-nay .35s cubic-bezier(.3,1.6,.5,1)}' +
    '@media (prefers-reduced-motion:reduce){.tro-rung,.tro-nay{animation:none}}' + css;
  document.head.appendChild(st);
}
