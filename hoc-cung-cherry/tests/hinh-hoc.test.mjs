// Hình mẫu hình học phẳng (30/11/2026): đọc tham số + báo lỗi (lib/hinhhoc.js), vẽ và chọn rồi mới chấm (client/hinhhoc.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { parseBank } from '../lib/latex.js';
import { readFileSync } from 'node:fs';
import { hhTach, hhKhoa, hinhHocFields } from '../lib/hinhhoc.js';
import { hinhHoc, hinhHocPick, hinhHocReady, hinhHocCheck, hinhHocFinish } from '../client/hinhhoc.js';

const exQ = '\\begin{ex}\nCâu?\n\\choice{\\True Đúng}{Sai \\sai{vì sai}}\n\\end{ex}';
const bank = body => parseBank(`\\chude{Thử}\n\\begin{tram}{Kỹ năng thử}\n\\muctieu{Làm được}\n${body}\n${exQ}\n\\end{tram}`);
const fig = (src, extra = '\n\\lamhinh{Làm đi!}{Chuẩn!}{Nhìn lại nhé!}') => `\\hinhrieng{\\hinhmau{hinh-hoc}{${src}}}${extra}`;
const screen = P => P.trams[0].chat.parts[0].screens[0];
const params = (src, extra) => {
  const P = bank(fig(src, extra));
  assert.deepEqual(P.errors, [], src);
  return screen(P).fig.mau.params;
};
const msgs = (src, extra) => bank(fig(src, extra)).errors.map(e => e.msg).join(' | ');
const sane = html => {
  assert.doesNotMatch(html, /NaN|undefined|Infinity/);
  assert.match(html, /viewBox="0 0 340 [\d.]+"/);
};
const XEM = '\n\\dinhnghia{Hình}{Xem nè.}'; // hình thao=xem: không có \lamhinh, cần một thẻ theo sau
const TAMGIAC = 'diem=A(0,0),B(4,0),C(1,3); doan=AB,BC,CA; goc=ABC:1,BAC:2,ACB:0; thao=chon; dung=goc:ABC';
const DOIDINH = "diem=O(0,0),x(-3,-1),x'(3,1),y(-2,2),y'(2,-2); duong=xx',yy'; goc=xOy:1,x'Oy':0,xOy':0,yOx':0; thao=chon; dung=goc:y'Ox'";

test('tách tên điểm và khóa đối tượng', () => {
  assert.deepEqual(hhTach("A'B'"), ["A'", "B'"]);
  assert.deepEqual(hhTach('xOy'), ['x', 'O', 'y']);
  assert.deepEqual(hhTach('A1B2'), ['A1', 'B2']);
  assert.equal(hhTach('A-B'), null);
  const p = params(TAMGIAC);
  assert.deepEqual(p.the, ['goc.ABC', 'goc.BAC', 'goc.ACB']); // dung= chỉ có góc: chỉ góc chạm được
  assert.deepEqual(p.dung, ['goc.ABC']);
  assert.equal(hhKhoa(p, 'goc:CBA'), 'goc.ABC');
  assert.equal(hhKhoa(p, 'CBA'), 'goc.ABC');
  assert.equal(hhKhoa(p, 'goc:ABD'), '');
  const q = params(TAMGIAC + '; chon=diem,doan,goc');
  assert.deepEqual(q.the.slice(0, 4), ['diem.A', 'diem.B', 'diem.C', 'doan.AB']);
  assert.equal(hhKhoa(q, 'canh:BA'), 'doan.AB');
  assert.equal(hhKhoa(q, 'B'), 'diem.B');
});

test('đọc tham số: điểm, nét, góc, kí hiệu', () => {
  const p = params('diem=A(0,0),B(4,0),C(5,2.5),D(1,2.5),O(2.5,1.25); doan=AB,BC,CD,DA,AC,BD; songsong=AB:1,DC:1,AD:2,BC:2; canh=OA:1,OC:1; to=ABCD', XEM);
  assert.equal(p.thao, 'xem');
  assert.equal(p.diem.length, 5);
  assert.deepEqual(p.songsong[3], { a: 'B', b: 'C', n: 2 });
  assert.deepEqual(p.canh[0], { a: 'O', b: 'A', n: 1 }); // OA nằm trên đoạn AC đã vẽ
  assert.deepEqual(p.to, [['A', 'B', 'C', 'D']]);
  const v = params('diem=A(0,3),B(0,0),C(4,0); doan=AB,BC,CA; goc=ABC:1,BAC:2:37,ACB:0:alpha', XEM);
  assert.equal(v.goc[0].v, true); // góc vuông tự vẽ ô vuông
  assert.equal(v.goc[1].nhan, '37°');
  assert.equal(v.goc[2].nhan, 'α');
  const t = params('diem=O(0,0),A(2,0),B(-1.2,1.6); tron=O,2; tron=O,A; doan=OA,AB; an=B', XEM);
  assert.deepEqual(t.tron, [{ o: 'O', r: 2 }, { o: 'O', r: 2 }]);
  assert.equal(t.diem[2].an, true);
  const d = params("diem=P(-3,2),Q(3,2),A(0,2),B(1,0); an=P,Q; duong=PQ:a,AB; goc=PAB:1:50", XEM);
  assert.deepEqual(d.duong[0], { a: 'P', b: 'Q', ten: 'a' });
});

