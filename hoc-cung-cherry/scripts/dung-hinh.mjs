// Dịch các hình TikZ còn thiếu thành SVG và lưu lên Supabase (bảng ltt_figures).
// Cần: TeX Live có xelatex; pdftocairo (poppler) hoặc dvisvgm (có sẵn trong TeX Live).
//   node --env-file=.env.local scripts/dung-hinh.mjs              (mọi chủ đề)
//   node --env-file=.env.local scripts/dung-hinh.mjs lop8-hinh-chu-nhat   (một chủ đề theo slug)
// Tùy chọn (dùng cho GitHub Actions tự dịch hình, .github/workflows/tu-dich-hinh.yml):
//   --dem        chỉ đếm số hình cần dịch, không dịch (không cần TeX); ghi `can_dich=<số>` vào GITHUB_OUTPUT nếu có
//   --bo-qua-loi bỏ qua hình đã dịch lỗi trước đó (mã TikZ chưa sửa thì dịch lại vẫn lỗi)
//   --tu-may     đẩy các hình đã dịch sẵn trong ngan-hang/hinh lên, không dịch lại (xem dưới)
import { createClient } from '@supabase/supabase-js';
import { appendFileSync } from 'node:fs';
import { figBlocks, figRows } from '../lib/figcode.js';
import { compileTikz, has, sha1, docDanhMuc, svgzMay } from './dich-tikz.mjs';

const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const args = process.argv.slice(2);
const countOnly = args.includes('--dem'), skipErr = args.includes('--bo-qua-loi');
const usePdf = !countOnly && has('pdftocairo');
const compile = block => compileTikz(block, { usePdf });

// --tu-may: đẩy lên Supabase các hình đã dịch sẵn trên máy (ngan-hang/hinh, xem scripts/dich-tikz.mjs), không dịch lại.
// Chỉ ghi hình Supabase còn thiếu (so theo sha1) hoặc đang ghi lỗi; hình dịch lỗi trên máy thì bỏ qua.
//   node --env-file=.env.local scripts/dung-hinh.mjs --tu-may
if (args.includes('--tu-may')) {
  const dm = docDanhMuc(), list = Object.keys(dm).filter(h => !dm[h].loi && svgzMay(h));
  const ok = new Set((await figRows(db, list)).filter(r => !r.error).map(r => r.hash));
  let made = 0, failed = 0;
  for (const h of list.filter(h => !ok.has(h))) {
    if (sha1(dm[h].tikz) !== h) { failed++; console.log(`✗ ${h.slice(0, 8)}: danh mục không khớp mã TikZ`); continue; }
    await db.from('ltt_figures').delete().eq('hash', h);
    const { error: e2 } = await db.from('ltt_figures').insert({ tikz: dm[h].tikz, svgz: svgzMay(h), error: null });
    if (e2) { failed++; console.log(`✗ ${dm[h].bai} ${h.slice(0, 8)}: ${e2.message}`); } else { made++; console.log(`✓ ${dm[h].bai} ${h.slice(0, 8)}: đã đẩy lên`); }
  }
  console.log(`Từ máy: ${list.length} hình, Supabase đã có ${ok.size}, vừa đẩy ${made}, lỗi ${failed}.`);
  if (failed) process.exitCode = 1;
  process.exit();
}

const slug = args.find(a => !a.startsWith('--'));
let q = db.from('ltt_topics').select('slug,title,source');
if (slug) q = q.eq('slug', slug);
const { data: topics, error } = await q;
if (error) { console.error(error.message); process.exit(1); }
let made = 0, failed = 0, todo = 0;
for (const t of topics) {
  const blocks = figBlocks(t.source);
  if (!blocks.length) continue;
  const have = await figRows(db, blocks.map(sha1));
  const ok = new Set(have.filter(r => skipErr || !r.error).map(r => r.hash));
  const need = blocks.filter(b => !ok.has(sha1(b)));
  todo += need.length;
  if (countOnly) { if (need.length) console.log(`• ${t.slug}: ${need.length} hình chưa dịch`); continue; }
  for (const b of need) {
    const r = compile(b);
    await db.from('ltt_figures').delete().eq('hash', sha1(b));
    const { error: e2 } = await db.from('ltt_figures').insert({ tikz: b, svgz: r.svgz || null, error: r.error || null });
    if (e2 || r.error) { failed++; console.log(`✗ ${t.slug}: ${e2?.message || r.error}`); } else { made++; console.log(`✓ ${t.slug}: đã dịch 1 hình`); }
  }
}
if (countOnly) {
  console.log(`Cần dịch: ${todo} hình.`);
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `can_dich=${todo}\n`);
} else {
  console.log(`Xong: ${made} hình mới, ${failed} hình lỗi.`);
  // Có hình dịch lỗi thì GitHub Actions hiện dấu ✗ đỏ, không báo "thành công" nữa (trước đây vẫn tích xanh).
  if (failed) { console.log(`::error::${failed} hình dịch lỗi, xem các dòng ✗ ở trên.`); process.exitCode = 1; }
}
