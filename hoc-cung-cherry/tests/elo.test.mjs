// Elo câu hỏi + học sinh, chạy ngầm (thầy chốt 03/12/2026): lib/elo.js, migrations/0003_elo.sql,
// app/api/me/save (nhận lượt làm), app/api/admin/elo + admin/players (chỉ giáo viên), client/app.js (hàng LAM), client/gv.js (nhãn Elo).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { moSqlite, sqliteExec, dbSqlite } from '../lib/db/may.mjs';
import { kyVong, eloCau0, mucTheoElo, lamSach, ghiLam, eloKhoi, kCau, kHs, ELO_HS0 } from '../lib/elo.js';

const R = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const K = i => i.toString(16).padStart(16, '0');

test('công thức: kỳ vọng, đoán mò, điểm khởi đầu theo mức', () => {
  assert.equal(kyVong(1000, 1000), 0.5);
  assert.ok(Math.abs(kyVong(1200, 1400) - 0.2403) < 1e-3, 'câu cao hơn 200: ~24%');
  assert.ok(Math.abs(kyVong(1200, 1400, 0.25) - (0.25 + 0.75 * 0.2403)) < 1e-3, 'trắc nghiệm 4 phương án: sàn 25%');
  assert.deepEqual([1, 2, 3, 4].map(eloCau0), [800, 1000, 1200, 1400]);
  assert.equal(eloCau0(undefined), 1000);
  assert.equal(eloCau0(9), 1400);
  assert.deepEqual([700, 900, 1099, 1310, 2000].map(mucTheoElo), [1, 2, 2, 4, 4]);
  assert.ok(kCau(0) > kCau(100) && kCau(1e6) === 12, 'câu càng nhiều lượt càng ổn định');
  assert.ok(kHs(0) > kHs(100));
});

test('gói tin từ máy học sinh: bỏ mã sai dạng, điểm ngoài 0..1, câu trùng; tối đa 100', () => {
  const ds = lamSach([{ k: K(1), s: 1, m: 3, g: 0.25 }, { k: K(1), s: 0 }, { k: 'abc', s: 1 }, { k: K(2), s: 2 }, { k: K(3), s: 0.5, g: 9 }, null, 'x']);
  assert.deepEqual(ds.map(x => x.k), [K(1), K(3)]);
  assert.equal(ds[1].g, 0.5);
  assert.equal(lamSach(Array.from({ length: 300 }, (_, i) => ({ k: K(i), s: 1 }))).length, 100);
  assert.deepEqual(lamSach('x'), []);
});

async function coSo() {
  const sq = moSqlite(), exec = sqliteExec(sq), db = dbSqlite(sq);
  for (const id of ['a', 'b']) await db.from('ltt_accounts').insert({ id, role: 'student', name: id, secret_hash: 'x', khoi: '8' });
  await db.from('ltt_topics').insert({ id: 'u1', slug: 'k8-b1', title: 'Đơn thức', grade: '8', status: 'giao' });
  await db.from('ltt_topics').insert({ id: 'u2', slug: 'k9-b1', title: 'Căn', grade: '9', status: 'giao' });
  return { exec };
}

test('chỉ tính lần làm ĐẦU: làm lại, gửi trùng không đổi Elo', async () => {
  const { exec } = await coSo();
  assert.equal(await ghiLam(exec, 'a', [{ k: K(1), t: 'k8-b1', m: 2, y: 'exfb', s: 1 }]), 1);
  const q1 = (await exec('SELECT * FROM ltt_q_elo'))[0];
  assert.ok(q1.elo < 1000 && q1.n === 1 && q1.dung === 1, 'em ngang sức làm đúng: câu tụt điểm');
  const h1 = (await exec('SELECT * FROM ltt_hs_elo'))[0];
  assert.ok(h1.elo > ELO_HS0);
  assert.equal(await ghiLam(exec, 'a', [{ k: K(1), t: 'k8-b1', m: 2, s: 0 }]), 0, 'gửi lại câu đã làm: bỏ qua');
  assert.deepEqual({ ...(await exec('SELECT elo, n FROM ltt_q_elo'))[0] }, { elo: q1.elo, n: 1 });
  assert.equal((await exec('SELECT elo FROM ltt_hs_elo'))[0].elo, h1.elo);
  assert.equal(await ghiLam(exec, 'b', [{ k: K(1), t: 'k8-b1', m: 2, s: 0 }]), 1, 'em khác làm câu đó: được tính');
  assert.equal((await exec('SELECT n FROM ltt_q_elo'))[0].n, 2);
});

