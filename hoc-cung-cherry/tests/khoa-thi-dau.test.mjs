// Còn bài thầy giao chưa làm thì chưa được Thi đấu (thầy chốt 09/12/2026): lib/bai-giao.js, lib/khoa-thi-dau.js,
// lib/thi-dau.js (vào trận), lib/phong.js (tạo/vào phòng Đấu 1–1), client/app.js (màn Thi đấu khoá, nút Làm bài).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { moSqlite, dbSqlite } from '../lib/db/may.mjs';
import { sanitize } from '../lib/validate.js';
import { batDau } from '../lib/thi-dau.js';
import { tao, vao } from '../lib/phong.js';
import { baiConThieu, KHOA_TXT } from '../lib/khoa-thi-dau.js';
import { giaoKhoa, GIAO_KHOA_NGAY } from '../lib/bai-giao.js';
import { CV_GIAO_NGAY } from '../lib/cherry-vang.js';

const R = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const cauEx = i => `\\begin{ex}\nCâu ${i}: chọn $${i}$.\n\\choice{$${i + 1}$}{\\True $${i}$}{$0$}{$-1$}\n\\end{ex}`;
const SRC = ['\\chude{Thử}', '\\man{1}{Một}', ...Array.from({ length: 12 }, (_, i) => cauEx(i + 1)),
  '\\man{2}{Hai}', ...Array.from({ length: 6 }, (_, i) => cauEx(i + 20))].join('\n');
const T0 = Date.parse('2026-12-09T03:00:00Z'), NGAY = 864e5;
const iso = t => new Date(t).toISOString();

async function coSo(best = {}) {
  const db = dbSqlite(moSqlite());
  await db.from('ltt_accounts').insert({ id: 'hs', role: 'student', name: 'An', secret_hash: 'x', khoi: '8' });
  await db.from('ltt_accounts').insert({ id: 'hs2', role: 'student', name: 'Bình', secret_hash: 'x', khoi: '8' });
  await db.from('ltt_topics').insert({ id: 'u1', slug: 'k8-thu', title: 'Thử', grade: '8', status: 'published', source: SRC });
  await db.from('ltt_topics').insert({ id: 'u2', slug: 'k8-giao', title: 'Bài giao', grade: '8', status: 'published', source: SRC });
  await db.from('ltt_topics').insert({ id: 'u3', slug: 'k8-nhap', title: 'Nháp', grade: '8', status: 'draft', source: SRC });
  const acc = { id: 'hs', role: 'student', name: 'An', khoi: '8' };
  await db.from('ltt_players').upsert({ account_id: 'hs', data: { ...sanitize(null, {}, acc, T0), best } });
  await db.from('ltt_players').upsert({ account_id: 'hs2', data: { ...sanitize(null, {}, { ...acc, id: 'hs2' }, T0), best: { 'k8-giao|0': { st: 1 } } } });
  return { db, acc };
}
const giao = (db, id, topic, x = {}) => db.from('ltt_assignments').insert({ id, class: '8', topic_id: topic, levels: 1, due_at: iso(T0 + NGAY), note: '', created_at: iso(T0 - NGAY), ...x });
const P = async (db, id = 'hs') => (await db.from('ltt_players').select('data').eq('account_id', id).maybeSingle()).data.data;

test('còn bài thầy giao chưa làm: không vào được trận đơn, bài kiểm tra thăng hạng, Đấu 1–1', async () => {
  const { db, acc } = await coSo();
  await giao(db, 'g1', 'u2');
  assert.deepEqual(await baiConThieu(db, acc, await P(db), T0), [{ slug: 'k8-giao', title: 'Bài giao' }]);
  await assert.rejects(batDau(db, acc, { kind: 'rank' }, T0), e => e.tran && e.message === KHOA_TXT);
  await assert.rejects(batDau(db, acc, { kind: 'promo' }, T0), e => e.tran && e.message === KHOA_TXT);
  await assert.rejects(tao(db, acc, T0), e => e.tran && e.message === KHOA_TXT);
  // Bạn đã xong bài mở phòng; em còn bài thì không vào được
  const { id } = await tao(db, { id: 'hs2', role: 'student', name: 'Bình', khoi: '8' }, T0);
  await assert.rejects(vao(db, acc, id, T0), e => e.tran && e.message === KHOA_TXT);
});

