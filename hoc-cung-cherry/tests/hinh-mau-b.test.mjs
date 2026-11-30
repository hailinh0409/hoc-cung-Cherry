// Hình mẫu nhóm B (30/11/2026): trục số chia phần, bảng hàng – lớp, mặt phẳng tọa độ.
// Đọc tham số + báo lỗi (lib/latex.js), luật chọn rồi mới chấm (client/chonkiem.js), vẽ (client/trucso.js, hanglop.js, toado.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { parseBank, soHuuTi, ptBacNhat } from '../lib/latex.js';
import { trucSo, trucSoPick, trucSoReady, trucSoCheck, trucSoFinish } from '../client/trucso.js';
import { hangLop, hangLopPick, hangLopReady, hangLopCheck, hangLopFinish } from '../client/hanglop.js';
import { toaDo, toaDoPick, toaDoReady, toaDoCheck, toaDoFinish, toaDoAt, toaDoKey } from '../client/toado.js';

const exQ = '\\begin{ex}\nCâu?\n\\choice{\\True Đúng}{Sai \\sai{vì sai}}\n\\end{ex}';
const bank = body => parseBank(`\\chude{Thử}\n\\begin{tram}{Kỹ năng thử}\n\\muctieu{Làm được}\n${body}\n${exQ}\n\\end{tram}`);
const fig = (name, src, extra = '') => `\\hinhrieng{\\hinhmau{${name}}{${src}}}\n\\lamhinh{Làm đi!}{Chuẩn!}{Nhìn lại nhé!}${extra}`;
const screen = P => P.trams[0].chat.parts[0].screens[0];
const params = (name, src) => {
  const P = bank(fig(name, src));
  assert.deepEqual(P.errors, [], name + ': ' + src);
  return screen(P).fig.mau.params;
};
const msgs = (name, src) => bank(fig(name, src)).errors.map(e => e.msg).join(' | ');
// SVG hợp lệ cơ bản: không có NaN/undefined, viewBox rộng 340
const sane = html => {
  assert.doesNotMatch(html, /NaN|undefined|Infinity/);
  assert.match(html, /viewBox="0 0 340 [\d.]+"/);
};

test('số hữu tỉ và phương trình bậc nhất hai ẩn', () => {
  assert.deepEqual(soHuuTi('-3/2'), [-3, 2]);
  assert.deepEqual(soHuuTi('0,5'), [1, 2]);
  assert.deepEqual(soHuuTi('-1.25'), [-5, 4]);
  assert.deepEqual(soHuuTi('4/2'), [2, 1]);
  assert.equal(soHuuTi('1/0'), null);
  assert.equal(soHuuTi('a'), null);
  assert.deepEqual(ptBacNhat('2x-y=3'), [2, -1, 3]);
  assert.deepEqual(ptBacNhat('y=-x+1'), [1, 1, 1]);
  assert.deepEqual(ptBacNhat('y = x/2 - 1,5'), [-0.5, 1, -1.5]);
  assert.deepEqual(ptBacNhat('x=2'), [1, 0, 2]);
  assert.deepEqual(ptBacNhat('2x+3=3'), [2, 0, 0]); // đường x = 0
  assert.equal(ptBacNhat('x+y'), null);
  assert.equal(ptBacNhat('3=3'), null);
  assert.equal(ptBacNhat('xy=1'), null);
});

test('trục số chia phần: đọc tham số, \\lamhinh, \\nhac', () => {
  const P = bank(fig('truc-so', 'tu=-2; den=2; chia=2; thao=dat; the=-3/2,1/2', '\n\\nhac{-3/2}{Bên trái −1 nhé!}'));
  assert.deepEqual(P.errors, []);
  const sc = screen(P);
  assert.equal(sc.type, 'mau');
  assert.deepEqual(sc.mau.nhac, { '-3/2': 'Bên trái −1 nhé!' });
  const p = sc.fig.mau.params;
  assert.deepEqual(p.ten, ['-2', '-3/2', '-1', '-1/2', '0', '1/2', '1', '3/2', '2']);
  assert.deepEqual(p.vach, [1, 5]);
  const q = params('truc-so', 'tu=0; den=1; chia=10; thao=chon; dung=0.7; nhan=0.5');
  assert.equal(q.thapPhan, true);
  assert.deepEqual(q.dung, ['0,7']);
  assert.deepEqual(q.nhan, ['0,5']);
  assert.equal(q.the[3], '0,3');
  // dấu | để viết số thập phân bằng dấu phẩy
  assert.deepEqual(params('truc-so', 'tu=0; den=2; chia=4; thao=dat; the=0,25|1,5').vach, [1, 6]);
  // không có chia: như tia số cũ (mỗi vạch một đơn vị)
  assert.deepEqual(params('truc-so', 'tu=-3; den=3; thao=chon; dung=-2').the, ['-3', '-2', '-1', '0', '1', '2', '3']);
});

