// Hình mẫu nhóm E (01/12/2026): hai vòng giao nhau và thẻ có số mũ (tap-hop), phân loại thẻ (phan-loai), diện tích chia ô (dien-tich).
// Đọc tham số + báo lỗi (lib/latex.js), luật chọn rồi mới chấm, vẽ được ở trạng thái làm xong (finish) cho trang Tóm tắt.
import test from 'node:test';
import assert from 'node:assert/strict';
import { parseBank, tachDanhSach, donThuc, dtViet } from '../lib/latex.js';
import { tapHop, tapHopPick, tapHopReady, tapHopCheck, tapHopFinish } from '../client/taphop.js';
import { phanLoai, phanLoaiPick, phanLoaiReady, phanLoaiCheck, phanLoaiFinish } from '../client/phanloai.js';
import { dienTich, dienTichPick, dienTichReady, dienTichCheck, dienTichFinish } from '../client/dientich.js';
import { ctPieces, ctRong, ctSpans, ctHtml, ctTex } from '../client/ctsvg.js';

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
const sane = html => {
  assert.doesNotMatch(html, /NaN|undefined|Infinity|null/);
  assert.match(html, /viewBox="0 0 340 [\d.]+"/);
};
// tọa độ thẻ i trong SVG đã vẽ
const TOK = /data-tok="(\d+)" style="transform:translate\(([-\d.]+)px,([-\d.]+)px\)"/g;
const tokAt = (html, i) => [...html.matchAll(TOK)].filter(m => +m[1] === i).map(m => [+m[2], +m[3]])[0];
const inEll = ([x, y], [cx, cy, rx, ry]) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 1;

test('công thức SVG: biến nghiêng, số mũ nâng lên, dấu cách hai bên', () => {
  const q = ctPieces('x^2+6x+9');
  assert.deepEqual(q.map(x => x.t), ['x', '2', '+', '6', 'x', '+', '9']);
  assert.deepEqual(q.map(x => !!x.sup), [false, true, false, false, false, false, false]);
  assert.equal(q[0].it, true);
  assert.equal(q[2].op, true);
  assert.equal(ctPieces('-x')[0].op, false); // dấu trừ đầu: một ngôi
  assert.deepEqual(ctPieces('BC(4,6)').filter(x => x.it).length, 0); // BC đứng
  assert.deepEqual(ctPieces('Ư(12)').filter(x => x.it).length, 0);
  assert.equal(ctPieces('2^{10}').filter(x => x.sup).map(x => x.t).join(''), '10');
  assert.match(ctSpans('a^2'), /<tspan font-style="italic">a<\/tspan><tspan dy="-[\d.]+" font-size/);
  assert.equal(ctHtml('2^2'), '2<sup>2</sup>');
  assert.equal(ctTex('\\sqrt{2}\\cdot\\pi'), '√2·π');
  // dấu căn (02/12/2026): phạm vi dưới căn giữ nguyên, √ trong suốt giữ chỗ để vẽ nét liền sau khi hình vào trang
  assert.deepEqual(ctPieces('\\sqrt{x+1}-2').map(x => (x.rad ? 'r' : '') + (x.radEnd ? 'e' : '') + x.t), ['√', 'rx', 'r+', 're1', '−', '2']);
  assert.deepEqual(ctPieces('√2x').map(x => (x.rad ? 'r' : '') + x.t), ['√', 'r2', 'x']);
  assert.match(ctSpans('\\sqrt{2}'), /class="ct-can" fill-opacity="0"[^>]*>√<\/tspan><tspan class="ct-ce">2</);
  assert.equal(ctHtml('\\sqrt{3}'), '√<span class="ct-rb">3</span>');
  assert.ok(ctRong('x^2+6x+9', 18) > ctRong('x^2', 18));
});

test('tách danh sách: dấu phẩy trong ngoặc giữ nguyên, | để viết số thập phân', () => {
  assert.deepEqual(tachDanhSach('Ư(12),BC(4,6)'), ['Ư(12)', 'BC(4,6)']);
  assert.deepEqual(tachDanhSach('0,5|1,25'), ['0,5', '1,25']);
  assert.deepEqual(tachDanhSach('a, b ,c'), ['a', 'b', 'c']);
});

