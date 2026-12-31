// Cờ vua trong Thử thách (31/12/2026): luật (lib/co-vua-luat.js), máy chơi (lib/co-vua-may.js), ván qua mạng (lib/co-vua.js)
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { moSqlite, sqliteExec } from '../lib/db/may.mjs';
import { taoDb } from '../lib/db/d1.js';
import { cvMoi, cvFen, cvNuoc, cvDi, cvDung, cvViet, cvDoc, cvChieu, cvTroi } from '../lib/co-vua-luat.js';
import { cvMayDi, cvBiHet, cvDo } from '../lib/co-vua-may.js';
import { sanitize } from '../lib/validate.js';
import { sanh, tao, vao, dong, moiBan, trangThai, di, thua, hoa, dauLai, GIO, CONG, NGOI, VANG } from '../lib/co-vua.js';

const dem = (s, n) => { const d = cvNuoc(s); return n === 1 ? d.length : d.reduce((a, m) => a + dem(cvDi(s, m), n - 1), 0); };
test('luật: đếm số thế cờ khớp số đã công bố (nhập thành, bắt tốt qua đường, phong cấp, ghim quân)', () => {
  assert.equal(dem(cvMoi(), 3), 8902);
  for (const [f, n, k] of [['r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1', 3, 97862],
    ['8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1', 4, 43238], ['r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1', 3, 9467],
    ['rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8', 3, 62379]]) assert.equal(dem(cvFen(f), n), k, f);
});
test('luật: chiếu hết, hết nước đi, lặp ba lần, không đủ quân', () => {
  assert.deepEqual(cvDung('f2f3 e7e5 g2g4 d8h4').het, { thang: 'b', ly: 'chieu-het' });
  assert.equal(cvDung('e2e3 a7a5 d1h5 a8a6 h5a5 h7h5 h2h4 a6h6 a5c7 f7f6 c7d7 e8f7 d7b7 d8d3 b7b8 d3h7 b8c8 f7g6 c8e6').het.ly, 'pat');
  const lap = 'g1f3 g8f6 f3g1 f6g8 g1f3 g8f6 f3g1';
  assert.equal(cvDung(lap).het, null);
  assert.equal(cvDung(lap + ' f6g8').het.ly, 'lap');
  assert.equal(cvTroi(cvFen('8/8/8/4k3/8/8/4P3/4K3 w - - 0 1'), 'b'), true);
  assert.equal(cvTroi(cvFen('8/8/8/4k3/8/8/4P3/4K3 w - - 0 1'), 'w'), false);
});
test('máy: thấy chiếu hết trong một nước, luôn đi nước hợp lệ ở cả ba mức', () => {
  for (const m of [2, 3]) assert.equal(cvViet(cvMayDi(cvFen('6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1'), m)), 'a1a8');
  for (const m of [1, 2, 3]) { let s = cvMoi(); for (let i = 0; i < 12; i++) { const x = cvMayDi(s, m, Math.random, 60); assert.ok(cvNuoc(s).some(y => cvViet(y) === cvViet(x))); s = cvDi(s, x); } }
});

const T0 = Date.parse('2026-12-31T03:00:00Z');
async function coSo() {
  const db = taoDb(sqliteExec(moSqlite())), hs = {};
  for (const [id, khoi] of [['an', '8'], ['binh', '9'], ['chi', '6']]) {
    await db.from('ltt_accounts').insert({ id, role: 'student', name: 'Tên thật ' + id, secret_hash: 'x', khoi });
    await db.from('ltt_players').upsert({ account_id: id, data: { nick: 'Nick ' + id } });
    hs[id] = { id, role: 'student', name: 'Tên thật ' + id, khoi };
  }
  return { db, ...hs };
}
// ván mới: An tạo bàn (cầm trắng), Bình vào
async function van(o) { const { id } = await tao(o.db, o.an, T0, () => 0); await vao(o.db, o.binh, id, T0); return id; }
async function choi(o, id, ds, t = T0 + NGOI) { let so = 0, s; for (const x of ds.split(' ')) { s = await di(o.db, so % 2 ? o.binh : o.an, id, so, x, t); so++; assert.equal(s.so, so, x); } return s; }

