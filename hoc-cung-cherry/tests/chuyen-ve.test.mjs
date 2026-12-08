// Hình mẫu "chuyển vế" (08/12/2026, Chơi mà học): đọc tham số, chuyển thẻ đổi dấu, không chuyển thẻ đã đúng vế
// (nhắc \nhac{dung-cho}), xong khi ẩn ở trái và số ở phải, hiện nghiệm, làm hộ (finish).
import test from 'node:test';
import assert from 'node:assert/strict';
import { parseBank, cvHangTu } from '../lib/latex.js';
import { chuyenVe, chuyenVePick, chuyenVeReady, chuyenVeCheck, chuyenVeFinish } from '../client/chuyenve.js';
import { KEO_THA } from '../client/hinh-mau-bang.js';

const exQ = '\\begin{ex}\nCâu?\n\\choice{\\True Đúng}{Sai \\sai{vì sai}}\n\\end{ex}';
const bank = body => parseBank(`\\chude{Thử}\n\\begin{tram}{Kỹ năng thử}\n\\muctieu{Làm được}\n${body}\n${exQ}\n\\end{tram}`);
const fig = (src, extra = '') => `\\hinhrieng{\\hinhmau{chuyen-ve}{${src}}}\n\\lamhinh{Chuyển vế đi!}{Chuẩn!}{Ẩn sang trái, số sang phải nhé!}${extra}`;
const screen = P => P.trams[0].chat.parts[0].screens[0];
const params = src => { const P = bank(fig(src)); assert.deepEqual(P.errors, [], src); return screen(P).fig.mau.params; };
const msgs = src => bank(fig(src)).errors.map(e => e.msg).join(' | ');
const chu = html => html.replace(/<[^>]+>/g, '');

test('tách hạng tử một vế', () => {
  assert.deepEqual(cvHangTu('2x-7'), [{ c: 2, v: 'x' }, { c: -7, v: '' }]);
  assert.deepEqual(cvHangTu('-x + 5'), [{ c: -1, v: 'x' }, { c: 5, v: '' }]);
  assert.deepEqual(cvHangTu('−3'), [{ c: -3, v: '' }]);
  assert.equal(cvHangTu('2x--7'), null);
  assert.equal(cvHangTu('2x^2'), null);
  assert.equal(cvHangTu(''), null);
});

test('đọc tham số và báo lỗi', () => {
  const p = params('pt=2x-7=x+5');
  assert.deepEqual(p.c, [2, -7, 1, 5]);
  assert.deepEqual(p.ve, [0, 0, 1, 1]);
  assert.equal(p.bien, 'x');
  assert.equal(p.a, 1); assert.equal(p.b, 12);
  assert.match(msgs('pt=2x-7'), /bậc nhất một ẩn/);
  assert.match(msgs('pt=2x+y=5'), /bậc nhất một ẩn/);
  assert.match(msgs('pt=2x=3'), /bậc nhất một ẩn/);
  assert.match(msgs('pt=x=5'), /bậc nhất một ẩn/);
  assert.match(msgs('pt=x+1=x+2'), /bậc nhất một ẩn/);
  assert.match(msgs('o=x+1=2'), /bậc nhất một ẩn/);
  assert.deepEqual(bank(fig('pt=x+3=5', '\n\\nhac{dung-cho}{Thẻ này đúng chỗ rồi!}')).errors, []);
  assert.ok(KEO_THA['chuyen-ve'] && KEO_THA['chuyen-ve'].draw === chuyenVe);
});

test('chuyển thẻ: đổi dấu, nhắc khi thẻ đã đúng vế, xong khi ẩn trái số phải', () => {
  const p = params('pt=2x-7=x+5'), st = {};
  assert.equal(chuyenVeReady(p, st), false);
  assert.equal(chuyenVePick(p, st, 0, -1, true), 'sai:dung-cho'); // 2x đã ở trái
  assert.deepEqual(st.th.bad, [0]);
  assert.equal(chuyenVePick(p, st, 1, 101, false), ''); // −7 kéo sang phải → +7
  assert.match(chu(chuyenVe(p, st, { live: true })), /2x = x \+ 5 \+ 7/);
  assert.equal(chuyenVePick(p, st, 2, 0, false), ''); // x thả lên thẻ 2x (vế trái) → −x
  assert.equal(chuyenVeReady(p, st), true);
  assert.equal(chuyenVeCheck(p, st), '');
  const h = chu(chuyenVe(p, st, { live: true }));
  assert.match(h, /2x − x = 5 \+ 7/);
  assert.match(h, /Nghiệm: x = 12/);
});

test('nghiệm âm, hệ số khác 1, làm hộ', () => {
  const p = params('pt=3x+10=x+4'), st = {};
  chuyenVeFinish(p, st);
  assert.equal(st.correct, true);
  const h = chu(chuyenVe(p, st));
  assert.match(h, /3x − x = 4 − 10/);
  assert.match(h, /2x = −6/);
  assert.match(h, /Nghiệm: x = −3/);
  assert.equal(chuyenVePick(p, st, 1, -1, true), ''); // xong rồi thì không chuyển nữa
});

test('vẽ: thẻ chạm được có data-tok và data-keo, hai nửa sân là chỗ thả', () => {
  const p = params('pt=x+3=5'), h = chuyenVe(p, {}, { live: true });
  assert.match(h, /data-tok="100"/);
  assert.match(h, /data-tok="101"/);
  assert.equal((h.match(/class="cv2-t [^"]*live/g) || []).length, 3);
  assert.equal((h.match(/data-keo="1"/g) || []).length, 3);
});
