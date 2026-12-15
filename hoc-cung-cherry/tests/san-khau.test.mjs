// Sân khấu trang cá nhân (05/12/2026): cảnh nền (slot canh), đạo cụ (slot dc, P.sk.dc), kiểu chào, thẻ tính cách.
// Máy chủ (lib/validate.js) chỉ giữ đồ đã trả quả, tối đa 2 đạo cụ, kiểu chào 0..9, tối đa 3 thẻ trong danh sách có sẵn.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { sanitize, publicOf } from '../lib/validate.js';
import { CV_X } from '../lib/cherry-vang.js';
import { ITEMS, ITEM, SLOTS } from '../lib/items.js';

const acc = { id: 'hs', role: 'student', name: 'An', khoi: '8' };
const T0 = Date.parse('2026-12-05T08:00:00Z'), t = new Date(T0).toISOString();
const coQua = gc => ({ ...sanitize(null, {}, acc, T0), gc: gc * CV_X }); // số quả theo thang trước 15/12/2026 (giá đồ ×10)

test('cảnh nền và đạo cụ có trong kho, có ảnh, có mục trong cửa hàng', () => {
  const canh = ITEMS.filter(x => x.slot === 'canh'), dc = ITEMS.filter(x => x.slot === 'dc');
  assert.equal(canh.length, 8); assert.equal(dc.length, 13);
  assert.ok(SLOTS.some(s => s[0] === 'canh') && SLOTS.some(s => s[0] === 'dc'));
  assert.equal(ITEM['canh-dem'].price, 0); assert.equal(ITEM['canh-lop'].price, 0);
  assert.ok(ITEM['dc-cup'].special && ITEM['dc-duoc'].special && ITEM['dc-quacau'].special);
  for (const x of canh) {
    const k = x.id.slice(5);
    assert.ok(existsSync(new URL(`../public/san-khau/c-${k}.webp`, import.meta.url)), x.id);
    assert.ok(existsSync(new URL(`../public/san-khau/c-${k}-n.webp`, import.meta.url)), x.id + ' (ô nhỏ)');
  }
  for (const x of dc) assert.ok(existsSync(new URL(`../public/san-khau/p-${x.id.slice(3)}.webp`, import.meta.url)), x.id);
  for (let i = 1; i <= 12; i++) assert.ok(existsSync(new URL(`../public/avatar/lon/a${i}.webp`, import.meta.url)), 'a' + i);
});

test('máy chủ: chỉ giữ đồ đã trả quả; cảnh miễn phí lấy được', () => {
  const n = sanitize(coQua(100), {
    own: { 'canh-lop': t, 'dc-meo': t, 'canh-vutru': t },
    eq: { canh: 'canh-vutru' },
    sk: { dc: ['dc-meo', 'dc-eke', 'dc-meo'], chao: 42, tag: [0, 0, 5, 99, 8, 3, -1] },
  }, acc, T0 + 60000);
  assert.ok(n.own['canh-lop'] && n.own['dc-meo']);
  assert.ok(!n.own['canh-vutru'], 'cảnh 160 quả mà ví còn 10 quả thì không được');
  assert.equal(n.eq.canh, undefined, 'cảnh chưa có thì không đặt được');
  assert.deepEqual(n.sk.dc, ['dc-meo'], 'đạo cụ chưa có bị bỏ, không trùng');
  assert.equal(n.sk.chao, 9);
  assert.deepEqual(n.sk.tag, [0, 5, 8]);
  assert.deepEqual(publicOf('hs', n).sk, n.sk, 'bạn bè xem được sân khấu');
});

test('máy chủ: tối đa 2 đạo cụ; đạo cụ đặc biệt cần đạt điều kiện', () => {
  const o = coQua(300);
  let n = sanitize(o, { own: { 'dc-eke': t, 'dc-compa': t, 'dc-butchi': t }, sk: { dc: ['dc-eke', 'dc-compa', 'dc-butchi'] } }, acc, T0 + 60000);
  assert.deepEqual(n.sk.dc, ['dc-eke', 'dc-compa']);
  n = sanitize(n, { own: { ...n.own, 'dc-duoc': t }, sk: { dc: ['dc-duoc'] } }, acc, T0 + 120000);
  assert.ok(!n.own['dc-duoc'], 'chưa có chuỗi 7 ngày thì chưa nhận Ngọn đuốc');
  assert.deepEqual(n.sk.dc, []);
  n = sanitize({ ...n, st: { best_streak: 7 } }, { own: { ...n.own, 'dc-duoc': t }, sk: { dc: ['dc-duoc'] } }, acc, T0 + 180000);
  assert.ok(n.own['dc-duoc']); assert.deepEqual(n.sk.dc, ['dc-duoc']);
});

test('dữ liệu cũ không có sk vẫn hợp lệ', () => {
  const n = sanitize(coQua(0), { sk: 'linh tinh' }, acc, T0 + 60000);
  assert.deepEqual(n.sk, { dc: [], chao: 0, tag: [] });
  assert.equal(publicOf('hs', {}).sk, null);
});

// Trang phục (slot tp): mỗi bộ có ảnh ghép sẵn cho đủ 12 nhân vật (assets/avatar/xuat-trang-phuc.py)
test('trang phục có trong cửa hàng và có ảnh cho cả 12 nhân vật', () => {
  const tp = ITEMS.filter(x => x.slot === 'tp');
  assert.equal(tp.length, 11);
  assert.ok(SLOTS.some(s => s[0] === 'tp'));
  for (const x of tp) {
    assert.ok(x.price >= 1 && !x.special, x.id);
    for (let i = 1; i <= 12; i++) assert.ok(existsSync(new URL(`../public/avatar/tp/${x.id.slice(3)}-a${i}.webp`, import.meta.url)), `${x.id} a${i}`);
  }
  for (let i = 1; i <= 12; i++) assert.ok(existsSync(new URL(`../public/avatar/than/a${i}.webp`, import.meta.url)), `than a${i}`);
});

test('máy chủ: trang phục phải trả quả mới mặc được', () => {
  const ok = sanitize(coQua(200), { own: { 'tp-aodai': t }, eq: { tp: 'tp-aodai' } }, acc, T0 + 60000);
  assert.ok(ok.own['tp-aodai']); assert.equal(ok.eq.tp, 'tp-aodai');
  const ngheo = sanitize(coQua(0), { own: { 'tp-aodai': t }, eq: { tp: 'tp-aodai' } }, acc, T0 + 60000);
  assert.ok(!ngheo.own['tp-aodai']); assert.equal(ngheo.eq.tp, undefined);
});
