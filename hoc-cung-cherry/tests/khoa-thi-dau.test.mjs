// Thầy bỏ khoá Thi đấu khi còn bài thầy giao chưa làm (12/12/2026; khoá thêm ở PR #156 chặn 31/57 em).
// Còn bài giao vẫn vào được trận đơn, Đấu 1–1 (lib/thi-dau.js, lib/phong.js) và Thử thách (client/thu-thach.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { moSqlite, dbSqlite } from '../lib/db/may.mjs';
import { sanitize } from '../lib/validate.js';
import { batDau } from '../lib/thi-dau.js';
import { tao, vao } from '../lib/phong.js';

const R = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const cauEx = i => `\\begin{ex}\nCâu ${i}: chọn $${i}$.\n\\choice{$${i + 1}$}{\\True $${i}$}{$0$}{$-1$}\n\\end{ex}`;
const SRC = ['\\chude{Thử}', '\\man{1}{Một}', ...Array.from({ length: 12 }, (_, i) => cauEx(i + 1))].join('\n');
const T0 = Date.parse('2026-12-12T03:00:00Z'), NGAY = 864e5;
const iso = t => new Date(t).toISOString();
const KHOA = /bài thầy giao/i;

test('còn bài thầy giao chưa làm: vẫn tạo/vào phòng Đấu 1–1 và vào trận, không bị chặn vì bài giao', async () => {
  const db = dbSqlite(moSqlite());
  const acc = { id: 'hs', role: 'student', name: 'An', khoi: '8' }, acc2 = { id: 'hs2', role: 'student', name: 'Bình', khoi: '8' };
  for (const a of [acc, acc2]) {
    await db.from('ltt_accounts').insert({ ...a, secret_hash: 'x' });
    await db.from('ltt_players').upsert({ account_id: a.id, data: sanitize(null, {}, a, T0) });
  }
  await db.from('ltt_topics').insert({ id: 'u2', slug: 'k8-giao', title: 'Bài giao', grade: '8', status: 'published', source: SRC });
  await db.from('ltt_assignments').insert({ id: 'g1', class: '8', topic_id: 'u2', levels: 1, due_at: iso(T0 + NGAY), note: '', created_at: iso(T0 - NGAY) });
  const r = await batDau(db, acc, { kind: 'rank' }, T0).catch(e => e);
  assert.doesNotMatch(String(r && r.message || ''), KHOA);
  const { id } = await tao(db, acc2, T0);
  assert.ok(id);
  assert.deepEqual(await vao(db, acc, id, T0), { id });
});

test('không file máy chủ nào còn nhập khoá bài giao', () => {
  for (const f of ['lib/thi-dau.js', 'lib/phong.js']) assert.doesNotMatch(R(f), /khoa-thi-dau/);
});

test('máy học sinh: màn Thi đấu không còn khoá bài giao, Thử thách mở', () => {
  const app = R('client/app.js'), tt = R('client/thu-thach.js');
  assert.doesNotMatch(app, /id="rHw"|hwLeft\(\)\.length/);
  assert.match(app, /TRAN_MC\(\)\?`<button class="btn big dau1" id="rDau"/);
  assert.doesNotMatch(tt, /Làm xong bài thầy giao để mở/);
  assert.match(app, /async function tranBatDau[^\n]*await guiNgay\(\)/);
});
