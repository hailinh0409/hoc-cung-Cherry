// Lý thuyết bậc thang (PR #134): mọi file ly-thuyet/<mã bài>.js soát đạt; bộ soát bắt được lỗi soạn thường gặp;
// trạm trong file có thật trong bài .tex (để phần học xong còn câu lấy sao); chữ $…$, :tao: hiện đúng.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { docLyThuyet, soatLy, canhBaoLy, tenTramTex, moRongGon, cacLuot } from '../scripts/ly-thuyet.mjs';

const ds = await docLyThuyet();

test('mọi file lý thuyết soát đạt', () => {
  assert.ok(ds.length >= 1);
});

test('trạm có lý thuyết mới có trong bài .tex và có câu lấy sao', () => {
  const tex = {};
  const walk = p => statSync(p).isDirectory() ? readdirSync(p).forEach(f => walk(join(p, f))) : /\.tex$/.test(p) && (tex[p.match(/([\w-]+)\.tex$/)[1]] = readFileSync(p, 'utf8'));
  walk(new URL('../ngan-hang/tram/', import.meta.url).pathname.replace(/^\/(\w:)/, '$1'));
  for (const d of ds) {
    const src = tex[d.bai];
    assert.ok(src, `${d.bai}: không thấy ngan-hang/tram/…/${d.bai}.tex`);
    const n = (src.match(/\\begin\{tram\}/g) || []).length;
    for (const k of Object.keys(d.trams)) assert.ok(+k <= n, `${d.bai}: trạm ${k} nhưng bài .tex chỉ có ${n} trạm`);
  }
});

const mau = () => ({ bai: 'x', hocsinh: false, trams: { 1: { ten: 'T', nhip: ['A'], the: { a: { tieu: 'a' } }, tap: { A: { ten: 'A', pt: ['1', '2'] } },
  man: [{ ten: 'm', lam: { loai: 'chon', hoi: 'h', giai: 'g', pa: [{ h: '$1 ∈ A$', dung: true, vi: 'v' }, { h: '2', vi: 'v' }] } }, { ten: 'x', lam: { loai: 'xong' } }] } } });

test('file mẫu tối thiểu đạt', () => assert.deepEqual(soatLy(mau(), 'x'), []));

test('bộ soát bắt lỗi soạn thường gặp', () => {
  const bat = (sua, chu) => { const d = mau(); sua(d.trams[1]); const l = soatLy(d, 'x').join('\n'); assert.match(l, chu); };
  bat(T => { T.man[0].lam.pa[0].h = '$1 \\in A$'; }, /dấu \\/);              // còn lệnh LaTeX
  bat(T => { T.man[0].lam.pa[0].h = '$1 ∈ A'; }, /số dấu \$ lẻ/);            // thiếu $ đóng
  bat(T => { T.man[0].lam.pa[1].dung = true; }, /đúng một phương án/);       // hai đáp án đúng
  bat(T => { T.man[0].lam.pa[0].h = ':oi:'; }, /không có biểu tượng :oi:/);  // biểu tượng không có
  bat(T => { T.man[0].noi = [['cuoi-to', 'x']]; }, /nét mặt/);               // nét mặt không có
  bat(T => { T.man[0].lam.loai = 'keo'; }, /loại màn "keo"/);
  bat(T => { T.man.pop(); }, /màn cuối phải là loai: 'xong'/);
  bat(T => { T.man[0].lam = { loai: 'dong', tap: 'B', dong: [{ trai: '1', chon: ['Đúng', 'Sai'], dung: 2, vi: 'v' }] }; }, /tập "B"|dung ngoài khoảng/);
  bat(T => { T.man[0].lam = { loai: 'gio', ten: 'A', qua: ['tao', 'chuoi'], dung: ['tao'] }; }, /thiếu nhac cho "chuoi"/);
});

