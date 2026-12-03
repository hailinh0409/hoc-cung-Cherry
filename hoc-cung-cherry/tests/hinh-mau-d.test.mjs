// Hình mẫu nhóm D (30/11/2026): dang-thuc có dấu quan hệ, phân thức, căn, ẩn mũi tên; tập nghiệm trên trục số (tap-nghiem);
// phân tích ra thừa số nguyên tố theo cột dọc (cot-doc). Đọc tham số: lib/latex.js; vẽ: client/hinhmau.js, tapnghiem.js, cotdoc.js.
import test from 'node:test';
import assert from 'node:assert/strict';
import { parseBank, dangThucDong, batPhuongTrinh, thuaSoNguyenTo } from '../lib/latex.js';
import { dangThuc, mathBox, termSpeak } from '../client/hinhmau.js';
import { tapNghiem, tapNghiemPick, tapNghiemCan, tapNghiemCheck, tapNghiemFinish } from '../client/tapnghiem.js';
import { cotDoc, cotDocPick, cotDocCan, cotDocCheck, cotDocFinish } from '../client/cotdoc.js';

const exQ = '\\begin{ex}\nCâu?\n\\choice{\\True Đúng}{Sai \\sai{vì sai}}\n\\end{ex}';
const bank = body => parseBank(`\\chude{Thử}\n\\begin{tram}{Kỹ năng thử}\n\\muctieu{Làm được}\n${body}\n${exQ}\n\\end{tram}`);
const fig = (name, src, extra = '') => `\\hinhrieng{\\hinhmau{${name}}{${src}}}\n\\lamhinh{Làm đi!}{Chuẩn!}{Nhìn lại nhé!}${extra}`;
const screen = P => P.trams[0].chat.parts[0].screens[0];
const params = (name, src) => {
  const P = bank(fig(name, src));
  assert.deepEqual(P.errors, [], name + ': ' + src);
  return screen(P).fig.mau.params;
};
const msgs = (name, src, extra = '') => bank(fig(name, src, extra)).errors.map(e => e.msg).join(' | ');
const sane = (html, w = 340) => {
  assert.doesNotMatch(html, /NaN|undefined|Infinity/);
  assert.match(html, new RegExp(`viewBox="0 0 ${w} [\\d.]+"`));
};
const dtParams = src => {
  const P = bank(`\\hinhrieng{\\hinhmau{dang-thuc}{${src}}}\n\\dinhnghia{Thử}{Thử}`);
  return { P, p: screen(P).fig?.mau.params };
};

test('dang-thuc: dấu quan hệ <, >, ≤, ≥, ≠, ⇔ và ba, bốn vế', () => {
  assert.deepEqual(dangThucDong('x + 3 = 7'), { sides: [['x', '+3'], ['7']], rels: ['='] });
  assert.deepEqual(dangThucDong('2x - 1 < 5').rels, ['<']);
  assert.deepEqual(dangThucDong('x \\le 3').rels, ['≤']);
  assert.deepEqual(dangThucDong('x <= 3').rels, ['≤']);
  assert.deepEqual(dangThucDong('x ≥ 3').rels, ['≥']);
  assert.deepEqual(dangThucDong('x \\geq 3').rels, ['≥']);
  assert.deepEqual(dangThucDong('x \\ne 3').rels, ['≠']);
  assert.deepEqual(dangThucDong('-1 < x \\le 3'), { sides: [['-1'], ['x'], ['3']], rels: ['<', '≤'] });
  assert.deepEqual(dangThucDong('2x - 4 < 0 \\Leftrightarrow x < 2').rels, ['<', '⇔', '<']);
  assert.deepEqual(dangThucDong('x^2 = 4 <=> x = 2').rels, ['=', '⇔', '=']);
  assert.deepEqual(dangThucDong('\\left(x\\right) = 1').rels, ['=']); // \left không phải \le
  // cách viết cũ giữ nguyên: số hạng cách nhau bằng dấu cách, ngoặc liền nhau
  assert.deepEqual(dangThucDong('(x-2) (x+3) = 0').sides, [['(x-2)', '(x+3)'], ['0']]);
  assert.deepEqual(dangThucDong('A + B = (x^2+2xy) + (3x^2−xy)').sides, [['A', '+B'], ['(x^2+2xy)', '+(3x^2−xy)']]);
  // trong {…}, (…) dấu cách không tách số hạng
  assert.deepEqual(dangThucDong('\\frac{x + 1}{x - 2} = 3').sides, [['\\frac{x+1}{x-2}'], ['3']]);
  assert.deepEqual(dangThucDong('(x + 1)/(x - 2) - 1 \\ge 0').sides, [['(x+1)/(x-2)', '-1'], ['0']]);
});