test('tap-hop thao=giao: đọc tham số, báo lỗi', () => {
  const p = params('tap-hop', 'thao=giao; vong=Ư(12),Ư(18); ten=ƯC(12,18); the=1,2,3,4,6,9,12,18; a=1,2,3,4,6,12; b=1,2,3,6,9,18');
  assert.deepEqual(p.vong, ['Ư(12)', 'Ư(18)']);
  assert.equal(p.ten, 'ƯC(12,18)');
  assert.deepEqual(p.a, ['1', '2', '3', '4', '6', '12']);
  assert.match(msgs('tap-hop', 'thao=giao; vong=A; the=1,2; a=1; b=2'), /vong= đúng hai tên/);
  assert.match(msgs('tap-hop', 'thao=giao; vong=A,B; the=1,2; a=1'), /cần a= .* và b=/);
  assert.match(msgs('tap-hop', 'thao=giao; vong=A,B; the=1,2; a=1; b=5'), /Thẻ 5 chưa có/);
  assert.match(msgs('tap-hop', 'thao=giao; vong=A,B; the=1,2,3,4,5,6; a=1,2,3,4,5; b=6'), /tối đa 4 thẻ/);
  assert.match(msgs('tap-hop', 'ten=A; thao=xep; the=1,2; dung=1; a=1'), /a=, b= chỉ dùng với thao=giao/);
  assert.match(msgs('tap-hop', 'thao=giao; vong=BCNN(12345),B; the=1; a=1; b=1'), /dài quá/);
  assert.match(msgs('tap-hop', 'ten=A; thao=xep; the=2^,3; dung=3'), /sau \^ cần số mũ/);
  // thẻ có số mũ: 2^{10} chỉ tính 3 kí tự
  assert.deepEqual(params('tap-hop', 'ten=A; thao=chon-so; the=2^2,3^2,2^{10},5; dung=2^2,3^2').the, ['2^2', '3^2', '2^{10}', '5']);
});

test('tap-hop thao=giao: thả vào ba vùng, chọn rồi Kiểm tra mới chấm', () => {
  const p = params('tap-hop', 'thao=giao; vong=Ư(12),Ư(18); ten=ƯC(12,18); the=4,6,9,5; a=4,6; b=6,9');
  const st = {};
  assert.equal(tapHopPick(p, st, 0, 0, true), 'keo'); // chạm thẻ: phải kéo vào vùng
  assert.equal(tapHopReady(p, st), false);
  tapHopPick(p, st, 0, 0, false); // 4 → chỉ Ư(12)
  tapHopPick(p, st, 1, 0, false); // 6 → nhầm vào chỉ Ư(12)
  tapHopPick(p, st, 2, 1, false); // 9 → chỉ Ư(18)
  assert.equal(tapHopReady(p, st), true);
  assert.equal(st.correct, undefined);
  assert.equal(tapHopCheck(p, st), 'sai:6');
  assert.deepEqual(st.th.placed, [[0, 0], [2, 1]]); // thẻ sai về hàng chờ, thẻ đúng giữ
  tapHopPick(p, st, 1, 2, false); // 6 → phần chung
  tapHopPick(p, st, 3, 1, false); // 5 không thuộc tập nào: đặt vào là sai
  assert.equal(tapHopCheck(p, st), 'sai:5');
  assert.equal(tapHopCheck(p, st), '');
  assert.equal(st.correct, true);
  // vẽ: thẻ nằm đúng vùng hình học
  const html = tapHop(p, st);
  sane(html);
  assert.match(html, /data-giao="1"/);
  const sets = JSON.parse(/data-sets='([^']+)'/.exec(html)[1]);
  const at6 = tokAt(html, 1), at4 = tokAt(html, 0), at9 = tokAt(html, 2);
  assert.ok(inEll(at6, sets[0]) && inEll(at6, sets[1]), 'phần chung');
  assert.ok(inEll(at4, sets[0]) && !inEll(at4, sets[1]), 'chỉ A');
  assert.ok(!inEll(at9, sets[0]) && inEll(at9, sets[1]), 'chỉ B');
  assert.match(html, /ƯC\(12,18\) = \{ <b>6<\/b> \}/); // dòng phần chung
  // làm hộ cho trang Tóm tắt: đủ mọi chỗ của phần chung (6 chỗ) và phần riêng (4 chỗ), không trùng chỗ
  const q = params('tap-hop', 'thao=giao; vong=Ư(12),Ư(18); the=1,2,3,4,6,9,12,18; a=1,2,3,4,6,12; b=1,2,3,6,9,18'), s2 = {};
  tapHopFinish(q, s2);
  const h2 = tapHop(q, s2);
  sane(h2);
  const spots = q.the.map((_, i) => tokAt(h2, i).join(','));
  assert.equal(new Set(spots).size, q.the.length);
  for (const [i, k] of q.the.entries()) {
    const [A, B] = [q.a.includes(k), q.b.includes(k)], xy = tokAt(h2, i);
    assert.equal(inEll(xy, [120, 122, 118, 92]), A, k);
    assert.equal(inEll(xy, [220, 122, 118, 92]), B, k);
  }
});

