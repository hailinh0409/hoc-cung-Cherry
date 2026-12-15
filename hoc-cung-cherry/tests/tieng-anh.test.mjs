// Môn Tiếng Anh (thầy giao 12/12/2026): trạm \tienganh chia bài micro theo \mannho, không chèn màn Trộn nhanh; Unit không vào Thi đấu Toán.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseBank, chiaMan } from '../lib/latex.js';

const mau = readFileSync(new URL('../../docs/tieng-anh/mau-unit.tex', import.meta.url), 'utf8');

test('Unit mẫu Tiếng Anh: đọc được, mỗi \\mannho là một bài micro, không có màn Trộn nhanh', () => {
  const r = parseBank(mau);
  assert.deepEqual(r.errors, []);
  const ds = r.trams.map(t => (chiaMan(t) || []).map(m => [m.ten, m.loai, m.qs.length]));
  assert.deepEqual(ds, [[['Từ vựng 1', 'kn', 12], ['Từ vựng 2', 'kn', 12]], [['Ngữ pháp 1', 'kn', 12], ['Tổng hợp', 'cup', 12]], []]);
  assert.ok(r.trams.every(t => t.anh));
  // cuối Unit: rương Ôn tập Unit 12–15 câu, không cảnh báo cỡ rương Toán (6–8)
  assert.ok(r.trams[2].ruong && r.trams[2].qs.length === 12);
  assert.ok(!r.warnings.some(w => /rương/.test(w.msg)));
});

test('trạm Toán có \\mannho vẫn được chèn Trộn nhanh như cũ', () => {
  const cau = i => `\\begin{ex}\n\\muc{1}\nCâu ${i}\n\\choice{\\True 1}{2}{3}{4}\n\\end{ex}\n`;
  const r = parseBank(`\\chude{T}\n\\begin{tram}{A}\n\\mannho{M1}\n${[1, 2, 3, 4, 5, 6, 7].map(cau).join('')}\\end{tram}\n`);
  assert.ok(chiaMan(r.trams[0]).some(m => m.loai === 'tron'));
});

test('máy chủ: Unit Tiếng Anh không vào Thi đấu, API nhận phần "anh" với mã a<khối>-u<số>', () => {
  assert.match(readFileSync(new URL('../lib/rut-de.js', import.meta.url), 'utf8'), /t\.phan === 'anh'\) continue/);
  const api = readFileSync(new URL('../app/api/admin/topic/route.js', import.meta.url), 'utf8');
  assert.match(api, /'chuyen-de', 'anh'\]/);
  assert.match(api, /\^a\$\{grade\}-\(u\|de\)/); // Unit a9-u1 hoặc đề ôn tập a9-de1 (13/12/2026)
});

// 13/12/2026: môn Tiếng Anh có Đề ôn tập riêng trong Luyện tập; Thi đấu và bảng Thi đấu/Thử thách tách khỏi Toán, Chăm chỉ chung
test('Tiếng Anh: đề ôn tập, Thi đấu riêng, Xếp hạng tách bảng Thi đấu/Thử thách', () => {
  const R = f => readFileSync(new URL('../client/' + f, import.meta.url), 'utf8');
  const anh = R('anh.js'), tc = R('trang-chu.js'), lt = R('luyen-tap.js'), app = R('app.js');
  assert.match(anh, /\^a\\d\+-de\(\\d\+\)\$/); // mã đề a<khối>-de<số>
  assert.match(anh, /window\.QA_MAP\.de=\[\]/); // làm đề Anh không tính nhiệm vụ đề Toán
  assert.match(tc, /if\(k==='rk'\)return window\.MON_ANH\?anhThiDau\(\):ranked\(\)/);
  assert.match(tc, /data-xm="anh"/); // 15/12/2026: hàng Toán | Tiếng Anh, mọi bảng tách theo môn
  assert.match(tc, /return xepHang\(x==='cc'\?'cc':'a'\+x\)/);
  assert.match(app, /if\(window\.MON_ANH\)w\.xa=\(w\.xa\|\|0\)\+n/); // XP tuần phần Tiếng Anh
  assert.match(lt, /if\(id==='ade'\)return anhDe\(\)/);
  assert.match(app, /function onTap\(\)\{\n  if\(window\.MON_ANH&&window\.anhDe\)return anhDe\(\)/);
});
