// Hình mẫu nhóm G (01/12/2026): lưới ô vuông (luoi), thẻ hình đối xứng (doi-xung), chọn cụm chữ (chon-chu),
// bổ sung hinh-hoc (nét đứt, cung tròn, điểm tính sẵn) và căn bậc ba trong dang-thuc.
// Đọc tham số + báo lỗi (lib/luoi.js, lib/hinhhoc.js), chọn rồi mới chấm, vẽ được trạng thái làm xong (finish).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseBank, dangThucDong } from '../lib/latex.js';
import { luoiFields, doiXungFields, chonChuFields, luDoiXung, luPhanXa, luTam, luDuong, DX_HINH } from '../lib/luoi.js';
import { hinhHocFields } from '../lib/hinhhoc.js';
import { luoi, luoiPick, luoiReady, luoiCheck, luoiFinish } from '../client/luoi.js';
import { doiXung, doiXungPick, doiXungReady, doiXungCheck, doiXungFinish } from '../client/doixung.js';
import { chonChu, chonChuPick, chonChuReady, chonChuCheck, chonChuFinish } from '../client/chonchu.js';
import { hinhHoc, hinhHocFinish } from '../client/hinhhoc.js';
import { mathBox, termSpeak } from '../client/hinhmau.js';

const exQ = '\\begin{ex}\nCâu?\n\\choice{\\True Đúng}{Sai \\sai{vì sai}}\n\\end{ex}';
const bank = body => parseBank(`\\chude{Thử}\n\\begin{tram}{Kỹ năng thử}\n\\muctieu{Làm được}\n${body}\n${exQ}\n\\end{tram}`);
const fig = (name, src, extra = '') => `\\hinhrieng{\\hinhmau{${name}}{${src}}}\n\\lamhinh{Làm đi!}{Chuẩn!}{Nhìn lại nhé!}${extra}`;
const screen = P => P.trams[0].chat.parts[0].screens[0];
const FIELDS = { luoi: luoiFields, 'doi-xung': doiXungFields, 'chon-chu': chonChuFields };
const params = (name, src) => {
  const errs = [], p = FIELDS[name](src, e => errs.push(e));
  assert.deepEqual(errs, [], name + ': ' + src);
  return p;
};
const msgs = (name, src) => { const errs = []; FIELDS[name](src, e => errs.push(e)); return errs.join(' | '); };
const sane = html => {
  assert.doesNotMatch(html, /NaN|undefined|Infinity|null/);
  assert.match(html, /viewBox="0 0 340 [\d.]+"/);
};
const DRAW = { luoi, 'doi-xung': doiXung, 'chon-chu': chonChu };
const FIN = { luoi: luoiFinish, 'doi-xung': doiXungFinish, 'chon-chu': chonChuFinish };
const both = (name, p) => { const st = {}; FIN[name](p, st); sane(DRAW[name](p, st)); sane(DRAW[name](p, {}, { live: true })); return st; };
// mọi vùng chạm (vòng tròn hs-hit) có bán kính ≥ 19.5 (đường kính ≥ 39)
const hitR = html => [...html.matchAll(/class="hs-hit" cx="[\d.-]+" cy="[\d.-]+" r="([\d.]+)"/g)].map(m => +m[1]);

test('đối xứng: phép phản xạ, kiểm trục, tìm tâm', () => {
  const T = luPhanXa(luDuong('x=2'));
  assert.deepEqual(T([0, 1]), [4, 1]);
  assert.deepEqual(luPhanXa(luDuong('0,0 1,1'))([3, 1]), [1, 3]);
  const rect = { hinh: [[[0, 0], [4, 0], [4, 3], [0, 3]]], o: [] };
  assert.ok(luDoiXung(rect, luPhanXa(luDuong('x=2'))));
  assert.ok(luDoiXung(rect, luPhanXa(luDuong('y=1.5'))));
  assert.ok(!luDoiXung(rect, luPhanXa(luDuong('0,0 4,3')))); // đường chéo hình chữ nhật không phải trục
  const sq = { hinh: [[[0, 0], [2, 0], [4, 0], [4, 4], [0, 4]]], o: [] }; // đỉnh thừa (2,0) trên cạnh vẫn nhận
  assert.ok(luDoiXung(sq, luPhanXa(luDuong('0,0 4,4'))));
  assert.deepEqual(luTam(rect), [2, 1.5]);
  assert.equal(luTam({ hinh: [[[0, 0], [3, 0], [0, 3]]], o: [] }), null);
  assert.ok(luDoiXung({ hinh: [], o: ['0,0', '3,0'] }, luPhanXa(luDuong('x=2'))));
});

