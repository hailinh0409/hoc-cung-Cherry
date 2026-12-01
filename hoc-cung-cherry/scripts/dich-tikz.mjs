// Dịch một khối TikZ thành SVG nén (gzip, base64) như cột svgz của bảng ltt_figures.
// Dùng chung cho scripts/dung-hinh.mjs (ghi Supabase) và scripts/nap-seed-may.mjs (dữ liệu giả trên máy, không ghi Supabase).
// Cần: xelatex; pdftocairo (poppler) hoặc dvisvgm (có sẵn trong TeX Live).
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import { wrapFigure } from '../lib/figcode.js';

export const sha1 = c => crypto.createHash('sha1').update(c, 'utf8').digest('hex');
export const has = cmd => { try { execFileSync(cmd, ['-v'], { stdio: 'ignore' }); return true; } catch (e) { return e.code !== 'ENOENT'; } };

// Trả về { svgz } hoặc { error } (dòng lỗi đầu tiên trong h.log)
export function compileTikz(block, { usePdf = has('pdftocairo') } = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'ltt-'));
  writeFileSync(join(dir, 'h.tex'), wrapFigure(block));
  try {
    execFileSync('xelatex', ['-interaction=nonstopmode', '-halt-on-error', ...(usePdf ? [] : ['-no-pdf']), 'h.tex'], { cwd: dir, stdio: 'pipe', timeout: 60000 });
  } catch {
    const log = existsSync(join(dir, 'h.log')) ? readFileSync(join(dir, 'h.log'), 'utf8') : '';
    const m = log.split('\n').findIndex(l => l.startsWith('!'));
    return { error: m >= 0 ? log.split('\n').slice(m, m + 3).join(' ').slice(0, 300) : 'Lỗi biên dịch TikZ' };
  }
  if (usePdf) execFileSync('pdftocairo', ['-svg', 'h.pdf', 'h.svg'], { cwd: dir });
  else execFileSync('dvisvgm', ['--no-fonts', '--exact-bbox', '-o', 'h.svg', 'h.xdv'], { cwd: dir, stdio: 'ignore' });
  return { svgz: zlib.gzipSync(readFileSync(join(dir, 'h.svg')), { level: 9 }).toString('base64') };
}

/* ---------- Kho hình dịch trên máy: ngan-hang/hinh (thầy dặn 01/12/2026) ----------
   Dịch một lần, lưu trong repo, sau này đẩy lên Supabase từ đây (dung-hinh.mjs --tu-may), không dịch lại.
   - <sha1>.svgz: SVG nén gzip (đúng định dạng .svgz; cột svgz của ltt_figures là base64 của chính các byte này).
   - danh-muc.json: { sha1: { bai, ngay, tikz, loi? } }. tikz là nguyên văn khối (đã bỏ chú thích %, như lib/figcode.js)
     để đẩy lên mà không cần đọc lại bài; loi: hình dịch lỗi (không có file .svgz), sửa mã TikZ thì sha1 đổi, dịch lại. */
export const KHO_HINH = new URL('../ngan-hang/hinh/', import.meta.url);
const DANH_MUC = new URL('danh-muc.json', KHO_HINH);
export const docDanhMuc = () => existsSync(DANH_MUC) ? JSON.parse(readFileSync(DANH_MUC, 'utf8')) : {};
export const fileHinh = h => new URL(h + '.svgz', KHO_HINH);
// svgz dạng base64 (như cột ltt_figures.svgz) của hình đã lưu, hoặc null
export const svgzMay = h => existsSync(fileHinh(h)) ? readFileSync(fileHinh(h)).toString('base64') : null;

// Bảo đảm các khối đã có trong kho: khối có file thì bỏ qua; khối đã ghi lỗi thì bỏ qua trừ khi dichLaiLoi.
// Trả về { moi, loi, co } (số hình vừa dịch được, vừa lỗi, đã có sẵn).
export function luuHinh(blocks, bai, { dichLaiLoi = false, log = console.log } = {}) {
  mkdirSync(KHO_HINH, { recursive: true });
  const dm = docDanhMuc(), dem = { moi: 0, loi: 0, co: 0 };
  for (const b of blocks) {
    const h = sha1(b);
    if (existsSync(fileHinh(h)) || (dm[h]?.loi && !dichLaiLoi)) { dem.co++; continue; }
    const r = compileTikz(b), ngay = new Date().toISOString().slice(0, 10);
    if (r.error) { dm[h] = { bai, ngay, tikz: b, loi: r.error }; dem.loi++; log(`✗ ${bai} ${h.slice(0, 8)}: ${r.error}`); }
    else { writeFileSync(fileHinh(h), Buffer.from(r.svgz, 'base64')); dm[h] = { bai, ngay, tikz: b }; dem.moi++; log(`✓ ${bai} ${h.slice(0, 8)}: đã dịch`); }
  }
  const sorted = Object.fromEntries(Object.keys(dm).sort().map(k => [k, dm[k]]));
  writeFileSync(DANH_MUC, JSON.stringify(sorted, null, 1) + '\n');
  return dem;
}
