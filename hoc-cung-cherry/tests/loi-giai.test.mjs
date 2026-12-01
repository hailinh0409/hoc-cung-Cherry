// Lời giải ví dụ trong chat: chuỗi "=" thẳng hàng, không đánh số (thầy chốt 01/12/2026)
import test from 'node:test';
import assert from 'node:assert/strict';
import { chatSolutionRows } from '../client/chat.js';

const show = rows => rows.map(r => r.line !== undefined ? 'CHỮ ' + r.line : `${r.lhs} | ${r.rhs}${r.tail ? ' ' + r.tail : ''}`);

test('bước chỉ là biểu thức: nối chuỗi "=" từ biểu thức của đề', () => {
  assert.deepEqual(show(chatSolutionRows('Tính $-0{,}5+\\dfrac{2}{3}$.',
    ['$-\\dfrac{1}{2}+\\dfrac{2}{3}$', '$-\\dfrac{3}{6}+\\dfrac{4}{6}$', '$\\dfrac{1}{6}$'])), [
    '-0{,}5+\\dfrac{2}{3} | = -\\dfrac{1}{2}+\\dfrac{2}{3}',
    ' | = -\\dfrac{3}{6}+\\dfrac{4}{6}',
    ' | = \\dfrac{1}{6}',
  ]);
  // bước có "=" nằm trong chuỗi tính: nối tiếp, không mở hàng mới
  assert.deepEqual(show(chatSolutionRows('Tính $A$.', ['$B$', '$C=D$'])), ['A | = B', ' | = C=D']);
  assert.deepEqual(show(chatSolutionRows('Đưa $4^3$ về cơ số $2$.', ['$\\left(2^2\\right)^3$', '$2^6$'])),
    ['4^3 | = \\left(2^2\\right)^3', ' | = 2^6']);
});

test('phương trình, bất phương trình: mỗi dòng một vế trái, thẳng hàng ở dấu quan hệ, không thêm "="', () => {
  assert.deepEqual(show(chatSolutionRows('Tìm $x$.', ['$x+2x=360^\\circ$', '$3x=360^\\circ$', '$x=120^\\circ$'])),
    ['x+2x | =360^\\circ', '3x | =360^\\circ', 'x | =120^\\circ']);
  assert.deepEqual(show(chatSolutionRows('Gọi $x$ là số vở.', ['\\[8x\\le 100\\]', '$x\\le 12{,}5$', 'Mua tối đa $12$ quyển.'])),
    ['CHỮ \\[8x\\le 100\\]', 'x | \\le 12{,}5', 'CHỮ Mua tối đa $12$ quyển.']);
  // dấu = trong ngoặc, \left( … \right) không tính là dấu quan hệ của dòng
  assert.deepEqual(show(chatSolutionRows('', ['$f(a=1)\\leq 2$'])), ['f(a=1) | \\leq 2']);
});

test('bước có chữ thì giữ nguyên một dòng; dòng "= …" nối hàng trên; đơn vị đi theo', () => {
  assert.deepEqual(show(chatSolutionRows('Thợ lặn …', ['Lấy sau trừ trước:', '$(-5)-3=-8$ (m).'])),
    ['CHỮ Lấy sau trừ trước:', '(-5)-3 | =-8 (m).']);
  assert.deepEqual(show(chatSolutionRows('Chứng minh …', ['$\\widehat{mOn}=a+b$', '$=90^\\circ$ (kề bù)'])),
    ['\\widehat{mOn} | =a+b', ' | =90^\\circ (kề bù)']);
  assert.deepEqual(show(chatSolutionRows('Tính $A$.', ['Quy đồng mẫu: $\\dfrac{1}{2}=\\dfrac{3}{6}$'])),
    ['CHỮ Quy đồng mẫu: $\\dfrac{1}{2}=\\dfrac{3}{6}$']);
});