test('báo lỗi tiếng Việt', () => {
  assert.match(msgs('doan=AB', XEM), /cần diem=/);
  assert.match(msgs('diem=A(0,0),B(1;1); doan=AB', XEM), /không đọc được điểm|chưa có điểm B/);
  assert.match(msgs('diem=A(0,0),A(1,1); doan=AA', XEM), /khai báo hai lần/);
  assert.match(msgs('diem=A(0,0),B(1,1); doan=AC', XEM), /chưa có điểm C/);
  assert.match(msgs('diem=A(0,0),B(0,0); doan=AB', XEM), /trùng nhau/);
  assert.match(msgs('diem=A(0,0),B(1,0),C(2,0); doan=AC; goc=ABC', XEM), /thẳng hàng/);
  assert.match(msgs('diem=A(0,0),B(1,0),C(1,1); doan=AB; goc=ABC:5', XEM), /số cung là 0, 1, 2, 3 hoặc v/);
  assert.match(msgs('diem=A(0,0),B(1,0),C(1,1); doan=AB; canh=BC:1', XEM), /chưa vẽ BC/);
  assert.match(msgs('diem=A(0,0),B(1,0),C(1,1); doan=AB; songsong=AB:4', XEM), /1, 2 hoặc 3/);
  assert.match(msgs('diem=A(0,0),B(1,0); doan=AB; mau=do', XEM), /không có tham số mau/);
  assert.match(msgs('diem=A(0,0),B(1,0); doan=AB; thao=keo', XEM), /thao= là xem/);
  assert.match(msgs('diem=A(0,0),B(1,0); doan=AB; thao=chon'), /cần dung=/);
  assert.match(msgs('diem=A(0,0),B(1,0); doan=AB; thao=chon; dung=goc:ABC'), /không có trong hình/);
  assert.match(msgs('diem=A(0,0),B(1,0); doan=AB; thao=chon; dung=AB; chon=goc'), /chon= không cho chạm doan/);
  assert.match(msgs('diem=A(0,0),B(1,0); doan=AB; dung=AB', XEM), /thao=xem không dùng dung=/);
  assert.match(msgs('diem=A(0,0),B(1,0); doan=AB'), /\\lamhinh cần hình hinh-hoc có thao=chon/);
  assert.match(msgs('diem=A(0,0),B(1,0); tron=C,2', XEM), /tron=C,2 cần tâm/);
  assert.match(msgs('diem=A(0,0),B(1,0); duong=AB:Ab', XEM), /tên đường thẳng là một chữ thường/);
  assert.match(msgs('diem=A(0,0),B(1,0)', XEM), /chưa có nét nào/);
});

test('\\nhac: viết ngược, viết tắt vẫn nhận; khóa lạ báo lỗi', () => {
  const P = bank(fig(DOIDINH, "\n\\lamhinh{Chạm!}{Chuẩn!}{Nhìn lại!}\n\\nhac{goc:y'Ox}{Kề bù rồi!}\n\\nhac{xOy}{Chính nó!}"));
  assert.deepEqual(P.errors, []);
  assert.deepEqual(screen(P).mau.nhac, { "goc.xOy'": 'Kề bù rồi!', 'goc.xOy': 'Chính nó!' });
  assert.match(bank(fig(DOIDINH, '\n\\lamhinh{Chạm!}{Chuẩn!}{Nhìn lại!}\n\\nhac{goc:ABC}{x}')).errors.map(e => e.msg).join(), /thẻ goc:ABC không có/);
});

