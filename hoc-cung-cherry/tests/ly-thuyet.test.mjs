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
