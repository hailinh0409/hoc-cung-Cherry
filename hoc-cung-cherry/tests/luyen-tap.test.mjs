// Trang Luyện tập và nhiệm vụ tuần (thầy chốt 05/12/2026, docs/tien-do/claude-luyen-tap.md)
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { CV, CV_LT, CV_LT_MUC } from '../lib/cherry-vang.js';

test('thưởng nhiệm vụ tuần đúng số thầy chốt', () => {
  assert.deepEqual(CV_LT, { sua: 30, tl: 50, sao: 30, de: 20, ruong: 50 }); // ×10 từ 15/12/2026
  assert.deepEqual(CV_LT_MUC, { sua: 5, tl: 1, sao: 2, de: 1 });
});

test('bù quả: rương nhiệm vụ ngày và rương tự luận chương không còn quả', () => {
  assert.equal(CV.nv, 0);
  assert.equal(CV.ruongTL, 0);
  assert.equal(CV.ruong, 20); // rương bài trạm giữ nguyên
});

test('bảng Luyện tập tách ra public/luyen-tap.js, app.html trỏ đúng phiên bản', () => {
  const html = readFileSync(new URL('../public/app.html', import.meta.url), 'utf8');
  assert.ok(existsSync(new URL('../public/luyen-tap.js', import.meta.url)));
  assert.ok(!html.includes('@@LTV@@'));
  assert.match(html, /\/luyen-tap\.js\?v=[0-9a-f]{10}/);
  const lt = readFileSync(new URL('../public/luyen-tap.js', import.meta.url), 'utf8');
  for (const f of ['ltPanel', 'bindLuyen', 'ltGiao', 'ltWeakList']) assert.ok(lt.includes(f), f);
  assert.ok(lt.includes('__ltOK=1'));
});