test('chạm chỉ để chọn, Kiểm tra mới chấm: sai trả lại, đúng giữ', () => {
  const p = params(TAMGIAC + '; chon=goc,doan; dung=goc:ABC,doan:AB'), st = {};
  const iABC = p.the.indexOf('goc.ABC'), iAB = p.the.indexOf('doan.AB'), iBAC = p.the.indexOf('goc.BAC');
  assert.equal(hinhHocReady(p, st), false);
  hinhHocPick(p, st, iBAC);
  hinhHocPick(p, st, iABC);
  assert.equal(hinhHocReady(p, st), true);
  assert.equal(st.correct, undefined); // chạm chưa chấm
  assert.equal(hinhHocCheck(p, st), 'sai:goc.BAC'); // khóa không chứa dấu ':' (chat.js tách theo ':')
  assert.deepEqual(st.th.lock, [iABC]);
  assert.deepEqual(st.th.sel, []);
  hinhHocPick(p, st, iABC); // đã đúng: không bỏ được
  assert.deepEqual(st.th.lock, [iABC]);
  hinhHocPick(p, st, iAB);
  assert.equal(hinhHocCheck(p, st), '');
  assert.equal(st.correct, true);
  // hình làm xong (trang Tóm tắt): đối tượng đúng tô đỏ, không có vùng chạm
  const done = {};
  hinhHocFinish(p, done);
  const html = hinhHoc(p, done);
  sane(html);
  assert.match(html, /class="hh-ok"/);
  assert.doesNotMatch(html, /data-tok/);
});

test('vẽ: vùng chạm ≥ 44, nhãn trong khung, góc vuông, đường kéo tới mép', () => {
  const p = params(DOIDINH), st = {};
  const live = hinhHoc(p, st, { live: true });
  sane(live);
  assert.equal((live.match(/data-tok=/g) || []).length, 4);
  assert.match(live, /aria-label="Góc xOy"/);
  assert.match(live, /hh-ghost/); // góc :0 có cung mờ khi đang chạm chọn
  // nhãn điểm nằm trong viewBox
  const H = +/viewBox="0 0 340 ([\d.]+)"/.exec(live)[1];
  for (const [, x, y] of live.matchAll(/<text[^>]*x="([-\d.]+)" y="([-\d.]+)"/g)) {
    assert.ok(+x > 2 && +x < 338 && +y > 8 && +y < H, 'nhãn ra ngoài khung: ' + x + ',' + y);
  }
  // xem: không có vùng chạm; góc vuông là ô vuông (đường gấp khúc, không có cung A)
  const v = params('diem=A(0,3),B(0,0),C(4,0); doan=AB,BC,CA; goc=ABC:1', XEM);
  const sv = hinhHoc(v, {}, { live: true });
  sane(sv);
  assert.doesNotMatch(sv, /data-tok/);
  assert.match(sv, /class="hh-cung" d="M[\d. ]+L[\d. ]+L[\d. ]+"/);
  // đường tròn, tô vùng, gạch, mũi tên đều vẽ được
  const all = params('diem=O(0,0),A(2,0),B(-1.2,1.6),C(-1.2,-1.6),M(0.4,0.8); tron=O,2; doan=OA,BC,AB,OB; canh=OA:1,OB:1; songsong=BC:2; to=OAB; goc=AOB:3', XEM);
  const sa = hinhHoc(all, {});
  sane(sa);
  assert.match(sa, /<circle[^>]*r="[\d.]+" class="hh-net"/);
  assert.match(sa, /fill-opacity=".38"/);
  assert.match(sa, /class="hh-mark"/);
});

test('ví dụ trong docs/ban-do-tram/cu-phap.md đọc được, vẽ được', () => {
  const doc = readFileSync(new URL('../../docs/ban-do-tram/cu-phap.md', import.meta.url), 'utf8');
  const srcs = [...doc.matchAll(/\\hinhmau\{hinh-hoc\}\{([^}]*)\}/g)].map(m => m[1]);
  assert.ok(srcs.length >= 4);
  for (const src of srcs) {
    const errs = [], p = hinhHocFields(src, e => errs.push(e));
    assert.deepEqual(errs, [], src);
    const st = {};
    hinhHocFinish(p, st);
    sane(hinhHoc(p, st));
    sane(hinhHoc(p, {}, { live: true }));
  }
});

test('hai đường song song có cát tuyến: kí hiệu né chỗ giao', () => {
  const p = params('diem=P(-3,2),Q(3,2),R(-3,0),S(3,0),A(-0.6,2),B(0.6,0); an=P,Q,R,S; duong=PQ:a,RS:b,AB:c; songsong=PQ:1,RS:1; goc=PAB:1:50,ABS:0; thao=chon; dung=goc:ABS');
  const html = hinhHoc(p, {}, { live: true });
  sane(html);
  assert.doesNotMatch(html, />P</); // điểm phụ không có nhãn
  for (const t of ['a', 'b', 'c']) assert.match(html, new RegExp('>' + t + '</text>'));
  assert.match(html, /50°/);
});
