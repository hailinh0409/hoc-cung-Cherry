// Hình mẫu biểu đồ thống kê (01/12/2026): tranh, cot, cot-kep, doan-thang, quat.
// Đọc tham số + báo lỗi (lib/bieudo.js qua lib/latex.js), chọn rồi mới chấm, hoàn thiện cột (thao=ve), trạng thái làm xong.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseBank } from '../lib/latex.js';
import { bieuDoFields, bdBuocDep } from '../lib/bieudo.js';
import { bieuDo, bieuDoPick, bieuDoReady, bieuDoCheck, bieuDoFinish, bieuDoAt, bieuDoKey, bdTranhGeo } from '../client/bieudo.js';

const exQ = '\\begin{ex}\nCâu?\n\\choice{\\True Đúng}{Sai \\sai{vì sai}}\n\\end{ex}';
const bank = body => parseBank(`\\chude{Thử}\n\\begin{tram}{Kỹ năng thử}\n\\muctieu{Làm được}\n${body}\n${exQ}\n\\end{tram}`);
const fig = (src, extra = '') => `\\hinhrieng{\\hinhmau{bieu-do}{${src}}}\n\\lamhinh{Làm đi!}{Chuẩn!}{Nhìn lại nhé!}${extra}`;
const screen = P => P.trams[0].chat.parts[0].screens[0];
const params = src => {
  const errs = [], p = bieuDoFields(src, e => errs.push(e));
  assert.deepEqual(errs, [], src);
  return p;
};
const msgs = src => { const errs = []; bieuDoFields(src, e => errs.push(e)); return errs.join(' | '); };
const sane = html => {
  assert.doesNotMatch(html, /NaN|undefined|Infinity|null/);
  assert.match(html, /viewBox="0 0 340 [\d.]+"/);
};
const COT = 'loai=cot; ten=Số học sinh thích môn; truc=Môn; nhan=Toán,Văn,Anh,KHTN; so=12,8,10,6';
// Tọa độ chạm (thao=ve): giữa ô của cột trống, ở độ cao của giá trị v. Đọc từ hình đã vẽ: vạch chia số v và nền cột trống.
function tapAt(p, html, k, v) {
  const rects = [...html.matchAll(/<rect class="bd-trong[^"]*" x="([\d.]+)" y="[\d.]+" width="([\d.]+)"/g)].map(m => +m[1] + +m[2] / 2);
  const ticks = Object.fromEntries([...html.matchAll(/<text class="hs-so" x="[\d.]+" y="([\d.]+)" font-size="12" text-anchor="end">([^<]+)<\/text>/g)].map(m => [m[2], +m[1] - 4.2]));
  const vals = Object.keys(ticks).map(s => +s.replace(',', '.')).sort((a, b) => a - b);
  const y = t => ticks[String(t).replace('.', ',')];
  const lo = vals.filter(t => t <= v).pop(), hi = vals.find(t => t >= v);
  const yy = lo === hi ? y(lo) : y(lo) + (y(hi) - y(lo)) * (v - lo) / (hi - lo);
  return [rects[k], yy];
}

test('bước chia đẹp: 1, 2, 5 × 10^k; số nguyên thì bước ≥ 1', () => {
  assert.equal(bdBuocDep(12), 2);
  assert.equal(bdBuocDep(50), 10);
  assert.equal(bdBuocDep(165), 50);
  assert.equal(bdBuocDep(3), 1);
  assert.equal(bdBuocDep(3, false), 0.5);
  const p = params(COT);
  assert.equal(p.buoc, 2);
  assert.equal(p.dinh, 12);
  assert.equal(params('loai=cot; nhan=A,B; so=35,42').dinh, 50);
});

test('đọc tham số, báo lỗi tiếng Việt', () => {
  assert.match(msgs('loai=cot; nhan=A,B,C; so=1,2'), /có 2 giá trị nhưng 3 nhãn/);
  assert.match(msgs('loai=quat; nhan=A,B,C; so=25,45,20; donvi=%'), /tổng phần trăm là 90, cần đúng 100/);
  assert.match(msgs('loai=quat; nhan=A,B; so=0,10'), /phần A bằng 0/);
  assert.match(msgs('loai=bang; nhan=A,B; so=1,2'), /cần loai= tranh, cot, cot-kep, doan-thang, quat/);
  assert.match(msgs('loai=cot; nhan=A,B; so=1,x'), /so=x không phải số/);
  assert.match(msgs('loai=cot; nhan=A,B; so=1,-2'), /phải ≥ 0/);
  assert.match(msgs('loai=cot; nhan=A,A; so=1,2'), /nhãn A viết hai lần/);
  assert.match(msgs('loai=cot-kep; nhan=A,B; so=1,2'), /cần so= đúng hai dãy/);
  assert.match(msgs('loai=cot-kep; nhan=A,B; so=1,2|3'), /dãy 2 có 1 giá trị nhưng 2 nhãn/);
  assert.match(msgs('loai=cot-kep; nhan=A,B; so=1,2|3,4'), /chuthich= tên hai dãy/);
  assert.match(msgs('loai=tranh; nhan=A,B; so=12,20; k=10'), /bội của 5/);
  assert.match(msgs('loai=tranh; nhan=A,B; so=100,20; k=10'), /tối đa 9/);
  assert.match(msgs('loai=tranh; nhan=A,B; so=1,2; bieutuong=meo'), /bieutuong= là tron, nguoi/);
  assert.match(msgs('loai=cot; nhan=A,B; so=1,2; k=2'), /loai=cot không dùng k=/);
  assert.match(msgs('loai=quat; nhan=A,B; so=50,50; donvi=%; thao=ve'), /quat không có thao=ve/);
  assert.match(msgs(COT + '; thao=chon'), /thao=chon cần dung=/);
  assert.match(msgs(COT + '; thao=chon; dung=Sử'), /dung=Sử: không có nhãn này/);
  assert.match(msgs(COT + '; thao=chon; dung=Toán,Văn,Anh,KHTN'), /không còn gì để chọn/);
  assert.match(msgs(COT + '; dung=Toán'), /thao=xem không dùng dung=/);
  assert.match(msgs(COT + '; thao=ve'), /thao=ve cần an=/);
  assert.match(msgs(COT + '; thao=ve; an=Toán,Văn,Anh,KHTN'), /để lại ít nhất một/);
  assert.match(msgs(COT + '; an=Văn'), /an= chỉ dùng với thao=ve/);
  assert.match(msgs('loai=cot; nhan=A,B,C,D,E,F,G,H; so=1,2,3,4,5,6,7,8; thao=chon; dung=A'), /tối đa 7 nhãn/);
  assert.match(msgs('loai=cot; nhan=A,B; so=1,2; mau=do'), /không có tham số mau/);
  assert.match(msgs('loai=cot; nhan=A,B; so=1000,980; thao=ve; an=B'), /cột chia quá mịn/);
  assert.match(msgs('loai=doan-thang; nhan=A,B; so=120,150; tu=130'), /lớn hơn giá trị nhỏ nhất/);
  assert.match(msgs('loai=cot; nhan=A,B; so=120,150; tu=100'), /loai=cot không dùng tu=/);
  assert.match(msgs('loai=cot-kep; nhan=A,B,C,D,E; so=1,2,3,4,5|1,2,3,4,5; chuthich=X,Y; thao=chon; dung=A/X'), /tối đa 4 nhóm/);
  // % trong LaTeX là chú thích: viết \%
  assert.equal(params('loai=quat; nhan=A,B; so=40,60; donvi=\\%').phantram, true);
});

test('cot thao=chon: chạm chỉ để chọn, Kiểm tra mới chấm; sai trả lại, đúng giữ', () => {
  const p = params(COT + '; thao=chon; dung=Toán');
  assert.deepEqual(p.the, ['Toán', 'Văn', 'Anh', 'KHTN']);
  const st = {};
  assert.equal(bieuDoReady(p, st), false);
  bieuDoPick(p, st, 2);
  assert.equal(bieuDoReady(p, st), true);
  const live = bieuDo(p, st, { live: true });
  sane(live);
  assert.equal([...live.matchAll(/data-tok="\d"/g)].length, 4);
  assert.match(live, /class="bd-sel"/);
  assert.equal(bieuDoCheck(p, st), 'sai:Anh');
  assert.equal(st.correct, undefined);
  bieuDoPick(p, st, 0);
  assert.equal(bieuDoCheck(p, st), '');
  assert.equal(st.correct, true);
  const done = bieuDo(p, st);
  sane(done);
  assert.match(done, /class="bd-ok"/);
  assert.doesNotMatch(done, /data-tok/);
  // vùng chạm rộng ≥ 40 (khung 340)
  const w = [...live.matchAll(/<rect class="hs-hit" x="[\d.]+" y="[\d.]+" width="([\d.]+)"/g)].map(m => +m[1]);
  assert.ok(Math.min(...w) >= 40, w.join(','));
});

test('\\lamhinh + \\nhac theo nhãn; thao=xem không có \\lamhinh', () => {
  const P = bank(fig(COT + '; thao=chon; dung=Toán', '\n\\nhac{Anh}{Thấp hơn Toán!}'));
  assert.deepEqual(P.errors, []);
  assert.equal(screen(P).mau.nhac.Anh, 'Thấp hơn Toán!');
  assert.match(bank(fig(COT)).errors.map(e => e.msg).join(' '), /bieu-do có thao=chon hoặc thao=ve/);
  assert.match(bank(fig(COT + '; thao=chon; dung=Toán', '\n\\nhac{Sử}{…}')).errors.map(e => e.msg).join(' '), /thẻ Sử không có/);
});

test('cot thao=ve: chạm đúng độ cao, phím mũi tên, Kiểm tra trả cột sai về trống', () => {
  const p = params(COT + '; trucso=Số HS; thao=ve; an=Văn,KHTN');
  assert.deepEqual(p.the, ['Văn', 'KHTN']);
  assert.deepEqual(p.dapNac, [4, 3]); // nấc 2: 8 = 4 nấc, 6 = 3 nấc
  const st = {}, html = bieuDo(p, st, { live: true });
  sane(html);
  assert.match(html, /class="hs-grid live bd-grid"/);
  assert.doesNotMatch(html, /hs-halo[^>]*>(8|6)</); // cột trống chưa lộ số
  assert.doesNotMatch(html, /aria-label="[^"]*Văn 8/);
  const [x0, y0] = tapAt(p, html, 0, 8), [x1, y1] = tapAt(p, html, 1, 4);
  assert.equal(bieuDoAt(p, x0, y0, st), 4);
  assert.equal(bieuDoAt(p, x1, y1, st), 1002);
  assert.equal(bieuDoAt(p, 2, 2, st), -1); // ngoài lưới
  assert.equal(bieuDoAt(p, tapAt(p, html, 0, 8)[0] - 70, y0, st), -1); // cột Toán đã có
  bieuDoPick(p, st, 4);
  assert.equal(bieuDoReady(p, st), false); // còn cột KHTN trống
  bieuDoPick(p, st, 1002);
  assert.equal(bieuDoReady(p, st), true);
  const set = bieuDo(p, st, { live: true });
  assert.match(set, /class="bd-dat"/);
  assert.match(set, /bd-sodat[^>]*>8</);
  assert.equal(bieuDoCheck(p, st), 'sai:KHTN');
  assert.deepEqual(st.th.lock, [0]);
  assert.equal(st.th.at[1], -1);
  // bàn phím: → sang cột KHTN, ↑ đặt 0 rồi tăng từng nấc
  assert.equal(bieuDoKey(p, st, 'ArrowRight'), -1);
  assert.equal(st.th.cur, 1);
  assert.equal(bieuDoKey(p, st, 'ArrowUp'), 1000);
  bieuDoPick(p, st, 1000);
  for (let k = 0; k < 3; k++) bieuDoPick(p, st, bieuDoKey(p, st, 'ArrowUp'));
  assert.equal(st.th.at[1], 3);
  assert.equal(bieuDoKey(p, st, 'x'), null);
  assert.equal(bieuDoCheck(p, st), '');
  assert.equal(st.correct, true);
  const st2 = {};
  bieuDoFinish(p, st2);
  const done = bieuDo(p, st2);
  sane(done);
  assert.equal([...done.matchAll(/class="bd-ok"/g)].length, 2);
  assert.match(done, />8</);
});