test('làm xong bài (qua đủ màn thầy giao) thì vào thi được; màn tính là qua khi có giờ qua hoặc có sao', async () => {
  const { db, acc } = await coSo({ 'k8-giao|0': { st: 0, s: 0, t: iso(T0) } });
  await giao(db, 'g1', 'u2');
  assert.deepEqual(await baiConThieu(db, acc, await P(db), T0), []);
  const r = await batDau(db, acc, { kind: 'rank' }, T0).catch(e => e); // qua khoá (kho câu mẫu thì tuỳ, không xét ở đây)
  assert.notEqual(r.message, KHOA_TXT);
  // Thêm một bài mới chưa làm thì lại khoá; bài đó có sao là xong
  await giao(db, 'g2', 'u1');
  assert.deepEqual((await baiConThieu(db, acc, await P(db), T0)).map(x => x.slug), ['k8-thu']);
  assert.deepEqual(await baiConThieu(db, acc, { best: { 'k8-giao|0': { st: 0, t: iso(T0) }, 'k8-thu|0': { st: 2 } } }, T0), []);
});

test('giao nhiều màn hơn số màn của bài (bài không chia trạm = 1 màn): chỉ cần qua màn có thật, như máy học sinh', async () => {
  const { db, acc } = await coSo();
  await giao(db, 'g1', 'u2', { levels: 4 });
  assert.deepEqual(await baiConThieu(db, acc, { best: { 'k8-giao|0': { st: 3 } } }, T0), []);
});

test('không khoá: bài nháp, bài khối khác, bài quá hạn lâu, giáo viên', async () => {
  const { db, acc } = await coSo();
  await giao(db, 'g1', 'u3'); // bài nháp: học sinh không thấy
  await giao(db, 'g2', 'u2', { class: '9' });
  await giao(db, 'g3', 'u2', { due_at: iso(T0 - (GIAO_KHOA_NGAY + 1) * NGAY) });
  await giao(db, 'g4', 'u2', { due_at: null, created_at: iso(T0 - (CV_GIAO_NGAY + GIAO_KHOA_NGAY + 1) * NGAY) });
  assert.deepEqual(await baiConThieu(db, acc, await P(db), T0), []);
  assert.deepEqual(await baiConThieu(db, { id: 'gv', role: 'teacher' }, {}, T0), []);
});

test('mốc hết khoá: quá hạn trong 14 ngày vẫn khoá; bài không hạn tính hạn = lúc giao + 7 ngày', () => {
  assert.equal(giaoKhoa({ due: iso(T0 - (GIAO_KHOA_NGAY - 1) * NGAY) }, T0), true);
  assert.equal(giaoKhoa({ due: iso(T0 - (GIAO_KHOA_NGAY + 1) * NGAY) }, T0), false);
  assert.equal(giaoKhoa({ due: null, created: iso(T0 - 20 * NGAY) }, T0), true);
  assert.equal(giaoKhoa({ due: null, created: iso(T0 - 22 * NGAY) }, T0), false);
});

test('máy học sinh: màn Thi đấu khoá cả trận đơn và Đấu 1–1, có nút đến bài còn thiếu; gửi tiến độ trước khi vào trận', () => {
  const app = R('client/app.js'), dau = R('client/dau.js'), build = R('scripts/build-app.mjs');
  assert.match(build, /'lib\/bai-giao\.js'/);
  assert.match(app, /const hwLeft=\(\)=>[^\n]*giaoKhoa\(a,Date\.now\(\)\)/);
  assert.match(app, /const hw=hwLeft\(\),/);
  assert.match(app, /const act=hw\.length\?[^\n]*id="rHw"/);
  assert.match(app, /TRAN_MC\(\)&&!hw\.length\?`<button class="btn big dau1" id="rDau"/);
  assert.match(app, /\$\('#rHw'\)[^\n]*loadLT\(\)\.then\(ltGiao\)/);
  assert.match(app, /function startRank\(\)\{[^\n]*hwLeft\(\)\.length\)\)return ranked\(\)/);
  assert.match(app, /function dauMo\(cho\)\{if\(hwLeft\(\)\.length\)return ranked\(\)/);
  assert.match(app, /async function tranBatDau[^\n]*await guiNgay\(\)/);
  assert.equal((dau.match(/await guiNgay\(\)/g) || []).length, 2);
});
