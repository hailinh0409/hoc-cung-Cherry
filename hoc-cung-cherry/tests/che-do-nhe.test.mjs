// Máy cũ phải mượt (02/12/2026): chuyển động chỉ dùng transform/opacity (không bắt máy tính lại bố cục mỗi khung hình),
// máy yếu tự bật chế độ nhẹ (tắt chuyển động trang trí chạy mãi, bóng mờ; pháo hoa ít hạt).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const app = readFileSync(new URL('../public/app.html', import.meta.url), 'utf8');

test('không có hiệu ứng nào làm máy tính lại bố cục mỗi khung hình (margin, top, left, width, height)', () => {
  const xau = [];
  for (const m of app.matchAll(/@keyframes\s+([\w-]+)\s*\{((?:[^{}]*\{[^}]*\})*)\s*\}/g)) {
    const props = [...m[2].matchAll(/([a-z-]+)\s*:/g)].map(x => x[1]);
    if (props.some(p => /^(margin|padding|top|left|right|bottom|width|height)(-|$)/.test(p))) xau.push(m[1]);
  }
  assert.deepEqual(xau, []);
  assert.match(app, /@keyframes bob\{50%\{transform:translate\(-50%,-100%\) translateY\(-6px\)\}\}/);
});

test('chế độ nhẹ: nhận máy yếu, bật lớp .nhe; tắt chuyển động trang trí, giữ hiệu ứng phản hồi', () => {
  assert.match(app, /n\.deviceMemory/);
  assert.match(app, /classList\.add\("nhe"\)|classList\.add\('nhe'\)/);
  assert.match(app, /html\.nhe \.girl/);
  assert.match(app, /\.owl:not\(\.cheer\):not\(\.sad\)/, 'cú vui/buồn (phản hồi) vẫn chạy');
  assert.match(app, /window\.__nhe\)n=Math\.ceil\(n\/3\)/, 'pháo hoa ít hạt hơn');
});
