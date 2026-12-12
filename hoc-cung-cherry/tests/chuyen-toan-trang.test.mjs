// Khu Chuyên Toán hai mục Đề thi / Chuyên đề (thầy chốt 12/12/2026): client/chuyen-toan.js, máy chủ nhận phan='chuyen-de'.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const src = fs.readFileSync(new URL('../client/chuyen-toan.js', import.meta.url), 'utf8');
const ct = new Function('P', src + '\nreturn { ctHSG, ctSoY, ctXong };')({ otl: { a: { y: { '0.0': {}, '0.1': {} } } } });

test('đề có "HSG" hoặc "học sinh giỏi" trong tên vào nhóm Học sinh giỏi', () => {
  assert.equal(ct.ctHSG({ title: 'Đề thi chọn HSG Toán 9 tỉnh Ninh Bình 2025–2026' }), true);
  assert.equal(ct.ctHSG({ title: 'Đề thi học sinh giỏi Toán 9 Hà Nội' }), true);
  assert.equal(ct.ctHSG({ title: 'Đề thi vào 10 chuyên Toán Hà Nội 2025–2026' }), false);
});

test('đếm ý: mỗi \\cau là một ý, câu chưa có kịch bản là một ý; ý đã xong lấy từ P.otl', () => {
  const t = { id: 'a', levels: [{ qs: [{ guide: '\\cau{a)}{x}\\buocgiai{m}{n}{p}\\cau {b)}{y}' }, { stem: 'z' }] }] };
  assert.equal(ct.ctSoY(t), 3);
  assert.equal(ct.ctXong(t), 2);
  assert.equal(ct.ctXong({ id: 'b' }), 0);
});

test('máy chủ: khu Chuyên Toán nhận Chuyên đề, khu khác không; Chuyên đề không vào Thi đấu', () => {
  const r = fs.readFileSync(new URL('../app/api/admin/topic/route.js', import.meta.url), 'utf8');
  assert.match(r, /special \? \(b\.phan === 'chuyen-de' \? 'chuyen-de' : 'on-tap'\)/);
  assert.match(r, /up\.phan === 'chuyen-de'\) return fail\('Hãy tạo đề từ khu Chuyên Toán\.'\)/);
  assert.match(fs.readFileSync(new URL('../lib/rut-de.js', import.meta.url), 'utf8'), /t\.phan === 'chuyen-de'\) continue/);
  const app = fs.readFileSync(new URL('../client/app.js', import.meta.url), 'utf8');
  assert.match(app, /const isDe=t=>t\.phan==='on-tap'\|\|t\.phan==='chuyen-de'/);
  assert.match(app, /if\(curK===CHUYEN_TOAN\)\{if\(!canOpenSpecial\(\)\)return grades\(\);show\('ontap'\);return window\.ctTrang/);
});

test('đề nhỏ chuyên đề: tên là mã + số (NN3, BĐT1), tên khác không tính', () => {
  const m = new Function(src + '\nreturn ctMa;')();
  assert.deepEqual(m({ title: 'NN3' }), ['NN', 3]);
  assert.deepEqual(m({ title: ' BĐT12 ' }), ['BĐT', 12]);
  assert.equal(m({ title: 'Phương trình nghiệm nguyên' }), null);
});

test('tên cấp ngoài cùng của chuyen-toan.js không trùng tên trong app (moi.js eval chung phạm vi: trùng là đè hàm của app)', async () => {
  const { topNames } = await import('../scripts/gv-nguon.mjs');
  const mine = topNames(src);
  const dir = new URL('../client/', import.meta.url);
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.js') && f !== 'chuyen-toan.js')) {
    const other = new Set(topNames(fs.readFileSync(new URL(f, dir), 'utf8')));
    assert.deepEqual(mine.filter(n => other.has(n)), [], f);
  }
});

test('thẻ Phương pháp (NN0, chỉ khối lythuyet) duyệt được cho học sinh', () => {
  const r = fs.readFileSync(new URL('../app/api/admin/topic/route.js', import.meta.url), 'utf8');
  assert.match(r, /publishing && !questions\.length && !\/\\\\begin\\\{lythuyet\\\}\/\.test\(text\)/);
});
