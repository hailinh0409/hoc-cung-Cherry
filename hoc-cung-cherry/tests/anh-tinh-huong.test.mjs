// Ảnh đời sống \anh trong chat trạm (thầy chốt 01/12/2026): file riêng public/…/*.webp, không nhúng, mỗi ảnh ≤ 25 KB.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { parseBank } from '../lib/latex.js';

const exQ = '\\begin{ex}\nCâu?\n\\choice{\\True Đúng}{Sai \\sai{vì sai}}\n\\end{ex}';
const tram = body => parseBank('\\chude{Thử}\n\\begin{tram}{A}\n\\muctieu{x}\n' + body + '\n' + exQ + '\n\\end{tram}');

test('\\anh gắn vào màn kế tiếp như \\cherry; đường dẫn sai thì báo lỗi', () => {
  const P = tram('\\anh{tinh-huong/k8-b15.webp}{Bờ sông}\n\\cherry{Chào!}\n\\tinhchat{T}{N}');
  assert.deepEqual(P.errors, []);
  const sc = P.trams[0].chat.parts[0].screens[0];
  assert.deepEqual(sc.anh, { src: 'tinh-huong/k8-b15.webp', alt: 'Bờ sông' });
  assert.equal(sc.cherry, 'Chào!');
  assert.match(tram('\\anh{../x.png}{Ảnh}\n\\tinhchat{T}{N}').errors.map(e => e.msg).join(), /thu-muc\/ten\.webp/);
  assert.match(tram('\\anh{tinh-huong/a.webp}{}\n\\tinhchat{T}{N}').errors.map(e => e.msg).join(), /\\anh cần 2/);
  assert.match(tram('\\tinhchat{T}{N}\n\\anh{tinh-huong/a.webp}{A}').errors.map(e => e.msg).join(), /cuối phần/);
});

test('mọi ảnh \\anh trong bài trạm đều có file, mỗi file ≤ 25 KB', () => {
  const root = new URL('../', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1');
  const files = [];
  const walk = p => statSync(p).isDirectory() ? readdirSync(p).forEach(f => walk(join(p, f))) : p.endsWith('.tex') && files.push(p);
  walk(join(root, 'ngan-hang/tram'));
  for (const f of files) {
    for (const [, src] of readFileSync(f, 'utf8').matchAll(/\\anh\{([^}]*)\}/g)) {
      const file = join(root, 'public', src);
      assert.ok(existsSync(file), `${f}: thiếu ảnh public/${src}`);
      assert.ok(statSync(file).size <= 25 * 1024, `public/${src} nặng ${(statSync(file).size / 1024).toFixed(0)} KB (> 25 KB)`);
    }
  }
});
