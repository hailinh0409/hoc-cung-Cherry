// Phòng thi đấu cả lớp do thầy mở (lib/phong-lop.js, thầy chốt 05/12/2026): mở theo khối + mật khẩu tuỳ chọn, tối đa 40 em,
// thầy chọn mức đề và số câu, mỗi em một trận riêng (điểm bậc bình thường), hạn nộp chung, vào muộn 2 phút, xếp hạng cả lớp.
import test from 'node:test';
import assert from 'node:assert/strict';
import { moSqlite, sqliteExec } from '../lib/db/may.mjs';
import { taoDb } from '../lib/db/d1.js';
import { parseBank } from '../lib/latex.js';
import { instantiate, seeded } from '../lib/params.js';
import { batDau, nopBai } from '../lib/thi-dau.js';
import { sanitize } from '../lib/validate.js';
import { quenElo, eloBac, ELO_LECH } from '../lib/phong.js';
import { RANK_BY_TIER } from '../lib/rank.js';
import { mo, vao, ra, moiRa, huy, batDauLop, ketThuc, trangThai, sanhLop, mixSo, bacTheoElo, xepHang,
  TOI_DA, DEM_LOP, VAO_MUON, GV_VANG, HS_VANG, KET_NGAY } from '../lib/phong-lop.js';

const cauEx = i => `\\begin{ex}\nCâu ${i}: chọn $${i}$.\n\\choice{$${i + 1}$}{\\True $${i}$}{$0$}{$-1$}\n\\end{ex}`;
const SRC = ['\\chude{Thử}', '\\man{1}{Một}', ...Array.from({ length: 12 }, (_, i) => cauEx(i + 1)),
  '\\man{2}{Hai}', ...Array.from({ length: 8 }, (_, i) => cauEx(i + 20))].join('\n');
const Q = parseBank(SRC).levels.flatMap((l, li) => l.qs.map(q => ({ q, li })));
const T0 = Date.parse('2026-12-05T03:00:00Z');
const GV = { id: 'thay', role: 'teacher', name: 'Thầy Linh' };

async function coSo(soHs = 3) {
  quenElo();
  const db = taoDb(sqliteExec(moSqlite()));
  await db.from('ltt_topics').insert({ id: 'u1', slug: 'k8-thu', title: 'Thử', grade: '8', status: 'published', source: SRC });
  await db.from('ltt_accounts').insert({ id: 'thay', role: 'teacher', username: 'thay', name: 'Thầy Linh', secret_hash: 'x' });
  const hs = [];
  const ds = Array.from({ length: soHs }, (_, i) => [`hs${i}`, `Học sinh ${i}`, '8']).concat([['k9', 'Em khối 9', '9']]);
  for (const [id, name, khoi] of ds) {
    await db.from('ltt_accounts').insert({ id, role: 'student', name, secret_hash: 'x', khoi });
    const acc = { id, role: 'student', name, khoi };
    await db.from('ltt_players').upsert({ account_id: id, data: { ...sanitize(null, {}, acc, T0), name } });
    if (khoi === '8') hs.push(acc); else hs.k9 = acc;
  }
  return { db, hs };
}
const dapAn = (st, dung) => st.qs.map((x, i) => {
  const q = instantiate(Q.find(y => y.q.key === x.key).q, seeded(st.seeds[i] >>> 0)), k = q.opts.findIndex(o => o.ok);
  return { k: 0, a: dung === true || (Array.isArray(dung) && dung[i]) ? k : (k + 1) % 4 };
});

test('cơ cấu theo số câu, mức tự động theo Elo giữa lớp, xếp hạng có đồng hạng', () => {
  assert.deepEqual(mixSo([8, 2, 0, 0], 10), [8, 2, 0, 0]);
  assert.deepEqual(mixSo([8, 2, 0, 0], 15), [12, 3, 0, 0]);
  assert.equal(mixSo([3, 3, 4, 0], 5).reduce((a, b) => a + b, 0), 5);
  assert.equal(mixSo([0, 0, 6, 4], 7)[0], 0, 'không thêm câu vào mức bậc đó không có');
  assert.equal(bacTheoElo([]), 0);
  assert.equal(bacTheoElo([eloBac(7) + ELO_LECH, eloBac(7) + ELO_LECH, 500]), 7, 'trung vị: một em yếu không kéo cả lớp xuống');
  const r = xepHang([
    { id: 'a', kq: { score: 50, nOk: 5, giay: 300 } }, { id: 'b', kq: { score: 80, nOk: 8, giay: 400 } },
    { id: 'c', kq: { score: 50, nOk: 5, giay: 330 } }, { id: 'd', kq: null }, { id: 'e', kq: { score: 50, nOk: 5, giay: 500 } },
    { id: 'f', kq: { score: 50, nOk: 6, giay: 600 } }, { id: 'g', kq: { score: 90, nOk: 9, giay: 100, bo: true } }]);
  assert.deepEqual(r.map(x => [x.id, x.hang]), [['b', 1], ['f', 2], ['a', 3], ['c', 3], ['e', 5], ['d', null], ['g', null]]);
});

