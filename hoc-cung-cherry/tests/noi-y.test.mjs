// Trò Nối ý (03/12/2026): hai cột mở sẵn, chạm trái rồi phải; đúng thì đường nối + hai ô cùng màu, lệch thì nhắc theo thẻ trái.
import test from 'node:test';
import assert from 'node:assert/strict';
import { parseBank } from '../lib/latex.js';
import { noiY, noiYPick, noiYReady, noiYCheck } from '../client/noiy.js';

const exQ = '\\begin{ex}\nCâu?\n\\choice{\\True Đúng}{Sai \\sai{vì sai}}\n\\end{ex}';
const bank = body => parseBank('\\chude{Thử}\n\\begin{tram}{A}\n\\muctieu{x}\n\\cherry{Nối nhé!}\n' + body + '\n' + exQ + '\n\\end{tram}');
const fig = s => bank(`\\hinhrieng{\\hinhmau{noi-y}{${s}}}\n\\lamhinh{Nối!}{Chuẩn!}{Gợi ý.}`);
const params = s => fig(s).trams[0].chat.parts[0].screens.find(x => x.fig?.mau?.name === 'noi-y').fig.mau.params;

test('noi-y: đọc tham số, cột phải xoay một chỗ, báo lỗi', () => {
  const p = params('cap=5005|2; cap=1213|3; cap=8888|1');
  assert.deepEqual(p.trai, ['5005', '1213', '8888']);
  assert.deepEqual(p.phai, ['3', '1', '2']);
  p.trai.forEach((t, i) => assert.equal(['2', '3', '1'][i], p.phai[p.dung[i]]));
  p.dung.forEach((j, i) => assert.notEqual(j, i, 'không hàng nào thẳng cặp'));
  assert.match(fig('cap=a|b').errors.map(e => e.msg).join(), /2–5 cặp/);
  assert.deepEqual(bank('\\hinhrieng{\\hinhmau{noi-y}{cap=a|1; cap=b|2}}\n\\lamhinh{Nối!}{Chuẩn!}{Gợi ý.}\n\\nhac{a}{Nhắc a}').errors, []);
});

test('noi-y: chạm trái rồi phải; lệch thì nhắc theo thẻ trái; đúng thì nối, cùng màu; hết thì xong', () => {
  const p = params('cap=a|1; cap=b|2; cap=c|3'), st = {}, n = 3, phai = t => n + p.phai.indexOf(t);
  assert.equal(noiYPick(p, st, 0), '');
  assert.equal(noiYPick(p, st, phai('2')), 'sai:a');
  assert.equal(noiYPick(p, st, 0), ''); assert.equal(noiYPick(p, st, phai('1')), '');
  let h = noiY(p, st, { live: true });
  assert.equal((h.match(/<line /g) || []).length, 1);
  const mau = h.match(/<line [^>]*stroke="(#[0-9a-f]+)"/)[1];
  assert.equal((h.match(new RegExp('inset 0 0 0 3px ' + mau, 'g')) || []).length, 2, 'hai ô cùng màu với đường nối');
  noiYPick(p, st, phai('2')); noiYPick(p, st, 1); // chạm phải trước cũng được
  assert.equal(noiYReady(p, st), false);
  noiYPick(p, st, 2); noiYPick(p, st, phai('3'));
  assert.equal(noiYReady(p, st), true);
  assert.equal(noiYCheck(p, st), '');
  h = noiY(p, st);
  const mau3 = [...h.matchAll(/<line [^>]*stroke="(#[0-9a-f]+)"/g)].map(m => m[1]);
  assert.equal(new Set(mau3).size, 3, 'ba cặp ba màu');
});
