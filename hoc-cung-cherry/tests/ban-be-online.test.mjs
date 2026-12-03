// Ai đang online trong danh sách bạn bè (thầy dặn 01/12/2026): lib/online.js, lib/online-db.js,
// app/api/me/seen, app/api/sync, client/real.js (báo "còn đây"), client/app.js (Bạn bè trong Trang cá nhân).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { onlNhan, onlNow, onlXep, banHaiChieu, ONL_PING } from '../lib/online.js';
import { touchSeen, seenFor } from '../lib/online-db.js';

const { makeFake } = createRequire(import.meta.url)('./fakedb.cjs');
const R = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const NOW = Date.parse('2026-12-01T10:00:00Z');
const truoc = phut => new Date(NOW - phut * 60000).toISOString();

test('giờ hoạt động → nhãn', () => {
  const nhan = p => onlNhan(truoc(p), NOW);
  assert.deepEqual(nhan(0), { on: true, txt: 'Đang online' });
  assert.deepEqual(nhan(4.9), { on: true, txt: 'Đang online' });
  assert.deepEqual(nhan(5), { on: false, txt: '5 phút trước' });
  assert.equal(nhan(59).txt, '59 phút trước');
  assert.equal(nhan(125).txt, '2 giờ trước');
  assert.equal(nhan(23.9 * 60).txt, '23 giờ trước');
  assert.equal(nhan(25 * 60).txt, 'hôm qua');
  assert.equal(nhan(3 * 1440 + 30).txt, '3 ngày trước');
  assert.equal(onlNhan(new Date(NOW + 30000).toISOString(), NOW).on, true, 'đồng hồ máy chủ nhanh hơn vài giây vẫn là online');
  assert.equal(onlNhan(null, NOW), null);
  assert.equal(onlNhan('', NOW), null);
  assert.equal(onlNow(truoc(1), NOW), true);
  assert.equal(onlNow(undefined, NOW), false);
  assert.ok(ONL_PING <= 2 * 60000, 'báo "còn đây" dày hơn ngưỡng 5 phút');
});

test('bạn đang online xếp lên đầu, còn lại giữ thứ tự cũ', () => {
  const L = ['a', 'b', 'c', 'd', 'e'].map(id => ({ id }));
  const seen = { b: truoc(30), c: truoc(1), e: truoc(3), a: truoc(600) };
  assert.deepEqual(onlXep(L, seen, NOW).map(p => p.id), ['c', 'e', 'a', 'b', 'd']);
  assert.deepEqual(onlXep(L, {}, NOW).map(p => p.id), ['a', 'b', 'c', 'd', 'e']);
});

test('bạn bè = theo dõi hai chiều', () => {
  const rows = [{ id: 'B', follow: { A: 't' } }, { id: 'C', follow: {} }, { id: 'D', follow: { A: 't' } }, { id: 'A', follow: { A: 't' } }];
  assert.deepEqual(banHaiChieu('A', { B: 't', C: 't', A: 't' }, rows), ['B']);
});

// A–B theo dõi nhau; A theo dõi C (C không theo dõi lại); D theo dõi A (A không theo dõi lại); E là người lạ; X đã bị xoá
const acc = (id, role = 'student', extra = {}) => ({ id, role, name: id, khoi: '8', active: true, last_seen: truoc(1), ...extra });
const pl = (id, follow) => ({ account_id: id, data: { name: id, khoi: '8', follow } });
const moi = () => makeFake({
  ltt_accounts: [acc('A'), acc('B'), acc('C'), acc('D'), acc('E'), acc('X', 'student', { active: false }), acc('GV', 'teacher', { last_seen: null })],
  ltt_players: [pl('A', { B: 't', C: 't', X: 't' }), pl('B', { A: 't' }), pl('C', {}), pl('D', { A: 't' }), pl('E', {}), pl('X', { A: 't' })],
});
const who = (db, id) => db.T.ltt_accounts.find(a => a.id === id);

