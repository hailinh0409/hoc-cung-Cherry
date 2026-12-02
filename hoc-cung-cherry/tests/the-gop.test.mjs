// Hình mẫu "thẻ gộp" (02/12/2026, trò Thẻ gộp trong trạm k8-b1 trạm 4): đọc tham số, gộp cùng phần biến,
// không gộp khác phần biến (nhắc \nhac{khac}), thẻ 0, xong khi mỗi loại còn một thẻ, vẽ không xô lệch, làm hộ (finish).
import test from 'node:test';
import assert from 'node:assert/strict';
import { parseBank, tgDonThuc } from '../lib/latex.js';
import { theGop, theGopPick, theGopReady, theGopCheck, theGopFinish, theGopBieuThuc, tgViet } from '../client/thegop.js';
import { KEO_THA } from '../client/hinh-mau-bang.js';

const exQ = '\\begin{ex}\nCâu?\n\\choice{\\True Đúng}{Sai \\sai{vì sai}}\n\\end{ex}';
const bank = body => parseBank(`\\chude{Thử}\n\\begin{tram}{Kỹ năng thử}\n\\muctieu{Làm được}\n${body}\n${exQ}\n\\end{tram}`);
const fig = (src, extra = '') => `\\hinhrieng{\\hinhmau{the-gop}{${src}}}\n\\lamhinh{Gộp đi!}{Chuẩn!}{Nhìn phần biến nhé!}${extra}`;
const screen = P => P.trams[0].chat.parts[0].screens[0];
const params = src => { const P = bank(fig(src)); assert.deepEqual(P.errors, [], src); return screen(P).fig.mau.params; };
const msgs = src => bank(fig(src)).errors.map(e => e.msg).join(' | ');
const TOK = /data-tok="(\d+)" style="transform:translate\(([-\d.]+)px,([-\d.]+)px\)"/g;
const toks = html => Object.fromEntries([...html.matchAll(TOK)].map(m => [+m[1], [+m[2], +m[3]]]));

test('đơn thức: hệ số nguyên có dấu, phần biến chuẩn hoá', () => {
  assert.deepEqual(tgDonThuc('3x^2y'), { c: 3, v: 'x^2y' });
  assert.deepEqual(tgDonThuc('-xy^2'), { c: -1, v: 'xy^2' });
  assert.deepEqual(tgDonThuc('yx^2'), { c: 1, v: 'x^2y' });
  assert.deepEqual(tgDonThuc('2xx'), { c: 2, v: 'x^2' });
  assert.deepEqual(tgDonThuc('-7'), { c: -7, v: '' });
  assert.equal(tgDonThuc('0x'), null);
  assert.equal(tgDonThuc('x+y'), null);
  assert.equal(tgViet(1, 'x^2y'), 'x^2y');
  assert.equal(tgViet(-1, 'xy'), '-xy');
  assert.equal(tgViet(-3, ''), '-3');
});

test('đọc tham số và báo lỗi', () => {
  const p = params('the=3x^2y, 5x^2y, 2xy^2, -xy^2, 4xy^2');
  assert.deepEqual(p.c, [3, 5, 2, -1, 4]);
  assert.deepEqual(p.k, [0, 0, 1, 1, 1]);
  assert.deepEqual(p.loai, ['x^2y', 'xy^2']);
  assert.match(msgs('the=3x'), /2–8 thẻ/);
  assert.match(msgs('the=3x, 2y'), /hai thẻ cùng phần biến/);
  assert.match(msgs('the=3x, x+1'), /không phải đơn thức/);
  assert.match(msgs('o=3x, 2x'), /chỉ có tham số the=/);
  // \nhac{khac} được nhận, khoá lạ thì báo lỗi
  assert.deepEqual(bank(fig('the=3x, 2x, y', '\n\\nhac{khac}{Khác phần biến!}')).errors, []);
  assert.match(bank(fig('the=3x, 2x, y', '\n\\nhac{lung}{?}')).errors.map(e => e.msg).join(), /không có trong hình/);
});

test('gộp: cùng phần biến thì cộng hệ số, khác thì rung và nhắc khac', () => {
  const p = params('the=3x^2y, 5x^2y, 2xy^2, -xy^2, 4xy^2'), st = {};
  assert.equal(theGopReady(p, st), false);
  // chạm 0 rồi chạm 2: khác phần biến
  assert.equal(theGopPick(p, st, 0, -1, true), '');
  assert.equal(theGopPick(p, st, 2, -1, true), 'sai:khac');
  assert.deepEqual(st.th.bad, [0]);
  // kéo 1 lên 0: gộp được
  assert.equal(theGopPick(p, st, 1, 0, false), '');
  assert.match(theGopBieuThuc(p, st), /^8x\^2y \+ 2xy\^2 - xy\^2 \+ 4xy\^2$/);
  // thẻ đã nhập nhóm không chạm được nữa
  assert.equal(theGopPick(p, st, 1, 0, false), '');
  assert.equal(theGopReady(p, st), false);
  theGopPick(p, st, 3, 2, false); theGopPick(p, st, 4, 2, false);
  assert.equal(theGopBieuThuc(p, st), '8x^2y + 5xy^2');
  assert.equal(theGopReady(p, st), true);
  assert.equal(theGopCheck(p, st), '');
  assert.equal(st.correct, true);
});

test('thẻ dương gặp thẻ âm cùng loại: thành 0, không gộp tiếp', () => {
  const p = params('the=5xy, -5xy, 2xy'), st = {};
  theGopPick(p, st, 1, 0, false);
  assert.equal(theGopBieuThuc(p, st), '2xy');
  // nhóm 0 không nhận thẻ và không kéo được
  assert.equal(theGopPick(p, st, 2, 0, false), '');
  assert.equal(theGopPick(p, st, 0, 2, false), '');
  assert.equal(st.th.at[2], 2);
  assert.equal(theGopReady(p, st), true); // còn một thẻ khác 0 của loại xy
  assert.match(theGop(p, st, { live: true }), /tg-zero/);
});

test('vẽ: thẻ đứng yên chỗ cũ khi gộp, chỗ thả là thẻ gốc, làm hộ ra đúng kết quả', () => {
  const p = params('the=3x^2y, 5x^2y, 2xy^2, -xy^2, 4xy^2'), st = {};
  const h0 = theGop(p, st, { live: true }), t0 = toks(h0);
  assert.equal(Object.keys(t0).length, 5);
  assert.doesNotMatch(h0, /NaN|undefined|Infinity/);
  theGopPick(p, st, 1, 0, false);
  const h1 = theGop(p, st, { live: true }), t1 = toks(h1);
  assert.equal(Object.keys(t1).length, 4);
  for (const i of [0, 2, 3, 4]) assert.deepEqual(t1[i], t0[i], 'thẻ ' + i + ' không xô lệch');
  const slots = JSON.parse(/data-slots='([^']*)'/.exec(h1)[1]);
  assert.ok(slots[1][2] === 0 && slots[0][2] > 0, 'thẻ đã nhập nhóm không còn là chỗ thả');
  const f = {};
  theGopFinish(p, f);
  assert.equal(f.correct, true);
  assert.equal(theGopBieuThuc(p, f), '8x^2y + 5xy^2');
  assert.ok(KEO_THA['the-gop'] && KEO_THA['the-gop'].draw === theGop);
});