test('dang-thuc: đọc tham số, khóa số hạng t/g/h/p, muiten, báo lỗi', () => {
  const { P, p } = dtParams('dong1=-1 < x \\le 3; dong2=2x - 4 < 0 \\Leftrightarrow x < 2; dong3=x = 1; muiten=khong');
  assert.deepEqual(P.errors, []);
  assert.deepEqual(p.dong1, [['-1'], ['x'], ['3']]);
  assert.deepEqual(p.qh1, ['<', '≤']);
  assert.deepEqual(p.qh2, ['<', '⇔', '<']);
  assert.equal(p.qh3, undefined); // dòng chỉ có "=" như cũ
  assert.equal(p.muiten, 'khong');
  // chạm và tô theo khóa: 1g1 = x (vế giữa), 2h1 = x (vế 3 của dòng bốn vế)
  const ok = bank(`\\hinhrieng{\\hinhmau{dang-thuc}{dong1=-1 < x \\le 3; dong2=2x - 4 < 0 \\Leftrightarrow x < 2}}\n\\chamhinh{Chạm ẩn!}{1g1}{Đúng!}{Ẩn ở giữa.}\n\\nhac{2h1}{Dòng 2 nhé}`);
  assert.deepEqual(ok.errors, []);
  assert.match(bank(`\\hinhrieng{\\hinhmau{dang-thuc}{dong1=x < 3}}\n\\chamhinh{Chạm!}{1g1}{Đúng!}{Gợi ý}`).errors.map(e => e.msg).join(), /Khóa số hạng không có trong hình: 1g1/);
  const st = bank(`\\hinhrieng{\\hinhmau{dang-thuc}{dong1=-1 < x \\le 3}}\n\\thaotac{Tô}{to=1g1:cam,1p1:lam}{Rồi}`);
  assert.deepEqual(st.errors, []);
  const err = src => dtParams(src).P.errors.map(e => e.msg).join(' | ');
  assert.match(err('dong1=x + 3'), /dong1: cần dấu =, <, >, ≤, ≥, ≠ hoặc ⇔/);
  assert.match(err('dong1=a < b < c < d < e'), /tối đa bốn vế/);
  assert.match(err('dong1=(x+1 = 2'), /thiếu dấu đóng ngoặc/);
  assert.match(err('dong1=x+1) = 2'), /thừa dấu đóng ngoặc/);
  assert.match(err('dong1=\\frac{x+1} = 2'), /\\frac cần hai nhóm/);
  assert.match(err('dong1=\\sqrt x = 2'), /\\sqrt cần nhóm/);
  assert.match(err('dong1=x = 2; muiten=an'), /không hợp lệ: muiten=an/);
  // trạng thái viết lại dòng có "=" thì bỏ dấu cũ
  const re = bank(`\\hinhrieng{\\hinhmau{dang-thuc}{dong1=x < 3}}\n\\thaotac{Đổi}{dong1=x = 3}{Rồi}`);
  assert.deepEqual(re.errors, []);
  assert.equal(screen(re).acts[0].state.qh1, null);
});