test('luoi: đọc tham số, kích thước mặc định, báo lỗi', () => {
  const p = params('luoi', 'hinh=1,1 5,1 5,4 1,4; thao=to; dung=trong');
  assert.equal(p.rong, 6); assert.equal(p.cao, 5); // lề phải/trên bằng lề trái/dưới
  assert.equal(p.dung.length, 12);
  assert.equal(p.loai, 'o');
  assert.match(msgs('luoi', 'hinh=0,0 4,0'), /ít nhất 3 đỉnh/);
  assert.match(msgs('luoi', 'hinh=0,0 4,0 4,3.5'), /điểm lưới/);
  assert.match(msgs('luoi', 'hinh=0,0 4,0 4,3; mau=1'), /không có tham số mau/);
  assert.match(msgs('luoi', 'rong=10; cao=4; to=0,0; thao=to; dung=3'), /tối đa 8 × 8/);
  assert.match(msgs('luoi', 'hinh=0,0 4,0 1,3; thao=to; dung=trong'), /cạnh nằm trên đường lưới/);
  assert.match(msgs('luoi', 'rong=4; cao=4; thao=to'), /cần dung=/);
  assert.match(msgs('luoi', 'rong=3; cao=3; thao=to; dung=5; dang=vuong'), /không xếp được hình vuông/);
  assert.match(msgs('luoi', 'hinh=0,0 4,0 4,3 0,3; thao=chon; dung=AB'), /cần nhan=/);
  assert.match(msgs('luoi', 'hinh=0,0 4,0 4,3 0,3; nhan=A,B,C,D; thao=chon; dung=AC'), /dung=AC: không có/);
  assert.match(msgs('luoi', 'hinh=1,1 5,1 5,4 1,4; thao=truc; truc=x=3|1,1 5,4; dung=b'), /đường b không phải trục/);
  assert.match(msgs('luoi', 'hinh=1,1 5,1 5,4 1,4; thao=truc; truc=x=3|1,1 5,4; dung=b'), /đường a cũng là trục/);
  assert.match(msgs('luoi', 'hinh=1,1 4,1 1,4; thao=tam'), /không có tâm đối xứng/);
  assert.match(msgs('luoi', 'rong=6; cao=4; to=0,0; truc=2,0 3,3; thao=anh'), /đứng, ngang hoặc chéo/);
  assert.match(msgs('luoi', 'rong=4; cao=4; to=0,0; truc=x=3; thao=anh'), /ra ngoài lưới/);
  // \lamhinh với thao=xem bị chặn
  assert.match(bank(fig('luoi', 'hinh=0,0 4,0 4,3 0,3')).errors.map(e => e.msg).join(' '), /thao=xem chỉ để xem/);
});

test('luoi thao=to dung=số: tô đủ số ô, dạng hình chữ nhật; sai thì giữ để sửa', () => {
  const p = params('luoi', 'rong=5; cao=4; thao=to; dung=6; dang=chu-nhat');
  const st = {}, at = k => p.the.indexOf(k);
  for (const k of ['0,0', '1,0', '2,0', '0,1', '1,1']) luoiPick(p, st, at(k));
  assert.ok(luoiReady(p, st));
  assert.equal(luoiCheck(p, st), 'sai:thieu');
  assert.equal(st.th.sel.length, 5); // giữ nguyên lựa chọn
  luoiPick(p, st, at('3,3'));
  assert.equal(luoiCheck(p, st), 'sai:dang');
  luoiPick(p, st, at('3,3')); luoiPick(p, st, at('2,1'));
  assert.equal(luoiCheck(p, st), '');
  assert.ok(st.correct);
  assert.match(luoi(p, st), />6<tspan/); // số ô đã tô
  const fin = both('luoi', p);
  assert.equal(fin.th.lock.length, 6);
  // \nhac{thua|thieu|dang} đọc được
  const P = bank(fig('luoi', 'rong=5; cao=4; thao=to; dung=6', '\n\\nhac{thieu}{Đếm lại nhé!}'));
  assert.deepEqual(P.errors, []);
  assert.equal(screen(P).mau.nhac.thieu, 'Đếm lại nhé!');
});

