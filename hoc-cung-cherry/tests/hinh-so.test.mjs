// Hình mẫu số (30/11/2026): tinh-buoc (tính từng bước), luy-thua (lũy thừa thành tích), dang-thuc có số mũ
import test from 'node:test';
import assert from 'node:assert/strict';
import { parseBank } from '../lib/latex.js';
import { btParse, btCandidates, btReason, btSolve, btValue, btCheck } from '../lib/bieu-thuc.js';

const exQ = '\\begin{ex}\nCâu?\n\\choice{\\True Đúng}{Sai \\sai{vì sai}}\n\\end{ex}';
const bank = body => parseBank(`\\chude{Thử}\n\\begin{tram}{Kỹ năng thử}\n\\muctieu{Thử}\n${body}\n${exQ}\n\\end{tram}`);
const screen = body => bank(body).trams[0].chat.parts[0].screens[0];
const msgs = body => bank(body).errors.map(e => e.msg).join(' | ');

test('tinh-buoc: thứ tự thực hiện (ngoặc → lũy thừa → nhân chia → cộng trừ, trái sang phải)', () => {
  const steps = src => btSolve(btParse(src));
  const s = steps('12+3*(8-2)^2');
  assert.equal(s.length, 5); // 4 phép tính + kết quả
  assert.deepEqual(btValue(s.at(-1).tree), { n: 120, d: 1 });
  assert.deepEqual(btValue(steps('80-[130-(12-4)^2]').at(-1).tree), { n: 14, d: 1 });
  assert.deepEqual(btValue(steps('{2*[3+(5-1)]}+1').at(-1).tree), { n: 15, d: 1 });
  assert.deepEqual(btValue(steps('12:3*2').at(-1).tree), { n: 8, d: 1 }); // trái sang phải
  assert.deepEqual(btValue(steps('3/4+1/2*2').at(-1).tree), { n: 7, d: 4 });
  assert.deepEqual(btValue(steps('(-2)^3+1,5*4').at(-1).tree), { n: -2, d: 1 });
  assert.deepEqual(btValue(steps('12+3\\cdot(8-2)^2').at(-1).tree), { n: 120, d: 1 });
  // phép được làm ngay: mã phép đánh theo thứ tự đọc (0 +, 1 ·, 2 −, 3 ^)
  const t = btParse('12+3*(8-2)^2');
  assert.deepEqual(btCandidates(t), [2]);
  assert.deepEqual([0, 1, 3].map(k => btReason(t, k)), ['ngoac', 'ngoac', 'ngoac']);
  const u = btParse('2^3+5*6-4:2'); // 0 ^, 1 +, 2 ·, 3 −, 4 :
  assert.deepEqual(btCandidates(u), [0]);
  assert.deepEqual([1, 2].map(k => btReason(u, k)), ['mu', 'mu']);
  const v = btParse('8+5*6-4:2'); // hai cụm nhân chia độc lập: làm cụm nào trước cũng được
  assert.deepEqual(btCandidates(v), [1, 3]);
  assert.equal(btReason(v, 0), 'nhan');
  assert.equal(btReason(btParse('5-3+2'), 1), 'trai');
  assert.equal(btReason(btParse('12:3*2'), 1), 'trai');
});

test('tinh-buoc: báo lỗi biểu thức', () => {
  const err = src => { try { btCheck(src); return ''; } catch (e) { return e.message; } };
  assert.match(err('2+a'), /kí tự lạ "a"/);
  assert.match(err('(2+3'), /chưa đóng/);
  assert.match(err('2+3)'), /Thừa dấu đóng/);
  assert.match(err('-2^2'), /trong ngoặc/);
  assert.match(err('5:0'), /chia cho 0/);
  assert.match(err('10:3'), /thập phân vô hạn/);
  assert.equal(err('10/3+1'), ''); // có phân số thì kết quả để dạng phân số
  assert.match(err('7'), /ít nhất một phép tính/);
  assert.match(err('1+1+1+1+1+1+1+1+1+1'), /tối đa 8/);
});

