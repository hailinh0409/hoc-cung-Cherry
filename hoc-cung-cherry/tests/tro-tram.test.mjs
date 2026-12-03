// Ba trò trong trạm k8-b1 (02/12/2026): lật thẻ tìm cặp (trạm 2), ai nói sai (trạm 3), két sắt tiếp sức (cuối bài).
// Đọc tham số + báo lỗi, luật chơi, tự chấm khi đủ, vẽ không lỗi, làm hộ (finish) cho trang Tóm tắt.
import test from 'node:test';
import assert from 'node:assert/strict';
import { parseBank } from '../lib/latex.js';
import { latThe, latThePick, latTheReady, latTheCheck, latTheFinish } from '../client/latthe.js';
import { noiSai, noiSaiPick, noiSaiReady, noiSaiCheck, noiSaiFinish } from '../client/noisai.js';
import { ketSat, ketSatPick, ketSatReady, ketSatCheck, ketSatFinish } from '../client/ketsat.js';
import { KEO_THA } from '../client/hinh-mau-bang.js';

const exQ = '\\begin{ex}\nCâu?\n\\choice{\\True Đúng}{Sai \\sai{vì sai}}\n\\end{ex}';
const bank = body => parseBank(`\\chude{Thử}\n\\begin{tram}{Kỹ năng thử}\n\\muctieu{Làm được}\n${body}\n${exQ}\n\\end{tram}`);
const fig = (name, src, extra = '') => `\\hinhrieng{\\hinhmau{${name}}{${src}}}\n\\lamhinh{Làm đi!}{Chuẩn!}{Nhìn lại nhé!}${extra}`;
const params = (name, src) => { const P = bank(fig(name, src)); assert.deepEqual(P.errors, [], src); return P.trams[0].chat.parts[0].screens[0].fig.mau.params; };
const msgs = (name, src) => bank(fig(name, src)).errors.map(e => e.msg).join(' | ');
const sane = html => { assert.doesNotMatch(html, /NaN|undefined|Infinity|null/); assert.match(html, /tro-html/); }; // trò vẽ bằng HTML (giống artifact)