test('cot-kep: chú thích, dãy 2 có hoa văn; chọn cả nhóm hoặc từng cột; hoàn thiện một cột', () => {
  const base = 'loai=cot-kep; ten=Môn học yêu thích; nhan=Toán,Văn,Anh,KHTN; so=12,8,10,6|9,11,7,8; chuthich=Nam,Nữ; truc=Môn';
  const x = bieuDo(params(base), {});
  sane(x);
  assert.match(x, /<pattern id="bd\d+p1"/);
  assert.match(x, /fill="url\(#bd\d+p1\)"/);
  assert.match(x, />Nam</);
  assert.match(x, />Nữ</);
  const g = params(base + '; thao=chon; dung=Văn,KHTN');
  assert.deepEqual(g.the, ['Toán', 'Văn', 'Anh', 'KHTN']);
  const st = {};
  bieuDoPick(g, st, 1); bieuDoPick(g, st, 0); // tối đa 2 mục: chọn thêm thì bỏ mục sớm nhất
  bieuDoPick(g, st, 3);
  assert.deepEqual(st.th.sel, [0, 3]);
  assert.equal(bieuDoCheck(g, st), 'sai:Toán');
  const c = params('loai=cot-kep; nhan=Toán,Văn,Anh; so=12,8,10|9,11,7; chuthich=Nam,Nữ; thao=chon; dung=Văn/Nữ');
  assert.deepEqual(c.the, ['Toán/Nam', 'Toán/Nữ', 'Văn/Nam', 'Văn/Nữ', 'Anh/Nam', 'Anh/Nữ']);
  assert.deepEqual(c.dung, ['Văn/Nữ']);
  const live = bieuDo(c, {}, { live: true });
  sane(live);
  const w = [...live.matchAll(/<rect class="hs-hit" x="[\d.]+" y="[\d.]+" width="([\d.]+)"/g)].map(m => +m[1]);
  assert.equal(w.length, 6);
  assert.ok(Math.min(...w) >= 40, w.join(','));
  assert.match(msgs('loai=cot-kep; nhan=Toán,Văn; so=1,2|3,4; chuthich=Nam,Nữ; thao=chon; dung=Toán,Văn/Nữ'), /cùng một kiểu/);
  const v = params('loai=cot-kep; nhan=Toán,Văn,Anh; so=12,8,10|9,11,7; chuthich=Nam,Nữ; thao=ve; an=Anh/Nữ');
  assert.deepEqual(v.the, ['Anh/Nữ']);
  assert.deepEqual(params('loai=cot-kep; nhan=Toán,Văn,Anh; so=12,8,10|9,11,7; chuthich=Nam,Nữ; thao=ve; an=Anh').the, ['Anh/Nam', 'Anh/Nữ']);
  const sv = {}, html = bieuDo(v, sv, { live: true });
  sane(html);
  const [tx, ty] = tapAt(v, html, 0, 7);
  bieuDoPick(v, sv, bieuDoAt(v, tx, ty, sv));
  assert.equal(bieuDoCheck(v, sv), '');
});

