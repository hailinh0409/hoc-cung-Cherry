// Máy kiểm khuôn Thi đấu (scripts/kiem-khuon.mjs, thầy chốt 03/12/2026: Claude tạo khuôn → Gemini soạn → Claude kiểm, đăng).
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const goc = fileURLToPath(new URL('..', import.meta.url));
const KHUON = join(goc, '../docs/thi-dau/khuon/k8-c1-dot3-khuon.tex');
const chay = (...a) => spawnSync(process.execPath, [join(goc, 'scripts/kiem-khuon.mjs'), ...a, '--lan', '150'], { encoding: 'utf8' });
const dir = mkdtempSync(join(tmpdir(), 'khuon-'));
// "Gemini" điền lời: bỏ dấu «», giữ nội dung
const dien = s => s.replace(/«([^»]*)»/g, '$1');

test('khuôn mẫu k8-c1-dot3: không lỗi', () => {
  const r = chay(KHUON);
  assert.equal(r.status, 0, r.stdout);
  assert.match(r.stdout, /12 khuôn/);
});

test('bài Gemini giữ nguyên phần toán: không lỗi', () => {
  const f = join(dir, 'tot.tex'); writeFileSync(f, dien(readFileSync(KHUON, 'utf8')));
  const r = chay(KHUON, f);
  assert.equal(r.status, 0, r.stdout);
});

test('bắt lỗi: sửa đáp số, sửa công thức trong đề, sót «…», thêm dạng câu không dùng trong Thi đấu', () => {
  const k = readFileSync(KHUON, 'utf8');
  const thu = (ten, s, re) => { const f = join(dir, ten + '.tex'); writeFileSync(f, s); const r = chay(KHUON, f); assert.equal(r.status, 1, ten); assert.match(r.stdout, re, ten); };
  thu('dapso', dien(k).replace('\\shortans{{{k*k+a*k+b}}}', '\\shortans{{{k*k+a*k-b}}}'), /sửa phần toán của khuôn: đáp số/);
  thu('de', dien(k).replace('y\\cdot xy^{{{n}}}$', 'y\\cdot x^2y^{{{n}}}$'), /đã sửa công thức/);
  thu('sot', dien(k).replace('Tích sau bằng', '«Tích sau bằng»').replace(/Hỏi: tích sau bằng/, '«Hỏi: tích sau bằng»'), /còn chỗ «…» chưa viết/);
  const exsx = join(dir, 'exsx.tex');
  writeFileSync(exsx, '\\chude{Thử}\n\\man{1}{A}\n\\begin{exsx}\nSắp xếp.\n\\buoc{$x=1$}\n\\buoc{$x=2$}\n\\loigiai{Xong.}\n\\end{exsx}\n');
  const r = chay(exsx); assert.equal(r.status, 1); assert.match(r.stdout, /không dùng trong Thi đấu/);
});
