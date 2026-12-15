import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitize, priceOfOwn, cvNhan } from '../lib/validate.js';
import { ITEM } from '../lib/items.js';
import { CV_HINT, CV_MUA } from '../lib/cherry-vang.js';

const acc = { name: 'An', khoi: '8' };
test('không tự cộng XP vô hạn khi gửi liên tục', () => {
  let d = sanitize(null, { xp: 100 }, acc, 0);
  let t = 1000;
  for (let i = 0; i < 50; i++) d = sanitize(d, { ...d, xp: 999999 }, acc, (t += 1000));
  assert.ok(d.xp < 3000, 'xp=' + d.xp);
});
test('XP tăng hợp lệ được giữ', () => {
  const a = sanitize(null, { xp: 0 }, acc, 0);
  const b = sanitize(a, { ...a, xp: 150 }, acc, 5 * 60000);
  assert.equal(b.xp, 150);
});
test('mua đồ phải đủ Quả Cherry vàng, đồ đặc biệt cần điều kiện', () => {
  const a = sanitize(null, {}, acc, 0);
  const b = sanitize(a, { ...a, xp: 99999, gc: 200, own: { 'hat-len-0': 'x', 'hat-vuongmien-9': 'x', 'hat-cherry': 'x' }, eq: { hat: 'hat-vuongmien-9' } }, acc, 60000);
  assert.ok(b.own['hat-len-0']); assert.ok(!b.own['hat-vuongmien-9'], 'XP không còn mua được đồ'); assert.ok(!b.own['hat-cherry']);
  assert.equal(b.gs, ITEM['hat-len-0'].price); assert.deepEqual(b.eq, {});
  const c = sanitize(b, { ...b, st: { best_streak: 20 }, own: { ...b.own, 'hat-cherry': 'x' } }, acc, 120000);
  assert.ok(c.own['hat-cherry']);
});
test('điểm thi đấu: máy học sinh gửi lên thì bỏ, giữ điểm máy chủ', () => {
  const a = { ...sanitize(null, { lp: 0, matches: 0 }, acc, 0), lp: 40, matches: 2 };
  const b = sanitize(a, { ...a, lp: 500, matches: 9 }, acc, 60000);
  assert.equal(b.lp, 40); assert.equal(b.matches, 2);
});
test('không xoá được đồ đã mua để lấy lại quả', () => {
  const a = sanitize(null, {}, acc, 0);
  const b = sanitize(a, { ...a, gc: 300, own: { 'hat-len-0': 'x' } }, acc, 60000);
  const c = sanitize(b, { ...b, own: {} }, acc, 120000);
  assert.ok(c.own['hat-len-0']); assert.equal(c.gs, priceOfOwn(c.own));
});
test('gói tin thiếu trường không xoá dữ liệu cũ', () => {
  const a = sanitize(null, { xp: 100, best: { 'x|0': { st: 3 } }, tut: 1 }, acc, 0);
  const b = sanitize(a, { xp: 120 }, acc, 60000);
  assert.deepEqual(b.best, { 'x|0': { st: 3 } }); assert.equal(b.tut, 1);
});
test('theo dõi: không tự theo dõi mình, giữ danh sách', () => {
  const a = sanitize(null, { follow: { me: 'x', b: '2026-11-18' } }, { ...acc, id: 'me' }, 0);
  assert.deepEqual(Object.keys(a.follow), ['b']);
});

test('gợi ý tự luận: mỗi gợi ý mở sau lúc đổi tiền tốn 1 quả, gửi thiếu không làm mất', () => {
  let d = sanitize(null, { tlh: { cu: 3 } }, acc, 0);           // 3 gợi ý mở trước khi đổi tiền
  assert.equal(d.gcH, 3); assert.equal(d.gs, 0);
  d = sanitize(d, { ...d, tlh: { cu: 3, abc: 2 } }, acc, 1000);
  assert.equal(d.gs, 2 * CV_HINT);
  d = sanitize(d, { ...d, tlh: { abc: 1 } }, acc, 2000);
  assert.equal(d.tlh.abc, 2); assert.equal(d.gs, 2 * CV_HINT);
});

