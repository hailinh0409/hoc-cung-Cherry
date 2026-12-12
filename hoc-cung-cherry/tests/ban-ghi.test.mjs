// Đấu 1–1 với bản ghi trận (thầy chốt 12/12/2026, lib/phong.js ghepBanGhi): phòng chờ 20 giây không ai vào thì chủ phòng đấu với
// bản ghi một trận thật của bạn cùng khối; bạn tiến dần theo thời gian bản ghi; em nộp xong là công bố; bạn có bản ghi không bị
// cộng thắng/thua; máy em không nhận đáp án từng câu của bạn.
import test from 'node:test';
import assert from 'node:assert/strict';
import { moSqlite, sqliteExec } from '../lib/db/may.mjs';
import { taoDb } from '../lib/db/d1.js';
import { parseBank } from '../lib/latex.js';
import { instantiate, seeded } from '../lib/params.js';
import { batDau, nopBai } from '../lib/thi-dau.js';
import { sanitize } from '../lib/validate.js';
import { tao, vao, moiBan, trangThai, quenElo, ghepBanGhi, chonBanGhi, kqBanGhi, GHI_CHO, GHI_MOI, DEM } from '../lib/phong.js';
import { quenKho } from '../lib/rut-de.js';

const cauEx = i => `\\begin{ex}\nCâu ${i}: chọn $${i}$.\n\\choice{$${i + 1}$}{\\True $${i}$}{$0$}{$-1$}\n\\end{ex}`;
const SRC = ['\\chude{Thử}', '\\man{1}{Một}', ...Array.from({ length: 12 }, (_, i) => cauEx(i + 1)),
  '\\man{2}{Hai}', ...Array.from({ length: 8 }, (_, i) => cauEx(i + 20))].join('\n');
const Q = parseBank(SRC).levels.flatMap((l, li) => l.qs.map(q => ({ q, li })));
const T0 = Date.parse('2026-12-04T03:00:00Z');

async function coSo() {
  quenElo(); quenKho();
  const db = taoDb(sqliteExec(moSqlite()));
  await db.from('ltt_topics').insert({ id: 'u1', slug: 'k8-thu', title: 'Thử', grade: '8', status: 'published', source: SRC });
  const hs = {};
  for (const [id, name, khoi] of [['an', 'An', '8'], ['binh', 'Bình', '8'], ['chi', 'Chi', '8'], ['dung', 'Dũng', '9']]) {
    await db.from('ltt_accounts').insert({ id, role: 'student', name, secret_hash: 'x', khoi });
    const acc = { id, role: 'student', name, khoi };
    await db.from('ltt_players').upsert({ account_id: id, data: { ...sanitize(null, {}, acc, T0), name, nick: name + 'Nick' } });
    hs[id] = acc;
  }
  return { db, hs };
}
const dapAn = (st, dung) => st.qs.map((x, i) => {
  const q = instantiate(Q.find(y => y.q.key === x.key).q, seeded(st.seeds[i] >>> 0)), k = q.opts.findIndex(o => o.ok);
  return { k: 0, a: dung(i) ? k : (k + 1) % 4 };
});
// Bình đánh một trận Thi đấu thường (đúng 6/10 câu, nộp sau 200 giây): bản ghi để An đấu
async function banGhiBinh(db, hs, t = T0 - 86400000) {
  const st = await batDau(db, hs.binh, { kind: 'rank' }, t);
  const r = await nopBai(db, hs.binh, { id: st.id, ans: dapAn(st, i => i < 6) }, t + 200000);
  return { st, r };
}

test('chưa đủ 20 giây, hay vừa mời bạn, thì chưa ghép bản ghi; chưa có bản ghi thì báo', async () => {
  const { db, hs } = await coSo();
  const { id } = await tao(db, hs.an, T0);
  assert.equal((await trangThai(db, hs.an, id, T0)).ghi_luc, T0 + GHI_CHO, 'máy chủ báo giờ sẽ ghép bản ghi');
  await assert.rejects(ghepBanGhi(db, hs.an, id, T0 + 5000), /chờ bạn/);
  await assert.rejects(ghepBanGhi(db, hs.an, id, T0 + GHI_CHO), /Chưa có bản ghi/);
  await banGhiBinh(db, hs);
  await moiBan(db, hs.an, id, 'chi', T0 + 10000, async () => {});
  assert.equal((await trangThai(db, hs.an, id, T0 + 10000)).ghi_luc, T0 + 10000 + GHI_MOI, 'vừa mời bạn: chờ bạn đó thêm');
  await assert.rejects(ghepBanGhi(db, hs.an, id, T0 + GHI_CHO), /chờ bạn/);
  await assert.rejects(ghepBanGhi(db, hs.binh, id, T0 + GHI_MOI + 10000), /chủ phòng/);
  // có bạn vào rồi thì thôi
  await vao(db, hs.chi, id, T0 + 20000);
  await assert.rejects(ghepBanGhi(db, hs.an, id, T0 + GHI_MOI + 10000), /Đã có bạn/);
});

