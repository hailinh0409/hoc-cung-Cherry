// Hình app tự vẽ thay TikZ (02/12/2026): đồ vật xếp hàng (do-vat: thùng quà k8-b1, vở bút k8-b2) và hình hộp chữ nhật (hop-cn).
// Đọc tham số + báo lỗi, vẽ không lỗi, có nhãn từng đồ vật, lời đọc cho máy đọc màn hình.
import test from 'node:test';
import assert from 'node:assert/strict';
import { parseBank } from '../lib/latex.js';
import { doVat, hopCn } from '../client/hinhmau.js';

const exQ = '\\begin{ex}\nCâu?\n\\choice{\\True Đúng}{Sai \\sai{vì sai}}\n\\end{ex}';
const bank = body => parseBank(`\\chude{Thử}\n\\begin{tram}{Kỹ năng thử}\n\\muctieu{Làm được}\n${body}\n${exQ}\n\\end{tram}`);
const fig = (name, src) => `\\cherry{Xem hình nhé!}\n\\hinhrieng{\\hinhmau{${name}}{${src}}}\n\\begin{thu}{Hỏi?}\n\\dung{$1$}{Vì vậy.}\n\\sai{$2$}{Vì thế.}\n\\end{thu}`;
const mau = (name, src) => { const P = bank(fig(name, src)); assert.deepEqual(P.errors, [], src); return P.trams[0].chat.parts[0].screens[0].fig.mau; };
const msgs = (name, src) => bank(fig(name, src)).errors.map(e => e.msg).join(' | ');
const sane = svg => { assert.match(svg, /^<svg /); assert.doesNotMatch(svg, /NaN|undefined|Infinity|null/); };

test('do-vat: đọc hàng, nhóm, báo lỗi', () => {
  const m = mau('do-vat', 'hang=An: 3 hop x; hang=Bình: 5 hop x');
  assert.deepEqual(m.params.hang, [{ ten: 'An', nhom: [{ n: 3, loai: 'hop', nhan: 'x' }] }, { ten: 'Bình', nhom: [{ n: 5, loai: 'hop', nhan: 'x' }] }]);
  assert.deepEqual(mau('do-vat', 'hang=Lần 1: 3 vo x, 2 but y').params.hang[0].nhom.map(g => g.loai), ['vo', 'but']);
  assert.match(msgs('do-vat', 'hang=An: 3 hop'), /cần dạng "3 hop x"/);
  assert.match(msgs('do-vat', 'hang=An: 9 hop x'), /số 1–8/);
  assert.match(msgs('do-vat', 'hang=An: 2 ghe x'), /hop, vo hoặc but/);
  assert.match(msgs('do-vat', 'o=An'), /chỉ có tham số hang=/);
});

test('do-vat: vẽ đủ đồ vật, mỗi đồ vật một nhãn, có tên hàng và lời đọc', () => {
  const svg = doVat(mau('do-vat', 'hang=An: 3 hop x; hang=Bình: 5 hop x').params);
  sane(svg);
  assert.equal((svg.match(/class="hs-so"/g) || []).length, 8, 'mỗi hộp một nhãn x');
  assert.match(svg, />An<\/text>/);
  assert.match(svg, /aria-label="An: 3 hộp x\. Bình: 5 hộp x"/);
  const vb = doVat(mau('do-vat', 'hang=Lần 1: 3 vo x, 2 but y; hang=Lần 2: 1 vo x, 4 but y').params);
  sane(vb);
  assert.equal((vb.match(/class="hs-so"/g) || []).length, 10);
  assert.match(vb, /Lần 2: 1 vở x, 4 bút y/);
});

test('hop-cn: đủ ba nhãn, báo thiếu', () => {
  const m = mau('hop-cn', 'dai=3x; rong=x; cao=y');
  assert.deepEqual(m.params, { dai: '3x', rong: 'x', cao: 'y' });
  const svg = hopCn(m.params);
  sane(svg);
  assert.equal((svg.match(/class="hs-so"/g) || []).length, 3);
  assert.match(svg, /stroke-dasharray/, 'cạnh khuất nét đứt');
  assert.match(msgs('hop-cn', 'dai=3x; rong=x'), /cần đủ dai=, rong=, cao=/);
});

test('k8-b1, k8-b2 không còn TikZ: mọi hình đều do app vẽ', async () => {
  const { readFileSync } = await import('node:fs');
  for (const f of ['k8-b1', 'k8-b2']) {
    const src = readFileSync(new URL(`../ngan-hang/tram/lop8/${f}.tex`, import.meta.url), 'utf8');
    assert.doesNotMatch(src, /\\begin\{tikzpicture\}/, f);
    assert.deepEqual(parseBank(src).errors, [], f);
  }
});