test('tap-hop: thẻ số mũ vẽ số mũ nâng lên, tên dài nới ô tên; bài cũ giữ nguyên', () => {
  const p = params('tap-hop', 'ten=BC(4,6); thao=chon-so; the=2^2,3^2,12,5; dung=12');
  const html = tapHop(p, {}, { live: true });
  sane(html);
  assert.match(html, /<tspan>2<\/tspan><tspan dy="-[\d.]+" font-size="[\d.]+">2<\/tspan>/);
  assert.doesNotMatch(html, /2\^2/);
  assert.match(html, /aria-label="2 mũ 2"/);
  const w = +/<rect x="-18" y="-16" width="(\d+)"/.exec(html)[1];
  assert.ok(w > 60, 'ô tên BC(4,6) rộng ' + w);
  const st = {}; tapHopPick(p, st, 0, 0, true);
  assert.match(tapHop(p, st), /2<sup>2<\/sup>/); // dòng BC(4,6) = { 2² }
  // bài cũ: ô tên một chữ vẫn 36, ℕ* vẫn 44; tham số không thêm trường mới
  assert.match(tapHop(params('tap-hop', 'ten=A; thao=xep; the=tao,chuoi; dung=tao')), /width="36"/);
  assert.match(tapHop(params('tap-hop', 'thao=hai-vung; vong=ℕ,ℕ*; the=0,1; trong=1')), /width="44"/);
  assert.deepEqual(Object.keys(params('tap-hop', 'ten=A; thao=xep; the=a,b; dung=a')).sort(), ['dung', 'ten', 'thao', 'the']);
});

test('phan-loai: đọc tham số, hàng chờ xen kẽ, báo lỗi', () => {
  const p = params('phan-loai', 'o=$(A+B)^2$: x^2+6x+9, 4+4y+y^2; o=$A^2-B^2$: x^2-9; o=$(A-B)^2$: 1-2a+a^2');
  assert.deepEqual(p.o, ['$(A+B)^2$', '$A^2-B^2$', '$(A-B)^2$']);
  assert.deepEqual(p.the, ['x^2+6x+9', 'x^2-9', '1-2a+a^2', '4+4y+y^2']);
  assert.deepEqual(p.vao, [0, 1, 2, 0]);
  const q = params('phan-loai', 'o=Hữu tỉ: 0,5|-3/4|0; o=Vô tỉ: √2|\\pi; o=$A^3-B^3$:');
  assert.deepEqual(q.the, ['0,5', '√2', '-3/4', '\\pi', '0']);
  assert.equal(q.o.length, 3);
  assert.match(msgs('phan-loai', 'o=A: 1'), /2–7 ô/);
  assert.match(msgs('phan-loai', 'o=A 1; o=B: 2'), /cần dấu :/);
  assert.match(msgs('phan-loai', 'o=A: 1,2,3,4,5; o=B: 6,7,8,9'), /1–8 thẻ/);
  assert.match(msgs('phan-loai', 'o=A: 1; o=B: 1'), /hai thẻ giống nhau/);
  assert.match(msgs('phan-loai', 'o=A: 1; o=B: x^2+2xy+y^2+z^2+1'), /dài quá/);
  assert.match(msgs('phan-loai', 'o=$A: 1; o=B: 2'), /thiếu dấu \$/);
  assert.match(msgs('phan-loai', 'o=A: 1; o=B: 2; the=3'), /không có tham số the/);
  assert.match(bank(fig('phan-loai', 'o=A: 1; o=B: 2', '\n\\nhac{1}{Xem lại!}\n\\nhac{7}{x}')).errors.map(e => e.msg).join(), /thẻ 7 không có/);
});

