// Ngân sách dung lượng app (thầy dặn 01/12/2026: không để mỗi tính năng lại nặng thêm nhiều).
// public/app.html là thứ máy học sinh tải mỗi lần app cập nhật. Đo cỡ đã nén gzip (gần với cỡ tải thật qua mạng).
// Vượt ngân sách: tìm chỗ phình (ảnh nhúng, mã không dùng…) trước khi nâng số này.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

const NGAN_SACH_KB = 330; // 01/12/2026: 298 KB; 02/12/2026: 328,6 → 298,8 KB (bỏ Soạn bằng Gemini, tách công cụ giáo viên ra public/gv.js); → 263,2 KB (hình mẫu tải khi bài cần, public/hm/)
const html = readFileSync(new URL('../public/app.html', import.meta.url));

test('app.html nằm trong ngân sách dung lượng (gzip)', () => {
  const kb = gzipSync(html, { level: 9 }).length / 1024;
  assert.ok(kb <= NGAN_SACH_KB, `public/app.html nén còn ${kb.toFixed(0)} KB, vượt ngân sách ${NGAN_SACH_KB} KB`);
});

test('không nhúng ảnh lớn vào trang (ảnh để ở public/, máy tải riêng và nhớ đệm)', () => {
  const big = [...html.toString('utf8').matchAll(/data:image\/[a-z+]+;base64,[A-Za-z0-9+/=]+/g)].filter(m => m[0].length > 8 * 1024);
  assert.equal(big.length, 0, `có ${big.length} ảnh nhúng lớn hơn 8 KB trong public/app.html`);
});

// Máy yếu tốn thời gian đọc mã theo dung lượng GỐC, không theo cỡ nén (02/12/2026, thầy: iPhone 8, Android cũ phải mượt).
// 02/12/2026: 965 KB (sau khi bỏ MathJax khỏi máy học sinh, client/ct-gia.js).
// 04/12/2026: 1000,0 KB sau Đấu 1–1; +0,2 KB (chờ tải đủ công thức trước trận) → nâng 1005 KB, thầy được báo.
// 04/12/2026: đề ôn tự luận dạng chat: thầy chọn không nâng ngân sách, luồng chat tách ra public/on-tu-luan.js (tải khi mở đề).
// 05/12/2026: câu sai Thi đấu vào Làm lại câu sai (thầy chốt) +1,2 KB sau khi đã thu gọn → nâng 1006 KB, thầy được báo.
// 08/12/2026: build giữ chữ Việt nguyên dạng (esbuild charset utf8, scripts/build-app.mjs): 1006,6 → 902 KB. Giữ ngân sách 1006 KB.
const NGAN_SACH_GOC_KB = 1006;
test('app.html nằm trong ngân sách dung lượng gốc (máy yếu đọc mã theo cỡ này)', () => {
  const kb = html.length / 1024;
  assert.ok(kb <= NGAN_SACH_GOC_KB, `public/app.html gốc ${kb.toFixed(0)} KB, vượt ngân sách ${NGAN_SACH_GOC_KB} KB`);
});