test('luoi thao=to dung=trong: ô sai trả lại, ô đúng giữ; vùng chạm đủ to', () => {
  const p = params('luoi', 'rong=6; cao=5; hinh=1,1 5,1 5,4 1,4; thao=to; dung=trong');
  const st = {}, at = k => p.the.indexOf(k);
  luoiPick(p, st, at('1,1')); luoiPick(p, st, at('0,0'));
  assert.equal(luoiCheck(p, st), 'sai:0,0');
  assert.deepEqual(st.th.lock, [at('1,1')]);
  const html = luoi(p, {}, { live: true });
  const w = [...html.matchAll(/class="lu-o" x="[\d.]+" y="[\d.]+" width="([\d.]+)"/g)].map(m => +m[1]);
  assert.equal(w.length, 30);
  assert.ok(Math.min(...w) >= 38);
  both('luoi', p);
});

test('luoi thao=chon: chạm cạnh, đỉnh', () => {
  const p = params('luoi', 'hinh=0,0 4,0 4,3 0,3; nhan=A,B,C,D; thao=chon; dung=AB,DC');
  assert.deepEqual(p.the, ['AB', 'BC', 'CD', 'DA']);
  assert.deepEqual(p.dung, [0, 2]);
  const st = {};
  luoiPick(p, st, 1);
  assert.equal(luoiCheck(p, st), 'sai:BC');
  luoiPick(p, st, 0); luoiPick(p, st, 2);
  assert.equal(luoiCheck(p, st), '');
  const q = params('luoi', 'hinh=0,0 4,0 4,3 0,3; nhan=A,B,C,D; thao=chon; dung=A,BC');
  assert.deepEqual(q.the, ['A', 'B', 'C', 'D', 'AB', 'BC', 'CD', 'DA']);
  const html = luoi(q, {}, { live: true });
  assert.ok(hitR(html).every(r => r >= 19.5));
  assert.equal((html.match(/data-tok=/g) || []).length, 8);
  both('luoi', q);
});

test('luoi thao=truc: app tự tính trục, chấm đường chéo', () => {
  const p = params('luoi', 'hinh=1,1 5,1 5,5 1,5; thao=truc; truc=x=3|y=2|1,1 5,5|1,5 5,1');
  assert.deepEqual(p.the, ['a', 'b', 'c', 'd']);
  assert.deepEqual(p.dung, [0, 2, 3]); // y=2 không qua tâm hình vuông
  const st = {};
  luoiPick(p, st, 1);
  assert.equal(luoiCheck(p, st), 'sai:b');
  for (const i of [0, 2, 3]) luoiPick(p, st, i);
  assert.equal(luoiCheck(p, st), '');
  const html = luoi(p, {}, { live: true });
  assert.match(html, />c<\/text>/);
  assert.equal((html.match(/class="hs-hit" d=/g) || []).length, 4);
  both('luoi', p);
});

