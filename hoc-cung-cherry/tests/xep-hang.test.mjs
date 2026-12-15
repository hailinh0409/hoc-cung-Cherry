// Bảng xếp hạng, bạn bè gọn nhẹ (lib/xep-hang.js, migrations/0002): máy học sinh chỉ nhận top 50, bạn bè, không nhận cả danh sách.
import test from 'node:test';
import assert from 'node:assert/strict';
import { moSqlite, sqliteExec, dbSqlite } from '../lib/db/may.mjs';
import { cotXepHang, danhSachHs, danhSachGv, hoSo, timBan, buThe, weekId, ghiTheoDoi, TOP_N } from '../lib/xep-hang.js';
import { seasonName } from '../lib/rank.js';

const DAY = '2026-12-03', W = weekId(DAY), S = seasonName(DAY);

// n học sinh khối 8 (và vài em khối 9); em i có XP tuần i, bậc i % 3; em 0 theo dõi em 1, 2; em 1, 3 theo dõi em 0
async function lop(n, { cot = true } = {}) {
  const sq = moSqlite(), exec = sqliteExec(sq), db = dbSqlite(sq);
  for (let i = 0; i < n; i++) {
    const id = 'h' + i, khoi = i % 10 === 9 ? '9' : '8';
    await db.from('ltt_accounts').insert({ id, role: 'student', name: 'Học Sinh ' + i, secret_hash: 'x', khoi });
    const follow = i === 0 ? { h1: '2026-12-01T00:00:00Z', h2: '2026-12-02T00:00:00Z' } : i === 1 || i === 3 ? { h0: '2026-12-0' + i + 'T01:00:00Z' } : {};
    const data = { name: 'Học Sinh ' + i, khoi, nick: i === 5 ? 'Siêu Sao' : '', xp: i * 10, lp: i ? 50 + i : 0, tier: i % 3, season: S, matches: i ? 1 : 0,
      tdh: [], wk: { w: W, xp: i, c: i * 2 }, st: {}, follow, best: { ['t' + i + '|0']: { st: 3, t: '2026-12-01T00:00:00Z' } }, ach: { start: '2026-12-01' } };
    await db.from('ltt_players').upsert({ account_id: id, data, ...(cot ? cotXepHang(data) : {}) });
    if (cot) await ghiTheoDoi(exec, id, follow);
  }
  return { sq, exec, db };
}

test('học sinh chỉ nhận top 50 mỗi bậc / tuần, đủ số bạn mỗi bậc, không nhận cả danh sách', async () => {
  const { exec } = await lop(400);
  const r = await danhSachHs(exec, { id: 'h0', khoi: '8' }, { day: DAY });
  assert.ok(r.players.length < 250, 'ít hơn nhiều so với 400: ' + r.players.length);
  // số bạn mỗi bậc đếm trên máy chủ: 399 em có điểm (em 0 lp 0, 0 trận)
  assert.equal(Object.values(r.tierDem).reduce((s, x) => s + x, 0), 399);
  for (const t of [0, 1, 2]) assert.ok(r.players.filter(p => p.tier === t && p.lp > 0).length >= Math.min(TOP_N, r.tierDem[t]));
  // top tuần khối 8: em XP tuần cao nhất khối 8 có mặt, thẻ gọn không có điểm từng bài
  const top = r.players.find(p => p.id === 'h398');
  assert.ok(top && !top.best && top.wk.xp === 398);
  // thử thách khối: 8 có 360 em, trừ em 0; tổng câu đúng tuần của các bạn
  assert.equal(r.khoiTuan.n, 359);
  assert.equal(r.khoiTuan.c, Array.from({ length: 400 }, (_, i) => i).filter(i => i % 10 !== 9 && i).reduce((s, i) => s + i * 2, 0));
});

test('người em theo dõi: hồ sơ đầy đủ (Bảng tin); người theo dõi em: có khoá follow của em', async () => {
  const { exec } = await lop(400);
  const r = await danhSachHs(exec, { id: 'h0', khoi: '8' }, { day: DAY });
  const h2 = r.players.find(p => p.id === 'h2');
  assert.ok(h2._full && h2.best['t2|0'], 'đang theo dõi: đủ hồ sơ');
  const h3 = r.players.find(p => p.id === 'h3');
  assert.equal(h3.follow.h0, '2026-12-03T01:00:00Z', 'theo dõi em: biết lúc bấm');
  const h1 = r.players.find(p => p.id === 'h1');
  assert.ok(h1._full && h1.follow.h0, 'hai chiều: đủ hồ sơ + khoá follow');
  assert.deepEqual(Object.keys(h1.follow), ['h0'], 'không lộ danh sách theo dõi của bạn');
});