test('API không lộ giờ hoạt động cho người lạ: chỉ bạn bè hai chiều nhận được', async () => {
  const db = moi();
  assert.deepEqual(Object.keys(await seenFor(db, who(db, 'A'))), ['B'], 'A chỉ thấy B (không thấy C chưa theo dõi lại, D, người lạ E, tài khoản đã xoá X)');
  assert.deepEqual(Object.keys(await seenFor(db, who(db, 'B'))), ['A']);
  assert.deepEqual(await seenFor(db, who(db, 'C')), {}, 'C không theo dõi ai');
  assert.deepEqual(await seenFor(db, who(db, 'D')), {}, 'D theo dõi A nhưng A không theo dõi lại');
  assert.deepEqual(await seenFor(db, who(db, 'E')), {});
  assert.deepEqual(await seenFor(db, null), {});
  // B bỏ theo dõi A: A không còn thấy B nữa
  db.T.ltt_players.find(p => p.account_id === 'B').data.follow = {};
  assert.deepEqual(await seenFor(db, who(db, 'A')), {});
});

test('giáo viên xem được giờ hoạt động của mọi học sinh (trừ tài khoản đã xoá)', async () => {
  const db = moi();
  assert.deepEqual(Object.keys(await seenFor(db, who(db, 'GV'))).sort(), ['A', 'B', 'C', 'D', 'E']);
});

test('báo "còn đây": ghi lần cuối hoạt động của học sinh, không ghi cho giáo viên', async () => {
  const db = moi(), t = new Date(NOW + 60000);
  await touchSeen(db, who(db, 'C'), t);
  await touchSeen(db, who(db, 'GV'), t);
  assert.equal(who(db, 'C').last_seen, t.toISOString());
  assert.equal(who(db, 'GV').last_seen, null);
});

test('cột last_seen chưa có (Supabase báo lỗi): không ai online, không làm hỏng đồng bộ', async () => {
  const loi = { from: () => { const q = { select: () => q, eq: () => q, in: () => q, maybeSingle: () => q, update: () => q, then: r => r({ data: null, error: { message: 'column last_seen does not exist' } }) }; return q; } };
  assert.deepEqual(await seenFor(loi, { id: 'A', role: 'student' }), {});
  await touchSeen(loi, { id: 'A', role: 'student' });
});

test('danh sách người chơi gửi học sinh không có giờ hoạt động; đồng bộ và /api/me/seen dùng seenFor', () => {
  const sync = R('app/api/sync/route.js'), seen = R('app/api/me/seen/route.js');
  // 03/12/2026: thẻ người chơi do lib/xep-hang.js theOf tạo; học sinh không còn nhận danh sách tài khoản
  assert.doesNotMatch(R('lib/xep-hang.js').match(/export function theOf[\s\S]*?\n}/)[0], /last_seen|saved_at/);
  assert.match(sync, /T && withPlayers \? db\.from\('ltt_accounts'\)/, 'chỉ giáo viên nhận danh sách tài khoản');
  assert.match(sync, /seenFor\(db, a\)/);
  assert.match(sync, /touchSeen\(db, a\)/);
  assert.match(seen, /touchSeen\(db, a\)/);
  assert.match(seen, /seen: await seenFor\(db, a\)/);
  assert.match(R('sql/ltt_accounts_last_seen.sql'), /add column if not exists last_seen timestamptz/);
});

test('máy chỉ báo "còn đây" khi tab đang hiện; Bạn bè hiện chấm xanh và xếp online lên đầu', () => {
  const real = R('client/real.js'), app = R('client/app.js');
  assert.match(real, /document\.visibilityState !== 'visible'/);
  assert.match(real, /api\('\/api\/me\/seen', \{\}\)/);
  assert.match(real, /ONL_PING/);
  assert.match(app, /onlXep\(fl\.map/, 'Đang theo dõi: online lên đầu');
  assert.match(app, /onlXep\(fw\.sort/, 'Người theo dõi: online lên đầu');
  assert.match(app, /\$\{onlAva\(p,44\)\}/, 'chấm xanh trên avatar');
  assert.match(R('scripts/build-app.mjs'), /'lib\/online\.js'/);
});
