// Service worker (02/12/2026, máy cũ, mạng yếu): vỏ app mở ngay từ bản đã lưu và tự lấy bản mới cho lần sau;
// file hình mẫu /hm/ (địa chỉ có mã phiên bản) lưu mãi; dữ liệu học /api/ không lưu.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const sw = readFileSync(new URL('../public/sw.js', import.meta.url), 'utf8');

test('vỏ app: đưa bản đã lưu ngay, hỏi máy chủ bản mới để lưu cho lần sau', () => {
  assert.match(sw, /e\.request\.mode === 'navigate' && \(u\.pathname === '\/' \|\| u\.pathname === '\/app\.html'\)/);
  assert.match(sw, /if \(hit\) \{ e\.waitUntil\(moi\.catch\(\(\) => \{\}\)\); return hit; \}/);
  assert.match(sw, /c\.put\('\/app\.html', res\.clone\(\)\)/);
});
test('file hình mẫu có phiên bản thì lưu; /api/ không lưu', () => {
  assert.match(sw, /u\.pathname\.startsWith\('\/hm\/'\)/);
  assert.doesNotMatch(sw, /startsWith\('\/api/);
  assert.match(readFileSync(new URL('../client/hinh-mau-bang.js', import.meta.url), 'utf8'), /'\/hm\/' \+ tep \+ '\.js\?v=' \+/);
});
