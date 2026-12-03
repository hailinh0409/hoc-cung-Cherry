// Công cụ giáo viên tách ra public/gv.js (thầy chốt 02/12/2026): máy học sinh không tải, thầy đăng nhập mới tải.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { topNames } from '../scripts/gv-nguon.mjs';

const R = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const html = R('public/app.html'), gv = R('public/gv.js'), src = R('client/gv.js'), app = R('client/app.js'), real = R('client/real.js');

test('trang học sinh không chứa công cụ giáo viên', () => {
  for (const f of ['function bank(', 'function qedit(', 'function accounts(', 'function track(', 'function parentReport(']) {
    assert.ok(!html.includes(f), `public/app.html còn ${f}`);
    assert.ok(gv.includes(f), `public/gv.js thiếu ${f}`);
  }
});

test('thầy đăng nhập thì tải gv.js đúng bản (mã băm khớp nội dung)', () => {
  const v = html.match(/\/gv\.js\?v=([0-9a-f]{10})/);
  assert.ok(v, 'app.html không có đường tải /gv.js?v=…');
  assert.equal(v[1], createHash('sha1').update(gv).digest('hex').slice(0, 10), 'mã băm cũ: chạy lại node scripts/build-app.mjs');
  assert.ok(/TEACHER\?loadGV\(\)/.test(real), 'client/real.js: onLogin phải tải công cụ giáo viên khi là thầy');
});

test('mọi hàm, hằng của gv.js được gắn lên window', () => {
  const names = topNames(src);
  for (const n of ['bank', 'qedit', 'tOpts', 'cleanPaste', 'repGroups', 'reportsPage', 'asgForm', 'track', 'accounts', 'saveText', 'qBlocks', 'parseOne', 'editQ', 'pasteNew', 'bankNewDe'])
    assert.ok(names.includes(n), `thiếu ${n}`);
  assert.ok(gv.includes('Object.assign(window,{') && gv.includes('window.__gvOK=1'));
});

test('trạng thái dùng chung (QE, BANKON) khai báo ở app, không ở gv.js', () => {
  assert.ok(/let QE=null,BANKON=false/.test(app));
  assert.ok(!/^let (QE|BANKON)\b/m.test(src));
});

test('gv.js đã hạ cấp cho máy cũ, không có regex lookbehind', async () => {
  const { transformSync } = await import('esbuild');
  const again = transformSync(gv, { loader: 'js', target: ['chrome64', 'safari12'], minifyWhitespace: true }).code;
  assert.equal(again.trim(), gv.trim());
  assert.equal(/\(\?<[=!]/.exec(gv), null);
});