test('dang-thuc: vẽ phân thức, căn, dấu quan hệ; ẩn mũi tên', () => {
  const r = dangThucDong('\\frac{x + 1}{x - 2} \\ge \\sqrt{x^2 + 1}');
  const svg = dangThuc({ dong1: r.sides, qh1: r.rels, dong2: [['x'], ['3']], mui1: 'tính' });
  assert.doesNotMatch(svg, /NaN|undefined|\\frac|\\sqrt|\^/);
  assert.match(svg, />≥<\/text>/);
  assert.match(svg, /<path d="M[\d.]+ [\d.]+H[\d.]+" stroke="#14323a"/); // gạch phân số
  assert.match(svg, /fill="none" stroke-linejoin="round"/); // dấu căn
  assert.match(svg, /stroke="#149c8c"/); // mũi tên giữa hai dòng
  assert.match(svg, />tính</);
  const flat = dangThuc({ dong1: r.sides, qh1: r.rels, dong2: [['x'], ['3']], mui1: 'tính', muiten: 'khong' });
  assert.doesNotMatch(flat, /stroke="#149c8c"/);
  assert.doesNotMatch(flat, />tính</);
  assert.ok(+/viewBox="0 0 420 ([\d.]+)"/.exec(flat)[1] < +/viewBox="0 0 420 ([\d.]+)"/.exec(svg)[1]);
  // dấu < được thoát trong SVG; lời đọc có "nhỏ hơn"
  const lt = dangThuc({ dong1: [['2x'], ['4']], qh1: ['<'] });
  assert.match(lt, />&lt;<\/text>/);
  assert.match(lt, /aria-label="2x nhỏ hơn 4"/);
  // (x+1)/(x-2) cũng vẽ chồng tử / mẫu; 2/3 vẫn theo cách vẽ cũ
  const slash = mathBox('(x+1)/(x−2)'), frac = mathBox('\\frac{x+1}{x−2}');
  assert.equal(slash.w, frac.w);
  assert.ok(slash.up > 25 && slash.dn > 10);
  assert.match(dangThuc({ dong1: [['x'], ['2/3']] }), />2<\/text><line/);
  // ba vế: chạm được vế giữa
  const three = dangThuc({ dong1: [['−1'], ['x'], ['3']], qh1: ['<', '≤'] }, {}, { tap: true });
  assert.match(three, /data-angle="1g1"/);
  assert.equal(termSpeak('\\frac{x+1}{x-2}'), 'x+1 phần x-2');
  assert.equal(termSpeak('\\sqrt{x}'), 'căn x');
});

test('tap-nghiem: đọc bất đẳng thức, tham số, báo lỗi', () => {
  assert.deepEqual(batPhuongTrinh('x<2'), { bien: 'x', mut: [[2, 1]], ngoac: ['tron'], huong: 'trai' });
  assert.deepEqual(batPhuongTrinh('x>=-1'), { bien: 'x', mut: [[-1, 1]], ngoac: ['vuong'], huong: 'phai' });
  assert.deepEqual(batPhuongTrinh('x \\le 3/2'), { bien: 'x', mut: [[3, 2]], ngoac: ['vuong'], huong: 'trai' });
  assert.deepEqual(batPhuongTrinh('2 > y'), { bien: 'y', mut: [[2, 1]], ngoac: ['tron'], huong: 'trai' });
  assert.deepEqual(batPhuongTrinh('-1<x<=3'), { bien: 'x', mut: [[-1, 1], [3, 1]], ngoac: ['tron', 'vuong'], huong: 'giua' });
  assert.deepEqual(batPhuongTrinh('3 >= x > -1'), { bien: 'x', mut: [[-1, 1], [3, 1]], ngoac: ['tron', 'vuong'], huong: 'giua' });
  assert.equal(batPhuongTrinh('3<x<1'), null);
  assert.equal(batPhuongTrinh('x<y'), null);
  assert.equal(batPhuongTrinh('x=2'), null);
  const p = params('tap-nghiem', 'tu=-3; den=5; dung=x<2');
  assert.equal(p.n, 8);
  assert.deepEqual(p.vach, [5]);
  assert.deepEqual(p.the, ['mut', 'huong', 'ngoac']);
  const q = params('tap-nghiem', 'dung=-1<x<=3/2; chia=2');
  assert.deepEqual([q.tu, q.den], [-4, 5]); // mặc định: rộng ra 3 đơn vị mỗi bên
  assert.deepEqual(q.vach, [6, 11]);
  assert.deepEqual(q.hoi, ['mut', 'ngoac']); // hai đầu mút: không hỏi hướng
  assert.deepEqual(params('tap-nghiem', 'dung=x>=0; hoi=ngoac').the, ['ngoac']);
  assert.match(msgs('tap-nghiem', 'dung=x=2'), /cần dung= một bất đẳng thức/);
  assert.match(msgs('tap-nghiem', 'dung=x<3/2'), /không rơi đúng vạch; thêm chia=2/);
  assert.match(msgs('tap-nghiem', 'tu=-3; den=2; dung=x<2'), /phải nằm trong trục/);
  assert.match(msgs('tap-nghiem', 'tu=-10; den=10; dung=x<2'), /cách nhau không quá 12/);
  assert.match(msgs('tap-nghiem', 'dung=x<2; ve=mau'), /ve= chỉ nhận to/);
  assert.match(msgs('tap-nghiem', 'dung=x<2; dau=x'), /dau= chỉ nhận ngoac/);
  assert.match(msgs('tap-nghiem', 'dung=x<2; hoi=mau'), /hoi= gồm/);
  assert.match(msgs('tap-nghiem', 'dung=x<2; mau=1'), /không có tham số mau/);
  assert.match(msgs('tap-nghiem', 'dung=-1<x<2; hoi=huong'), /hai đầu mút thì hoi= cần mut hoặc ngoac/);
  assert.match(msgs('tap-nghiem', 'tu=-12; den=0; dung=x<-2'), /nhãn số sát nhau quá/);
  // \nhac theo phần chọn sai
  const P = bank(fig('tap-nghiem', 'dung=x<2', '\n\\nhac{ngoac}{Dấu < không lấy 2!}\n\\nhac{huong}{Nhỏ hơn 2: bên trái.}'));
  assert.deepEqual(P.errors, []);
  assert.deepEqual(screen(P).mau.nhac, { ngoac: 'Dấu < không lấy 2!', huong: 'Nhỏ hơn 2: bên trái.' });
  assert.match(msgs('tap-nghiem', 'dung=-1<x<2', '\n\\nhac{huong}{x}'), /huong không có/);
});