test('câu gắn mức 1 mà nhiều em sai: Elo leo lên, thầy thấy "khó như mức 3"', async () => {
  const { exec } = await coSo();
  for (let i = 0; i < 40; i++) {
    const id = 'h' + i;
    await exec("INSERT INTO ltt_accounts (id, role, name, secret_hash, khoi) VALUES (?, 'student', ?, 'x', '8')", [id, id]);
    await ghiLam(exec, id, [{ k: K(7), t: 'k8-b1', m: 1, y: 'exfb', s: i % 5 === 0 ? 1 : 0 }, { k: K(8), t: 'k8-b1', m: 3, y: 'ex', s: 1, g: 0.25 }]);
  }
  const E = await eloKhoi(exec, '8');
  assert.ok(mucTheoElo(E[K(7)][0]) >= 3, 'câu mức 1 chỉ 20% đúng: ' + E[K(7)][0]);
  assert.deepEqual(E[K(7)].slice(1), [40, 20, 1]);
  assert.ok(mucTheoElo(E[K(8)][0]) <= 2, 'câu mức 3 ai cũng đúng: dễ hơn mức gắn ' + E[K(8)][0]);
  assert.deepEqual(await eloKhoi(exec, '9'), {}, 'lọc theo khối của bài');
});

test('máy chủ: nhận lượt làm khi lưu, không lưu vào hồ sơ; Elo chỉ giáo viên xem', () => {
  const save = R('app/api/me/save/route.js');
  assert.match(save, /if \(lam\) delete doc\.lam;[\s\S]*sanitize\(/, 'bỏ lam trước khi gộp hồ sơ');
  assert.match(save, /ghiLam\(adminExec\(\), a\.id, lam\)/);
  assert.match(R('app/api/admin/elo/route.js'), /needTeacher\(\)/);
  const pl = R('app/api/admin/players/route.js');
  assert.match(pl, /needTeacher\(\)/);
  assert.match(pl, /LEFT JOIN ltt_hs_elo/);
  for (const f of ['app/api/sync/route.js', 'app/api/player/route.js', 'app/api/players/route.js', 'lib/xep-hang.js'])
    assert.doesNotMatch(R(f), /elo/i, f + ': học sinh không nhận Elo');
});

test('app: ghi lần đầu ở Hành trình / Thi đấu / Ôn tập / Cuối chương, gửi kèm lần lưu; thầy thấy nhãn Elo', () => {
  const app = R('client/app.js'), gv = R('client/gv.js'), real = R('client/real.js');
  assert.match(app, /LAM_MODE=\{man:1,rank:1,de:1,cc:1\}/, 'không tính Làm lại câu sai, Câu đã lưu');
  assert.match(app, /if\(!P\.wst\[q\.key\]&&LAM_MODE\[G\.mode\]&&!G\.twin\)lamAdd\(q,ok\)/, 'chỉ lần đầu, trước khi ghi wst');
  assert.match(app, /if\(lam\.length\)part\.lam=lam/);
  assert.match(app, /!xong\.has\(x\.i\)/, 'gửi xong mới xoá khỏi hàng chờ');
  assert.match(real, /api\('\/api\/admin\/elo\?khoi='/);
  assert.match(gv, /eloChip\(BK\.E\[q\.key\]/);
  assert.match(gv, /Câu lệch mức theo Elo/);
  assert.match(gv, /<th>Elo<div class="th2">chỉ thầy xem/);
});

test('câu trạm / cuối chương không gắn mức (m = 0): bắt đầu 1000, không ghi đè mức đã biết từ Thi đấu', async () => {
  const { exec } = await coSo();
  assert.equal(lamSach([{ k: K(5), s: 1, m: 0 }])[0].m, 0);
  await ghiLam(exec, 'a', [{ k: K(5), t: 'k8-b1', m: 0, s: 1 }]);
  assert.equal((await exec('SELECT muc FROM ltt_q_elo'))[0].muc, 0);
  assert.ok((await exec('SELECT elo FROM ltt_q_elo'))[0].elo < 1000, 'khởi đầu 1000 rồi tụt vì em làm đúng');
  await ghiLam(exec, 'b', [{ k: K(5), t: 'k8-b1', m: 3, s: 1 }]);
  await exec("INSERT INTO ltt_accounts (id, role, name, secret_hash, khoi) VALUES ('c', 'student', 'c', 'x', '8')");
  await ghiLam(exec, 'c', [{ k: K(5), t: 'k8-b1', m: 0, s: 1 }]);
  assert.equal((await exec('SELECT muc FROM ltt_q_elo'))[0].muc, 3);
  assert.match(R('client/app.js'), /m:G\.mode==='cc'\|\|\(G\.t&&typeof hasTram==='function'&&hasTram\(G\.t\)\)\?0:\(q\.level\|\|0\)\+1/, 'q.level đếm từ 0');
});