test('trục số chia phần: báo lỗi tiếng Việt', () => {
  assert.match(msgs('truc-so', 'tu=0; den=2; chia=7; thao=chon; dung=1'), /chia=1, 2, 3, 4, 5 hoặc 10/);
  assert.match(msgs('truc-so', 'tu=-3; den=3; chia=4; thao=chon; dung=1'), /24 vạch chia, tối đa 20/);
  assert.match(msgs('truc-so', 'tu=0; den=2; chia=2; thao=dat; the=1/3'), /không rơi đúng vạch/);
  assert.match(msgs('truc-so', 'tu=0; den=2; chia=2; thao=dat; the=5/2'), /không nằm trên trục/);
  assert.match(msgs('truc-so', 'tu=0; den=1; chia=4; thao=chon; dung=0,75'), /số thập phân viết 0.5/);
  assert.match(msgs('truc-so', 'tu=0; den=2; chia=2; thao=dat; the=x'), /không đọc được số x/);
  assert.match(msgs('truc-so', 'tu=0; den=2; chia=2; thao=keo; the=1'), /thao=dat hoặc chon/);
  assert.match(msgs('truc-so', 'tu=0; den=2; chia=3; thao=chon; dung=0.5'), /không dùng với chia=3/);
  assert.match(msgs('truc-so', 'tu=-3; den=3; chia=3; thao=chon; dung=1; nhan=-1/3,-2/3'), /sát nhau quá/);
  assert.match(msgs('truc-so', 'tu=0; den=2; chia=2; thao=dat; the=1/2,2/4'), /cùng một vạch/);
  assert.match(msgs('truc-so', 'tu=0; den=2; chia=2; thao=dat; the=1; mau=do'), /không có tham số mau/);
  assert.match(bank(fig('truc-so', 'tu=0; den=2; chia=2; thao=chon; dung=1', '\n\\nhac{0,5}{x}')).errors.map(e => e.msg).join(), /thẻ 0,5 không có/);
});

test('trục số chia phần: kéo chỉ để đặt, Kiểm tra mới chấm', () => {
  const p = params('truc-so', 'tu=-2; den=2; chia=2; thao=dat; the=-3/2,1/2'), st = {};
  assert.equal(trucSoPick(p, st, 0, 0, true), 'keo'); // chạm thẻ ở khay: phải kéo
  assert.equal(trucSoReady(p, st), false);
  trucSoPick(p, st, 0, 3, false); // -3/2 đặt nhầm vào -1/2
  assert.equal(trucSoReady(p, st), false); // còn thẻ chưa đặt
  trucSoPick(p, st, 1, 3, false); // 1/2 cũng thả vào -1/2: thẻ trước về khay
  assert.deepEqual(st.th.at, [-1, 3]);
  trucSoPick(p, st, 0, 1, false);
  trucSoPick(p, st, 1, 6, false); // 1/2 đặt nhầm vào 1
  assert.equal(st.correct, undefined); // chưa chấm
  assert.equal(trucSoReady(p, st), true);
  assert.equal(trucSoCheck(p, st), 'sai:1/2');
  assert.deepEqual(st.th.at, [1, -1]); // thẻ sai về khay, thẻ đúng giữ nguyên
  assert.deepEqual(st.th.lock, [0]);
  trucSoPick(p, st, 0, 4, false); // thẻ đã chấm đúng không kéo đi được nữa
  assert.equal(st.th.at[0], 1);
  trucSoPick(p, st, 1, 5, false);
  assert.equal(trucSoCheck(p, st), '');
  assert.equal(st.correct, true);
  sane(trucSo(p, st));
  const s2 = {};
  trucSoFinish(p, s2);
  assert.equal(s2.correct, true);
  assert.deepEqual(s2.th.at, [1, 5]);
});