test('tạo bàn, bạn khác khối thấy và vào được; chỉ lộ biệt danh; bàn đủ hai người thì thôi', async () => {
  const o = await coSo(), { id } = await tao(o.db, o.an, T0, () => 0), S = await sanh(o.db, o.binh, T0);
  assert.deepEqual(S.ds.map(x => [x.id, x.chu.name]), [[id, 'Nick an']]);
  await vao(o.db, o.binh, id, T0);
  await assert.rejects(vao(o.db, o.chi, id, T0), /không còn/);
  assert.equal((await trangThai(o.db, o.chi, id, T0)).tt, 'mat');
  const a = await trangThai(o.db, o.an, id, T0), b = await trangThai(o.db, o.binh, id, T0);
  assert.deepEqual([a.tt, a.la, b.la, a.ban.name], ['dang', 'w', 'b', 'Nick binh']);
  assert.doesNotMatch(JSON.stringify([a, b, S]), /Tên thật/);
  assert.equal((await sanh(o.db, o.an, T0)).cua, id, 'mở lại app thì vào lại ván');
  await assert.rejects(tao(o.db, { id: 'gv', role: 'teacher' }, T0), /học sinh/);
});
test('hai bạn vào cùng lúc: chỉ một bạn được', async () => {
  const o = await coSo(), { id } = await tao(o.db, o.an, T0);
  const r = await Promise.allSettled([vao(o.db, o.binh, id, T0), vao(o.db, o.chi, id, T0)]);
  assert.equal(r.filter(x => x.status === 'fulfilled').length, 1);
});
test('đi quân: sai lượt, sai luật bị chặn; gửi lại không đi hai lần; đồng hồ trừ giờ nghĩ, cộng 5 giây', async () => {
  const o = await coSo(), id = await van(o), t = T0 + NGOI;
  await assert.rejects(di(o.db, o.binh, id, 0, 'e7e5', t), /lượt/);
  await assert.rejects(di(o.db, o.an, id, 0, 'e2e5', t), /hợp lệ/);
  let s = await di(o.db, o.an, id, 0, 'e2e4', t + 20000);
  assert.deepEqual([s.so, s.gio.w, s.gio.b], [1, GIO - 20000 + CONG, GIO]);
  s = await di(o.db, o.an, id, 0, 'e2e4', t + 21000);
  assert.equal(s.nuoc, 'e2e4');
  const r = await Promise.all([di(o.db, o.binh, id, 1, 'e7e5', t + 30000), di(o.db, o.binh, id, 1, 'd7d5', t + 30000)]);
  assert.equal(r[0].nuoc, r[1].nuoc); assert.equal(r[0].so, 2);
});
test('chiếu hết: ghi thắng thua cho đúng em, sảnh đếm số ván', async () => {
  const o = await coSo(), id = await van(o), s = await choi(o, id, 'f2f3 e7e5 g2g4 d8h4');
  assert.deepEqual([s.tt, s.kq, s.ly], ['xong', 'thang', 'chieu-het']);
  assert.equal((await trangThai(o.db, o.an, id, T0 + NGOI)).kq, 'thua');
  assert.deepEqual((await sanh(o.db, o.binh, T0 + NGOI)).tk, { w: 1, d: 0, l: 0 });
  assert.deepEqual((await sanh(o.db, o.an, T0 + NGOI)).tk, { w: 0, d: 0, l: 1 });
});
test('hết giờ thì thua; rời bàn quá 90 giây thì thua; chưa đi nước nào thì không tính', async () => {
  let o = await coSo(), id = await van(o); await choi(o, id, 'e2e4 e7e5');
  const t = T0 + NGOI, con = async (x, k) => { for (let i = 0; i <= k; i += 60000) await trangThai(o.db, x, id, t + i); };
  for (let i = 0; i <= GIO + CONG; i += 60000) { await trangThai(o.db, o.an, id, t + i); await trangThai(o.db, o.binh, id, t + i); }
  let s = await trangThai(o.db, o.binh, id, t + GIO + CONG); assert.deepEqual([s.kq, s.ly, s.gio.w], ['thang', 'het-gio', 0]);
  o = await coSo(); id = await van(o); await choi(o, id, 'e2e4 e7e5'); await con(o.binh, 60000);
  s = await trangThai(o.db, o.binh, id, t + VANG); assert.deepEqual([s.kq, s.ly], ['thang', 'vang']);
  o = await coSo(); id = await van(o); await con(o.an, 60000);
  assert.equal((await trangThai(o.db, o.an, id, t + VANG)).tt, 'huy');
});
test('xin hòa: đồng ý, từ chối, đi tiếp là từ chối, không xin dồn dập; đầu hàng', async () => {
  const o = await coSo(), t = T0 + NGOI; let id = await van(o); await choi(o, id, 'e2e4 e7e5');
  await hoa(o.db, o.an, id, false, t); assert.equal((await trangThai(o.db, o.binh, id, t)).hoa, 'ban');
  assert.equal((await hoa(o.db, o.binh, id, true, t)).hoa, null);
  await assert.rejects(hoa(o.db, o.an, id, false, t), /vừa xin/);
  let s = await thua(o.db, o.an, id, t); assert.deepEqual([s.kq, s.ly], ['thua', 'thua']);
  id = await van(o); await choi(o, id, 'e2e4 e7e5'); await hoa(o.db, o.an, id, false, t);
  s = await hoa(o.db, o.binh, id, false, t); assert.deepEqual([s.kq, s.ly], ['hoa', 'dong-y']);
});
test('đấu lại: bàn riêng cho hai em, đổi màu quân, bạn khác không thấy; hai em bấm cùng lúc vẫn chung một bàn', async () => {
  const o = await coSo(), t = T0 + NGOI; let id = await van(o); await choi(o, id, 'f2f3 e7e5 g2g4 d8h4');
  const [a, b] = await Promise.all([dauLai(o.db, o.an, id, t), dauLai(o.db, o.binh, id, t)]);
  assert.equal(a.id, b.id);
  const s = await trangThai(o.db, o.an, a.id, t); assert.deepEqual([s.tt, s.la], ['dang', 'b']);
  await choi({ ...o, an: o.binh, binh: o.an }, a.id, 'f2f3 e7e5 g2g4 d8h4', t + NGOI);
  await dauLai(o.db, o.an, a.id, t + NGOI);
  assert.equal((await sanh(o.db, o.chi, t + NGOI)).ds.length, 0);
  assert.equal((await sanh(o.db, o.binh, t + NGOI)).ds.length, 1);
});
test('mời bạn: báo điện thoại một lần, link mở đúng bàn; đóng bàn thì sảnh hết bàn', async () => {
  const o = await coSo(), { id } = await tao(o.db, o.an, T0), gui = [];
  await o.db.from('ltt_push_subs').insert({ endpoint: 'e1', account_id: 'binh', sub: {} });
  const G = async (db, s, p) => gui.push(p);
  await moiBan(o.db, o.an, id, 'binh', T0, G); await moiBan(o.db, o.an, id, 'binh', T0, G);
  assert.deepEqual(gui.map(p => p.url), ['/?dau=cv-' + id]);
  assert.equal((await sanh(o.db, o.binh, T0)).ds[0].moi, 1);
  await dong(o.db, o.an, id); assert.equal((await sanh(o.db, o.binh, T0)).ds.length, 0);
});
test('đố thế cờ: mọi thế đúng luật, nước đầu là nước duy nhất chiếu hết đúng số nước, đi theo lời giải thì hết ván', () => {
  const THE = new Function(readFileSync(new URL('../client/co-vua-the.js', import.meta.url), 'utf8') + ';return CO_THE')(), co = new Set();
  for (const n of [1, 2, 3]) {
    assert.ok(THE[n].length >= 15);
    for (const [f, dap] of THE[n]) {
      const s = cvFen(f), ds = cvNuoc(s), dung = k => ds.filter(m => cvBiHet(cvDi(s, m), k)).map(cvViet);
      assert.ok(!co.has(f), f); co.add(f);
      assert.equal(cvChieu(s, s.t === 'w' ? 'b' : 'w'), false, 'bên không tới lượt đang bị chiếu: ' + f);
      for (let k = 1; k < n; k++) assert.deepEqual(dung(k), [], `chiếu hết sớm hơn: ${f}`);
      assert.deepEqual(dung(n), [dap], f);
      let x = s, con = n, m = dap;
      for (;;) { x = cvDi(x, cvDoc(m)); if (!cvNuoc(x).length) break; con--; assert.ok(con > 0, f); x = cvDi(x, cvDo(x, con)); m = cvViet(cvNuoc(x).find(y => cvBiHet(cvDi(x, y), con))); }
      assert.ok(cvChieu(x) && con === 1, 'chống đỡ hết số nước rồi mới bị chiếu hết: ' + f);
    }
  }
});
test('đố thế cờ: máy chủ giữ các thế đã giải, bỏ dữ liệu lạ', () => {
  const o = sanitize(null, { tt: { tc: { 1: '0110', 2: 'x', 9: '1' } } }, { id: 'an', role: 'student', name: 'A', khoi: '8' }, Date.now());
  assert.deepEqual(o.tt.tc, { 1: '0110' });
});
test('giao diện: public/co-vua.js đúng cú pháp máy cũ, giữ ghi chú bản quyền bộ quân', () => {
  const s = readFileSync(new URL('../public/co-vua.js', import.meta.url), 'utf8');
  assert.match(s, /Copyright \(c\) Colin/); assert.doesNotMatch(s, /\?\.[a-z(]|\?\?/); assert.doesNotMatch(s, /@@/);
});
