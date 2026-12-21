// Đổi máy không mất dữ liệu (21/12/2026, học sinh phản ánh): mọi phần tiến độ máy giữ trong P mà máy khác cần
// phải nằm trong gói gửi lên máy chủ (client/app.js myDoc) và được gộp lại khi đăng nhập (mergeP).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const app = readFileSync(new URL('../client/app.js', import.meta.url), 'utf8');
const d0 = app.indexOf('function myDoc('), myDoc = app.slice(d0, app.indexOf('capnhat:', d0));

test('myDoc gửi kỷ lục Thử thách (tt) và tiến độ đề ôn tự luận (otl)', () => {
  for (const f of ['tt', 'otl', 'saved', 'bm']) assert.match(myDoc, new RegExp(`\\b${f}:P\\.${f}\\b`), `thiếu ${f} trong myDoc`);
});

test('câu đã lưu gộp cả hai máy, Thử thách gộp qua ttGop', () => {
  assert.match(app, /if\(d\.saved\)P\.saved=\{\.\.\.d\.saved,\.\.\.P\.saved\}/);
  assert.match(app, /if\(d\.tt&&window\.ttGop\)ttGop\(d\.tt\)/);
  assert.match(readFileSync(new URL('../client/thu-thach.js', import.meta.url), 'utf8'), /function ttGop\(d\)/);
});
