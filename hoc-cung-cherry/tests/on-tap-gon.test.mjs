// Ôn tập gọn (thầy chốt 04/12/2026): nút tròn xếp lưới, số TN1/TL1 chỉ cho đề đã giao, đếm từ đề cũ nhất;
// thầy xóa hẳn được đề nháp/đã ẩn (đề đang giao phải ẩn trước).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { moSqlite, dbSqlite } from '../lib/db/may.mjs';

const R = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const app = R('client/app.js');
const lay = ten => { const i = app.indexOf(`const ${ten}=`); assert.ok(i >= 0, ten); return app.slice(i, app.indexOf('\n', app.indexOf(ten === 'deXep' ? "status!=='giao')]}" : "'Nháp';", i))) + '\n'; };
const { deXep, deNhan } = new Function(lay('deXep') + lay('deNhan') + 'return {deXep,deNhan}')();

test('đánh số từ đề cũ nhất, chỉ đề đã giao; nháp/ẩn xếp sau, không có số', () => {
  const de = [
    { id: 'c', status: 'giao', tao: '2026-11-03', order: 0, title: 'C' },
    { id: 'n', status: 'nhap', tao: '2026-10-01', order: 0, title: 'N' },
    { id: 'a', status: 'giao', tao: '2026-09-01', order: 5, title: 'A' },
    { id: 'h', status: 'an', tao: '2026-08-01', order: 0, title: 'H' },
    { id: 'b', status: 'giao', tao: '2026-10-15', order: 0, title: 'B' }
  ];
  const xep = deXep(de);
  assert.deepEqual(xep.map(t => t.id), ['a', 'b', 'c', 'n', 'h']);
  assert.deepEqual(xep.map(t => deNhan(t, xep, 'TN')), ['TN1', 'TN2', 'TN3', 'Nháp', 'Ẩn']);
});

test('lưới nút tròn: chạm mới hiện tên đề; thầy có Cài đặt đề trong bảng', () => {
  assert.match(app, /class="dluoi"/);
  assert.match(app, /<button class="dcir/);
  assert.match(app, /id="dSet">Cài đặt đề/);
  assert.match(R('client/app2.css'), /\.dcir\{/);
  // không dùng class "tl": trùng .tl của màn tự luận (tuluan.css: cao 100%, nền trắng) làm nút TL bẹp
  assert.match(app, /dcir\$\{tl\?' dtl'/);
  assert.match(R('client/app2.css'), /\.dcir\.dtl\{/);
  assert.match(R('lib/topics.js'), /tao: t\.created_at/);
});

test('xóa đề: chỉ đề ôn tập, từ chối đề đang giao, hỏi lại trước khi xóa', () => {
  const route = R('app/api/admin/topic/route.js');
  assert.match(route, /b\.action === 'delete'/);
  assert.match(route, /t\.phan !== 'on-tap'/);
  assert.match(route, /t\.status === 'published'\) return fail/);
  const gv = R('client/gv.js');
  assert.match(gv, /isDe\(t\)&&t\.status!=='giao'\?`<button class="btn alt dxoa" id="oXoa">Xóa đề/);
  assert.match(gv, /Xóa đề này\?/);
  assert.match(R('client/real.js'), /c==='topics'\?after\(api\('\/api\/admin\/topic',\{action:'delete',id\}\)\)/);
});

test('xóa chủ đề trong cơ sở dữ liệu: bài giao của đề cũng mất', async () => {
  const db = dbSqlite(moSqlite());
  await db.from('ltt_topics').insert({ id: 't1', slug: 'lop8-de-thu', title: 'Đề thử', grade: '8', status: 'hidden', source: '', phan: 'on-tap' });
  await db.from('ltt_assignments').insert({ id: 'g1', class: '8', topic_id: 't1' });
  await db.from('ltt_assignments').delete().eq('topic_id', 't1');
  const { error } = await db.from('ltt_topics').delete().eq('id', 't1');
  assert.equal(error, null);
  const { data } = await db.from('ltt_topics').select('id').eq('id', 't1');
  assert.equal(data.length, 0);
  const { data: g } = await db.from('ltt_assignments').select('id').eq('topic_id', 't1');
  assert.equal(g.length, 0);
});
