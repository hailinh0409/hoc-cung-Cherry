// Công thức dựng sẵn trên máy chủ (02/12/2026): tách công thức như MathJax, máy chủ dựng đúng MathJax 4 + newcm,
// app không còn tải MathJax lúc mở (chỉ tải khi máy chủ không vẽ được).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ctTach, ctKhoa } from '../client/ct-gia.js';
import { veCongThuc } from '../lib/cong-thuc.js';

test('tách công thức như MathJax: $…$, $$…$$, \\(…\\), \\[…\\], \\$ là đô la thường, ngoặc nhọn cân', () => {
  assert.equal(ctTach('Không có công thức'), null);
  assert.deepEqual(ctTach('Thu gọn $3x^2y$ nhé.'), [{ t: 'Thu gọn ' }, { tex: '3x^2y', d: false }, { t: ' nhé.' }]);
  assert.deepEqual(ctTach('$$a+b$$'), [{ tex: 'a+b', d: true }]);
  assert.deepEqual(ctTach('\\(x\\) và \\[y\\]'), [{ tex: 'x', d: false }, { t: ' và ' }, { tex: 'y', d: true }]);
  assert.deepEqual(ctTach('Giá 5\\$ thôi'), [{ t: 'Giá 5$ thôi' }], 'không có công thức, \\$ vẫn hiện thành $ như MathJax');
  assert.deepEqual(ctTach('Giá 5\\$, còn $x$'), [{ t: 'Giá 5$, còn ' }, { tex: 'x', d: false }], '\\$ thành đô la thường');
  assert.deepEqual(ctTach('$\\text{$a$}$ cuối'), [{ tex: '\\text{$a$}', d: false }, { t: ' cuối' }], 'đô la trong ngoặc nhọn không đóng công thức');
  assert.equal(ctTach('lẻ $ không đóng'), null, 'đô la không có cặp: không phải công thức');
  assert.deepEqual(ctTach('$a$$b$').map(p => p.tex), ['a', 'b'], 'hai công thức liền nhau (không phải $$)');
  assert.deepEqual(ctTach('$\\{1;2\\}$'), [{ tex: '\\{1;2\\}', d: false }]);
});