test('phan-loai: kéo hoặc chạm thẻ rồi chạm ô; Kiểm tra trả thẻ sai, giữ thẻ đúng', () => {
  const p = params('phan-loai', 'o=$(A+B)^2$: x^2+6x+9, 4+4y+y^2; o=$A^2-B^2$: x^2-9; o=$(A-B)^2$: 1-2a+a^2'), st = {};
  assert.equal(phanLoaiPick(p, st, 100, 0, true), 'keo'); // chạm ô khi chưa cầm thẻ
  phanLoaiPick(p, st, 0, 0, true); // cầm thẻ 0
  assert.equal(st.th.pick, 0);
  assert.match(phanLoai(p, st, { live: true }), /stroke-dasharray="7 4"/); // ô hiện viền chờ
  phanLoaiPick(p, st, 100, 0, true); // đặt vào ô 0
  assert.equal(st.th.at[0], 0);
  phanLoaiPick(p, st, 1, 2, false); // kéo x^2-9 nhầm vào ô (A-B)^2
  phanLoaiPick(p, st, 2, 2, false);
  assert.equal(phanLoaiReady(p, st), false);
  phanLoaiPick(p, st, 3, 0, false);
  assert.equal(phanLoaiReady(p, st), true);
  assert.equal(st.correct, undefined); // chưa chấm
  assert.equal(phanLoaiCheck(p, st), 'sai:x^2-9');
  assert.equal(st.th.at[1], -1);
  assert.deepEqual(st.th.lock.sort(), [0, 2, 3]);
  phanLoaiPick(p, st, 0, -1, true); // thẻ đã chấm đúng: không lấy ra được
  assert.equal(st.th.at[0], 0);
  phanLoaiPick(p, st, 1, 1, false);
  assert.equal(phanLoaiCheck(p, st), '');
  assert.equal(st.correct, true);
  // chạm thẻ đã đặt (chưa chấm): về hàng chờ
  const s2 = {}; phanLoaiPick(p, s2, 1, 1, false); phanLoaiPick(p, s2, 1, 0, true);
  assert.equal(s2.th.at[1], -1);
  // vẽ: thẻ nằm trong ô đúng; trạng thái làm xong không còn hàng chờ
  const s3 = {}; phanLoaiFinish(p, s3);
  const html = phanLoai(p, s3);
  sane(html);
  const slots = JSON.parse(/data-slots='([^']+)'/.exec(html)[1]);
  p.the.forEach((_, i) => {
    const [x, y] = tokAt(html, i), [sx, sy, w, h] = slots[p.vao[i]];
    assert.ok(x > sx && x < sx + w && y > sy && y < sy + h, 'thẻ ' + i + ' trong ô ' + p.vao[i]);
  });
  const H = +/viewBox="0 0 340 ([\d.]+)"/.exec(html)[1];
  assert.ok(H < +/viewBox="0 0 340 ([\d.]+)"/.exec(phanLoai(p, {}, { live: true }))[1]);
  assert.doesNotMatch(html, /pl-box/); // hình tĩnh: không có chỗ chạm
  // 7 ô, 8 thẻ: vẽ được, thẻ không vượt bề ngang
  const big = params('phan-loai', 'o=$(A+B)^2$: x^2+2x+1; o=$(A-B)^2$: x^2-2x+1; o=$A^2-B^2$: x^2-1; o=$(A+B)^3$: a^3+3a^2+3a+1; o=$(A-B)^3$: (x-1)^3; o=$A^3+B^3$: x^3+8, 1+y^3; o=$A^3-B^3$: x^3-27');
  const s4 = {}; phanLoaiFinish(big, s4);
  const hb = phanLoai(big, s4);
  sane(hb);
  for (const m of hb.matchAll(/translate\(([-\d.]+)px/g)) assert.ok(+m[1] > 20 && +m[1] < 320);
});

