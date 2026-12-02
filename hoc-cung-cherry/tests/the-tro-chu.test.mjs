// Thẻ trò chơi có chữ (03/12/2026): "Có $2$ trục", "Nợ 5 nghìn" giữ dấu cách, chữ đứng; công thức vẫn vẽ như cũ.
import test from 'node:test';
import assert from 'node:assert/strict';
import { ctHtmlToan } from '../client/ctsvg.js';
const chu = h => h.replace(/<[^>]+>/g, '');

test('thẻ có chữ giữ dấu cách, chỉ phần $…$ là công thức', () => {
  assert.match(ctHtmlToan('Nợ 5 nghìn'), /<span class="ctq-chu">Nợ 5 nghìn<\/span>/);
  assert.match(ctHtmlToan('Liền sau 99'), /ctq-chu">Liền sau 99</);
  const h = ctHtmlToan('Có $2$ trục');
  assert.match(h, /ctq-chu">Có </); assert.match(h, /ctq-chu"> trục</);
  assert.doesNotMatch(h, /\$/);
});

test('thẻ công thức vẫn như cũ; \\overline, \\text, \\mid, ngoặc tập hợp, N^*', () => {
  assert.match(ctHtmlToan('x^2+2x'), /<i>x<\/i><sup>2<\/sup>/);
  assert.doesNotMatch(ctHtmlToan('ƯCLN(12,18)'), /ctq-chu/);
  assert.match(ctHtmlToan('\\overline{2ab}'), /class="ctq-ol"/);
  assert.equal(chu(ctHtmlToan('\\text{BCNN}(4,6)')), 'BCNN(4,6)');
  assert.equal(chu(ctHtmlToan('B=\\{x\\in\\mathbb{N}^*\\mid x<5\\}')), 'B={x∈ℕ*∣x&lt;5}');
  assert.equal(chu(ctHtmlToan('3\\cdot 4')), '3·4');
});
