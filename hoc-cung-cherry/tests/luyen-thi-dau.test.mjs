// Chặn học thuộc đáp án trong Thi đấu (thầy chốt 08/12/2026): câu cố định em đã làm ở phần luyện tập (P.rev) tính là đã gặp,
// không tính điểm; câu có tham số vẫn là câu mới (máy đổi số); rút câu chưa gặp ưu tiên Kho Thi đấu riêng và câu có tham số.
// lib/rank.js (hangDon), lib/rut-de.js (rutDon, rutDe, uuTien), lib/thi-dau.js (batDau: cờ cu), lib/validate.js (giữ P.rev).
import test from 'node:test';
import assert from 'node:assert/strict';
import { moSqlite, dbSqlite } from '../lib/db/may.mjs';
import { parseBank } from '../lib/latex.js';
import { instantiate, seeded } from '../lib/params.js';
import { hangDon } from '../lib/rank.js';
import { rutDon, rutDe } from '../lib/rut-de.js';
import { batDau, nopBai } from '../lib/thi-dau.js';
import { sanitize } from '../lib/validate.js';

const cau = (tid, key, { params = false, kho = false } = {}) => ({ q: { key, type: 'ex', params: params ? 1 : null }, tid, li: 0, kho });
const khoCua = l0 => ({ m: 0, all: [l0, [], [], []], rec: [[], [], [], []], old: [[], [], [], []] });
const W = [4, 0, 0, 0];
const keys = ds => ds.map(x => x.key).sort();

test('hạng câu: cố định đã luyện như cố định đã đúng (chỉ XP); có tham số đã luyện vẫn là câu mới', () => {
  assert.equal(hangDon(false, null, 3, true), 2e6);
  assert.equal(hangDon(true, null, 3, true), 0);
  assert.equal(hangDon(false, null, 3, false), 0);
  assert.equal(hangDon(false, '1|h|0', 3, true), hangDon(false, '1|h|0', 3), 'đã gặp ở Thi đấu thì theo dấu Thi đấu');
});

test('rút đề: câu cố định đã luyện chỉ ra khi cạn câu mới; câu tham số đã luyện vẫn ra như câu mới', () => {
  const kho = () => khoCua([
    ...['a0', 'a1', 'a2', 'a3'].map(k => cau('A', k)),
    ...['p0', 'p1'].map(k => cau('A', k, { params: true })),
    ...['b0', 'b1'].map(k => cau('B', k)),
  ]);
  const luyen = { a0: {}, a1: {}, a2: {}, a3: {}, p0: {}, p1: {} };
  for (let n = 0; n < 20; n++) assert.deepEqual(keys(rutDon(kho(), W, {}, 1, false, luyen)), ['b0', 'b1', 'p0', 'p1']);
  // cạn câu mới: câu cố định đã luyện vẫn ra (chỉ XP) để đủ trận
  assert.equal(rutDon(kho(), [6, 0, 0, 0], {}, 1, false, luyen).length, 6);
});

test('rút đề: câu cố định đã luyện không được làm câu thay cho câu cố định đang sai', () => {
  const kho = () => khoCua(['b0', 'b1', 'b2', 'b3', 'b4', 'b5'].map(k => cau('B', k)));
  for (let n = 0; n < 20; n++) {
    const ds = rutDon(kho(), W, { b0: '0|h|0|h' }, 1, false, { b1: {}, b2: {}, b3: {}, b4: {} });
    const thay = ds.filter(x => x.of);
    assert.equal(thay.length, 1); assert.equal(thay[0].key, 'b5');
  }
});

test('rút câu chưa gặp: Kho Thi đấu riêng trước, câu có tham số trước câu cố định', () => {
  const kho = () => khoCua([
    cau('L', 'l0'), cau('L', 'l1'), cau('L', 'lp0', { params: true }), cau('L', 'lp1', { params: true }),
    cau('K', 'k0', { kho: true }), cau('K', 'k1', { kho: true }), cau('K', 'kp0', { params: true, kho: true }),
  ]);
  for (let n = 0; n < 20; n++) {
    assert.deepEqual(keys(rutDon(kho(), [1, 0, 0, 0], {}, 1)), ['kp0'], 'câu tham số của Kho Thi đấu lên đầu');
    assert.deepEqual(keys(rutDon(kho(), [3, 0, 0, 0], {}, 1)), ['k0', 'k1', 'kp0'], 'hết Kho Thi đấu mới tới bài học');
    assert.deepEqual(keys(rutDon(kho(), [5, 0, 0, 0], {}, 1)), ['k0', 'k1', 'kp0', 'lp0', 'lp1'], 'bài học: câu tham số trước câu cố định');
    // câu tham số đã luyện vẫn mới nhưng xếp sau câu tham số chưa luyện
    assert.deepEqual(keys(rutDon(kho(), [4, 0, 0, 0], {}, 1, false, { lp0: {} })), ['k0', 'k1', 'kp0', 'lp1']);
    // Đấu 1–1, phòng lớp: cùng thứ tự ưu tiên trong nhóm câu cả nhóm chưa gặp
    assert.deepEqual(keys(rutDe(kho(), [3, 0, 0, 0], [{}, {}])), ['k0', 'k1', 'kp0']);
    assert.deepEqual(keys(rutDe(kho(), [3, 0, 0, 0], [{}, {}], true)), ['k0', 'k1', 'kp0']);
  }
});

