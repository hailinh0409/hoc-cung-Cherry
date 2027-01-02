// Đề thi Chuyên Toán hiện trọn một trang, lời giải ẩn (thầy chốt 02/01/2027); dán thẳng file .tex của thầy (client/gv-dan-de.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseBank } from '../lib/latex.js';

const R = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const { danDeTex } = new Function(R('client/gv-dan-de.js') + ';return {danDeTex}')();
const TEX = String.raw`\documentclass{article}
% \begin{ex} câu bỏ \end{ex}
\begin{document}
%% ---- Câu 1 ----
\begin{ex}[2,0 điểm]
\textbf{a)} Giải phương trình $x^2=4$.

\textbf{b.} Tìm $m$ để \emph{phương trình} có nghiệm.
\loigiai{
\begin{enumerate}[a)]
\item $x=\pm 2$.
\item Ta có
\begin{align*}
m &\ge 1\\
m &\le 2
\end{align*}
\end{enumerate}}
\end{ex}
\begin{bt}
\immini{Cho tam giác $ABC$.}{\begin{tikzpicture}
\draw (0,0) -- (1,1);
\node at (0,0) {\textbf{1)} ~};
\end{tikzpicture}}
\loigiai{Hiển nhiên.}
\end{bt}
\end{document}`;

test('dán .tex gói ex_test: thành đề tự luận đọc được, giữ lời giải, điểm, hình', () => {
  const s = danDeTex(TEX, 'Đề HSG {thử}'), { topic, levels, errors, warnings } = parseBank(s);
  assert.deepEqual(errors, []); assert.deepEqual(warnings, []);
  assert.equal(topic, 'Đề HSG thử');
  const [a, b] = levels.flatMap(l => l.qs);
  assert.equal(levels[0].qs.length, 2);
  assert.equal(a.type, 'extl');
  assert.match(a.stem, /^\(2,0 điểm\)\.\\\\\na\) Giải phương trình \$x\^2=4\$\.\nb\) Tìm \$m\$ để phương trình có nghiệm\.$/);
  assert.match(a.sol, /^a\) \$x=\\pm 2\$\.\nb\) Ta có\n\$\$\\begin\{aligned\}[\s\S]*\\end\{aligned\}\$\$/);
  assert.match(b.stem, /^Cho tam giác \$ABC\$\.\n\\begin\{tikzpicture\}\n\\draw \(0,0\) -- \(1,1\);\n\\node at \(0,0\) \{\\textbf\{1\)\} ~\};\n\\end\{tikzpicture\}$/);
  assert.equal(b.sol, 'Hiển nhiên.');
});

test('đề đã đúng dạng của app thì giữ nguyên; câu trắc nghiệm không bị đổi thành tự luận', () => {
  const s = '\\chude{Đề}\n\n\\man{1}{Đề}\n\n\\begin{extl}\n(1 điểm).\\\\\na) x\n\\loigiai{y}\n\\end{extl}\n';
  assert.equal(danDeTex(s, 'khác'), s);
  assert.match(danDeTex('\\begin{ex}\nx\\choice{1}{\\True 2}\n\\end{ex}', 'Đ'), /\\begin\{ex\}/);
});

test('đề thi mở trang đề trọn vẹn, không chat; đề nhỏ Chuyên đề có kịch bản vẫn chat', () => {
  const app = R('client/app.js'), ct = R('client/chuyen-toan.js');
  assert.match(app, /if\(t\.phan!=='chuyen-de'\|\|!tlQs\(t\)\.some\(q=>q\.guide\)\)return window\.ctDeGiay/);
  const f = ct.slice(ct.indexOf('function ctDeGiay('));
  assert.match(f, /Xem lời giải/);
  assert.match(f, /class="tl-annotation tl-solution ct-giai" id="ctg\$\{i\}" hidden/);
  assert.doesNotMatch(f, /renderOnTL|cherrySVG/);
});

test('lệnh viết tắt của CLB đổi thành lệnh app vẽ được', () => {
  const q = x => parseBank(danDeTex(`\\begin{ex}\n${x}\n\\end{ex}`, 'Đ')).levels[0].qs[0].stem;
  assert.equal(q('$AB\\vg CD$, $a\\ss b$'), '$AB\\perp  CD$, $a\\parallel  b$');
  assert.equal(q('$\\hoac{x&=1\\\\x&=\\dfrac{1}{2}}$'), '$\\left[\\begin{aligned}x&=1\\\\x&=\\dfrac{1}{2}\\end{aligned}\\right.$');
  assert.equal(q('$\\g.ABC.=90\\dogoc$, $x\\in\\R$'), '$\\widehat{ABC}=90^\\circ $, $x\\in\\mathbb{R}$');
});

test('hình TikZ nhiều dòng trong đề và lời giải giữ nguyên mã (để tra đúng hình đã dịch); nháy và gạch nối LaTeX đổi thành dấu thường', () => {
  const app = R('client/app.js'), ct = R('client/chuyen-toan.js');
  const F = new Function(`const TIKZ_RE=/\\\\begin\\{tikzpicture\\}[\\s\\S]*?\\\\end\\{tikzpicture\\}/g,noiCT=s=>s,tex=s=>s;
    ${app.slice(app.indexOf('const TL_MATH='), app.indexOf('const TL_ASK='))}${app.match(/const TL_ASK=.*\n/)[0]}
    ${app.slice(app.indexOf('function tlDong('), app.indexOf('/* Đề ôn tự luận dạng chat'))}
    ${ct.slice(ct.indexOf('const CT_GIAI='), ct.indexOf('function ctLoiGiai('))};return {tlStem,ctDong,ctChu}`)();
  const pic = '\\begin{tikzpicture}\n\\draw (0,0) -- (1,1);\n\\end{tikzpicture}';
  const h = F.tlStem('(2,0 điểm).\\\\\n1. Cho hình sau.\n' + pic + '\na) Tính $x$.');
  assert.equal(h.pts, '2,0 điểm'); assert.ok(h.html.includes(pic)); assert.doesNotMatch(h.html, /@@TK/);
  assert.equal(F.ctDong('a) Xét hình\n' + pic), `<p><b class="tl-lab">a)</b> Xét hình</p><p>${pic}</p>`);
  assert.equal(F.ctChu("``đẹp'' $f''(x)$ 2025--2026"), "“đẹp” $f''(x)$ 2025–2026");
});
