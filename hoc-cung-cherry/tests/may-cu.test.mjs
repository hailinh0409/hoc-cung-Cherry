import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// iPhone 8 và máy cũ: Safari < 16.4 không hiểu regex lookbehind; chỉ cần một cái trong mã trang là cả app không chạy.
const html = readFileSync(new URL('../public/app.html', import.meta.url), 'utf8');
const libs = ['latex', 'chat-source', 'params', 'srs', 'rank'].map(n => readFileSync(new URL(`../lib/${n}.js`, import.meta.url), 'utf8'));

test('mã chạy trên trình duyệt không dùng regex lookbehind', () => {
  for (const [name, src] of [['public/app.html', html], ...libs.map((s, i) => [`lib/${i}`, s])]) {
    const hit = /\(\?<[=!]/.exec(src);
    assert.equal(hit, null, `${name}: có lookbehind ở vị trí ${hit && hit.index}`);
  }
});

// Máy yếu/cũ (Chrome < 85, Safari < 14): mã trong trang phải đã được hạ cấp lúc build (scripts/build-app.mjs).
// Hạ cấp lần nữa mà không đổi gì nghĩa là trong trang không còn ?. ?? ||= hay cú pháp mới khác.
test('mã trong trang đã hạ cấp cho máy cũ (Chrome 64 / Safari 12)', async () => {
  const { transformSync } = await import('esbuild');
  const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
  assert.ok(blocks.length >= 3);
  for (const c of blocks) {
    const again = transformSync(c, { loader: 'js', target: ['chrome64', 'safari12'], minifyWhitespace: true, charset: 'utf8' }).code;
    assert.equal(again.trim(), c.trim(), 'Còn cú pháp mới trong public/app.html — chạy lại node scripts/build-app.mjs');
  }
  assert.ok(!/[;{]inset:/.test(html), 'CSS còn thuộc tính inset (Safari < 14.1 không hiểu)');
});
