// Lớp nối D1 (lib/db/d1.js, 03/12/2026): chạy trên SQLite thật (node:sqlite) với đúng cấu trúc bảng migrations/,
// thử mọi kiểu câu app đang gọi (app/api, lib/*): kết quả phải giống supabase-js.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { moSqlite, dbSqlite } from '../lib/db/may.mjs';

const moi = () => dbSqlite(moSqlite());
const sha1 = s => createHash('sha1').update(s).digest('hex');

test('tài khoản: thêm (tự sinh id, mặc định), tìm theo nhiều eq, đúng/sai và JSON đọc lại đúng kiểu', async () => {
  const db = moi();
  assert.deepEqual(await db.from('ltt_accounts').insert({ role: 'student', name: 'An', name_norm: 'an', name_plain: 'an', khoi: '8', mon: ['toan'], secret_hash: 'x', is_default: true }), { data: null, error: null });
  const { data } = await db.from('ltt_accounts').select('id,name,mon,is_default,reset_req,active,fails,locked_until').eq('role', 'student').eq('active', true).eq('name_norm', 'an').eq('khoi', '8');
  assert.equal(data.length, 1);
  assert.match(data[0].id, /^[0-9a-f-]{36}$/);
  assert.deepEqual({ ...data[0], id: 0 }, { id: 0, name: 'An', mon: ['toan'], is_default: true, reset_req: false, active: true, fails: 0, locked_until: null });
  const one = await db.from('ltt_accounts').select('name').eq('id', data[0].id).maybeSingle();
  assert.deepEqual(one.data, { name: 'An' });
  assert.equal((await db.from('ltt_accounts').select('id').eq('id', 'khong-co').maybeSingle()).data, null);
  // update rồi eq null
  await db.from('ltt_accounts').update({ fails: 3, locked_until: null, active: false }).eq('id', data[0].id).eq('role', 'student');
  const sau = (await db.from('ltt_accounts').select('fails,active').eq('locked_until', null)).data;
  assert.deepEqual(sau, [{ fails: 3, active: false }]);
});

test('trùng khoá trả error.code 23505 như Postgres; upsert ghi đè; onConflict', async () => {
  const db = moi();
  await db.from('ltt_settings').insert({ key: 'k', value: { a: 1 } });
  const r = await db.from('ltt_settings').insert({ key: 'k', value: { a: 2 } });
  assert.equal(r.error.code, '23505');
  await db.from('ltt_settings').upsert({ key: 'k', value: { a: 3 }, updated_at: '2026-12-03T00:00:00.000Z' });
  assert.deepEqual((await db.from('ltt_settings').select('value,updated_at').eq('key', 'k').maybeSingle()).data, { value: { a: 3 }, updated_at: '2026-12-03T00:00:00.000Z' });
  await db.from('ltt_accounts').insert({ id: 'a1', role: 'student', name: 'A', secret_hash: 'x' });
  await db.from('ltt_push_subs').upsert({ endpoint: 'e1', account_id: 'a1', sub: { endpoint: 'e1' } }, { onConflict: 'endpoint' });
  await db.from('ltt_push_subs').upsert({ endpoint: 'e1', account_id: 'a1', sub: { endpoint: 'e1', v: 2 } }, { onConflict: 'endpoint' });
  assert.deepEqual((await db.from('ltt_push_subs').select('sub')).data, [{ sub: { endpoint: 'e1', v: 2 } }]);
});

test('update…eq(updated_at).select(): khoá lạc quan trả dòng đã sửa; không khớp thì mảng rỗng', async () => {
  const db = moi();
  await db.from('ltt_settings').insert({ key: 'chat', value: [8], updated_at: 't1' });
  const a = await db.from('ltt_settings').update({ value: [8, 9], updated_at: 't2' }).eq('key', 'chat').eq('updated_at', 't1').select('key');
  assert.deepEqual(a.data, [{ key: 'chat' }]);
  const b = await db.from('ltt_settings').update({ value: [] , updated_at: 't3' }).eq('key', 'chat').eq('updated_at', 't1').select('key');
  assert.deepEqual(b.data, []);
});

test('người chơi: cột JSON, đọc khoá trong JSON (x:data->khoa), in với danh sách dài (> 100 tham số D1)', async () => {
  const db = moi(), ids = [];
  for (let i = 0; i < 130; i++) {
    const id = 'p' + i; ids.push(id);
    await db.from('ltt_accounts').insert({ id, role: 'student', name: 'B' + i, secret_hash: 'x' });
    await db.from('ltt_players').upsert({ account_id: id, data: { name: 'B' + i, xp: i, follow: i % 2 ? ['p0'] : [], best: { a: { s: i } } }, saved_at: 'now' });
  }
  const { data } = await db.from('ltt_players').select('account_id,mau,name:data->name,xp:data->xp,follow:data->follow,thieu:data->khong_co').in('account_id', ids);
  assert.equal(data.length, 130);
  const p3 = data.find(r => r.account_id === 'p3');
  assert.deepEqual(p3, { account_id: 'p3', mau: false, name: 'B3', xp: 3, follow: ['p0'], thieu: null });
  assert.deepEqual((await db.from('ltt_players').select('data').eq('account_id', 'p5').maybeSingle()).data.data.best, { a: { s: 5 } });
  assert.deepEqual((await db.from('ltt_players').select('account_id').in('account_id', [])).data, []);
  await db.from('ltt_players').delete().in('account_id', ids.slice(0, 100));
  assert.equal((await db.from('ltt_players').select('account_id')).data.length, 30);
});

