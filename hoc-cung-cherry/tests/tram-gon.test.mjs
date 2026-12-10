// Màn câu hỏi trạm kĩ năng gọn (thầy chốt 10/12/2026): nền sáng, bỏ ô câu hỏi, bỏ nhãn loại câu,
// không có dòng chuỗi đúng thường trực, lưu câu chỉ trên phiếu sau khi trả lời; giao diện Baloo 2 (biến --gd), chữ câu hỏi LM Sans.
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
test('giao diện và trò chơi Baloo 2, LM Sans chỉ cho nội dung câu hỏi (thầy chốt lại trưa 10/12/2026)', () => {
  assert.doesNotMatch(head, /font-family:"LM Sans"[^}]*!important/);
  assert.match(head, /--gd:"Baloo 2",Nunito,/);
  assert.match(head, /family=Baloo\+2:wght@400;500;600;700;800/);
  assert.match(head, /body\{color:var\(--ink\);font:16px\/1\.5 var\(--gd\)\}/);
  const chat = readFileSync(new URL('../client/chat.css', import.meta.url), 'utf8');
  assert.match(chat, /\.stem,\.opt,\.mi,\.tfrow \.lbl,#q2a,\.q2kho \.blk,\.ansbox,[^{]*\{font-family:var\(--nd-phong\)\}/);
});