test('dien-tich: đơn thức, các ô, hai vế đẳng thức', () => {
  assert.deepEqual(donThuc('2x'), { c: 2, v: { x: 1 } });
  assert.equal(donThuc('x+1'), null);
  assert.equal(dtViet({ c: 3, v: { x: 2, a: 1 } }), '3ax^2');
  const p = params('dien-tich', 'kieu=binh-phuong; a=x; b=3; thao=chon; dung=ab');
  assert.deepEqual(p.the, ['x^2', '3x', '3x', '9']);
  assert.deepEqual(p.dung, [1, 2]);
  assert.equal(p.trai, '(x+3)^2');
  assert.equal(p.phai, 'x^2+6x+9');
  assert.deepEqual(params('dien-tich', 'kieu=binh-phuong; a=x; b=3; dung=9').dung, [3]); // thao mặc định chon
  assert.deepEqual(params('dien-tich', 'kieu=binh-phuong; a=2x; b=y; dung=a^2,b^2').dung, [0, 3]);
  assert.equal(params('dien-tich', 'kieu=binh-phuong; a=2x; b=y; thao=xem').phai, '4x^2+4xy+y^2');
  const h = params('dien-tich', 'kieu=hieu-binh-phuong; a=x; b=2');
  assert.equal(h.trai, 'x^2-4');
  assert.equal(h.phai, '(x+2)(x-2)');
  const c = params('dien-tich', 'kieu=chu-nhat; doc=x; ngang=y,2; dung=2x');
  assert.deepEqual(c.the, ['xy', '2x']);
  assert.equal(c.trai + '=' + c.phai, 'x(y+2)=xy+2x');
  const g = params('dien-tich', 'kieu=chu-nhat; doc=x,2; ngang=x,3; dung=x^2,3x');
  assert.deepEqual(g.the, ['x^2', '3x', '2x', '6']);
  assert.equal(g.trai, '(x+2)(x+3)');
  assert.deepEqual(g.dung, [0, 1]);
});

test('dien-tich: báo lỗi tiếng Việt', () => {
  assert.match(msgs('dien-tich', 'kieu=tron; a=x; b=1'), /kieu=binh-phuong, hieu-binh-phuong hoặc chu-nhat/);
  assert.match(msgs('dien-tich', 'kieu=binh-phuong; a=x+1; b=1; dung=ab'), /không đọc được x\+1/);
  assert.match(msgs('dien-tich', 'kieu=binh-phuong; a=x; b=3; thao=chon'), /cần dung=/);
  assert.match(msgs('dien-tich', 'kieu=binh-phuong; a=x; b=3; dung=5x'), /không có ô 5x/);
  assert.match(msgs('dien-tich', 'kieu=hieu-binh-phuong; a=2; b=5'), /a lớn hơn b/);
  assert.match(msgs('dien-tich', 'kieu=hieu-binh-phuong; a=x; b=2; thao=chon'), /chỉ có thao=xem/);
  assert.match(msgs('dien-tich', 'kieu=chu-nhat; doc=x; ngang=y'), /ít nhất 2 ô/);
  assert.match(msgs('dien-tich', 'kieu=chu-nhat; doc=x; ngang=a,b,c,d; dung=ax'), /ngang= 1–3/);
  assert.match(msgs('dien-tich', 'kieu=chu-nhat; a=x; doc=x; ngang=y,2; dung=xy'), /dùng doc=, ngang=/);
  assert.match(msgs('dien-tich', 'kieu=binh-phuong; a=x; b=3; dung=x^2,3x,9'), /gồm mọi ô/);
  assert.match(msgs('dien-tich', 'kieu=binh-phuong; a=x; b=x; dung=ab'), /phải khác nhau/);
  assert.match(msgs('dien-tich', 'kieu=binh-phuong; a=x; b=3; mau=do; dung=ab'), /không có tham số mau/);
});