test('mở phòng theo khối, mật khẩu tuỳ chọn; khối khác không vào được; chỉ giáo viên mở được', async () => {
  const { db, hs } = await coSo();
  await assert.rejects(mo(db, hs[0], { khoi: '8' }, T0), /giáo viên/);
  await assert.rejects(mo(db, GV, {}, T0), /chọn khối/);
  const { id } = await mo(db, GV, { khoi: '8', mk: '1234' }, T0);
  const s = await sanhLop(db, hs[0], T0 + 1000);
  assert.deepEqual(s.ds.map(x => [x.id, x.gv, x.mk]), [[id, 'Thầy Linh', true]]);
  assert.equal((await sanhLop(db, hs.k9, T0)).ds.length, 0, 'khối khác không thấy');
  await assert.rejects(vao(db, hs.k9, id, '1234', T0), /khối 8/);
  await assert.rejects(vao(db, hs[0], id, '', T0), /Mật khẩu/);
  await assert.rejects(vao(db, hs[0], id, '9999', T0), /Mật khẩu/);
  await vao(db, hs[0], id, ' 1234 ', T0);
  assert.equal((await sanhLop(db, hs[0], T0)).cua, id);
  assert.equal((await sanhLop(db, GV, T0)).cua, id);
  // học sinh thấy biệt danh, không thấy tên thật, không thấy mật khẩu
  const sh = await trangThai(db, hs[0], id, T0 + 1000);
  assert.equal(sh.la, 'hs'); assert.equal(sh.n, 1);
  const lo = JSON.stringify({ ...sh, id: '' }); // bỏ mã phòng: mã ngẫu nhiên thỉnh thoảng có sẵn '1234' (CI đỏ oan 31/12/2026)
  assert.equal(sh.id, id);
  assert.ok(!lo.includes('Học sinh 0') && !lo.includes('1234'));
  const st = await trangThai(db, GV, id, T0 + 1000);
  assert.equal(st.mk, '1234'); assert.equal(st.ds[0].ten, 'Học sinh 0');
  // phòng không mật khẩu
  const p2 = await mo(db, GV, { khoi: '8' }, T0);
  assert.equal((await trangThai(db, GV, id, T0)).tt, 'huy', 'mở phòng mới thì phòng chờ cũ đóng');
  await vao(db, hs[1], p2.id, undefined, T0);
});

test('tối đa 40 em; thầy mời ra; em vắng lâu tự ra; thầy vắng lâu phòng tự huỷ', async () => {
  const { db, hs } = await coSo(TOI_DA + 1);
  const { id } = await mo(db, GV, { khoi: '8' }, T0);
  for (let i = 0; i < TOI_DA; i++) await vao(db, hs[i], id, null, T0 + i);
  await assert.rejects(vao(db, hs[TOI_DA], id, null, T0 + 100), /đủ 40/);
  assert.equal((await trangThai(db, GV, id, T0 + 200)).n, TOI_DA);
  await assert.rejects(moiRa(db, hs[0], id, 'hs1'), /không phải của thầy/);
  await moiRa(db, GV, id, 'hs1');
  assert.equal((await trangThai(db, hs[1], id, T0 + 300)).tt, 'mat');
  await vao(db, hs[TOI_DA], id, null, T0 + 400);
  await ra(db, hs[2], id);
  assert.equal((await trangThai(db, GV, id, T0 + 500)).n, TOI_DA - 1);
  // các em khác không hỏi phòng 90 giây: thầy hỏi thì dọn ra; em vẫn hỏi thì ở lại
  await trangThai(db, hs[0], id, T0 + HS_VANG - 1000);
  const s = await trangThai(db, GV, id, T0 + HS_VANG + 1000);
  assert.deepEqual(s.ds.map(x => x.id), ['hs0']);
  assert.equal((await trangThai(db, hs[0], id, T0 + HS_VANG + 2000 + GV_VANG)).tt, 'huy');
  const p2 = await mo(db, GV, { khoi: '8' }, T0);
  await huy(db, GV, p2.id);
  assert.equal((await trangThai(db, GV, p2.id, T0)).tt, 'huy');
});