test('lưu tiến độ: máy gửi thiếu P.rev không xoá được câu đã luyện', () => {
  const acc = { id: 'hs', role: 'student', name: 'An', khoi: '8' }, now = Date.parse('2026-12-08T03:00:00Z');
  const old = sanitize(null, { rev: { a: { box: 1 }, b: { box: 2 } } }, acc, now);
  assert.deepEqual(Object.keys(sanitize(old, { rev: {} }, acc, now + 1000).rev).sort(), ['a', 'b']);
  const n = sanitize(old, { rev: { b: { box: 3 }, c: { box: 0 } } }, acc, now + 2000).rev;
  assert.deepEqual(n, { a: { box: 1 }, b: { box: 3 }, c: { box: 0 } });
});

// Trận thật trên máy chủ: em đã luyện mọi câu của kho, chỉ câu có tham số còn tính điểm
const cauEx = i => `\\begin{ex}\nCâu ${i}: chọn $${i}$.\n\\choice{$${i + 1}$}{\\True $${i}$}{$0$}{$-1$}\n\\end{ex}`;
const SRC = ['\\chude{Thử}', '\\man{1}{Một}',
  '\\begin{exfb}', '%@ a = ngaunhien(2, 9)', 'Tính ${{a}}+1$.', '\\shortans{{{a+1}}}', '\\end{exfb}',
  ...Array.from({ length: 10 }, (_, i) => cauEx(i + 1)),
  '\\man{2}{Hai}', ...Array.from({ length: 6 }, (_, i) => cauEx(i + 20))].join('\n');
const Q = parseBank(SRC).levels.flatMap(l => l.qs);
const T0 = Date.parse('2026-12-08T03:00:00Z');

test('trận thật: câu cố định đã luyện có nhãn ôn (chỉ XP), không tính điểm; câu có tham số đã luyện vẫn tính', async () => {
  const sq = moSqlite(), db = dbSqlite(sq);
  await db.from('ltt_accounts').insert({ id: 'hs', role: 'student', name: 'An', secret_hash: 'x', khoi: '8' });
  await db.from('ltt_topics').insert({ id: 'u1', slug: 'k8-thu', title: 'Thử', grade: '8', status: 'published', source: SRC });
  const acc = { id: 'hs', role: 'student', name: 'An', khoi: '8' };
  const rev = Object.fromEntries(Q.map(q => [q.key, { box: 1, tid: 'k8-thu' }])); // luyện hết, cả câu tham số
  await db.from('ltt_players').upsert({ account_id: 'hs', data: { ...sanitize(null, {}, acc, T0), rev } });
  const st = await batDau(db, acc, { kind: 'rank' }, T0);
  const fb = Q.find(q => q.params).key, i = st.qs.findIndex(x => x.key === fb);
  assert.ok(i >= 0, 'câu tham số đã luyện được rút trước câu cố định đã luyện');
  assert.ok(!st.qs[i].lap);
  assert.equal(st.qs.filter(x => x.lap).length, st.qs.length - 1, 'câu cố định đã luyện: nhãn Ôn, chỉ tính XP');
  const de = st.qs.map((x, n) => instantiate(Q.find(q => q.key === x.key), seeded(st.seeds[n] >>> 0)));
  const ans = de.map(q => ({ k: 0, a: q.type === 'ex' ? q.opts.findIndex(o => o.ok) : q.ans[0] }));
  const r = await nopBai(db, acc, { id: st.id, ans }, T0 + 60000);
  assert.equal(r.n, 1, 'chỉ câu tham số được tính điểm');
  assert.equal(r.cu[i], false); assert.equal(r.cu.filter(Boolean).length, st.qs.length - 1);
});

test('trận thật: em Thách Đấu, kho chỉ còn câu dễ thì vẫn vào được trận (thầy chốt 22/12/2026)', async () => {
  const sq = moSqlite(), db = dbSqlite(sq);
  await db.from('ltt_accounts').insert({ id: 'hs', role: 'student', name: 'An', secret_hash: 'x', khoi: '8' });
  await db.from('ltt_topics').insert({ id: 'u1', slug: 'k8-thu', title: 'Thử', grade: '8', status: 'published', source: SRC });
  const acc = { id: 'hs', role: 'student', name: 'An', khoi: '8' };
  await db.from('ltt_players').upsert({ account_id: 'hs', data: { ...sanitize(null, {}, acc, T0), tier: 7, lp: 1200 } });
  const st = await batDau(db, acc, { kind: 'rank' }, T0);
  assert.equal(st.qs.length, 10);
});