test('máy chủ dựng công thức: SVG kiểu MathJax 4, nét chữ dùng chung gửi riêng, chữ Việt và ℤ dựng được, lỗi cú pháp trả null', async () => {
  const r = await veCongThuc(['I3x^2y', 'I-7\\in\\mathbb{Z}', 'I\\text{ƯCLN}(a,\\,b)', 'D\\dfrac{1}{2}', 'I\\frac{', 'Xsai']);
  assert.match(r.ct['I3x^2y'], /^<mjx-container class="MathJax" jax="SVG"/);
  assert.match(r.ct['I3x^2y'], /<use xlink:href="#MJX-NCM-I-1D465">/, 'x nghiêng của phông newcm');
  assert.doesNotMatch(r.ct['I3x^2y'], /data-latex|data-mml-node/, 'bỏ thuộc tính thừa cho nhẹ');
  for (const k of ['I-7\\in\\mathbb{Z}', 'I\\text{ƯCLN}(a,\\,b)', 'D\\dfrac{1}{2}']) assert.ok(r.ct[k] && !/merror/.test(r.ct[k]), k);
  assert.match(r.ct['D\\dfrac{1}{2}'], /display="true"/);
  assert.equal(r.ct['I\\frac{'], null);
  assert.ok(!('Xsai' in r.ct));
  // mọi nét chữ công thức trỏ tới đều có trong defs
  const ids = new Set(Object.values(r.ct).filter(Boolean).flatMap(h => [...h.matchAll(/href="#([^"]+)"/g)].map(m => m[1])));
  for (const id of ids) assert.match(r.defs[id] || '', new RegExp(`^<path id="${id}" d="[^"]+"/>$`), id);
});

test('máy chủ không gửi lại nét chữ app đã có (co); app lưu công thức lâu trên máy (03/12/2026)', async () => {
  const r1 = await veCongThuc(['I3x^2y']);
  const ids = Object.keys(r1.defs);
  assert.ok(ids.length >= 3);
  const r2 = await veCongThuc(['I3x^2y', 'I5x'], ids);
  for (const id of ids) assert.ok(!(id in r2.defs), 'đã có thì không gửi: ' + id);
  assert.ok(r2.ct['I3x^2y'] && r2.ct['I5x']);
  const src = readFileSync(new URL('../client/ct-gia.js', import.meta.url), 'utf8');
  assert.match(src, /indexedDB\.open\('cherry-ct'/, 'kho công thức trên máy');
  assert.match(src, /JSON\.stringify\(\{ ds, co: netDaCo\(\) \}\)/, 'gửi kèm nét chữ đã có');
});

test('app không tải MathJax lúc mở: chỉ tải khi máy chủ không vẽ được', () => {
  const head = readFileSync(new URL('../client/head.html', import.meta.url), 'utf8');
  assert.doesNotMatch(head, /mathjax@4|cdnjs\.cloudflare\.com\/ajax\/libs\/mathjax/, 'head.html không còn tự tải MathJax');
  assert.match(head, /\/\*@@CT-GIA@@\*\/\nctCaiDat\(window\);/);
  const app = readFileSync(new URL('../public/app.html', import.meta.url), 'utf8');
  assert.ok(!app.includes('@@CT-GIA@@'), 'build đã chèn client/ct-gia.js');
  assert.match(app, /function ctCaiDat/);
  assert.match(app, /mjx-container\[jax=SVG\]/, 'có CSS của MathJax (client/mathjax-svg.css)');
  // MathJax thật chỉ nằm trong hàm napThat (dự phòng)
  const i = app.indexOf('mathjax@4.1.3'), f = app.lastIndexOf('napThat', i);
  assert.ok(i > 0 && f > 0 && i - f < 1500, 'đường tải MathJax nằm trong napThat');
});

test('mọi công thức trong các bài trạm (lớp 6–9) máy chủ đều dựng được, không lỗi', async () => {
  const { readdirSync } = await import('node:fs');
  const R = new URL('../ngan-hang/tram/', import.meta.url), ds = new Set();
  for (const d of readdirSync(R).filter(x => x.startsWith('lop')))
    for (const f of readdirSync(new URL(d + '/', R)))
      for (const m of readFileSync(new URL(d + '/' + f, R), 'utf8').matchAll(/\$([^$]+)\$/g))
        ds.add(ctKhoa({ tex: m[1].replace(/\{\{\{[^{}]*\}\}\}/g, '{7}').replace(/\{\{[^{}]*\}\}/g, '7').trim(), d: false })); // tham số {{a}} thay bằng số mẫu
  const khoa = [...ds], hong = [];
  for (let i = 0; i < khoa.length; i += 400) {
    const r = await veCongThuc(khoa.slice(i, i + 400));
    for (const k of khoa.slice(i, i + 400)) if (!r.ct[k]) hong.push(k);
  }
  assert.ok(khoa.length > 5000, 'đủ công thức của các bài');
  assert.deepEqual(hong, [], 'công thức máy chủ không dựng được');
});

test('phân số trong dòng hiện cỡ \\dfrac (thêm \\displaystyle), công thức khác giữ nguyên', () => {
  assert.equal(ctKhoa({ tex: '\\frac{t}{10}', d: false }), 'I\\displaystyle \\frac{t}{10}');
  assert.equal(ctKhoa({ tex: 'x^2+1', d: false }), 'Ix^2+1');
  assert.equal(ctKhoa({ tex: '\\tfrac12', d: false }), 'I\\tfrac12', '\\tfrac là thầy cố ý để nhỏ');
  assert.equal(ctKhoa({ tex: '\\frac12', d: true }), 'D\\frac12', 'công thức riêng dòng vốn đã to');
});
