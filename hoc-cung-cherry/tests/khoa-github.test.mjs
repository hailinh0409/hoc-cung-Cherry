import test from 'node:test';
import assert from 'node:assert/strict';
import { lamSachKhoa, loiGitHub } from '../lib/khoa-github.js';
const K = 'github_pat_11ABCdef_0123456789xyz';
test('khoá GitHub dán lẫn BOM, xuống dòng, dấu cách, nháy, Bearer vẫn dùng được', () => {
  for (const s of [K, '﻿' + K, K + '\r\n', ' ' + K + ' ', '"' + K + '"', 'Bearer ' + K, '﻿bearer  ' + K + '\n', K.slice(0, 10) + '​' + K.slice(10)])
    assert.equal(lamSachKhoa(s), K);
  assert.equal(lamSachKhoa(undefined), '');
});
test('báo lỗi GitHub dễ hiểu, kể cả khi GitHub trả trang không phải JSON', () => {
  assert.equal(loiGitHub(400, '{"message":"Bad request"}'), 'GitHub báo lỗi 400: Bad request');
  assert.equal(loiGitHub(400, '<html><body><h1>400 Bad Request</h1></body></html>'), 'GitHub báo lỗi 400: 400 Bad Request');
  assert.equal(loiGitHub(400, ''), 'GitHub báo lỗi 400');
  assert.match(loiGitHub(401, ''), /Khoá GitHub không đúng/);
});