test('trận đầy đủ: thầy chọn mức + số câu → cả lớp làm bộ câu chung → nộp → xếp hạng; điểm bậc tính bình thường', async () => {
  const { db, hs } = await coSo(3);
  const { id } = await mo(db, GV, { khoi: '8' }, T0);
  await assert.rejects(batDauLop(db, GV, id, {}, T0), /Chưa có em/);
  for (const h of hs) await vao(db, h, id, null, T0);
  await assert.rejects(batDauLop(db, hs[0], id, {}, T0), /không phải của thầy/);
  await assert.rejects(batDauLop(db, GV, id, { so: 30, muc: 0 }, T0), /chưa đủ/);
  const bd = await batDauLop(db, GV, id, { so: 15, muc: 0 }, T0);
  assert.deepEqual(bd.mix, mixSo(RANK_BY_TIER[0], 15));
  const s = await trangThai(db, hs[0], id, T0 + 100);
  assert.equal(s.tt, 'dang'); assert.equal(s.qs.length, 15); assert.equal(Date.parse(s.bat_dau), T0 + DEM_LOP);
  assert.equal(Date.parse(s.han), T0 + DEM_LOP + s.tot * 1000);
  const ds = s.qs;
  await assert.rejects(batDau(db, hs.k9, { kind: 'rank', lop: id, qs: ds }, T0 + 1000), /không còn/);
  await assert.rejects(batDau(db, hs[0], { kind: 'rank', lop: id, qs: ds.slice(1) }, T0 + 1000), /Bộ câu/);
  const st = [];
  for (const h of hs) st.push(await batDau(db, h, { kind: 'rank', lop: id, qs: [...ds].reverse() }, T0 + 2000));
  assert.equal(st[0].tot, s.tot);
  // thoát app giữa trận: vào lại đúng trận cũ (cùng câu, cùng số)
  const lai = await batDau(db, hs[0], { kind: 'rank', lop: id, qs: ds }, T0 + DEM_LOP + 60000);
  assert.equal(lai.id, st[0].id); assert.deepEqual(lai.seeds, st[0].seeds);
  // thầy thấy ai đã vào trận
  assert.equal((await trangThai(db, GV, id, T0 + DEM_LOP + 61000)).n_vao, 3);
  const r0 = await nopBai(db, hs[0], { id: st[0].id, ans: dapAn(st[0], true) }, T0 + DEM_LOP + 100000);
  const r1 = await nopBai(db, hs[1], { id: st[1].id, ans: dapAn(st[1], false) }, T0 + DEM_LOP + 120000);
  assert.ok(r0.d > 0 && r1.d <= 0, 'điểm bậc theo bài riêng như trận thường');
  const giua = await trangThai(db, hs[0], id, T0 + DEM_LOP + 121000);
  assert.equal(giua.tt, 'dang'); assert.equal(giua.n_nop, undefined, 'học sinh không biết bạn nào đã nộp'); assert.equal(giua.toi.nop, true); assert.equal(giua.qs, null); assert.equal(giua.bang, undefined);
  await nopBai(db, hs[2], { id: st[2].id, ans: dapAn(st[2], st[2].qs.map((_, i) => i < 7)) }, T0 + DEM_LOP + 150000);
  const kq = await trangThai(db, hs[1], id, T0 + DEM_LOP + 151000);
  assert.equal(kq.tt, 'xong');
  assert.deepEqual(kq.bang.map(x => x.hang), [1, 2, 3]);
  assert.equal(kq.bang[2].la_em, 1, 'dòng của em được đánh dấu');
  assert.ok(!JSON.stringify(kq).includes('Học sinh'));
  const { data: hang } = await db.from('ltt_phong_lop_hs').select('account_id,hang').eq('phong', id);
  assert.deepEqual(Object.fromEntries(hang.map(x => [x.account_id, x.hang])), { hs0: 1, hs2: 2, hs1: 3 });
  const gv = await trangThai(db, GV, id, T0 + DEM_LOP + 152000);
  assert.deepEqual(gv.ds.map(x => x.ten), ['Học sinh 0', 'Học sinh 2', 'Học sinh 1']);
});

