// Công thức lệch (10/12/2026): câu Kho Thi đấu khối 9 chương 3 hiện nguyên mã LaTeX vì "\sqrt{30 - 10\sqrt{5}$" thiếu một "}".
// MathJax bỏ qua cả công thức khi ngoặc {} trong $…$ không cân hoặc thiếu dấu $ đóng; congThucLoi tìm các chỗ đó.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { congThucLoi, parseBank } from '../lib/latex.js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));

test('bắt câu lỗi thật: căn thiếu dấu "}"', () => {
  const src = 'Tính giá trị biểu thức $M = \\dfrac{\\sqrt{15} + \\sqrt{5}}{\\sqrt{3} + 1} + \\sqrt{30 - 10\\sqrt{5}$.';
  const l = congThucLoi(src);
  assert.equal(l.length, 1);
  assert.match(l[0].msg, /thiếu 1 dấu "\}"/);
  assert.deepEqual(congThucLoi(src.replace('{5}$', '{5}}$')), []);
});

test('bắt thiếu $ đóng, thừa "}", $$ đóng lệch; báo đúng dòng', () => {
  assert.match(congThucLoi('Cho $x = 2.\n\nTính $y$.')[0].msg, /chưa có dấu \$ đóng/);
  assert.match(congThucLoi('Cho $x = 2} + 1$.')[0].msg, /thừa 1 dấu/);
  assert.match(congThucLoi('a\nb $$x^2$ c')[0].msg, /\$\$…\$\$/);
  assert.equal(congThucLoi('a\nb\n$\\sqrt{2$')[0].line, 3);
});

test('không báo nhầm: \\$, \\{ \\}, \\left\\{, $$…$$, chú thích %, hình tikz', () => {
  for (const s of [
    'Giá 5\\$ và $x$', '$A = \\{1; 2\\}$', '$\\left\\{\\begin{array}{l}x=1\\\\y=2\\end{array}\\right.$', '$$\\dfrac{1}{2}$$ và $x$',
    '% chú thích có $ lẻ\n$x$', '$50\\%$ học sinh', '\\begin{tikzpicture}\\node at (0,0) {$A$}; \\draw (0,0) -- (1,1);\\end{tikzpicture} $x$',
    '$M$${}=1$', 'Không có công thức', '$\\text{cm}^{2}$',
  ]) assert.deepEqual(congThucLoi(s), [], s);
});

test('parseBank: công thức lệch là cảnh báo, không làm ẩn cả bài', () => {
  const P = parseBank('\\chude{x}\n\\man{1}{Nhận biết}\n\\begin{exfb}Tính $\\sqrt{4$.\\shortans{2}\\end{exfb}');
  assert.equal(P.errors.length, 0);
  assert.ok(P.warnings.some(w => /thiếu 1 dấu/.test(w.msg)));
});

test('mọi file .tex trong repo không có công thức lệch', () => {
  const files = [], walk = d => { for (const n of readdirSync(d)) { if (n === 'node_modules' || n.startsWith('.')) continue; const p = join(d, n); if (statSync(p).isDirectory()) walk(p); else if (n.endsWith('.tex')) files.push(p); } };
  walk(join(ROOT, '..'));
  assert.ok(files.length > 50);
  const loi = files.flatMap(f => congThucLoi(readFileSync(f, 'utf8')).map(e => `${f.slice(ROOT.length - 1)}:${e.line} ${e.msg}`));
  assert.deepEqual(loi, []);
});