test('đổi tiền: đồ đã có giữ nguyên, không trừ quả; XP còn lại không đổi ra quả', () => {
  const old = { xp: 5000, spent: 120, own: { 'hat-len-0': '2026-11-01' }, st: { best_streak: 12 }, _saved: new Date(0).toISOString() };
  const d = sanitize(old, { xp: 5000 }, acc, 60000);
  assert.ok(d.own['hat-len-0']); assert.equal(d.gs, 0);
  assert.equal(d.gc0, 360, 'thưởng ra mắt = 30 × chuỗi dài nhất');
  assert.equal(d.gc || 0, 0);
  const e = sanitize(d, { ...d, gc0: 9999, gcL: 9999, gcm: 9999 }, acc, 120000);
  assert.equal(e.gc0, 360); assert.equal(e.gcL, d.gcL); assert.equal(e.gcm, 0);
});
test('đổi tiền: thưởng ra mắt tối đa 900 quả', () => {
  const d = sanitize({ st: { best_streak: 100 } }, {}, acc, 0);
  assert.equal(d.gc0, 900);
});
test('đổi tiền: đồ máy cũ mua bằng XP chưa kịp gửi vẫn được trả bằng XP ở lần đồng bộ đầu', () => {
  const old = { xp: 1000, spent: 0, own: {}, _saved: new Date(0).toISOString() };
  const d = sanitize(old, { xp: 1000, own: { 'hat-len-0': 'x' } }, acc, 60000);
  assert.ok(d.own['hat-len-0']); assert.equal(d.gs, 0);
});
test('bỏ xô quả (15/12/2026): em chăm nhận đủ quả, số quả không giảm', () => {
  let d = sanitize(null, {}, acc, 0);
  d = sanitize(d, { ...d, gc: 3000 }, acc, 60000);
  assert.equal(d.gc, 3000);
  d = sanitize(d, { ...d, gc: 100 }, acc, 120000);
  assert.equal(d.gc, 3000, 'gửi số nhỏ hơn không làm mất quả');
});
test('nhân 10 số quả cũ một lần (15/12/2026), giữ câu đã nhận quả', () => {
  const cu = { _cv: 1, gc: 50, gc0: 21, gcm: 10, gcL: 12, own: { 'hat-len-0': 'x' }, qq: { a: 1 } };
  assert.deepEqual([cvNhan(cu).gc, cvNhan(cu).gc0, cvNhan(cu).gcm, cvNhan(cu).gcL], [500, 210, 100, 120]);
  const d = sanitize(cu, { gc: 500, qq: { b: 1 } }, acc, 60000);
  assert.equal(d._x10, 1); assert.equal(d.gc, 500); assert.equal(d.gc0, 210); assert.equal(d.gcL, 120);
  assert.equal(d.gc0 + d.gcm + d.gc - d.gs, 10 * (21 + 10 + 50 - (12 - 12)), 'ví nhân đúng 10');
  assert.deepEqual(Object.keys(d.qq).sort(), ['a', 'b']);
  const e = sanitize(d, { gc: 520, _x10: 0, qq: {} }, acc, 120000);
  assert.equal(e.gc, 520, 'không nhân lần hai'); assert.equal(e.gc0, 210); assert.deepEqual(Object.keys(e.qq).sort(), ['a', 'b']);
});
test('mua đồ: ngày mua do máy chủ ghi', () => {
  const a = sanitize(null, {}, acc, 0);
  const b = sanitize(a, { ...a, gc: 200, own: { 'hat-len-0': '2020-01-01' } }, acc, 60000);
  assert.equal(b.own['hat-len-0'], new Date(60000).toISOString());
});
test('thưởng cuối mùa: máy chủ cộng khi sang mùa, cần đủ 10 trận', () => {
  const a = sanitize(null, {}, acc, Date.parse('2026-12-06T03:00:00Z'));
  const c = { ...a, matches: 12 }; // số trận do máy chủ ghi (lib/thi-dau.js)
  const d = sanitize(c, { ...c }, acc, Date.parse('2027-01-05T03:00:00Z')); // sang mùa 2
  assert.equal(d.gcm, CV_MUA[0]);
  const e = sanitize({ ...d, matches: 15 }, { ...d }, acc, Date.parse('2027-02-04T03:00:00Z')); // mùa 2 chỉ 3 trận
  assert.equal(e.gcm, CV_MUA[0]);
});
test('điểm chăm chỉ tuần (wk.xp) không tăng nhanh hơn XP', () => {
  const a = sanitize(null, { xp: 100, wk: { w: '2026-12-07', xp: 100, c: 5 } }, acc, 0);
  assert.equal(a.wk.xp, 100);
  const b = sanitize(a, { ...a, xp: 150, wk: { w: '2026-12-07', xp: 99999, c: 6 } }, acc, 60000);
  assert.equal(b.wk.xp, 150); assert.equal(b.wk.c, 6);
  const c = sanitize(b, { ...b, xp: 170, wk: { w: '2026-12-14', xp: 5000 } }, acc, 120000);
  assert.equal(c.wk.xp, 20, 'tuần mới chỉ được phần XP mới');
});

test('phần XP tuần ở Tiếng Anh (wk.xa) không vượt XP tuần, không tăng nhanh hơn XP; máy gửi thiếu thì giữ', () => {
  const a = sanitize(null, { xp: 100, wk: { w: '2026-12-14', xp: 100, c: 5, xa: 999 } }, acc, 0);
  assert.equal(a.wk.xa, 100);
  const b = sanitize(a, { ...a, xp: 120, wk: { w: '2026-12-14', xp: 120, c: 6, xa: 5000 } }, acc, 60000);
  assert.equal(b.wk.xa, 120);
  const c = sanitize(b, { ...b, xp: 130, wk: { w: '2026-12-14', xp: 130, c: 7 } }, acc, 120000);
  assert.equal(c.wk.xa, 120);
  const d = sanitize(null, { xp: 10, wk: { w: '2026-12-14', xp: 10, c: 1 } }, acc, 0);
  assert.equal(d.wk.xa, undefined);
});