test('vào muộn trong 2 phút: hạn nộp chung (ít giờ hơn); quá 2 phút không vào được', async () => {
  const { db, hs } = await coSo(3);
  const { id } = await mo(db, GV, { khoi: '8' }, T0);
  await vao(db, hs[0], id, null, T0);
  await batDauLop(db, GV, id, { so: 10, muc: 0 }, T0);
  const t0 = T0 + DEM_LOP;
  assert.equal((await sanhLop(db, hs[1], t0 + 1000)).ds.length, 1, 'phòng vừa bắt đầu vẫn hiện để vào muộn');
  await vao(db, hs[1], id, null, t0 + 60000);
  const s = await trangThai(db, hs[1], id, t0 + 60000);
  const m = await batDau(db, hs[1], { kind: 'rank', lop: id, qs: s.qs }, t0 + 60000);
  assert.equal(m.tot, s.tot - 60);
  await assert.rejects(vao(db, hs[2], id, null, t0 + VAO_MUON), /quá 2 phút/);
  assert.equal((await sanhLop(db, hs[2], t0 + VAO_MUON)).ds.length, 0);
});

test('thầy Kết thúc ngay: em chưa nộp có ít phút tự nộp, sau đó chốt; em không nộp là bỏ trận', async () => {
  const { db, hs } = await coSo(3);
  const { id } = await mo(db, GV, { khoi: '8' }, T0);
  for (const h of hs) await vao(db, h, id, null, T0);
  await batDauLop(db, GV, id, { so: 10, muc: 0 }, T0);
  const ds = (await trangThai(db, hs[0], id, T0)).qs, t0 = T0 + DEM_LOP;
  const st = [];
  for (const h of hs) st.push(await batDau(db, h, { kind: 'rank', lop: id, qs: ds }, t0));
  await nopBai(db, hs[0], { id: st[0].id, ans: dapAn(st[0], true) }, t0 + 30000);
  await ketThuc(db, GV, id, t0 + 40000);
  const s = await trangThai(db, hs[1], id, t0 + 41000);
  assert.equal(s.tt, 'dang'); assert.equal(Date.parse(s.han), t0 + 40000, 'máy em thấy hạn mới thì tự nộp');
  await nopBai(db, hs[1], { id: st[1].id, ans: dapAn(st[1], false), timeUp: true }, t0 + 45000);
  assert.equal((await trangThai(db, GV, id, t0 + 46000)).tt, 'dang', 'còn chờ em chưa nộp trong lúc chờ tự nộp');
  const kq = await trangThai(db, GV, id, t0 + 40000 + KET_NGAY + 1000);
  assert.equal(kq.tt, 'xong');
  assert.deepEqual(kq.ds.map(x => [x.id, x.hang]), [['hs0', 1], ['hs1', 2], ['hs2', null]]);
});

test('rút đề phòng lớp: ưu tiên câu ít em đã gặp nhất', async () => {
  const { db, hs } = await coSo(3);
  const lv1 = Q.filter(x => x.li === 0).map(x => x.q.key);
  const lv2 = Q.filter(x => x.li === 1).map(x => x.q.key);
  // cả 3 em đã gặp mọi câu mức 2 và 4 câu mức 1 đầu; 1 em gặp thêm 4 câu mức 1 tiếp; 4 câu mức 1 cuối chưa ai gặp.
  // 8 câu mức 1 của đề: 4 câu chưa ai gặp + 4 câu chỉ 1 em gặp (không lấy câu cả 3 em đã gặp)
  for (const [i, h] of hs.entries()) {
    const rseen = Object.fromEntries([...lv2, ...lv1.slice(0, i === 0 ? 8 : 4)].map(k => [k, '1|x']));
    await db.from('ltt_players').update({ data: { ...sanitize(null, {}, h, T0), rseen } }).eq('account_id', h.id);
  }
  const { id } = await mo(db, GV, { khoi: '8' }, T0);
  for (const h of hs) await vao(db, h, id, null, T0);
  await batDauLop(db, GV, id, { so: 10, muc: 0 }, T0);
  const keys = new Set((await db.from('ltt_phong_lop').select('qs').eq('id', id).maybeSingle()).data.qs.map(x => x.key));
  assert.ok(lv1.slice(0, 4).every(k => !keys.has(k)), 'câu cả 3 em đã gặp không ra');
  assert.ok(lv1.slice(4).every(k => keys.has(k)));
});
