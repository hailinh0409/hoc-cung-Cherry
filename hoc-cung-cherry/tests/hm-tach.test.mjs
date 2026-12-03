// Hình mẫu có thao tác: học tới đâu tải tới đó (thầy chốt 02/12/2026).
// app.html không chứa mã các hình; mỗi file hình là public/hm/<tên>.js, bài cần mới tải (client/hinh-mau-bang.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { KEO_THA, hmThieu, hmCan } from '../client/hinh-mau-bang.js';

const R = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const html = R('public/app.html');
const files = readdirSync(new URL('../public/hm/', import.meta.url)).filter(f => f.endsWith('.js'));
const HM_TEP = JSON.parse(html.match(/const HM_TEP\s*=\s*(\{[^}]*\})/)[1]);
const HM_V = JSON.parse(html.match(/HM_V\s*=\s*(\{[^}]*\})/)[1]);

test('mỗi loại hình trong bảng có file riêng, app.html không chứa mã hình', () => {
  assert.deepEqual(Object.keys(HM_TEP).sort(), Object.keys(KEO_THA).sort());
  for (const [ten, tep] of Object.entries(HM_TEP)) {
    const code = R(`public/hm/${tep}.js`);
    assert.ok(code.includes(`KEO_THA[${JSON.stringify(ten)}]=`), `public/hm/${tep}.js không tự điền ${ten}`);
    const draw = KEO_THA[ten].draw.name;
    assert.ok(!new RegExp(`function ${draw}\\(`).test(html), `app.html còn mã hình ${ten} (${draw})`);
  }
  assert.equal(files.length, new Set(Object.values(HM_TEP)).size);
});

test('mã băm trong app.html khớp nội dung file hình (máy tải đúng bản mới)', () => {
  for (const f of files) assert.equal(HM_V[f.slice(0, -3)], createHash('sha1').update(R('public/hm/' + f)).digest('hex').slice(0, 10), `${f}: chạy lại node scripts/build-app.mjs`);
});

test('file hình đã hạ cấp cho máy cũ, không có regex lookbehind', async () => {
  const { transformSync } = await import('esbuild');
  for (const f of files) {
    const c = R('public/hm/' + f);
    assert.equal(transformSync(c, { loader: 'js', target: ['chrome64', 'safari12'], minifyWhitespace: true }).code.trim(), c.trim(), f);
    assert.equal(/\(\?<[=!]/.exec(c), null, f);
  }
});

test('bảng đầy đủ (kiểm thử, xem thử, artifact): không thiếu hình nào, không tải gì', () => {
  const bai = { parts: [{ screens: [{ figure: { mau: { name: 'phan-loai', params: {} } } }, { figure: { mau: { name: 'luy-thua', params: {} } } }] }] };
  assert.deepEqual(hmThieu(bai), []);
  assert.deepEqual(hmCan(bai), []); // HM_TEP rỗng ở bản đầy đủ
});

test('bài học chờ tải hình: có màn giới thiệu thì nút Bắt đầu chờ, không có thì hiện "Đang tải hình…"', () => {
  const chat = R('client/chat.js');
  assert.match(chat, /const thieuHinh = hmThieu\(topic\.chat\);/);
  assert.match(chat, /Đang tải hình…/);
  assert.match(R('client/tram.js'), /taiHinhMau\(hmCan\(t\.trams\[i\+1\]\.chat\)\)/, 'trạm kế phải được tải ngầm');
});