test('bài: bảng liên kết topic:ltt_topics(slug), like, order nhiều cột, trigger updated_at', async () => {
  const db = moi();
  await db.from('ltt_topics').insert([{ id: 't1', slug: 'k8-b1', title: 'Đơn thức', grade: '8', status: 'published', sort: 2 }, { id: 't2', slug: 'k8-b2', grade: '8', sort: 1 }]);
  await db.from('ltt_assignments').insert({ class: '8', topic_id: 't1', levels: 2, due_at: null, note: '' });
  const asg = (await db.from('ltt_assignments').select('id,class,levels,due_at,note,created_at,topic:ltt_topics(slug)')).data[0];
  assert.deepEqual(asg.topic, { slug: 'k8-b1' });
  assert.match(asg.created_at, /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/);
  const t3 = (await db.from('ltt_assignments').select('topic:ltt_topics(slug,title,status)')).data[0].topic;
  assert.deepEqual(t3, { slug: 'k8-b1', title: 'Đơn thức', status: 'published' });
  assert.deepEqual((await db.from('ltt_topics').select('slug').like('slug', 'k8-%').order('grade').order('sort')).data.map(r => r.slug), ['k8-b2', 'k8-b1']);
  assert.deepEqual((await db.from('ltt_topics').select('slug').like('slug', 'k8_b%')).data, [], '_ là chữ thường, không phải kí tự đại diện');
  const truoc = (await db.from('ltt_topics').select('updated_at').eq('id', 't2').maybeSingle()).data.updated_at;
  await new Promise(r => setTimeout(r, 5));
  await db.from('ltt_topics').update({ title: 'Đa thức' }).eq('id', 't2');
  const sau = (await db.from('ltt_topics').select('updated_at').eq('id', 't2').maybeSingle()).data.updated_at;
  assert.ok(sau > truoc, 'quên đặt updated_at thì tự đặt');
  await db.from('ltt_topics').update({ title: 'x', updated_at: '2030-01-01T00:00:00.000Z' }).eq('id', 't2');
  assert.equal((await db.from('ltt_topics').select('updated_at').eq('id', 't2').maybeSingle()).data.updated_at, '2030-01-01T00:00:00.000Z', 'đặt rồi thì giữ');
});

test('hình: hash tự tính = sha1(tikz); đếm (count head); order desc nulls last + limit', async () => {
  const db = moi();
  await db.from('ltt_figures').insert({ tikz: 'A', svgz: 'z', error: null });
  await db.from('ltt_figures').insert({ tikz: 'B', svgz: null, error: 'loi' });
  assert.deepEqual((await db.from('ltt_figures').select('svgz').eq('hash', sha1('A')).maybeSingle()).data, { svgz: 'z' });
  assert.equal((await db.from('ltt_figures').select('hash', { count: 'exact', head: true })).count, 2);
  const r = await db.from('ltt_figures').select('updated_at').order('updated_at', { ascending: false, nullsFirst: false }).limit(1).maybeSingle();
  assert.match(r.data.updated_at, /Z$/);
  await db.from('ltt_figures').delete().eq('hash', sha1('B'));
  assert.equal((await db.from('ltt_figures').select('hash', { count: 'exact', head: true })).count, 1);
});

test('báo lỗi: in để sửa nhiều dòng, xoá học sinh mẫu bằng like', async () => {
  const db = moi();
  await db.from('ltt_accounts').insert({ id: 'a', role: 'student', name: 'Mẫu', name_norm: 'mẫu:1', secret_hash: 'x' });
  await db.from('ltt_reports').insert({ id: 'r1', account_id: 'a', topic_slug: 'k8-b1', qkey: 'q', kind: 'de', note: '', snap: { q: 1 }, status: 'moi' });
  await db.from('ltt_reports').update({ status: 'xong', resolved_at: 'x' }).in('id', ['r1', 'r2']);
  assert.deepEqual((await db.from('ltt_reports').select('status,snap')).data, [{ status: 'xong', snap: { q: 1 } }]);
  await db.from('ltt_players').upsert({ account_id: 'a', data: {}, mau: true });
  await db.from('ltt_players').delete().eq('mau', true);
  await db.from('ltt_accounts').delete().eq('role', 'student').like('name_norm', 'mẫu:%');
  assert.equal((await db.from('ltt_accounts').select('id')).data.length, 0);
});

test('lỗi SQL không ném ra ngoài: trả { error } như supabase-js', async () => {
  const db = moi();
  const r = await db.from('ltt_reports').insert({ account_id: 'khong-co', topic_slug: 's', qkey: 'q', kind: 'de' });
  assert.ok(r.error, 'khoá ngoại sai');
  assert.throws(() => db.from('bang_la'), /Bảng chưa khai báo/);
});