test('cảnh báo soạn bài (soát bài Gemini): tự làm quá 1 câu, thiếu de, lời dài, tên trạm lệch .tex', () => {
  const d = mau(), T = d.trams[1], c1 = () => ({ ten: 't', nhip: 0, lam: { loai: 'chon', chac: true, hoi: 'h', giai: 'g', pa: [{ h: '1', dung: true }, { h: '2', vi: 'v' }] } });
  T.man = [c1(), c1(), { ten: 'x', noi: [['vui', 'a'.repeat(130)]], lam: { loai: 'xong' } }];
  const cb = canhBaoLy(d, 'x', ['Tên khác']).join('\n');
  assert.match(cb, /chỉ 1 câu/); assert.match(cb, /thiếu nhan/); assert.match(cb, /chưa có de/);
  assert.match(cb, /130 kí tự/); assert.match(cb, /khác tên trạm/); assert.match(cb, /thẻ úp/);
  assert.deepEqual(tenTramTex('x\\begin{tram}{Một}\n\\begin{tram}{ Hai }'), ['Một', 'Hai']);
});

test('bộ máy hiện chữ toán, biểu tượng, in đậm', async () => {
  globalThis.thIcon = k => `[${k}]`;
  const src = readFileSync(new URL('../client/bac-thang.js', import.meta.url), 'utf8');
  const btF = new Function(src + '\nreturn btF;')();
  assert.equal(btF('$A = {1; x}$'), '<span class="bt-m"><i>A</i> = {1; <i>x</i>}</span>');
  assert.equal(btF(':dau: $∈ A$'), '[dau] <span class="bt-m">∈ <i>A</i></span>');
  assert.equal(btF('**thuộc** <b>'), '<b>thuộc</b> &lt;b&gt;');
  assert.equal(btF('Chào @ten!', 'An'), 'Chào An!');
  assert.match(btF('$∠BAD = ∠CAD$'), /<span class="bt-hat"><i>B<\/i><i>A<\/i><i>D<\/i><\/span>/);
  assert.match(btF('$△OAM$'), /△<i>O<\/i><i>A<\/i><i>M<\/i>/);
  assert.equal(btF('$‾a0b‾$'), '<span class="bt-m"><span class="bt-ol"><i>a</i>0<i>b</i></span></span>'); // số có gạch trên
  assert.equal(btF('[[$;$]]'), '<span class="bt-nw"><span class="bt-m">;</span></span>');
});

test('kiểu gọn: mở rộng gon thành màn, soát đáp án', () => {
  const T = moRongGon({ ten: 'X', gon: [
    { luot: 'Một', meo: 'Mẹo **một**', vd: '$A = {1}$', cau: [
      ['Câu chọn', ['đúng', 'sai']],
      ['Câu xếp', { xep: ['1', '2'], kho: ['1', '2', '3'] }, 'lý do'],
      ['Câu nối', { cap: [['a', '1'], ['b', '2']] }]] },
    { luot: 'Hai', meo: 'Mẹo hai', cau: [['Câu', ['x', 'y', 'z']], ['Câu 2', ['x', 'y']]] }] });
  assert.equal(T.kieu, 'gon');
  assert.deepEqual(T.nhip, ['Một', 'Hai']);
  assert.deepEqual(T.man.map(m => m.lam.loai), ['meo', 'cau', 'xep', 'cap', 'meo', 'cau', 'cau', 'xong']);
  assert.deepEqual(cacLuot(T.man).map(l => l.tl), [5, 2]);
  assert.equal(T.man[0].soTay, 'meo1');
  const d = { bai: 'x', hocsinh: false, trams: { 1: T } };
  assert.deepEqual(soatLy(d, 'x'), []);
  T.man[2].lam.xep = ['1', '4'];
  T.man[1].lam.pa = ['một'];
  const l = soatLy(d, 'x').join(' | ');
  assert.match(l, /"4" trong đáp án không có/);
  assert.match(l, /cần 2–4 đáp án/);
});