test('doan-thang: điểm nối đoạn thẳng, trục bắt đầu từ tu= (có dấu gãy); hoàn thiện điểm', () => {
  const p = params('loai=doan-thang; ten=Nhiệt độ; nhan=6 giờ,9 giờ,12 giờ,15 giờ,18 giờ,21 giờ; so=24,27,32,31,28,25; trucso=°C; truc=Giờ; thao=chon; dung=12 giờ');
  const st = {};
  bieuDoPick(p, st, 2);
  assert.equal(bieuDoCheck(p, st), '');
  const html = bieuDo(p, st);
  sane(html);
  assert.equal([...html.matchAll(/class="bd-duong"/g)].length, 5);
  const v = params('loai=doan-thang; nhan=2019,2020,2021,2022,2023; so=120,135,150,140,165; thao=ve; an=2021,2023; tu=100; trucso=Tấn');
  assert.equal(v.tu, 100);
  assert.deepEqual(v.dap, [150, 165]);
  const sv = {}, live = bieuDo(v, sv, { live: true });
  sane(live);
  assert.match(live, />0<\/text>/); // gốc 0 dưới dấu gãy
  assert.match(live, />100<\/text>/);
  for (const [k, val] of [[0, 150], [1, 165]]) { const [x, y] = tapAt(v, live, k, val); bieuDoPick(v, sv, bieuDoAt(v, x, y, sv)); }
  assert.match(bieuDo(v, sv, { live: true }), /bd-duong bd-tam/); // đoạn nối điểm đang đặt: nét đứt
  assert.equal(bieuDoCheck(v, sv), '');
  // 12 tháng: nhãn xoay chéo cho khỏi đè
  const t = bieuDo(params('loai=doan-thang; nhan=T1,T2,T3,T4,T5,T6,T7,T8,T9,T10,T11,T12; so=18,20,23,27,30,31,31,30,29,27,23,19'), {});
  sane(t);
  assert.match(t, /rotate\(-40/);
});

test('nhãn dài: xuống hai dòng hoặc xoay; tiêu đề dài xuống dòng', () => {
  const two = bieuDo(params('loai=cot; nhan=Thành phố Hồ Chí Minh,Hà Nội,Đà Nẵng,Cần Thơ; so=9,8.5,1.2,1.3'), {});
  sane(two);
  assert.match(two, />Thành phố</);
  assert.match(two, />8,5</); // số thập phân dấu phẩy
  const t = bieuDo(params('loai=cot; ten=Số cây trồng được của các lớp khối 6 trong đợt phát động; nhan=A,B; so=1,2'), {});
  assert.equal([...t.matchAll(/class="hs-txt bd-ten"/g)].length, 2);
});

test('quat: bắt đầu từ trên, % trên phần đủ chỗ, phần nhỏ ghi ngoài; chú thích có hoa văn; chạm phần hoặc dòng chú thích', () => {
  const p = params('loai=quat; ten=Phương tiện đến trường; nhan=Đi bộ,Xe đạp,Xe buýt; so=25,45,30; donvi=%');
  const html = bieuDo(p, {});
  sane(html);
  for (const s of ['25%', '45%', '30%']) assert.match(html, new RegExp('>' + s + '<'));
  assert.match(html, /<path class="bd-quat" fill="#3b82c4" d="M170 [\d.]+L170 [\d.]+A80 80 0 0 1 /); // phần đầu từ 12 giờ, chiều kim đồng hồ
  const small = bieuDo(params('loai=quat; nhan=Giỏi,Khá,Đạt,Chưa đạt,Rất tốt,Khác; so=40,30,15,5,7,3; donvi=%'), {});
  sane(small);
  assert.match(small, /class="bd-dan"/); // % ra ngoài có đường dẫn
  const dem = params('loai=quat; nhan=Chó,Mèo,Cá; so=12,6,2; donvi=bạn');
  assert.deepEqual(dem.pt.map(Math.round), [60, 30, 10]);
  assert.match(bieuDo(dem, {}), />60%</);
  const c = params('loai=quat; nhan=Đi bộ,Xe đạp,Xe buýt; so=25,45,30; donvi=%; thao=chon; dung=Xe đạp');
  const st = {}, live = bieuDo(c, st, { live: true });
  assert.equal([...live.matchAll(/data-tok="(\d)"/g)].length, 3);
  // mỗi mục: phần quạt + dòng chú thích cao 40
  assert.match(live, /<rect class="hs-hit" x="[\d.]+" y="[\d.]+" width="[\d.]+" height="40"/);
  bieuDoPick(c, st, 2);
  assert.match(bieuDo(c, st, { live: true }), /bd-vien bd-sel/);
  assert.equal(bieuDoCheck(c, st), 'sai:Xe buýt');
  bieuDoPick(c, st, 1);
  assert.equal(bieuDoCheck(c, st), '');
  assert.match(bieuDo(c, st), /bd-vien bd-done/);
});

test('tranh: biểu tượng và nửa biểu tượng, chú thích k; chọn hàng; hoàn thiện bằng chạm biểu tượng', () => {
  const p = params('loai=tranh; ten=Sách mỗi tổ quyên góp; nhan=Tổ 1,Tổ 2,Tổ 3,Tổ 4; so=50,35,40,25; k=10; donvi=quyển; bieutuong=sach; thao=chon; dung=Tổ 2');
  const html = bieuDo(p, {});
  sane(html);
  assert.equal([...html.matchAll(/viewBox="0 0 12 24"/g)].length, 2); // 35 và 25: nửa biểu tượng
  assert.equal([...html.matchAll(/viewBox="0 0 24 24"/g)].length, 5 + 3 + 4 + 2 + 1); // + biểu tượng ở chú thích
  assert.match(html, />= 10 quyển</);
  const st = {};
  bieuDoPick(p, st, 1);
  assert.equal(bieuDoCheck(p, st), '');
  for (const ic of ['tron', 'nguoi', 'sao', 'tao', 'xe']) sane(bieuDo(params('loai=tranh; nhan=A,B; so=3,2.5; bieutuong=' + ic), {}));
  const v = params('loai=tranh; nhan=Thứ Hai,Thứ Ba,Thứ Tư; so=6,3,5; k=2; donvi=bạn; bieutuong=nguoi; thao=ve; an=Thứ Ba');
  assert.deepEqual(v.dapNac, [3]); // 3 bạn = 1,5 biểu tượng = 3 nửa
  const sv = {}, live = bieuDo(v, sv, { live: true });
  sane(live);
  const g = bdTranhGeo(v), rowY = g.top + g.rh * 1.5;
  assert.ok(g.rh >= 40 && g.step >= 20);
  // biểu tượng thứ nhất của hàng Thứ Hai vẽ ở ix0
  assert.match(live, new RegExp(`<svg class="bd-ic" x="${g.ix0}"`));
  assert.equal(bieuDoAt(v, g.ix0 + g.step * 1.25, rowY, sv), 3); // chạm nửa trái biểu tượng thứ 2 → 1,5 biểu tượng
  assert.equal(bieuDoAt(v, g.ix0 + g.step * 0.75, rowY, sv), 2);
  assert.equal(bieuDoAt(v, g.ix0 - 20, rowY, sv), 0); // chạm vào ô nhãn: 0
  assert.equal(bieuDoAt(v, g.ix0 + g.step * 0.75, g.top + 10, sv), -1); // hàng Thứ Hai đã có
  bieuDoPick(v, sv, 2);
  assert.equal(bieuDoCheck(v, sv), 'sai:Thứ Ba');
  assert.equal(bieuDoKey(v, sv, 'ArrowRight'), 0); // hàng trống: phím đầu tiên đặt 0
  bieuDoPick(v, sv, 3);
  assert.equal(bieuDoCheck(v, sv), '');
  const done = {};
  bieuDoFinish(v, done);
  assert.match(bieuDo(v, done), /bd-ic bd-icok/);
});

test('ví dụ trong docs/ban-do-tram/cu-phap.md đọc được, vẽ được', () => {
  const doc = readFileSync(new URL('../../docs/ban-do-tram/cu-phap.md', import.meta.url), 'utf8');
  const srcs = [...doc.matchAll(/\\hinhmau\{bieu-do\}\{([^}]*)\}/g)].map(m => m[1]);
  assert.ok(srcs.length >= 5);
  for (const src of srcs) {
    const p = params(src);
    const st = {};
    bieuDoFinish(p, st);
    sane(bieuDo(p, st));
    sane(bieuDo(p, {}, { live: true }));
  }
});