test('tài khoản đã xoá không hiện; dữ liệu chép sang chưa có cột thì máy chủ tự bù', async () => {
  const { exec, db } = await lop(30, { cot: false });
  assert.equal((await exec('SELECT count(*) n FROM ltt_players WHERE the IS NULL'))[0].n, 30);
  await db.from('ltt_accounts').update({ active: false }).eq('id', 'h5');
  const r = await danhSachHs(exec, { id: 'h0', khoi: '8' }, { day: DAY });
  assert.equal((await exec('SELECT count(*) n FROM ltt_players WHERE the IS NULL'))[0].n, 0);
  assert.ok(!r.players.some(p => p.id === 'h5'));
  assert.ok(r.players.some(p => p.id === 'h3' && p.follow.h0), 'bảng theo dõi cũng được bù');
  assert.equal(await buThe(exec), 0);
});

test('hồ sơ một bạn, tìm bạn (bỏ dấu, nickname), giáo viên nhận thẻ gọn mọi em', async () => {
  const { exec } = await lop(40);
  const h = await hoSo(exec, 'h0', 'h3', { day: DAY });
  assert.ok(h.player._full && h.player.best['t0|0']);
  assert.deepEqual(h.ban.map(x => x.id).sort(), ['h1', 'h1', 'h2', 'h3'], 'đang theo dõi h1, h2; được h1, h3 theo dõi');
  assert.equal(h.ban.find(x => x.id === 'h3' && x.follow).follow.h0, '2026-12-03T01:00:00Z');
  assert.equal(await hoSo(exec, 'khong-co', 'h0', { day: DAY }), null);
  assert.deepEqual((await timBan(exec, 'sieu sao', '', 'h0', { day: DAY })).map(x => x.id), ['h5']);
  // học sinh chỉ tìm được bạn theo biệt danh, chỉ thấy biệt danh; giáo viên tìm được cả tên thật
  assert.deepEqual(await timBan(exec, 'học sinh 3', '9', 'h0', { day: DAY }), []);
  assert.deepEqual((await timBan(exec, 'học sinh 3', '9', 'h0', { day: DAY, gv: true })).map(x => x.id), ['h39']);
  const ss = (await timBan(exec, 'sieu sao', '', 'h0', { day: DAY }))[0];
  assert.ok(!/học sinh/i.test(ss.name) && ss.nick === '', 'không lộ tên thật');
  assert.ok(!/học sinh/i.test(h.player.name), 'hồ sơ bạn khác: chỉ biệt danh');
  assert.ok(h.ban.every(x => x.id === 'h3' || !/học sinh/i.test(x.name)));
  assert.match((await hoSo(exec, 'h0', 'gv', { day: DAY, gv: true })).player.name, /học sinh/i, 'giáo viên thấy tên thật');
  assert.deepEqual(await timBan(exec, '%', '', 'h0', { day: DAY }), []);
  const gv = await danhSachGv(exec, { day: DAY });
  assert.equal(gv.length, 40);
  assert.ok(gv.every(p => !p.best && p.name));
});

test('sang mùa mới: bậc tụt như máy (tierP), xếp vào đúng bậc', async () => {
  const sq = moSqlite(), exec = sqliteExec(sq), db = dbSqlite(sq);
  await db.from('ltt_accounts').insert({ id: 'a', role: 'student', name: 'A', secret_hash: 'x', khoi: '8' });
  const data = { name: 'A', khoi: '8', lp: 800, tier: 5, season: 'Mùa cũ', matches: 3 };
  await db.from('ltt_players').upsert({ account_id: 'a', data, ...cotXepHang(data) });
  const r = await danhSachHs(exec, { id: 'b', khoi: '8' }, { day: DAY });
  assert.deepEqual(r.tierDem, { 3: 1 });
});