const LT = 'cap=2x\\cdot 3xy|6x^2y; cap=-2x\\cdot 3xy|-6x^2y; cap=x\\cdot 4x|4x^2';
test('lat-the: xếp chỗ, hai thẻ cùng cặp không cạnh nhau, báo lỗi', () => {
  const p = params('lat-the', LT);
  assert.equal(p.the.length, 6);
  assert.deepEqual(p.cap, [0, 2, 1, 0, 2, 1]);
  for (let i = 0; i + 1 < p.the.length; i++) assert.notEqual(p.cap[i], p.cap[i + 1]);
  assert.match(msgs('lat-the', 'cap=a|b'), /2–4 cặp/);
  assert.match(msgs('lat-the', 'cap=a|b; cap=c'), /cap=thẻ\|thẻ/);
  assert.match(msgs('lat-the', 'cap=a|b; cap=a|c'), /hai thẻ giống nhau/);
  assert.deepEqual(bank(fig('lat-the', LT, '\n\\nhac{2x\\cdot 3xy}{Dấu?}')).errors, []);
});
test('lat-the: lật lệch thì nhắc, chạm tiếp úp lại; đúng cặp thì khoá; hết cặp thì xong', () => {
  const p = params('lat-the', LT), st = {};
  // thẻ: 0 = 2x·3xy (cặp 0), 1 = 4x^2 (2), 2 = -2x·3xy (1), 3 = 6x^2y (0), 4 = x·4x (2), 5 = -6x^2y (1)
  assert.equal(latThePick(p, st, 0, -1, true), '');
  assert.equal(latThePick(p, st, 5, -1, true), 'sai:2x\\cdot 3xy'); // bẫy dấu
  assert.deepEqual(st.th.bad, [0, 5]);
  latThePick(p, st, 3, -1, true); // chạm tiếp: hai thẻ lệch úp lại, 3 ngửa
  assert.deepEqual(st.th.open, [3]);
  assert.equal(latThePick(p, st, 0, -1, true), ''); // đúng cặp
  assert.deepEqual(st.th.lock, [3, 0]);
  assert.equal(latTheReady(p, st), false);
  latThePick(p, st, 1, -1, true); latThePick(p, st, 4, -1, true);
  latThePick(p, st, 2, -1, true); latThePick(p, st, 5, -1, true);
  assert.equal(latTheReady(p, st), true);
  assert.equal(latTheCheck(p, st), '');
  assert.equal(st.correct, true);
  sane(latThe(p, st, { live: true }));
  const f = {}; latTheFinish(p, f); assert.equal(f.correct, true); sane(latThe(p, f));
  assert.doesNotMatch(latThe(p, {}, { live: true }), / up[" ]/); // lúc đầu mọi thẻ úp
});

const NS = 'de=2x\\cdot x^2y; ban=An: Thu gọn được $2x^3y$; ban=Bình: Hệ số là $2$; ban=!Chi: Bậc là $3$; ban=Dũng: Phần biến là $x^3y$';
test('noi-sai: đọc tên, dấu ! là nói sai, báo lỗi', () => {
  const p = params('noi-sai', NS);
  assert.deepEqual(p.ten, ['An', 'Bình', 'Chi', 'Dũng']);
  assert.deepEqual(p.sai, [false, false, true, false]);
  assert.match(msgs('noi-sai', 'ban=A: x; ban=B: y'), /cần de=/);
  assert.match(msgs('noi-sai', 'de=x; ban=A: x; ban=B: y'), /ít nhất một bạn nói sai/);
  assert.match(msgs('noi-sai', 'de=x; ban=!A: x'), /2–4 bạn/);
  assert.deepEqual(bank(fig('noi-sai', NS, '\n\\nhac{Chi}{Cộng cả số mũ của y!}')).errors, []);
});
test('noi-sai: đánh đủ mới chấm; bạn đánh sai bị bỏ dấu và nhắc; đúng hết thì xong', () => {
  const p = params('noi-sai', NS), st = {};
  noiSaiPick(p, st, 0); noiSaiPick(p, st, 2); noiSaiPick(p, st, 4); // An ✓, Bình ✓, Chi ✓ (sai)
  assert.equal(noiSaiReady(p, st), false);
  noiSaiPick(p, st, 6); // Dũng ✓
  assert.equal(noiSaiReady(p, st), true);
  assert.equal(noiSaiCheck(p, st), 'sai:Chi');
  assert.deepEqual(st.th.lock, [0, 1, 3]);
  assert.equal(st.th.at[2], -1);
  noiSaiPick(p, st, 5); // Chi ✗
  assert.equal(noiSaiCheck(p, st), '');
  assert.equal(st.correct, true);
  sane(noiSai(p, st, { live: true }));
  const f = {}; noiSaiFinish(p, f); sane(noiSai(p, f));
  // chấm xong: ô nào cũng xanh (em chấm đúng), nhãn nói lời bạn đúng/sai (03/12/2026)
  const xong = noiSai(p, f);
  assert.equal((xong.match(/class="ns2-p dung/g) || []).length, p.ten.length);
  assert.doesNotMatch(xong, /class="ns2-p sai/);
  assert.match(xong, /✗ Nói sai/); assert.match(xong, /✓ Nói đúng/);
});

const KS = 'cau=Thu gọn $2x\\cdot 3xy$ được $ax^2y$, tìm $a$|6|5, 8; cau=Bậc của $ax^2y$?|3|2, 6; cau=Biết $ax^2y + 4x^2y = cx^2y$, tìm $c$|10|24, 2';
test('ket-sat: đọc câu, ô chọn xếp tăng dần, báo lỗi', () => {
  const p = params('ket-sat', KS);
  assert.deepEqual(p.dap, ['6', '3', '10']);
  assert.deepEqual(p.chon[0], ['5', '6', '8']);
  assert.deepEqual(p.chon[2], ['2', '10', '24']);
  assert.match(msgs('ket-sat', 'cau=a?|1|2'), /2–4 câu/);
  assert.match(msgs('ket-sat', 'cau=a?|1|1; cau=b?|2|3'), /trùng đáp số/);
  assert.match(msgs('ket-sat', 'cau=a?|1; cau=b?|2|3'), /câu hỏi\|đáp số\|số nhiễu/);
  assert.match(msgs('ket-sat', 'cau=Tính $2x$. $a$?|1|2; cau=b?|2|3'), /dễ nhầm dấu nhân/);
});
test('ket-sat: báo câu đầu tiên sai, chọn lại từ đó; đúng hết thì mở', () => {
  const p = params('ket-sat', KS), st = {};
  ketSatPick(p, st, 1); ketSatPick(p, st, 10); ketSatPick(p, st, 21); // 6 ✓, 2 ✗, 10 ✓
  assert.equal(ketSatReady(p, st), true);
  assert.equal(ketSatCheck(p, st), 'sai:2');
  assert.deepEqual(st.th.lock, [0]);
  assert.deepEqual(st.th.at, [1, -1, -1]);
  ketSatPick(p, st, 11); ketSatPick(p, st, 21);
  assert.equal(ketSatCheck(p, st), '');
  assert.equal(st.correct, true);
  sane(ketSat(p, st, { live: true }));
  const f = {}; ketSatFinish(p, f); sane(ketSat(p, f));
  for (const k of ['lat-the', 'noi-sai', 'ket-sat']) assert.ok(KEO_THA[k], k);
});
