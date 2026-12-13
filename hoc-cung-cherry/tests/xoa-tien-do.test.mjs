// Xoá tiến trình học của một khối (lib/xoa-tien-do.js) và chốt chặn máy cũ gửi lại tiến độ (lib/validate.js sanitize)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { xoaTienDo, boLocBai } from '../lib/xoa-tien-do.js';
import { sanitize } from '../lib/validate.js';

const topics = [
  { slug: 'soan-k9-b01', grade: '9', phan: 'dai-so', chuong: 'k9-b1' },
  { slug: 'lop9-c4-lt1-luyen-tap-chung', grade: '9', phan: 'hinh-hoc', chuong: 'k9-c4-lt1' },
  { slug: 'lop9-anh-u5-our-experiences', grade: '9', phan: 'anh', chuong: 'a9-u5' },
  { slug: 'de-on-k9', grade: '9', phan: 'on-tap', chuong: '' },
  { slug: 'chuyen-1', grade: '9', phan: 'chuyen-de', chuong: 'chuyen-toan' },
  { slug: 'soan-k8-b01', grade: '8', phan: 'dai-so', chuong: 'k8-b1' },
];
const hoSo = () => ({
  xp: 900, gc: 40, st: { cur: 5 }, lp: 120, matches: 30,
  best: { 'soan-k9-b01|0': { st: 3, s: 9, t: 'x' }, 'lop9-c4-lt1-luyen-tap-chung|2': { st: 1 }, 'de-on-k9|0': { st: 2 },
    'lop9-anh-u5-our-experiences|0': { st: 3 }, 'k9-b2-cu|1': { st: 2 }, 'chuyen-1|0': { st: 1 }, 'soan-k8-b01|0': { st: 1 } },
  tq: { 'soan-k9-b01|1': 1 }, thd: { 'soan-k9-b01': '2026-12-01', 'soan-k8-b01': '2026-12-01' }, tch: { 'soan-k9-b01': 1 },
  cc: { 'k9-c1': { lan: 1 }, 'k8-c1': { lan: 1 } }, deh: { 'de-on-k9': [{ pc: 80 }] }, bm: { 'soan-k9-b01': { c: 3 } },
});

test('chỉ bỏ tiến độ bài học Toán 9, giữ XP, quả, Thi đấu, Tiếng Anh, Chuyên Toán, Ôn tập, Luyện tập', () => {
  const loc = boLocBai(topics, 9);
  assert.equal(loc.soBai, 2);
  const { data, bo } = xoaTienDo(hoSo(), loc);
  assert.deepEqual(Object.keys(data.best).sort(), ['chuyen-1|0', 'de-on-k9|0', 'lop9-anh-u5-our-experiences|0', 'soan-k8-b01|0']);
  assert.deepEqual(data.tq, {}); assert.deepEqual(data.tch, {});
  assert.deepEqual(data.thd, { 'soan-k8-b01': '2026-12-01' });
  assert.deepEqual(data.cc, { 'k8-c1': { lan: 1 } });
  assert.deepEqual(data.deh, { 'de-on-k9': [{ pc: 80 }] });
  assert.deepEqual(data.bm, { 'soan-k9-b01': { c: 3 } });
  assert.equal(data.xp, 900); assert.equal(data.gc, 40); assert.equal(data.lp, 120); assert.deepEqual(data.st, { cur: 5 });
  assert.deepEqual(bo, { best: 3, tq: 1, thd: 1, tch: 1, cc: 1 });
});

test('--on-tap bỏ thêm tiến độ đề Ôn tập', () => {
  const loc = boLocBai(topics, 9, true);
  const { data } = xoaTienDo(hoSo(), { ...loc, onTap: true });
  assert.deepEqual(data.deh, {});
  assert.ok(!data.best['de-on-k9|0']);
});

test('máy chưa biết đợt xoá gửi tiến độ cũ lên: máy chủ không nhận', () => {
  const loc = boLocBai(topics, 9);
  const o = { ...xoaTienDo(hoSo(), loc).data, xtd: 'k9-20261213', _saved: new Date(Date.now() - 60000).toISOString(), _cv: 1 };
  const acc = { id: 'a1', name: 'Em', khoi: '9' };
  const cu = hoSo();
  const n = sanitize(o, { ...cu, xp: 950 }, acc);
  assert.equal(n.xtd, 'k9-20261213');
  assert.ok(!n.best['soan-k9-b01|0']);
  assert.deepEqual(n.tq, {});
  assert.equal(n.xp, 950); // phần khác vẫn nhận
  // máy đã biết đợt xoá: tiến độ mới được nhận
  const n2 = sanitize(o, { best: { 'soan-k9-b01|0': { st: 1 } }, xtd: 'k9-20261213' }, acc);
  assert.equal(n2.best['soan-k9-b01|0'].st, 1);
  // học sinh không tự đặt/xoá được dấu đợt xoá
  assert.equal(sanitize({}, { xtd: 'gia' }, acc).xtd, undefined);
  assert.equal(sanitize(o, { xtd: '' , best: {} }, acc).xtd, 'k9-20261213');
});