test('app: hồ sơ, tìm bạn tải từ máy chủ; trang Theo dõi khối tự vẽ lại khi tải xong', async () => {
  const { readFileSync } = await import('node:fs');
  const R = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
  const app = R('client/app.js') + R('client/ca-nhan.js'), real = R('client/real.js'), gv = R('client/gv.js');
  assert.match(real, /api\('\/api\/player\?id='/);
  assert.match(real, /api\('\/api\/players\?q='/);
  assert.match(real, /api\('\/api\/admin\/players\?khoi='/);
  assert.match(real, /TIER_DEM=j\.tierDem/);
  assert.match(app, /xemHoSo\(id,/);
  // lỗi 03/12/2026: $$ bị viết thành $ nên điều kiện vẽ lại không bao giờ đúng
  assert.match(gv, /gvDu\(kh,\(\)=>\{if\(\$\$\('\.scr\.on'\)\[0\]\?\.id==='track'/);
});

// Thầy chốt 11/12/2026: bảng xếp hạng Thử thách 60 giây là top 10 CHUNG mọi khối (mỗi trò)
test('Thử thách: máy học sinh nhận top 10 tuần của mọi khối, không chỉ khối em', async () => {
  const sq = moSqlite(), exec = sqliteExec(sq), db = dbSqlite(sq);
  const ds = [['a6', '6', 55], ['a7', '7', 40], ['a8', '8', 10], ['a9', '9', 70], ['me', '8', 0]];
  for (const [id, khoi, nn] of ds) {
    await db.from('ltt_accounts').insert({ id, role: 'student', name: id, secret_hash: 'x', khoi });
    const data = { name: id, khoi, xp: 0, lp: 0, tier: 0, season: S, matches: 0, wk: {}, st: {}, tt: nn ? { w: id === 'a9' ? '2026-01-05' : W, nn: id === 'a9' ? 0 : nn, nc: 0, pq: 0, b: { nn } } : undefined };
    await db.from('ltt_players').upsert({ account_id: id, data, ...cotXepHang(data) });
  }
  const r = await danhSachHs(exec, { id: 'me', khoi: '8' }, { day: DAY });
  // Thầy chốt 12/12/2026: kỷ lục mọi thời gian (tt.b), kể cả em chơi từ tuần trước (a9)
  const co = r.players.filter(p => p.tt && p.tt.b && p.tt.b.nn > 0).map(p => p.id + ':' + p.tt.b.nn).sort();
  assert.deepEqual(co, ['a6:55', 'a7:40', 'a8:10', 'a9:70']);
});

// Lỗi 13/12/2026: thầy báo bảng xếp hạng trò chơi không hiện tên ai.
// (1) máy chủ lọc mất điểm Đố IQ (tt.b.iq) khi lưu; (2) danh sách cho máy thầy không kèm kỷ lục tt.b nên bảng trống.
test('Thử thách: điểm Đố IQ được lưu, máy thầy và máy học sinh đều thấy kỷ lục của các bạn', async () => {
  const { sanitize } = await import('../lib/validate.js');
  const sq = moSqlite(), exec = sqliteExec(sq), db = dbSqlite(sq);
  for (const [id, nn, iq] of [['b1', 30, 112], ['b2', 0, 95], ['me', 0, 0]]) {
    const acc = { id, role: 'student', name: 'Tên ' + id, khoi: '7' };
    await db.from('ltt_accounts').insert({ id, role: 'student', name: acc.name, secret_hash: 'x', khoi: '7' });
    const data = sanitize(null, { name: acc.name, khoi: '7', tt: { w: W, nn, iq, b: { nn, iq }, iqd: [iq, iq, iq], iqr: [700, 800], iqm: iq } }, acc, 0);
    if (iq) { assert.equal(data.tt.b.iq, iq); assert.deepEqual(data.tt.iqd, [iq, iq, iq]); assert.equal(data.tt.iqm, iq); }
    await db.from('ltt_players').upsert({ account_id: id, data, ...cotXepHang(data) });
  }
  const gv = await danhSachGv(exec, { day: DAY });
  const kl = ds => ds.filter(p => p.tt && p.tt.b).map(p => `${p.id}:${p.tt.b.nn || 0}:${p.tt.b.iq || 0}`).sort();
  assert.deepEqual(kl(gv), ['b1:30:112', 'b2:0:95']);
  assert.ok(gv.find(p => p.id === 'b1').name, 'máy thầy có tên');
  const hs = await danhSachHs(exec, { id: 'me', khoi: '7' }, { day: DAY });
  assert.deepEqual(kl(hs.players), ['b1:30:112', 'b2:0:95']);
  assert.ok(hs.players.filter(p => p.id !== 'me').every(p => p.name), 'máy học sinh có tên (biệt danh hoặc tên tạm)');
});

test('Chăm chỉ tách Toán / Tiếng Anh (15/12/2026): em XP Anh cao có trong top Anh dù XP tổng thấp; em chỉ học Anh không chiếm top Toán', async () => {
  const { exec, db } = await lop(120);
  // em h7: XP tuần 7, toàn bộ ở Tiếng Anh; em h100: XP tuần 100, 90 ở Tiếng Anh (Toán còn 10)
  for (const [id, xp, xa] of [['h7', 7, 7], ['h100', 100, 90]]) {
    const data = { name: id, khoi: '8', xp: 500, wk: { w: W, xp, c: 1, xa }, st: {} };
    await db.from('ltt_players').upsert({ account_id: id, data, ...cotXepHang(data) });
  }
  const r = await danhSachHs(exec, { id: 'h0', khoi: '9' }, { day: DAY });
  assert.ok(r.players.some(p => p.id === 'h7' && p.wk.xa === 7), 'top Anh có em h7');
  const sq = await exec(`SELECT account_id FROM ltt_players WHERE wk_w = ? ORDER BY wk_xp - coalesce(json_extract(the, '$.wk.xa'), 0) DESC LIMIT 1`, [W]);
  assert.equal(sq[0].account_id, 'h119', 'Toán xếp theo XP trừ phần Anh');
});
