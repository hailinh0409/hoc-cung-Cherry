// Tải trước phần sắp học (thầy chốt 01/12/2026, client/tai-truoc.js): gom đủ hình, ảnh, công thức của một trạm;
// trạm kế tải ngầm; hết giờ hay lỗi mạng vẫn cho bắt đầu.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseBank } from '../lib/latex.js';
import { gomNguon, nguonTram, taiTruoc, TT_HAN } from '../client/tai-truoc.js';

const bai = ma => parseBank(readFileSync(new URL(`../ngan-hang/tram/${ma.replace(/-.*/, '').replace('k', 'lop')}/${ma}.tex`, import.meta.url), 'utf8'));
const TIKZ = /\\begin\{tikzpicture\}[\s\S]*?\\end\{tikzpicture\}/g;
// bảng FIGS giả: mọi hình TikZ của bài đều đã dịch, hash 40 kí tự theo thứ tự gặp
function figsOf(t) {
  const figs = {};
  const walk = x => typeof x === 'string' ? [...x.matchAll(TIKZ)].forEach(m => { figs[m[0]] ??= String(Object.keys(figs).length).padStart(40, 'a'); })
    : x && typeof x === 'object' && Object.values(x).forEach(walk);
  walk(t.trams);
  return figs;
}

test('trạm 1 bài k8-b1: đủ hình hai thùng quà, đủ công thức của các màn và câu lấy sao; trạm kế riêng', () => {
  const t = bai('k8-b1'), figs = figsOf(t), tr = t.trams[0];
  const N = nguonTram(t, 0), g = gomNguon(N.chinh, figs);
  // hình hai thùng do app tự vẽ (do-vat, 02/12/2026): không còn ảnh TikZ phải tải trước
  assert.equal(tr.chat.parts[0].screens[0].fig.mau.name, 'do-vat');
  assert.deepEqual(g.hinh, []);
  for (const c of ['$3x\\cdot x\\cdot y$', '$3+x$']) assert.ok(g.ct.includes(c), 'thiếu công thức ' + c);
  // câu lấy sao có tham số: công thức khuôn được thay số mẫu, không còn {{a}}
  assert.ok(tr.qs.some(q => q.params), 'trạm có câu đổi số');
  assert.ok(g.ct.includes('$2x^{2}y$'), 'khuôn ${{a}}x^{{{m}}}y$ thành công thức số mẫu');
  assert.ok(g.ct.every(c => !c.includes('{{')));
  // công thức nằm trong hình TikZ không tính (hình đã dịch thành ảnh)
  assert.ok(!g.ct.some(c => c.includes('tikzpicture')));
  // câu đã sinh số (sẽ hiện thật) cũng được gom
  assert.ok(gomNguon([...N.chinh, [{ stem: 'Tính $7x^5y$' }]], figs).ct.includes('$7x^5y$'));
  // trạm kế: có phần riêng để tải ngầm
  const k = gomNguon(N.ke, figs), t2 = t.trams[1];
  assert.ok(N.ke.includes(t2.chat));
  assert.ok(k.ct.includes('$3x^2y$'));
  assert.equal(nguonTram(t, t.trams.length - 1).ke.length, 0, 'trạm cuối không có trạm kế');
});

test('ảnh đời sống \\anh và hình mẫu được gom', () => {
  const t = bai('k6-b4'), i = t.trams.findIndex(tr => JSON.stringify(tr).includes('tinh-huong/'));
  assert.ok(i >= 0);
  assert.ok(gomNguon(nguonTram(t, i).chinh).anh.includes('tinh-huong/k6-b4.webp'));
  const g = gomNguon({ fig: { kind: 'mau', mau: { name: 'phan-loai', params: { the: ['3x\\cdot x', 'x+y', '-2xy^2'] } } } });
  assert.deepEqual(g.ct.sort(), ['$-2xy^2$', '$3x\\cdot x$']);
});