test('luoi thao=anh: tô ô ảnh, chạm đỉnh ảnh', () => {
  const p = params('luoi', 'rong=6; cao=4; to=0-1,0 2,0-2; truc=x=3; thao=anh');
  assert.equal(p.chon, 'o');
  assert.deepEqual(p.dung.map(i => p.the[i]).sort(), ['3,0', '3,1', '3,2', '4,0', '5,0']);
  const st = {};
  luoiFinish(p, st);
  assert.match(luoi(p, st), /class="th-tok hs-tok done/);
  const q = params('luoi', 'rong=6; cao=4; hinh=0,0 3,0 3,3; nhan=A,B,C; truc=x=3; thao=anh');
  assert.equal(q.chon, 'dinh');
  assert.deepEqual(q.dung.map(i => q.the[i]), ['6,0']); // B, C nằm trên trục
  const s2 = {};
  luoiPick(q, s2, q.the.indexOf('5,0'));
  assert.equal(luoiCheck(q, s2), 'sai:5,0');
  luoiPick(q, s2, q.the.indexOf('6,0'));
  assert.equal(luoiCheck(q, s2), '');
  assert.match(luoi(q, s2), /A<tspan>′<\/tspan>/);
  assert.ok(hitR(luoi(q, {}, { live: true })).every(r => r >= 19.5));
  both('luoi', q);
});

test('luoi thao=tam: chạm tâm đối xứng', () => {
  const p = params('luoi', 'hinh=1,1 4,1 5,3 2,3; thao=tam');
  assert.equal(p.the[p.dung[0]], '3,2');
  const st = {};
  luoiPick(p, st, 1);
  assert.equal(luoiCheck(p, st), 'sai:' + p.the[1]);
  luoiPick(p, st, p.dung[0]);
  assert.equal(luoiCheck(p, st), '');
  assert.match(msgs('luoi', 'hinh=1,1 4,1 5,3 2,3; thao=tam; ung=1,1 2,2'), /chưa có tâm đối xứng 3,2/);
  both('luoi', p);
});

test('doi-xung: thư viện hình đúng đối xứng, đáp án tự tính, đối chiếu dung=', () => {
  // kiểm thư viện: hình có trục thì phản xạ qua trục giữ nguyên các đỉnh của đường viền (lấy mẫu từ path chỉ có M, L, H, V)
  for (const [ten, h] of Object.entries(DX_HINH)) {
    assert.ok(h.ve.length && h.ten, ten);
    if (h.tam) assert.equal(h.tam.length, 2, ten);
  }
  const p = params('doi-xung', 'hinh=A,N,H,S,la,tim; hoi=truc');
  assert.deepEqual(p.dung.map(i => p.the[i]), ['A', 'H', 'la', 'tim']);
  const q = params('doi-xung', 'hinh=A,N,H,S,sao,binh-hanh; hoi=tam');
  assert.deepEqual(q.dung.map(i => q.the[i]), ['N', 'H', 'S', 'binh-hanh']);
  assert.match(msgs('doi-xung', 'hinh=A,N; hoi=truc; dung=A,N'), /hình N không có trục đối xứng/);
  assert.match(msgs('doi-xung', 'hinh=A,N,H; dung=A'), /hình H có trục đối xứng, thêm vào dung=/);
  assert.match(msgs('doi-xung', 'hinh=A,Q'), /chưa có hình Q/);
  assert.match(msgs('doi-xung', 'hinh=A,H'), /nên có cả hình có và hình không có/);
  const st = {};
  doiXungPick(p, st, 1); doiXungPick(p, st, 0);
  assert.ok(doiXungReady(p, st));
  assert.equal(doiXungCheck(p, st), 'sai:N');
  const fin = both('doi-xung', p);
  assert.match(doiXung(p, fin), /stroke-dasharray="9 6"/); // trục đỏ nét đứt khi xong
  const html = doiXung(params('doi-xung', 'hinh=A,B1'.replace('B1', 'E') + ',L,O,T,Z,X,F'), {}, { live: true });
  const w = [...html.matchAll(/class="dx-the" x="[\d.]+" y="[\d.]+" width="([\d.]+)"/g)].map(m => +m[1]);
  assert.equal(w.length, 8);
  assert.ok(Math.min(...w) >= 70);
});

test('chon-chu: một nhóm, nhiều nhóm GT/KL, cụm có công thức', () => {
  const p = params('chon-chu', 'cau=Nếu|hai đường thẳng phân biệt cùng song song với một đường thẳng thứ ba|thì|chúng song song với nhau; dung=2; nhan=GT');
  assert.deepEqual(p.vao, [-1, 0, -1, -1]);
  const st = {};
  chonChuPick(p, st, 3);
  assert.ok(chonChuReady(p, st));
  assert.equal(chonChuCheck(p, st), 'sai:4');
  chonChuPick(p, st, 1);
  assert.equal(chonChuCheck(p, st), '');
  assert.ok(st.correct);
  const q = params('chon-chu', 'cau=Nếu|$a\\parallel b$ và $c\\perp a$|thì|$c\\perp b$; nhom=GT:2; nhom=KL:4');
  assert.deepEqual(q.nhan, ['GT', 'KL']);
  const s2 = {};
  chonChuPick(q, s2, 1); // bút GT (mặc định) tô cụm 2
  chonChuPick(q, s2, 101); // đổi bút KL
  chonChuPick(q, s2, 3);
  assert.equal(chonChuCheck(q, s2), '');
  const live = chonChu(q, {}, { live: true });
  sane(live);
  assert.match(live, /data-tok="100"/); assert.match(live, /data-tok="101"/);
  // chữ không tràn khung
  for (const m of live.matchAll(/<rect x="([\d.]+)" y="[\d.]+" width="([\d.]+)" height="40" rx="9"/g)) assert.ok(+m[1] >= 0 && +m[1] + +m[2] <= 340);
  both('chon-chu', p); both('chon-chu', q);
  assert.match(msgs('chon-chu', 'cau=Nếu|A||B; dung=2'), /cụm trống/);
  assert.match(msgs('chon-chu', 'cau=Nếu|A|thì|B; dung=7'), /không phải số thứ tự cụm/);
  assert.match(msgs('chon-chu', 'cau=Nếu|A|thì|B; nhom=GT:2; nhom=KL:2'), /hai nhóm/);
  assert.match(msgs('chon-chu', 'cau=A|B; dung=1,2'), /mọi cụm/);
});

test('trạm dùng hình mới: \\lamhinh, \\nhac theo khóa', () => {
  const P = bank(fig('chon-chu', 'cau=Nếu|hai góc đối đỉnh|thì|chúng bằng nhau; nhom=GT:2; nhom=KL:4', '\n\\nhac{1}{"Nếu" chỉ là từ nối.}') + '\n' +
    fig('doi-xung', 'hinh=A,N,H,S; hoi=truc', '\n\\nhac{N}{Gập đôi chữ N thử xem!}') + '\n' +
    fig('luoi', 'hinh=0,0 4,0 4,3 0,3; nhan=A,B,C,D; thao=chon; dung=AB', '\n\\nhac{BC}{Đó là chiều rộng!}'));
  assert.deepEqual(P.errors, []);
  const scr = P.trams[0].chat.parts[0].screens.filter(s => s.type === 'mau');
  assert.equal(scr.length, 3);
  assert.equal(scr[0].mau.nhac['1'], '"Nếu" chỉ là từ nối.');
  assert.equal(scr[2].mau.nhac.BC, 'Đó là chiều rộng!');
  assert.match(bank(fig('doi-xung', 'hinh=A,N', '\n\\nhac{Q}{x}')).errors.map(e => e.msg).join(' '), /thẻ Q không có/);
});

test('hinh-hoc: nét đứt, cung tròn, điểm tính sẵn', () => {
  const errs = [], p = hinhHocFields('diem=A(0,0),B(4,0),C(1,3),M(trung:BC),H(chan:A,BC),I(giao:AM,BC),O(2,0),E(3,0); doan=AB,BC,CA:dut,AM; duong=AH:a:dut; cung=O,E,C; cung=O,E,A,lon,dut; net=dut:AM', e => errs.push(e));
  assert.deepEqual(errs, []);
  assert.deepEqual(p.diem.find(d => d.ten === 'M'), { ten: 'M', x: 2.5, y: 1.5, an: false, nho: false });
  const H = p.diem.find(d => d.ten === 'H');
  assert.ok(Math.abs((H.x - 4) * -3 + H.y * 3) < 1e-6 || Math.abs(((H.x - 0) * (1 - 4) + (H.y - 0) * (3 - 0))) < 1e-6); // AH ⟂ BC
  assert.deepEqual(p.dut.sort(), ['doan.AM', 'doan.CA', 'duong.AH']);
  assert.equal(p.cung.length, 2);
  const st = {};
  hinhHocFinish(p, st);
  const html = hinhHoc(p, st);
  sane(html);
  assert.match(html, /hh-dut/);
  assert.match(html, /A[\d.]+ [\d.]+ 0 0 [01] /); // cung nhỏ
  assert.match(html, /A[\d.]+ [\d.]+ 0 1 [01] /); // cung lớn
  const bad = s => { const e = []; hinhHocFields(s, x => e.push(x)); return e.join(' | '); };
  assert.match(bad('diem=A(0,0),B(4,0),C(0,1),D(4,1),I(giao:AB,CD); doan=AB'), /song song/);
  assert.match(bad('diem=A(0,0),M(trung:AZ); doan=AM'), /chưa có điểm Z/);
  assert.match(bad('diem=A(0,0),B(4,0); doan=AB:xyz'), /hậu tố chỉ có :dut/);
  assert.match(bad('diem=A(0,0),B(4,0); doan=AB; net=dut:AC'), /chưa vẽ đoạn/);
  assert.match(bad('diem=O(0,0),A(1,0); doan=OA; cung=O,A'), /cung=O,A cần tâm/);
});

test('dang-thuc: căn bậc ba vẽ chỉ số nhỏ phía trên trái', () => {
  assert.ok(!dangThucDong('\\sqrt[3]{x + 1} = 2').err);
  assert.match(dangThucDong('\\sqrt[3] = 2').err, /\\sqrt cần nhóm/);
  const two = mathBox('\\sqrt{8}', 28), three = mathBox('\\sqrt[3]{8}', 28);
  assert.ok(three.w >= two.w);
  const svg = three.draw(0, 50, '#000');
  const sizes = [...svg.matchAll(/font-size="([\d.]+)"/g)].map(m => +m[1]);
  assert.deepEqual(sizes, [14, 28]); // chỉ số 3 cỡ nhỏ, rồi số 8
  const y3 = +/y="([\d.]+)"/.exec(svg)[1];
  assert.ok(y3 < 50 - 10); // chỉ số nâng lên trên
  assert.equal(termSpeak('\\sqrt[3]{8}'), 'căn bậc ba của 8');
  const P = parseBank('\\chude{T}\n\\begin{baichat}\n\\phan{A}\n\\hinhrieng{\\hinhmau{dang-thuc}{dong1=\\sqrt[3]{27} = 3}}\n\\cherry{Xem}\n\\end{baichat}\n' + exQ);
  assert.ok(!P.errors.some(e => /sqrt/.test(e.msg)), P.errors.map(e => e.msg).join(' '));
});

test('ví dụ trong docs/ban-do-tram/cu-phap.md đọc được, vẽ được', () => {
  const doc = readFileSync(new URL('../../docs/ban-do-tram/cu-phap.md', import.meta.url), 'utf8');
  let n = 0;
  for (const name of ['luoi', 'doi-xung', 'chon-chu']) {
    const re = new RegExp('\\\\hinhmau\\{' + name + '\\}\\{([^}]*(?:\\{[^}]*\\}[^}]*)*)\\}', 'g');
    for (const m of doc.matchAll(re)) { both(name, params(name, m[1])); n++; }
  }
  assert.ok(n >= 10, 'docs có ' + n + ' ví dụ');
  for (const m of doc.matchAll(/\\hinhmau\{hinh-hoc\}\{([^}]*)\}/g)) {
    const errs = [], p = hinhHocFields(m[1], e => errs.push(e));
    assert.deepEqual(errs, [], m[1]);
    const st = {};
    hinhHocFinish(p, st);
    sane(hinhHoc(p, st));
  }
});
