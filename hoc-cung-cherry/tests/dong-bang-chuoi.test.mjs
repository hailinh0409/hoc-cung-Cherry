// Đóng băng chuỗi (12/12/2026): tự dùng khi lỡ ngày, mua bằng Quả Cherry vàng, máy chủ chặn gian lận.
import test from 'node:test';
import assert from 'node:assert/strict';
import { nextStreak, liveStreak, FZ_MAX } from '../lib/srs.js';
import { sanitize } from '../lib/validate.js';
import { FZ_GIA } from '../lib/cherry-vang.js';

const acc = { name: 'An', khoi: '8' };

test('lỡ 1 ngày: dùng 1 đóng băng; lỡ 2 ngày cần 2', () => {
  const a = nextStreak({ streak: 5, last_day: '2026-12-01', shields: 1 }, '2026-12-03');
  assert.deepEqual([a.streak, a.shields, a.shieldUsed], [6, 0, 1]);
  const b = nextStreak({ streak: 5, last_day: '2026-12-01', shields: 2 }, '2026-12-04');
  assert.deepEqual([b.streak, b.shields, b.shieldUsed], [6, 0, 2]);
  const c = nextStreak({ streak: 5, last_day: '2026-12-01', shields: 1 }, '2026-12-04');
  assert.equal(c.streak, 1, 'thiếu đóng băng thì đứt chuỗi');
  assert.equal(liveStreak({ streak: 5, last_day: '2026-12-01', shields: 2 }, '2026-12-04'), 5);
  assert.equal(liveStreak({ streak: 5, last_day: '2026-12-01', shields: 1 }, '2026-12-04'), 0);
});

test('mua đóng băng trừ quả, không quá trần, thiếu quả thì không được', () => {
  let d = sanitize(null, { st: { streak: 3, last_day: '2026-12-10', shields: 0 } }, acc, 0);
  d = sanitize(d, { ...d, gc: 3 * FZ_GIA / 2 }, acc, 3600e3 * 10);
  const vi0 = d.gc0 + d.gcm + d.gc - d.gs;
  // mua 1: được
  let e = sanitize(d, { ...d, fzm: 1, st: { ...d.st, shields: 1 } }, acc, 3600e3 * 10 + 1000);
  assert.equal(e.fzm, 1); assert.equal(e.st.shields, 1);
  assert.equal(e.gc0 + e.gcm + e.gc - e.gs, vi0 - FZ_GIA);
  // tự sửa số đóng băng mà không trả quả: bị chặn
  const f = sanitize(e, { ...e, st: { ...e.st, shields: 2 } }, acc, 3600e3 * 10 + 2000);
  assert.equal(f.st.shields, 1); assert.equal(f.fzm, 1);
  // ví còn nửa giá: mua không được
  const g = sanitize(f, { ...f, fzm: 2, st: { ...f.st, shields: 2 } }, acc, 3600e3 * 10 + 3000);
  assert.equal(g.fzm, 1); assert.equal(g.st.shields, 1);
  assert.ok(FZ_MAX >= 2);
});

test('mốc 7 ngày được tặng 1 đóng băng, máy chủ cho qua', () => {
  const d = sanitize(null, { st: { streak: 6, last_day: '2026-12-10', shields: 0 } }, acc, 0);
  const e = sanitize(d, { ...d, st: { streak: 7, best_streak: 7, last_day: '2026-12-11', shields: 1 } }, acc, 60000);
  assert.equal(e.st.shields, 1);
});