const NGUON = n => [{ stem: `Hình ${n} $x_${n}$ \\begin{tikzpicture}\\draw (0,0)--(${n},0);\\end{tikzpicture}` }];
const FIG = n => ({ [`\\begin{tikzpicture}\\draw (0,0)--(${n},0);\\end{tikzpicture}`]: 'f'.repeat(39) + n });

test('tải xong thì cho bắt đầu; lần hai đã có trong đệm thì tức thì, không tải lại', async () => {
  const goi = [];
  const o = { figs: FIG(1), tai: async u => { goi.push(u); }, lamAm: async ct => { goi.push(ct.join()); }, phong: async () => {} };
  const tien = [];
  const r = await taiTruoc(NGUON(1), { ...o, tienDo: p => tien.push(p) });
  assert.deepEqual(r, { du: true, het: false, loi: 0 });
  assert.deepEqual(goi, ['/hinh/' + 'f'.repeat(39) + '1', '$x_1$']);
  assert.equal(tien.at(-1), 1);
  const t0 = Date.now(), r2 = await taiTruoc(NGUON(1), o);
  assert.ok(r2.du && Date.now() - t0 < 50);
  assert.equal(goi.length, 2, 'không tải lại thứ đã có');
});

test('hết giờ (mạng treo) vẫn cho bắt đầu, báo mạng chậm', async () => {
  const o = { figs: FIG(2), han: 60, tai: () => new Promise(() => {}), lamAm: async () => {}, phong: async () => {} };
  const t0 = Date.now(), r = await taiTruoc(NGUON(2), o);
  assert.equal(r.het, true);
  assert.equal(r.du, false);
  assert.ok(Date.now() - t0 < 1000);
  assert.equal(TT_HAN, 8000);
});

test('lỗi mạng, MathJax lỗi: vẫn xong, không ném lỗi', async () => {
  const r = await taiTruoc(NGUON(3), { figs: FIG(3), tai: async () => { throw new Error('mất mạng'); }, lamAm: async () => { throw new Error('CDN'); }, phong: async () => {} });
  assert.equal(r.du, false);
  assert.equal(r.het, false);
  assert.equal(r.loi, 2);
});

test('bản artifact: hình đã nhúng (data:) thì không tải', async () => {
  const goi = [];
  const r = await taiTruoc(NGUON(4), { figs: FIG(4), url: () => 'data:image/png;base64,AAAA', tai: async u => { goi.push(u); }, lamAm: async () => {}, phong: async () => {} });
  assert.ok(r.du);
  assert.equal(goi.length, 0);
});

test('vẽ trước cả đoạn chữ qua đúng bước app hiện (mảnh công thức, công thức xuống dòng riêng)', async () => {
  const { ttBanHien } = await import('../client/tai-truoc.js');
  const g = gomNguon([{ stem: 'Cho biểu thức: $A=\\sqrt{x}+1=2$', opts: [{ t: '$x=1$' }] }]);
  assert.ok(g.chu.includes('Cho biểu thức: $A=\\sqrt{x}+1=2$'));
  assert.deepEqual(ttBanHien('a', null), []); // ngoài app (không có tex) thì bỏ qua
  const f = s => '[' + s + ']', n = s => s.replace(/^Cho biểu thức: \$(.*)\$$/, 'Cho biểu thức: $$$$$1$$$$');
  assert.deepEqual(ttBanHien('Cho biểu thức: $A$', f, n), ['[Cho biểu thức: $A$]', '[Cho biểu thức: $$A$$]']);
  assert.deepEqual(ttBanHien('$x$', f, n), ['[$x$]']);
  const goi = [];
  await taiTruoc([{ stem: 'Tính $7x^5y=2$ nhé' }], { tai: async () => {}, lamAm: async (ct, chu) => { goi.push(ct, chu); }, phong: async () => {} });
  assert.deepEqual(goi[1], ['Tính $7x^5y=2$ nhé']);
});
