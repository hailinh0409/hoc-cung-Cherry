// Màn câu hỏi trạm kĩ năng gọn (thầy chốt 10/12/2026): nền sáng, bỏ ô câu hỏi, bỏ nhãn loại câu,
// không có dòng chuỗi đúng thường trực, lưu câu chỉ trên phiếu sau khi trả lời; mọi chữ LM Sans trừ Thử thách 60 giây.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const app = readFileSync(new URL('../client/app.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../client/tram.css', import.meta.url), 'utf8');
const head = readFileSync(new URL('../client/head.html', import.meta.url), 'utf8');
test('trạm kĩ năng: nền sáng, không ô câu hỏi, không nhãn loại câu', () => {
  assert.match(app, /\$\('#play'\)\.classList\.toggle\('sang',mode==='man'\)/);
  assert.match(app, /\$\{MN\?' tron':''\}/);
  assert.match(app, /\$\{MN&&!G\.twin\?'':`<span class="tag">/);
  assert.match(css, /#play\.sang \.card\.tron\{background:none;box-shadow:none/);
});
test('trạm kĩ năng: không có chuỗi đúng thường trực, lưu câu chỉ trên phiếu', () => {
  assert.match(app, /\$\('#combo'\)\.textContent=G\.luyen\?'':/);
  assert.match(app, /saveBtn=RK\|\|MN\?'':/);
});
test('mọi chữ LM Sans, trừ Thử thách 60 giây, hình và công thức', () => {
  assert.match(head, /body :not\(svg,svg \*,mjx-container,mjx-container \*,[^)]*#thuthach,#thuthach \*,\.ttdai,\.ttdai \*\)\{font-family:"LM Sans"[^}]*!important\}/);
});
