/* Công thức ngắn vẽ thẳng trong SVG, kiểu MathJax (01/12/2026): biến nghiêng, số đứng, số mũ nhỏ nâng lên,
   dấu + − = cách hai bên. Dùng cho thẻ/nhãn của tap-hop, phan-loai, dien-tich.
   Viết: x^2+6x+9, (A+B)^2, 2^{10}, a(b+c), Ư(12), BC(4,6), \sqrt{2} hoặc √2, \pi, 3\cdot 4, \le, \ne.
   Chuỗi có $…$ thì phần ngoài $ là chữ thường (vd "Số $\ne 0$"); không có $ thì cả chuỗi là công thức.
   Máy cũ (Safari 12) không có baseline-shift: số mũ nâng bằng dy rồi hạ lại. */

const CT_TEX = [[/\\left|\\right|\\,|\\;|\\!/g, ''], [/\\cdot|\\times/g, '·'], [/\\sqrt\s*\[\s*3\s*\]\s*\{([^{}]*)\}/g, '∛$1'], [/\\sqrt\s*\{([^{}]*)\}/g, '√$1'], [/\\sqrt\s*(\w)/g, '√$1'],
  [/\\d?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, '$1/$2'], [/\\pi\b/g, 'π'], [/\\le(q)?\b/g, '≤'], [/\\ge(q)?\b/g, '≥'], [/\\ne(q)?\b/g, '≠'],
  [/\\parallel\b/g, '∥'], [/\\perp\b/g, '⊥'], [/\\widehat\s*\{([^{}]*)\}/g, '∠$1'], [/\\circ\b/g, '°'], [/\\in\b/g, '∈'], [/\\notin\b/g, '∉'], [/\\cap\b/g, '∩'], [/\\cup\b/g, '∪'], [/\\pm\b/g, '±'], [/\\mathbb\s*\{?([NZQR])\}?/g, (_, c) => ({ N: 'ℕ', Z: 'ℤ', Q: 'ℚ', R: 'ℝ' })[c]],
  [/\\[{}]/g, m => m[1]], [/\\%/g, '%'], [/\*/g, '·']];
const CT_OP = new Set(['+', '−', '=', '·', ':', '<', '>', '≤', '≥', '≠', '±', '∈', '∉', '∩', '∪', '×', '∥', '⊥']);
const ctEsc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const ctTex = s => CT_TEX.reduce((t, [a, b]) => t.replace(a, b), String(s ?? '').trim()).replace(/-/g, '−');

// Tách công thức thành mảnh {t, sup, it (nghiêng), op (dấu hai ngôi, có cách hai bên)}
export function ctPieces(src, { it = true } = {}) {
  const s = ctTex(src), out = [];
  const push = (t, sup) => {
    const prev = out.length ? out[out.length - 1] : null;
    // dấu trừ/cộng đứng đầu, sau ngoặc mở hoặc sau một dấu khác: dấu một ngôi, không cách
    const unary = (t === '−' || t === '+' || t === '±') && (!prev || prev.op || /[(\[{,;]/.test(prev.t));
    out.push({ t, sup, op: CT_OP.has(t) && !unary && !sup, it: false });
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
  /[ijlft]/.test(c) ? .32 : /[A-ZĐƯℕℤℚℝ]/.test(c) ? .7 : c === '√' ? .6 : c === '·' ? .3 : CT_OP.has(c) ? .62 : it ? .5 : .52;
const CT_SUP = .68, CT_RISE = .42, CT_GAP = .2;
// Bề rộng ước lượng (đơn vị SVG) của công thức cỡ F
export function ctRong(src, F = 18, o) {
  return ctPieces(src, o).reduce((w, q) => w + ctW(q.t, q.it) * (q.sup ? CT_SUP : 1) * F + (q.op ? 2 * CT_GAP * F : 0), 0);
}
// Các <tspan> của công thức (đặt trong một <text text-anchor="middle">): số mũ nâng bằng dy, dấu cách bằng dx
export function ctSpans(src, F = 18, o, lead = 0) {
  let s = '', up = false, gap = lead;
  for (const q of ctPieces(src, o)) {
    if (q.op) gap += CT_GAP * F;
    const dy = q.sup !== up ? ` dy="${+(q.sup ? -CT_RISE * F : CT_RISE * F).toFixed(2)}"` : '';
    const dx = gap ? ` dx="${+gap.toFixed(2)}"` : '';
    s += `<tspan${dy}${dx}${q.it ? ' font-style="italic"' : ''}${q.t === '√' ? ' font-family="NewCM Toan,Times New Roman,Times,serif"' : ''}${q.sup ? ` font-size="${+(F * CT_SUP).toFixed(2)}"` : ''}>${ctEsc(q.t)}</tspan>`;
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
  const body = parts.map((d, i) => d.math ? ctSpans(d.t, F, undefined, i ? 3 : 0)
    : `<tspan class="hs-txt"${i ? ' dx="3"' : ''} font-size="${+(F * .86).toFixed(2)}"${fill ? ` style="fill:${fill}"` : ''}>${ctEsc(d.t.trim())}</tspan>`).join('');
  return `<text class="${cls}" x="${+cx.toFixed(2)}" y="${+(cy + F * .35).toFixed(2)}" font-size="${F}" text-anchor="${anchor}"${fill ? ` fill="${fill}"` : ''}>${body}</text>`;
}
// HTML (dòng chữ dưới hình): số mũ thành <sup>
export const ctHtml = src => ctEsc(ctTex(src)).replace(/\^\{([^}]*)\}|\^(\d+|.)/g, (_, a, b) => `<sup>${a ?? b}</sup>`);
// Lời đọc cho máy đọc màn hình: "x mũ 2 cộng 1"
export const ctNoi = src => ctTex(String(src ?? '').replace(/\$/g, '')).replace(/\^\{([^}]*)\}|\^(\d+|.)/g, (_, a, b) => ' mũ ' + (a ?? b) + ' ').replace(/\s+/g, ' ').trim();
