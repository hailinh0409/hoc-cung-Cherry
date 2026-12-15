import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { parseGiaiMau, giaiMauErrors } from '../lib/latex.js';

const inner = f => fs.readFileSync(new URL('../../docs/tu-luan/' + f, import.meta.url), 'utf8').match(/\\begin\{giaimau\}([\s\S]*?)\\end\{giaimau\}/)[1];

test('bài tự luận mẫu (hình, đại số): đọc đủ \\huong, \\goiy, \\kiemtra, không lỗi', () => {
  const h = parseGiaiMau(inner('mau-hinh-tiep-tuyen.tex'));
  assert.deepEqual(h.errors, []);
  const st = h.items.filter(x => x.k === 'buocgiai');
  assert.equal(st.length, 13);
  assert.ok(st.every(x => x.lead));
  assert.equal(st.filter(x => x.check).length, 11);
  assert.equal(st[0].hints.length, 2);
  assert.equal(st[0].check.type, 'mc');
  assert.equal(st[0].check.opts.length, 3);
  assert.ok(st[0].check.opts[0].ok && !st[0].check.opts[1].ok);
  const d = parseGiaiMau(inner('mau-dai-so-viete.tex'));
  assert.deepEqual(d.errors, []);
  const nums = d.items.filter(x => x.check && x.check.type === 'num').map(x => x.check);
  assert.deepEqual(nums.map(c => c.ans), [4, 1.25]);
  assert.deepEqual(nums.map(c => c.wrong.map(w => w.v)), [[0], [1]]);
});

test('báo lỗi \\huong, \\goiy, \\kiemtra đặt sai chỗ hoặc thiếu', () => {
  const e = parseGiaiMau('\\de{x}\\huong{a}\\buocgiai{a}{b}{c}\\kiemtra{q}{a}{b}{c}\\kiemtra{q}{=x}{c}').errors.join(' | ');
  assert.match(e, /\\huong phải đứng ngay sau một \\buocgiai/);
  assert.match(e, /\\kiemtra cần/);
  const e2 = parseGiaiMau('\\de{x}\\buocgiai{a}{b}{c}\\kiemtra{q}{=x}{c}').errors.join(' | ');
  assert.match(e2, /phải là số nguyên/);
  const e3 = parseGiaiMau('\\de{x}\\buocgiai{a}{b}{c}\\goiy{1}\\goiy{2}\\goiy{3}\\goiy{4}').errors.join(' | ');
  assert.match(e3, /tối đa 3 \\goiy/);
  // đề ôn tự luận dạng chat (04/12/2026): huongdan dùng được \huong, \goiy, \kiemtra
  assert.deepEqual(giaiMauErrors('\\begin{extl}x\\begin{huongdan}\\buocgiai{a}{b}{c}\\huong{z}\\end{huongdan}\\end{extl}'), []);
  // bài mẫu cũ không có lệnh mới vẫn đọc được
  assert.deepEqual(parseGiaiMau('\\de{x}\\buocgiai{a}{b}{c}').errors, []);
});

test('giao diện: đếm số câu của bài (dùng cho "xong c/3 câu" và lưu tiến độ)', async () => {
  const { tuLuanInfo } = await import('../client/tuluan.js');
  const raw = fs.readFileSync(new URL('../../docs/tu-luan/mau-dai-so-viete.tex', import.meta.url), 'utf8');
  assert.deepEqual({ ...tuLuanInfo(raw), errors: undefined }, { cau: 3, steps: 8, errors: undefined });
  assert.equal(tuLuanInfo('\\chude{x}\\begin{giaimau}\\de{d}\\buocgiai{a}{b}{c}\\end{giaimau}').cau, 1);
});

test('đề ôn tự luận dạng chat: \\dapso của từng ý, đáp số sai có lời giải thích, bài TL1 câu 1 không lỗi', async () => {
  const { parseBank } = await import('../lib/latex.js');
  const { cvTL } = await import('../lib/cherry-vang.js');
  const src = fs.readFileSync(new URL('../../docs/on-tu-luan/tl1-cau1.tex', import.meta.url), 'utf8');
  const P = parseBank(src);
  assert.deepEqual(P.errors, []);
  const g = parseGiaiMau(P.levels[0].qs[0].guide, true);
  assert.deepEqual(g.errors, []);
  const caus = g.items.filter(x => x.k === 'cau');
  assert.deepEqual(caus.map(x => x.ans.ans), [-100, -4500, 44, 265]);
  assert.equal(caus[2].ans.wrong.find(w => w.v === 43).ex.includes('2026^0=1'), true);
  assert.match(parseGiaiMau('\\dapso{1}\\buocgiai{a}{b}{c}', true).errors.join(' | '), /\\dapso phải đứng ngay sau một \\cau/);
  assert.match(parseGiaiMau('\\cau{a)}{x}\\dapso{abc}\\buocgiai{a}{b}{c}', true).errors.join(' | '), /phải là số nguyên/);
  assert.match(parseGiaiMau('\\cau{a)}{x}\\dapso{3}\\cau{b)}{y}\\buocgiai{a}{b}{c}', true).errors.join(' | '), /a\): có \\dapso nhưng chưa có \\buocgiai/);
  assert.deepEqual(parseGiaiMau('\\cau{a)}{x}\\dapso{3/4}{1}{vì}\\buocgiai{a}{b}{c}', true).errors, []);
  assert.deepEqual([95, 90, 89, 70, 69, 0].map(cvTL), [30, 30, 20, 20, 10, 10]);
});
