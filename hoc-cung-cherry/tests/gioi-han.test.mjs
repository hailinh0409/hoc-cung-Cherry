// Giới hạn lượt gọi /api/ (lib/gioi-han.js, worker-cherry.js)
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { gioiHan, khoaDem } from '../lib/gioi-han.js';

const SECRET = 'x'.repeat(40);
const phien = b => `${b}.${createHmac('sha256', SECRET).update(b).digest('base64url')}`;
const yc = (path, cookie, ip = '1.2.3.4') => new Request('https://a.workers.dev' + path, { headers: { cookie: cookie || '', 'cf-connecting-ip': ip } });
// giả binding Rate Limiting: đếm theo khoá, quá n lượt thì từ chối
const gia = n => { const d = new Map(); return { keys: d, limit: async ({ key }) => { d.set(key, (d.get(key) || 0) + 1); return { success: d.get(key) <= n }; } }; };

test('khoá đếm: phiên đúng chữ ký thì theo phiên (chung mạng trường không chặn nhau), cookie giả thì theo IP', () => {
  const a = khoaDem(yc('/api/x', 'cherry_s=' + phien('an')), SECRET), b = khoaDem(yc('/api/x', 'cherry_s=' + phien('binh')), SECRET);
  assert.ok(a.startsWith('s:') && b.startsWith('s:') && a !== b);
  assert.equal(khoaDem(yc('/api/x', 'cherry_s=an.gia'), SECRET), 'ip:1.2.3.4');
  assert.equal(khoaDem(yc('/api/x'), SECRET), 'ip:1.2.3.4');
});

test('vượt giới hạn: trả 429 kèm lời nhắn; ngoài /api/ và máy không có binding thì cho qua', async () => {
  const env = { GIOI_HAN: gia(2), SESSION_SECRET: SECRET }, c = 'cherry_s=' + phien('an');
  assert.equal(await gioiHan(yc('/api/a', c), env), null);
  assert.equal(await gioiHan(yc('/api/a', c), env), null);
  const r = await gioiHan(yc('/api/a', c), env);
  assert.equal(r.status, 429); assert.match((await r.json()).error, /nhanh quá/);
  assert.equal(await gioiHan(yc('/api/a', 'cherry_s=' + phien('binh')), env), null, 'em khác vẫn gọi được');
  assert.equal(await gioiHan(yc('/app.html', c), env), null, 'trang, ảnh không đếm');
  assert.equal(await gioiHan(yc('/api/a', c), {}), null, 'máy thử không có binding');
  assert.equal(await gioiHan(yc('/api/a', c), { GIOI_HAN: { limit: async () => { throw new Error('x'); } } }), null, 'binding lỗi: không chặn nhầm');
});
