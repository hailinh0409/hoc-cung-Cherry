// Mở app vào thẳng bài thầy giao (client/vao-giao.js, 30/12/2026)
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { tinBaiMoi } from '../lib/push-core.mjs';
const src = readFileSync(new URL('../client/vao-giao.js', import.meta.url), 'utf8');
const giaoXep = new Function(src.slice(src.indexOf('const giaoXep'), src.indexOf('const giaoTopic')) + ';return giaoXep')();

test('thứ tự: còn hạn (gần nhất trước), không hạn, quá hạn (mới nhất trước)', () => {
  const now = Date.parse('2026-12-30T12:00:00Z');
  const A = [{ id: 'cu', due: '2026-12-20T14:00:00Z' }, { id: 'xa', due: '2027-01-05T14:00:00Z' }, { id: 'kh', due: null, created: '2026-12-28T00:00:00Z' },
    { id: 'gan', due: '2026-12-31T14:00:00Z' }, { id: 'moi', due: '2026-12-29T14:00:00Z' }];
  assert.deepEqual(giaoXep(A, now).map(a => a.id), ['gan', 'xa', 'kh', 'moi', 'cu']);
});
test('thông báo bài mới mở đúng bài vừa giao; sw.js báo cho app đang mở', () => {
  assert.equal(tinBaiMoi('7', 'Số hữu tỉ', null, 'k7-b1').url, '/?bai=k7-b1');
  assert.equal(tinBaiMoi('7', 'Số hữu tỉ', null).url, '/');
  assert.match(readFileSync(new URL('../public/sw.js', import.meta.url), 'utf8'), /giao: 1, bai: q\.get\('bai'\)/);
});