test('tap-nghiem: chọn rồi Kiểm tra, phần đúng khóa lại, xong vẽ tĩnh', () => {
  const p = params('tap-nghiem', 'tu=-3; den=5; dung=x<2'), st = {};
  sane(tapNghiem(p, st, { live: true }));
  assert.equal(tapNghiemCan(p, st), false);
  tapNghiemPick(p, st, 5); // vạch 2
  tapNghiemPick(p, st, 101); // tô sang phải (sai)
  assert.equal(tapNghiemCan(p, st), false); // chưa chọn kiểu đầu mút
  tapNghiemPick(p, st, 201); // ngoặc vuông (sai)
  assert.equal(tapNghiemCan(p, st), true);
  assert.equal(st.correct, undefined); // chạm chỉ để chọn
  const live = tapNghiem(p, st, { live: true });
  sane(live);
  assert.match(live, /stroke-opacity=".45"/); // phần tô theo lựa chọn
  assert.equal(tapNghiemCheck(p, st), 'sai:huong');
  assert.deepEqual(st.th.lock, ['mut']);
  assert.deepEqual(st.th.bad, [101, 201]);
  assert.equal(st.th.huong, null);
  assert.equal(tapNghiemCan(p, st), false);
  tapNghiemPick(p, st, 3); // đầu mút đã khóa: chạm vạch khác không đổi
  assert.deepEqual(st.th.mut, [5]);
  tapNghiemPick(p, st, 100); tapNghiemPick(p, st, 200);
  assert.equal(tapNghiemCheck(p, st), '');
  assert.equal(st.correct, true);
  const done = tapNghiem(p, st, {});
  sane(done);
  assert.doesNotMatch(done, /class="th-tok/);
  assert.match(done, /<path d="M6 34H205.5"/); // tô từ đầu trục tới vạch 2
  // sai hai lần: viền cam gợi ý
  const s2 = {};
  for (const v of [1, 2]) { tapNghiemPick(p, s2, v); tapNghiemPick(p, s2, 100); tapNghiemPick(p, s2, 200); tapNghiemCheck(p, s2); }
  assert.match(tapNghiem(p, s2, { live: true }), /stroke="#f08a24"/);
  // hình đặt ở màn đọc / trang Tóm tắt: vẽ đáp án
  const q = params('tap-nghiem', 'dung=-1<x<=3/2; chia=2; ve=gach; dau=cham'), s3 = {};
  const stat = tapNghiem(q, {}, {});
  sane(stat);
  assert.match(stat, /stroke="#7a8c90"/); // gạch bỏ
  assert.match(stat, /<circle[^>]*fill="#fff" stroke="#e5484d"/); // chấm rỗng ở -1
  tapNghiemFinish(q, s3);
  assert.equal(s3.correct, true);
  assert.deepEqual(s3.th.mut, [6, 11]);
  // chỉ hỏi kiểu đầu mút: đầu mút, hướng vẽ sẵn
  const r = params('tap-nghiem', 'dung=x>=-1; hoi=ngoac'), s4 = {};
  assert.doesNotMatch(tapNghiem(r, s4, { live: true }), /data-tok="100"/);
  tapNghiemPick(r, s4, 201);
  assert.equal(tapNghiemCan(r, s4), true);
  assert.equal(tapNghiemCheck(r, s4), '');
  assert.equal(s4.correct, true);
});

test('cot-doc: tham số, báo lỗi, chọn rồi Kiểm tra từng dòng', () => {
  assert.deepEqual(thuaSoNguyenTo(84), [2, 2, 3, 7]);
  assert.deepEqual(thuaSoNguyenTo(97), [97]);
  const p = params('cot-doc', 'so=84');
  assert.deepEqual(p.chon, [2, 3, 5, 7]);
  assert.deepEqual(p.the, ['khong-chia']);
  assert.deepEqual(params('cot-doc', 'so=286').chon, [2, 3, 5, 7, 11, 13]);
  assert.deepEqual(params('cot-doc', 'so=60; chon=2,3,4,5; chia=nho').the, ['khong-chia', 'hop-so', 'nho']);
  assert.match(msgs('cot-doc', 'so=97'), /97 là số nguyên tố/);
  assert.match(msgs('cot-doc', 'so=abc'), /so= số tự nhiên từ 4 đến 100000/);
  assert.match(msgs('cot-doc', 'so=84; chon=2,3,5'), /thiếu thừa số nguyên tố 7/);
  assert.match(msgs('cot-doc', 'so=84; chia=lon'), /chia= chỉ nhận tuy hoặc nho/);
  assert.match(msgs('cot-doc', 'so=512'), /9 thừa số nguyên tố, tối đa 8/);
  assert.match(msgs('cot-doc', 'so=2310; chon=2,3,5,7,11,4,6'), /cần 2–6 số/);
  assert.match(msgs('cot-doc', 'so=84', '\n\\nhac{nho}{x}'), /nho không có/);

  const st = {};
  sane(cotDoc(p, st, { live: true }));
  assert.equal(cotDocCan(p, st), false);
  cotDocPick(p, st, 2); // 5: không chia hết 84
  assert.equal(cotDocCan(p, st), true);
  assert.equal(st.correct, undefined);
  assert.equal(cotDocCheck(p, st), 'sai:khong-chia');
  assert.equal(st.th.bad, 2);
  cotDocPick(p, st, 1); // 3: chia hết (chia=tuy nhận)
  assert.equal(cotDocCheck(p, st), '');
  assert.deepEqual(st.th.steps, [3]);
  for (const i of [0, 0, 3]) { cotDocPick(p, st, i); assert.equal(cotDocCheck(p, st), ''); }
  assert.equal(st.correct, true);
  const done = cotDoc(p, st, {});
  sane(done);
  assert.match(done, />84 = 2·2·3·7</, 'mặc định viết tích (03/12/2026)');
  assert.match(cotDoc({ ...p, viet: 'luythua' }, st, {}), />84 = <\/tspan><tspan>2<\/tspan><tspan dy="-9" font-size="15">2<\/tspan><tspan dy="9">·3<\/tspan><tspan>·7<\/tspan>/);
  // chia=nho: phải chia số nhỏ nhất; hợp số bị nhắc hop-so
  const q = params('cot-doc', 'so=60; chon=2,3,4,5; chia=nho'), s2 = {};
  cotDocPick(q, s2, 1); assert.equal(cotDocCheck(q, s2), 'sai:nho');
  cotDocPick(q, s2, 2); assert.equal(cotDocCheck(q, s2), 'sai:hop-so');
  assert.match(cotDoc(q, s2, { live: true }), / glow"/); // sai 2 lần: viền cam số 2
  cotDocFinish(q, s2);
  assert.deepEqual(s2.th.steps, [2, 2, 3, 5]);
  sane(cotDoc(q, {}, {})); // hình tĩnh: bảng đầy đủ
  assert.match(cotDoc(q, {}, {}), /60 = /);
});

test('bảng hình mẫu (client/hinh-mau-bang.js) có đăng kí hai hình mới', async () => {
  const { readFileSync } = await import('node:fs');
  const src = readFileSync(new URL('../client/hinh-mau-bang.js', import.meta.url), 'utf8');
  assert.match(src, /'tap-nghiem': \{ draw: tapNghiem, pick: tapNghiemPick, can: tapNghiemCan, check: tapNghiemCheck, finish: tapNghiemFinish/);
  assert.match(src, /'cot-doc': \{ draw: cotDoc, pick: cotDocPick, can: cotDocCan, check: cotDocCheck, finish: cotDocFinish/);
});