test('dien-tich thao=chon: chạm ô chỉ để chọn, Kiểm tra mới chấm', () => {
  const p = params('dien-tich', 'kieu=binh-phuong; a=x; b=3; dung=ab'), st = {};
  assert.equal(dienTichReady(p, st), false);
  assert.doesNotMatch(dienTich(p, st, { live: true }), /dx="[\d.]+">=<\/tspan>/); // chưa xong: chưa lộ đẳng thức
  dienTichPick(p, st, 1); dienTichPick(p, st, 3);
  assert.equal(dienTichReady(p, st), true);
  assert.equal(st.correct, undefined);
  assert.equal(dienTichCheck(p, st), 'sai:9');
  assert.deepEqual(st.th.lock, [1]);
  dienTichPick(p, st, 2);
  assert.equal(dienTichCheck(p, st), '');
  assert.equal(st.correct, true);
  const html = dienTich(p, st);
  sane(html);
  assert.match(html, /<tspan dx="[\d.]+">6<\/tspan><tspan font-style="italic">x<\/tspan>/); // dòng (x+3)² = x² + 6x + 9
  // ô chạm được ≥ 40 px
  for (const m of dienTich(p, {}, { live: true }).matchAll(/class="hs-pad hs-cell" x="[\d.]+" y="[\d.]+" width="([\d.]+)" height="([\d.]+)"/g)) {
    assert.ok(+m[1] >= 38 && +m[2] >= 38, 'ô ' + m[1] + '×' + m[2]);
  }
  const f = {}; dienTichFinish(p, f);
  assert.deepEqual(f.th.lock, [1, 2]);
});

test('dien-tich thao=xem: nút Tiếp/Lùi, tới bước cuối là xong; hình tĩnh ở bước cuối', () => {
  const h = params('dien-tich', 'kieu=hieu-binh-phuong; a=x; b=2'), st = {};
  const live = () => dienTich(h, st, { live: !st.correct });
  assert.match(live(), /data-tok="200"/);
  assert.doesNotMatch(live(), /data-tok="201"/);
  assert.equal(dienTichReady(h, st), false); // không có nút Kiểm tra
  for (let k = 1; k <= 3; k++) { sane(live()); dienTichPick(h, st, 200); assert.equal(st.th.buoc, k); }
  assert.equal(st.correct, true);
  const html = live();
  sane(html);
  assert.doesNotMatch(html, /data-tok="20[01]"/);
  assert.match(html, /\(<\/tspan><tspan font-style="italic">x<\/tspan><tspan dx="[\d.]+">\+<\/tspan>/);
  const s2 = {}; dienTichPick(h, s2, 200); dienTichPick(h, s2, 201);
  assert.equal(s2.th.buoc, 0);
  const s3 = {}; dienTichFinish(h, s3);
  assert.equal(dienTich(h, s3), html);
  // bình phương, chữ nhật xem từng bước
  for (const src of ['kieu=binh-phuong; a=x; b=3; thao=xem', 'kieu=chu-nhat; doc=x,2; ngang=x,3; thao=xem', 'kieu=chu-nhat; doc=3; ngang=x,y,2; thao=xem']) {
    const q = params('dien-tich', src), s = {};
    sane(dienTich(q, s, { live: true }));
    dienTichPick(q, s, 200); dienTichPick(q, s, 200);
    assert.equal(s.correct, true, src);
    sane(dienTich(q, s));
  }
});