test('trận đầy đủ với bản ghi: đúng bộ câu của bản ghi, bạn tiến dần theo thời gian, nộp xong công bố ngay', async () => {
  const { db, hs } = await coSo();
  const { st: stB, r: rB } = await banGhiBinh(db, hs);
  // khối khác, chính em: không lấy bản ghi
  assert.equal(await chonBanGhi(db, hs.binh, T0), null, 'không lấy bản ghi của chính em');
  assert.equal(await chonBanGhi(db, hs.dung, T0), null, 'không lấy bản ghi khác khối');
  const { id } = await tao(db, hs.an, T0);
  await ghepBanGhi(db, hs.an, id, T0 + GHI_CHO);
  const t1 = T0 + GHI_CHO, bd = t1 + DEM;
  const s = await trangThai(db, hs.an, id, t1 + 100);
  assert.equal(s.tt, 'dang');
  assert.equal(s.khach.ghi, 1); assert.equal(s.khach.the.name, 'BìnhNick'); assert.equal(s.khach.kq, null);
  assert.deepEqual(s.qs.map(x => x.key).sort(), stB.qs.map(x => x.key).sort(), 'đúng bộ câu của trận Bình');
  assert.ok(!JSON.stringify(s).includes('"ok"'), 'không gửi đúng/sai từng câu của bạn xuống máy em');
  // An vào trận lúc đếm ngược (đúng hết, nộp sau 210 giây)
  const sa = await batDau(db, hs.an, { kind: 'rank', phong: id, qs: s.qs }, t1 + 1000);
  // bạn đang làm câu giữa trận, nộp sau 200 giây như bản ghi
  const s2 = await trangThai(db, hs.an, id, bd + 100000);
  assert.equal(s2.khach.nop, false); assert.equal(s2.khach.cau, 5); assert.equal(s2.khach.n, 10);
  assert.equal((await trangThai(db, hs.an, id, bd + 201000)).khach.nop, true);
  const ra = await nopBai(db, hs.an, { id: sa.id, ans: dapAn(sa, () => true) }, bd + 210000);
  const kq = await trangThai(db, hs.an, id, bd + 211000);
  assert.equal(kq.tt, 'xong'); assert.equal(kq.thang, 'chu');
  assert.equal(kq.chu.kq.score, ra.dau.score);
  assert.deepEqual({ ...kq.khach.kq }, kqBanGhi({ ...(await db.from('ltt_tran').select('*').eq('id', stB.id).maybeSingle()).data }));
  assert.equal(kq.khach.kq.nOk, 6); assert.equal(kq.khach.kq.giay, rB.giay);
  const dk = async x => (await db.from('ltt_players').select('data').eq('account_id', x).maybeSingle()).data.data.dk;
  assert.deepEqual(await dk('an'), { w: 1, d: 0, l: 0 });
  assert.equal(await dk('binh'), undefined, 'bạn có bản ghi không bị cộng thắng/thua');
  // nộp trước giờ bản ghi nộp: công bố ngay, không chờ
  const { id: id2 } = await tao(db, hs.chi, bd);
  await ghepBanGhi(db, hs.chi, id2, bd + GHI_CHO);
  const q2 = (await trangThai(db, hs.chi, id2, bd + GHI_CHO)).qs, b2 = bd + GHI_CHO + DEM;
  const sc = await batDau(db, hs.chi, { kind: 'rank', phong: id2, qs: q2 }, b2);
  await nopBai(db, hs.chi, { id: sc.id, ans: dapAn(sc, () => false) }, b2 + 30000);
  const k2 = await trangThai(db, hs.chi, id2, b2 + 31000);
  assert.equal(k2.tt, 'xong'); assert.equal(k2.thang, 'khach', 'sai hết thì thua bản ghi');
  assert.deepEqual(await dk('chi'), { w: 0, d: 0, l: 1 });
  // bản ghi Bình An đã gặp đủ câu: lần sau không lấy lại
  assert.equal(await chonBanGhi(db, hs.an, bd + 200000), null);
});

test('bản ghi bỏ dở hoặc quá cũ thì không dùng', async () => {
  const { db, hs } = await coSo();
  const st = await batDau(db, hs.binh, { kind: 'rank' }, T0 - 1000);
  await nopBai(db, hs.binh, { id: st.id, ans: [], quit: true, bo: true }, T0);
  assert.equal(await chonBanGhi(db, hs.an, T0 + 1000), null, 'trận bỏ dở');
  const { db: db2, hs: hs2 } = await coSo();
  await banGhiBinh(db2, hs2, T0 - 61 * 86400000);
  assert.equal(await chonBanGhi(db2, hs2.an, T0), null, 'quá 60 ngày');
});