test('bài chứng minh: máy tự sinh câu từ các dòng cm', () => {
  const T = moRongGon({ ten: 'X', gon: [{ luot: 'Một', hinh: 'diem=A(0,0),B(4,0),C(2,3); doan=AB,BC,CA',
    de: 'Cho $△ABC$.', nhieu: ['$AB = BC$'],
    cm: [['$AB = AC$', 'giả thiết', ['cạnh chung', 'hai góc đối đỉnh']], ['$AD$ là cạnh chung', ''], ['$△ABD = △ACD$', 'c.g.c']],
    cau: ['mau', 'lydo:1', 'lydo:3', 'thieu:2', 'sai:1', 'xep', ['Câu tay', ['a', 'b'], 'vì', { hinh: true }]] }] });
  const m = T.man.map(x => x.lam);
  assert.deepEqual(m.map(x => x.loai), ['cmxem', 'cau', 'cau', 'cau', 'cau', 'xep', 'cau', 'xong']);
  assert.match(T.hinh.h1, /<svg/);
  assert.equal(m[0].hinh, 'h1');
  assert.deepEqual(m[1].pa, ['giả thiết', 'cạnh chung', 'hai góc đối đỉnh']);
  assert.equal(m[1].cm, undefined, 'màn Vì sao chỉ hiện hình và câu hỏi');
  assert.equal(m[2].pa[0], 'c.g.c'); assert.ok(m[2].pa.includes('c.c.c'));
  assert.equal(m[3].pa[0], '$AD$ là cạnh chung'); assert.equal(m[3].cm[1][2], 'thieu');
  assert.equal(m[4].pa[0], 'Dòng 1'); assert.equal(m[4].cm[0][1], 'cạnh chung');
  assert.deepEqual(m[5].xep, ['$AB = AC$ (giả thiết)', '$AD$ là cạnh chung', '$△ABD = △ACD$ (c.g.c)']);
  assert.ok(m[5].kho.includes('$AB = BC$'));
  assert.equal(m[6].hinh, 'h1'); assert.equal(m[6].de, undefined);
  assert.deepEqual(soatLy({ bai: 'x', hocsinh: false, trams: { 1: T } }, 'x'), []);
});

test('bài chứng minh: dạy cách nghĩ (tg, cap, th) và tự viết (viet)', () => {
  const T = moRongGon({ ten: 'X', gon: [{ luot: 'Một', biet: ['$OA = OB$'], can: '$MA = MB$',
    tg: ['$△OAM$', '$△OBM$'], tgNhieu: ['$△OAM$ và $△OAB$'], nhieu: ['$MA = OA$'],
    cm: [['$OA = OB$', 'giả thiết'], ['$∠AOM = ∠BOM$', 'tia phân giác'], ['$OM$ là cạnh chung', ''], ['$△OAM = △OBM$', 'c.g.c'], ['$MA = MB$', 'hai cạnh tương ứng']],
    cau: ['tg', 'cap', 'th', 'lydo:1', 'viet'] }] });
  const m = T.man.map(x => x.lam);
  assert.deepEqual(m.map(x => x.loai), ['cau', 'xep', 'cau', 'cau', 'viet', 'xong']);
  assert.deepEqual(m[0].bc, { biet: ['$OA = OB$'], can: '$MA = MB$' });
  assert.equal(m[0].pa[0], '$△OAM$ và $△OBM$');
  assert.ok(m[1].tapHop); assert.equal(m[1].xep.length, 3); assert.ok(m[1].kho.includes('$MA = MB$'), 'điều cần chứng minh là bẫy');
  assert.deepEqual(m[2].pa, ['c.g.c', 'c.c.c', 'g.c.g']);
  assert.ok(m[3].pa.includes('tia phân giác'), 'lý do nhiễu lấy từ dòng khác cùng bài');
  assert.equal(m[4].dong.length, 5); assert.equal(m[4].dong[2].l, undefined);
  assert.ok(!m[4].dong[0].kn.includes('$OA = OB$'));
  assert.deepEqual(cacLuot(T.man).map(l => l.tl), [1 + 3 + 1 + 1 + 9]);
  assert.deepEqual(soatLy({ bai: 'x', hocsinh: false, trams: { 1: T } }, 'x'), []);
});