test('tinh-buoc: đọc tham số, \\lamhinh, \\nhac theo lí do', () => {
  const fig = '\\hinhrieng{\\hinhmau{tinh-buoc}{bt=12+3*(8-2)^2}}\n\\lamhinh{Chạm phép làm trước!}{Chuẩn!}{Ngoặc trước.}\n\\nhac{ngoac}{Trong ngoặc trước!}\n\\nhac{mu}{Lũy thừa trước!}';
  assert.deepEqual(bank(fig).errors, []);
  const sc = screen(fig);
  assert.equal(sc.type, 'mau');
  assert.deepEqual(sc.fig.mau, { name: 'tinh-buoc', params: { bt: '12+3*(8-2)^2' } });
  assert.deepEqual(sc.mau.nhac, { ngoac: 'Trong ngoặc trước!', mu: 'Lũy thừa trước!' });
  assert.match(msgs(fig + '\n\\nhac{+}{x}'), /nhận lí do ngoac, mu, nhan, trai/);
  assert.match(msgs('\\hinhrieng{\\hinhmau{tinh-buoc}{bt=2+(3}}\n\\lamhinh{x}{y}{z}'), /Hình tinh-buoc: Ngoặc \( chưa đóng/);
  assert.match(msgs('\\hinhrieng{\\hinhmau{tinh-buoc}{}}\n\\lamhinh{x}{y}{z}'), /cần bt=/);
  assert.match(msgs('\\hinhrieng{\\hinhmau{tinh-buoc}{bt=1+2; tu=3}}\n\\lamhinh{x}{y}{z}'), /không có tham số tu/);
});

test('tinh-buoc: chạm chỉ để chọn, Kiểm tra mới chấm', async () => {
  const { tinhBuoc, tinhBuocPick, tinhBuocCan, tinhBuocCheck, tinhBuocFinish } = await import('../client/tinhbuoc.js');
  const p = { bt: '12+3*(8-2)^2' }, st = {};
  assert.equal(tinhBuocCan(p, st), false);
  tinhBuocPick(p, st, 0); // chọn dấu +
  assert.equal(tinhBuocCan(p, st), true);
  tinhBuocPick(p, st, 2); // đổi ý: chọn dấu − trong ngoặc
  assert.deepEqual(st.th.steps, []); // chưa chấm
  assert.equal(tinhBuocCheck(p, st), '');
  assert.deepEqual(st.th.steps, [2]);
  assert.equal(tinhBuocCan(p, st), false); // chấm xong thì bỏ chọn
  tinhBuocPick(p, st, 0);
  assert.equal(tinhBuocCheck(p, st), 'sai:mu'); // 12 + 3·6²: lũy thừa trước
  assert.equal(st.th.wrongs, 1);
  for (const k of [2, 1, 0]) { tinhBuocPick(p, st, k); assert.equal(tinhBuocCheck(p, st), ''); }
  assert.equal(st.correct, true);
  const svg = tinhBuoc(p, st);
  assert.equal((svg.match(/>=</g) || []).length, 4); // 4 dòng "= …" dưới đề
  assert.match(svg, />120</);
  const live = tinhBuoc(p, {}, { live: true });
  assert.equal((live.match(/class="th-tok tb-tok live/g) || []).length, 4); // 3 dấu phép tính + 1 số mũ chạm được
  const s2 = {};
  tinhBuocFinish(p, s2);
  assert.equal(s2.correct, true);
  assert.equal(s2.th.steps.length, 4);
});

test('luy-thua: đọc tham số, tự tạo ô số mũ, báo lỗi', () => {
  const sc = screen('\\hinhrieng{\\hinhmau{luy-thua}{co=2; mu=5}}\n\\lamhinh{Chạm để bung!}{5 thừa số.}{Chạm vào.}');
  assert.deepEqual(sc.fig.mau.params, { co: '2', mu: [5], thao: 'bung' });
  const nhan = screen('\\hinhrieng{\\hinhmau{luy-thua}{co=a; mu=3,2; thao=nhan}}\n\\lamhinh{Gộp!}{Cộng số mũ!}{Đếm.}\n\\nhac{6}{Đừng nhân số mũ!}');
  assert.deepEqual(nhan.fig.mau.params, { co: 'a', mu: [3, 2], thao: 'nhan', dap: '5', chon: ['1', '5', '6'] });
  assert.deepEqual(nhan.mau.nhac, { 6: 'Đừng nhân số mũ!' });
  const chia = screen('\\hinhrieng{\\hinhmau{luy-thua}{co=\\frac{1}{2}; mu=6,2; thao=chia}}\n\\lamhinh{x}{y}{z}');
  assert.deepEqual(chia.fig.mau.params.chon, ['3', '4', '8']);
  assert.equal(chia.fig.mau.params.dap, '4');
  assert.equal(screen('\\hinhrieng{\\hinhmau{luy-thua}{co=-3; mu=4; thao=gop; chon=4,8}}\n\\lamhinh{x}{y}{z}').fig.mau.params.dap, '4');
  const m = src => msgs('\\hinhrieng{\\hinhmau{luy-thua}{' + src + '}}\n\\lamhinh{x}{y}{z}');
  assert.match(m('co=ab; mu=2'), /cần co= cơ số/);
  assert.match(m('co=2'), /cần mu=/);
  assert.match(m('co=2; mu=3,2'), /thao=bung, gop/);
  assert.match(m('co=2; mu=3; thao=nhan'), /cần hai số mũ/);
  assert.match(m('co=2; mu=2,5; thao=chia'), /không nhỏ hơn/);
  assert.match(m('co=0; mu=5,2; thao=chia'), /khác 0/);
  assert.match(m('co=2; mu=8,6; thao=nhan'), /tối đa 12/);
  assert.match(m('co=2; mu=4; thao=gop; chon=3,5'), /phải có số mũ đúng 4/);
  assert.match(msgs('\\hinhrieng{\\hinhmau{luy-thua}{co=2; mu=3,2; thao=nhan}}\n\\lamhinh{x}{y}{z}\n\\nhac{9}{?}'), /nhận số mũ để chọn 1, 5, 6/);
  assert.match(msgs('\\hinhrieng{\\hinhmau{luy-thua}{co=2; mu=3}}\n\\lamhinh{x}{y}{z}\n\\nhac{3}{?}'), /thao=bung không có chạm sai/);
});

test('luy-thua: bung bằng một chạm; chọn số mũ rồi Kiểm tra', async () => {
  const { luyThua, luyThuaPick, luyThuaCan, luyThuaCheck, luyThuaFinish } = await import('../client/luythua.js');
  const b = { co: '2', mu: [5], thao: 'bung' }, s1 = {};
  assert.match(luyThua(b, s1, { live: true }), /chạm để bung/);
  luyThuaPick(b, s1, 0);
  assert.equal(s1.correct, true);
  assert.match(luyThua(b, s1), /5 thừa số/);
  assert.equal((luyThua(b, s1).match(/>2</g) || []).length, 6); // cơ số 2 và 5 thừa số 2
  const p = { co: 'a', mu: [3, 2], thao: 'nhan', dap: '5', chon: ['1', '5', '6'] }, st = {};
  luyThuaPick(p, st, 0); // bung a³: chỉ xem, không chấm
  assert.equal(st.correct, undefined);
  assert.equal(luyThuaCan(p, st), false);
  luyThuaPick(p, st, 12); // chọn ô "6"
  assert.equal(luyThuaCan(p, st), true);
  assert.equal(st.correct, undefined); // chưa chấm
  assert.equal(luyThuaCheck(p, st), 'sai:6');
  assert.equal(luyThuaCan(p, st), false);
  luyThuaPick(p, st, 11);
  assert.equal(luyThuaCheck(p, st), '');
  assert.equal(st.correct, true);
  assert.match(luyThua(p, st), /lt-tok ok/);
  const s3 = {};
  luyThuaFinish({ ...p, thao: 'chia', mu: [5, 2], dap: '3', chon: ['3', '7', '10'] }, s3);
  assert.equal(s3.correct, true);
  assert.equal(s3.th.sel, 0);
});

test('dang-thuc: hạng tử có số mũ, giữ cách viết cũ', async () => {
  const { dangThuc, termPieces, termSpeak } = await import('../client/hinhmau.js');
  assert.deepEqual(termPieces('3x^2y').map(q => q.t + (q.sup ? '^' : '')), ['3', 'x', '2^', 'y']);
  assert.deepEqual(termPieces('x^{10}').map(q => q.t + (q.sup ? '^' : '')), ['x', '1^', '0^']);
  assert.deepEqual(termPieces('x^10').map(q => q.t + (q.sup ? '^' : '')), ['x', '1^', '0^']);
  assert.equal(termSpeak('-x^3'), '-x mũ 3');
  const svg = dangThuc({ dong1: [['3x^2y', '+x^{10}'], ['-x^3']] });
  assert.match(svg, /<tspan font-style="italic">x<\/tspan><tspan dy="-11" font-size="18">2<\/tspan><tspan dy="11" font-style="italic">y<\/tspan>/);
  assert.doesNotMatch(svg, /\^/);
  const old = dangThuc({ dong1: [['x', '+3'], ['7']], dong2: [['x'], ['2/3']] });
  assert.match(old, /<tspan font-style="italic">x<\/tspan>/);
  assert.match(old, />2<\/text><line/); // phân số vẫn vẽ tử / gạch / mẫu
  const P = bank('\\hinhrieng{\\hinhmau{dang-thuc}{dong1=3x^2y + x^{10} = -x^3}}\n\\dinhnghia{Số mũ}{Thử}');
  assert.deepEqual(P.errors, []);
  assert.deepEqual(P.trams[0].chat.parts[0].screens[0].fig.mau.params.dong1, [['3x^2y', '+x^{10}'], ['-x^3']]);
});
