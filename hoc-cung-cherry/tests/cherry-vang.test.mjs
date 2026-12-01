// Quả Cherry vàng: bảng thưởng (thầy chốt 01/12/2026, docs/tien-do/tien-te-golden-cherry.md)
import test from 'node:test';
import assert from 'node:assert/strict';
import { CV, CV_MUA, cvSao, cvChuoi, cvTran, cvBac, cvMua, cvRaMat, cvKhoiMuc, cvDe, cvSoGoiY } from '../lib/cherry-vang.js';
import { ITEM, ITEMS } from '../lib/items.js';

test('sao mới: chỉ phần sao tăng thêm; làm lại trạm đã 3 sao không có quả', () => {
  assert.equal(cvSao(0, 3), 3); assert.equal(cvSao(1, 3), 2); assert.equal(cvSao(3, 3), 0); assert.equal(cvSao(3, 1), 0);
});
test('chuỗi ngày: +1 mỗi ngày, mốc 7 và 30 ngày', () => {
  assert.equal(cvChuoi(1), 1); assert.equal(cvChuoi(7), 6); assert.equal(cvChuoi(14), 6);
  assert.equal(cvChuoi(30), 21); assert.equal(cvChuoi(210), 26); assert.equal(cvChuoi(0), 0);
});
test('trận thi đấu: dưới 50% (đoán bừa) không có quả', () => {
  assert.equal(cvTran(4, 10), 0); assert.equal(cvTran(5, 10), 1); assert.equal(cvTran(7, 10), 1); assert.equal(cvTran(8, 10), 2); assert.equal(cvTran(0, 0), 0);
});
test('lên bậc và thưởng cuối mùa', () => {
  assert.equal(cvBac(1), 5); assert.equal(cvBac(7), 35);
  assert.equal(cvMua(3, 12), 25); assert.equal(cvMua(7, 9), 0); assert.equal(cvMua(7, 10), 100); assert.equal(CV_MUA.length, 8);
});
test('thưởng ra mắt: 3 × chuỗi dài nhất, tối đa 90', () => {
  assert.deepEqual([0, 7, 30, 100].map(cvRaMat), [0, 21, 90, 90]);
});
test('thử thách cả khối, đề ôn tập, gợi ý', () => {
  assert.equal(cvKhoiMuc(3), 200); assert.equal(cvKhoiMuc(30), 1200);
  assert.equal(cvDe(79), CV.de); assert.equal(cvDe(80), CV.de + CV.de80);
  assert.equal(cvSoGoiY({ a: 2, b: 1 }), 3);
});
test('giá đồ: chia 10, màu Kim ×2 (đắt nhất 520 quả)', () => {
  assert.equal(ITEM['hat-len-0'].price, 12);
  assert.equal(ITEM['hat-vuongmien-9'].price, 520);
  const max = Math.max(...ITEMS.filter(x => !x.special).map(x => x.price));
  assert.equal(max, 520);
  assert.ok(ITEMS.filter(x => !x.special).every(x => x.price >= 1));
});
