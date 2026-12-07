// Hình theo tham số: {{...}} trong TikZ, mỗi bộ số một bản hình dịch sẵn (thầy 07/12/2026: hình lớp 9 lệch số liệu).
import test from 'node:test';
import assert from 'node:assert/strict';
import { parseBank } from '../lib/latex.js';
import { figBlocks, normalizeSource } from '../lib/figcode.js';
import { instantiate, tikzVariants, fill } from '../lib/params.js';

const SRC = String.raw`\chude{Thử}
\man{1}{Nhận biết}
\begin{exfb}
%@ n = chon(60, 90, 120)
Cho góc ở tâm $\widehat{AOB} = {{n}}^\circ$. Số đo cung lớn?
\begin{tikzpicture} % chú thích
\draw (0,0) circle (1.5);
\draw (0,0) -- ({{90 + n/2}}:1.5) node{$A$};
\draw (0,0) -- ({{90 - n/2}}:1.5) node{$B$};
\draw (0,0) circle ({{tron(1.5*n/120, 2)}});
\end{tikzpicture}
\shortans{{{360 - n}}}
\end{exfb}
\begin{exfb}
Câu không tham số, hình thường.
\begin{tikzpicture}
\draw (0,0) -- (1,1);
\end{tikzpicture}
\shortans{1}
\end{exfb}
`;

test('trong hình số in kiểu toạ độ (dấu chấm), ngoài hình kiểu chữ', () => {
  const s = fill('$x = {{a}}$ \\begin{tikzpicture}\\draw (0,0) circle ({{a}});\\end{tikzpicture}', { a: 1.25 });
  assert.match(s, /\$x = 1\{,\}25\$/);
  assert.match(s, /circle \(1\.25\)/);
});

test('mỗi giá trị tham số cho một bản hình, khuôn {{...}} không đem dịch', () => {
  const b = figBlocks(SRC);
  assert.equal(b.filter(x => x.includes('{{')).length, 0);
  assert.equal(b.length, 4); // 3 bản hình theo n + 1 hình thường
  assert.ok(b.some(x => x.includes('(150:1.5)') && x.includes('(30:1.5)') && x.includes('circle (1.5)')));
  assert.ok(b.some(x => x.includes('(120:1.5)') && x.includes('circle (0.75)')));
});

test('bản hình của câu đã điền số trùng khoá với bản đã dịch', () => {
  const P = parseBank(SRC);
  assert.equal(P.errors.length, 0, JSON.stringify(P.errors));
  const q = P.levels[0].qs[0], b = new Set(figBlocks(SRC));
  for (let i = 0; i < 10; i++) {
    const x = instantiate(q), t = x.stem.match(/\\begin\{tikzpicture\}[\s\S]*?\\end\{tikzpicture\}/)[0];
    assert.ok(b.has(normalizeSource(t)), t);
  }
});

test('tham số không ảnh hưởng hình thì bỏ trùng; quá nhiều bản thì báo lỗi', () => {
  const t = '\\begin{tikzpicture}\\draw (0,0) circle ({{r}});\\end{tikzpicture}';
  assert.equal(tikzVariants(t, ['r = chon(1, 2)', 'k = ngaunhien(1, 50)']).length, 2);
  assert.deepEqual(tikzVariants(t, ['r = ngaunhien(1, 5)', 'dieukien: r % 2 == 1']).length, 3);
  const nhieu = String.raw`\chude{Thử}
\man{1}{Nhận biết}
\begin{exfb}
%@ r = ngaunhien(1, 100)
Bán kính {{r}}.
\begin{tikzpicture}\draw (0,0) circle ({{r/50}});\end{tikzpicture}
\shortans{{{r}}}
\end{exfb}
`;
  const P = parseBank(nhieu);
  assert.ok(P.errors.some(e => /tối đa/.test(e.msg)), JSON.stringify(P.errors));
});