test('trục số chia phần: chạm vạch chỉ để chọn', () => {
  const p = params('truc-so', 'tu=-1; den=1; chia=4; thao=chon; dung=-3/4,1/2'), st = {};
  const k = s => p.the.indexOf(s);
  trucSoPick(p, st, k('-1/2'), -1, true);
  trucSoPick(p, st, k('-1/2'), -1, true); // chạm lại: bỏ chọn
  assert.equal(trucSoReady(p, st), false);
  trucSoPick(p, st, k('-1/2'), -1, true);
  trucSoPick(p, st, k('1/2'), -1, true);
  assert.equal(trucSoCheck(p, st), 'sai:-1/2');
  assert.deepEqual(st.th.lock, [k('1/2')]);
  trucSoPick(p, st, k('-3/4'), -1, true);
  assert.equal(trucSoCheck(p, st), '');
  assert.equal(st.correct, true);
  // một đáp án: chạm vạch khác thì thay chỗ chọn cũ; chọn đúng nhưng thiếu: 'thieu'
  const q = params('truc-so', 'tu=0; den=1; chia=10; thao=chon; dung=0.3'), s2 = {};
  trucSoPick(q, s2, 2, -1, true);
  trucSoPick(q, s2, 3, -1, true);
  assert.deepEqual(s2.th.sel, [3]);
  const r = params('truc-so', 'tu=0; den=2; chia=2; thao=chon; dung=1/2,3/2'), s3 = {};
  trucSoPick(r, s3, 1, -1, true);
  assert.equal(trucSoCheck(r, s3), 'thieu');
  const html = trucSo(r, s3, { live: true });
  sane(html);
  assert.equal((html.match(/class="th-tok hs-tok/g) || []).length, 5 - 1); // vạch đã đúng không chạm nữa
});

test('bảng hàng – lớp: đọc tham số, báo lỗi', () => {
  const p = params('hang-lop', 'so=12 045 300; thao=xep');
  assert.equal(p.so, '12045300');
  assert.equal(p.cot, 9);
  assert.deepEqual(p.the, ['1', '2', '0', '4', '5', '3', '0', '0']);
  const q = params('hang-lop', 'so=7305; thao=chon; hoi=tram');
  assert.equal(q.cot, 6);
  assert.equal(q.dung, 'tram');
  assert.deepEqual(q.the, ['tram-nghin', 'chuc-nghin', 'nghin', 'tram', 'chuc', 'don-vi']);
  assert.equal(params('hang-lop', 'so=7305; thao=chon; chu=7').dung, 'nghin');
  assert.equal(params('hang-lop', 'so=1234567890; thao=xep').cot, 10);
  assert.equal(params('hang-lop', 'so=305; thao=chon; hoi=chuc; hang=an').an, true);
  assert.match(msgs('hang-lop', 'so=12345678901; thao=xep'), /1–10 chữ số/);
  assert.match(msgs('hang-lop', 'so=0123; thao=xep'), /không bắt đầu bằng 0/);
  assert.match(msgs('hang-lop', 'so=7305; thao=chon; hoi=tram-nghin'), /không có hàng tram-nghin/);
  assert.match(msgs('hang-lop', 'so=7305; thao=chon; hoi=tramm'), /không có hàng tramm/);
  assert.match(msgs('hang-lop', 'so=7335; thao=chon; chu=3'), /đúng một lần/);
  assert.match(msgs('hang-lop', 'so=7305; thao=chon'), /đúng một trong hai/);
  assert.match(msgs('hang-lop', 'so=7305; thao=keo'), /thao=xep hoặc chon/);
  assert.match(msgs('hang-lop', 'so=7305; thao=xep; cot=3'), /cot= phải từ 4 đến 10/);
});

test('bảng hàng – lớp: xếp chữ số, chọn ô, Kiểm tra mới chấm', () => {
  const p = params('hang-lop', 'so=7305; thao=xep'), st = {};
  // 6 cột, số 4 chữ số: cột 2..5
  assert.equal(hangLopPick(p, st, 0, 0, true), 'keo');
  hangLopPick(p, st, 0, 0, false); // 7 vào hàng trăm nghìn: sai
  hangLopPick(p, st, 1, 3, false);
  hangLopPick(p, st, 2, 4, false);
  assert.equal(hangLopReady(p, st), false);
  hangLopPick(p, st, 3, 5, false);
  assert.equal(hangLopCheck(p, st), 'sai:7');
  assert.deepEqual(st.th.lock, [1, 2, 3]);
  hangLopPick(p, st, 0, 2, false);
  assert.equal(hangLopCheck(p, st), '');
  assert.equal(st.correct, true);
  sane(hangLop(p, st));
  // hai chữ số 0 đổi chỗ cho nhau vẫn đúng
  const q = params('hang-lop', 'so=100; thao=xep'), s2 = {};
  hangLopPick(q, s2, 0, 0, false); hangLopPick(q, s2, 1, 2, false); hangLopPick(q, s2, 2, 1, false);
  assert.equal(hangLopCheck(q, s2), '');
  const r = params('hang-lop', 'so=7305; thao=chon; hoi=tram'), s3 = {};
  assert.equal(hangLopPick(r, s3, 0, -1, true), ''); // ô trống: không chọn được
  assert.equal(hangLopReady(r, s3), false);
  hangLopPick(r, s3, 4, -1, true);
  hangLopPick(r, s3, 2, -1, true); // một đáp án: thay chỗ chọn
  assert.deepEqual(s3.th.sel, [2]);
  assert.equal(hangLopCheck(r, s3), 'sai:nghin');
  hangLopPick(r, s3, 3, -1, true);
  assert.equal(hangLopCheck(r, s3), '');
  sane(hangLop(r, s3, { live: true }));
  const s4 = {};
  hangLopFinish(p, s4);
  assert.deepEqual(s4.th.at, [2, 3, 4, 5]);
});

test('mặt phẳng tọa độ: đọc tham số, báo lỗi', () => {
  const p = params('toa-do', 'duong=x+y=3; duong=2x-y=0; dung=giao');
  assert.deepEqual(p.dung, ['1,2']);
  assert.equal(p.the.length, 81);
  assert.deepEqual(params('toa-do', 'x=-5,5; y=-4,4; duong=2x+y=4; dung=truc').dung, ['2,0', '0,4']);
  assert.deepEqual(params('toa-do', 'duong=y=2x; dung=truc').dung, ['0,0']);
  assert.deepEqual(params('toa-do', 'dung=2,-1|-3,0').dung, ['2,-1', '-3,0']);
  assert.match(msgs('toa-do', 'duong=y=2x-1; dung=ox'), /không phải điểm lưới/);
  assert.match(msgs('toa-do', 'duong=x+y=1; duong=x+y=2; dung=giao'), /song song hoặc trùng/);
  assert.match(msgs('toa-do', 'duong=x+y=1; dung=giao'), /cần hai đường/);
  assert.match(msgs('toa-do', 'duong=x+y=9; dung=ox'), /nằm ngoài lưới/);
  assert.match(msgs('toa-do', 'duong=y=3; dung=ox'), /không cắt trục Ox/);
  assert.match(msgs('toa-do', 'duong=2x+=1; dung=1,1'), /không đọc được phương trình/);
  assert.match(msgs('toa-do', 'x=-8,8; dung=1,1'), /không quá 10/);
  assert.match(msgs('toa-do', 'x=1,5; dung=1,1'), /chứa 0/);
  assert.match(msgs('toa-do', 'duong=x=1'), /cần dung=/);
  assert.match(msgs('toa-do', 'dung=1;2'), /không hợp lệ/);
  assert.match(msgs('toa-do', 'dung=1,1; duong=x=1; duong=y=1; duong=x=y'), /tối đa 2 đường/);
});

test('mặt phẳng tọa độ: chạm điểm lưới, phím mũi tên, Kiểm tra mới chấm', () => {
  const p = params('toa-do', 'duong=x+y=3; duong=2x-y=0; dung=giao'), st = {};
  const html = toaDo(p, st, { live: true });
  sane(html);
  assert.match(html, /class="hs-grid live"/);
  assert.equal((html.match(/<path d="M[\d. ]+L[\d. ]+" stroke="#/g) || []).length, 2); // hai đường thẳng
  // lưới -4..4, ô 36: điểm (1; 2) ở x = 26 + 5·36 = 206, y = 22 + 2·36 = 94 (bỏ lệch nhỏ vẫn trúng)
  const i = toaDoAt(p, 210, 90, st);
  assert.equal(p.the[i], '1,2');
  assert.equal(toaDoAt(p, 2, 2), -1);
  toaDoPick(p, st, p.the.indexOf('2,1'));
  assert.equal(toaDoReady(p, st), true);
  assert.equal(toaDoCheck(p, st), 'sai:2,1');
  assert.equal(toaDoReady(p, st), false);
  // bàn phím: con trỏ bắt đầu ở O, mũi tên lên/phải, Enter chọn
  delete st.th.cur;
  assert.equal(toaDoKey(p, st, 'ArrowRight'), -1);
  toaDoKey(p, st, 'ArrowUp'); toaDoKey(p, st, 'ArrowUp');
  assert.equal(toaDoKey(p, st, 'a'), null);
  const j = toaDoKey(p, st, 'Enter');
  assert.equal(p.the[j], '1,2');
  toaDoPick(p, st, j);
  assert.equal(toaDoCheck(p, st), '');
  assert.equal(st.correct, true);
  assert.match(toaDo(p, st), /\(1; 2\)/); // điểm đúng hiện tọa độ
  const q = params('toa-do', 'duong=2x+y=4; dung=truc'), s2 = {};
  toaDoPick(q, s2, q.the.indexOf('2,0'));
  assert.equal(toaDoCheck(q, s2), 'thieu');
  const s3 = {};
  toaDoFinish(q, s3);
  assert.equal(s3.th.lock.length, 2);
  sane(toaDo(q, s3));
});
