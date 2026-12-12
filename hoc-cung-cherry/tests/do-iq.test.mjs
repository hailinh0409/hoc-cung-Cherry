// Đố IQ (client/do-iq.js, 12/12/2026): mọi câu sinh ra có đủ 4 lựa chọn khác nhau và chỉ số đáp án hợp lệ,
// và kiến thức không vượt chương trình (thầy chốt 12/12: em lớp K chỉ gặp kiến thức lớp ≤ K, lớp K đến hết chương mốc).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const src = readFileSync(new URL('../client/do-iq.js', import.meta.url), 'utf8');
const code = src.slice(0, src.indexOf('/* ===== màn chơi')) + src.slice(src.indexOf('const IQ_TB='), src.indexOf('function iqKet'));
const store = {};
const ctx = { Math, JSON, Set, Array, Number, String, Object, localStorage: { getItem: k => store[k] ?? null, setItem: (k, v) => { store[k] = v; } } };
vm.createContext(ctx);
vm.runInContext(code + ';globalThis.__I={iqTB,iqCauMoi,iqGap,iqGapLuu,iqCau,iqDiem,iqThang,iqMucCau,iqThuTu,dat:(k,m)=>{IQ_K=k;IQ_MOC=m},co:iqCo};', ctx);
const I = ctx.__I;
const DANG = ['hk', 'ht', 'sk', 'st', 'hs', 'hq'];

test('mọi dạng, mọi khối, mọi mức: 4 lựa chọn khác nhau, đáp án hợp lệ', () => {
  for (const k of [6, 7, 8, 9]) for (const m of [0, 1, 3]) {
    I.dat(k, m);
    for (const d of DANG) for (let L = 1; L <= 10; L++) for (let i = 0; i < 8; i++) {
      const q = I.iqCau(d, L);
      assert.equal(q.chon.length, 4, `${d} k${k} L${L}`);
      assert.equal(new Set(q.chon).size, 4, `${d} k${k} L${L}: lựa chọn trùng ${q.chon}`);
      assert.ok(q.dung >= 0 && q.dung < 4);
      assert.ok(q.lenh);
    }
  }
});

test('kiến thức không vượt chương trình', () => {
  I.dat(6, 0);
  for (let i = 0; i < 400; i++) {
    const q = I.iqCau(DANG[i % 6], 10), s = JSON.stringify(q);
    assert.ok(!s.includes('√'), 'lớp 6 chưa học căn bậc hai: ' + s);
    assert.ok(!/x<sup>|xy/.test(s), 'lớp 6 chưa học đơn thức: ' + s);
  }
  I.dat(7, 0);
  for (let i = 0; i < 400; i++) {
    const s = JSON.stringify(I.iqCau(DANG[i % 6], 10));
    assert.ok(!/x<sup>|xy|\(x [+−]/.test(s), 'lớp 7 chưa học đơn thức nhiều biến, hằng đẳng thức: ' + s);
    assert.ok(!s.includes('√(a² + b²)') && !s.includes(' · √'), 'lớp 7 chưa học Pythagore, nhân căn: ' + s);
  }
  // lớp 7 mốc Chương 1: chưa có căn bậc hai (Chương II lớp 7)
  I.dat(7, 1);
  for (let i = 0; i < 400; i++) assert.ok(!JSON.stringify(I.iqCau(DANG[i % 6], 10)).includes('√'));
  assert.equal(I.co(6, 9), true);
  I.dat(9, 3); assert.equal(I.co(9, 3), true); assert.equal(I.co(9, 4), false); assert.equal(I.co(8, 9), true);
});

test('điểm theo cả số câu đúng và thời gian', () => {
  assert.equal(I.iqDiem(2), 150);
  assert.equal(I.iqDiem(5), 150);
  assert.equal(I.iqDiem(8), 125);
  assert.equal(I.iqDiem(10), 125);
  assert.equal(I.iqDiem(11), 100);
  assert.equal(I.iqDiem(60), 100);
  assert.equal(I.iqThuTu().length, 10);
  // thang tham chiếu 100 ± 15 (thầy chốt 12/12), chặn 55–145
  assert.equal(I.iqThang(850, 7), 100);
  assert.equal(I.iqThang(0, 7), 55);
  assert.equal(I.iqThang(1500, 9), 145);
  assert.equal(I.iqThang(9999, 9), 145);
  for (let i = 1; i < 10; i++) assert.ok(I.iqMucCau(i) >= I.iqMucCau(i - 1));
});

test('chống lặp: 50 lượt liền (500 câu) không gặp lại câu nào', () => {
  for (const k of [6, 9]) {
    I.dat(k, 0);
    const da = new Set();
    for (let l = 0; l < 50; l++) {
      const gap = new Set(I.iqGap()), ids = [], thu = I.iqThuTu();
      for (let c = 0; c < 10; c++) { const q = I.iqCauMoi(thu[c], I.iqMucCau(c), gap); assert.ok(!da.has(q.id), `lớp ${k} lượt ${l}: lặp câu`); da.add(q.id); ids.push(q.id); }
      I.iqGapLuu(ids);
    }
  }
});

test('điểm xếp hạng là trung bình 5 lượt gần nhất (cày nhiều không tự lên điểm)', () => {
  assert.equal(I.iqTB([120, 130]), 0);
  assert.equal(I.iqTB([90, 100, 110]), 100);
  assert.equal(I.iqTB([145, 80, 90, 100, 110, 120]), 100);
});
