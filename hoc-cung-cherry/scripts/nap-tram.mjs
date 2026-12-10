// Nạp các bài trạm đã soạn (ngan-hang/tram/lopN/*.tex) và hình TikZ của chúng lên D1 (03/12/2026, dùng ngày mở lại app).
//   node --env-file=.env.local scripts/nap-tram.mjs [thư mục hoặc file .tex...] [--thu] [--may] [--xuat-ban]
//   --thu: chỉ in ra sẽ làm gì, không ghi.  --may: ghi D1 trên máy (wrangler dev) thay vì Cloudflare.
//   --xuat-ban: bài trạm MỚI (chưa có chủ đề nào cùng mã) cho học sinh thấy ngay; không có thì để nháp.
// Bài đã có chủ đề cùng mã (cột chuong, hoặc slug cũ trong ALIAS của client/app.js): sửa tại chỗ (giữ id, bài giao,
// trạng thái), bản cũ lưu ở ban_truoc. Không xoá chủ đề nào.
// Hình: lấy SVG đã dịch sẵn trong ngan-hang/hinh (scripts/dich-tikz.mjs); hình chưa dịch thì báo, không dịch ở đây.
import { readFileSync, readdirSync, statSync, existsSync, writeFileSync } from 'node:fs';
import { join, basename, resolve } from 'node:path';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { figBlocks } from '../lib/figcode.js';
import { congThucLoi } from '../lib/latex.js';
import { sha1, svgzMay } from './dich-tikz.mjs';
import { scriptDb } from '../lib/db/script.mjs';

const repo = fileURLToPath(new URL('..', import.meta.url));
const args = process.argv.slice(2), co = n => args.includes('--' + n);
const thu = co('thu'), xuatBan = co('xuat-ban'), keo = co('keo'), ep = co('ep');
// Thầy sửa trạm trên app (client/gv.js editTram, 04/12/2026): bản trên D1 mới hơn tệp thì KHÔNG ghi đè (báo '!').
//   --keo: kéo các bản sửa trên app về tệp .tex (không nạp gì lên).  --ep: vẫn ghi đè bằng tệp trên máy.
const goc = args.filter(a => !a.startsWith('--'));
if (!goc.length) goc.push(join(repo, 'ngan-hang/tram'));
const ALIAS = JSON.parse(readFileSync(join(repo, 'client/app.js'), 'utf8').match(/const ALIAS=(\{[^}]*\})/)[1].replace(/'/g, '"'));
const MA = /(k(\d+)-(?:b(\d+)|c\d+-(?:lt\d+|cc)))/;

const tex = [];
const walk = p => statSync(p).isDirectory() ? readdirSync(p).sort().forEach(f => walk(join(p, f))) : /\.tex$/.test(p) && tex.push(p);
for (const g of goc) { const p = resolve(g); if (!existsSync(p)) { console.error('Không thấy ' + g); process.exit(1); } walk(p); }

const db = await scriptDb();
const { data: cu, error: e0 } = await db.from('ltt_topics').select('id,slug,chuong,status,source,updated_at');
if (e0) { console.error('Không đọc được ltt_topics: ' + e0.message); process.exit(1); }
const now = new Date().toISOString(), dem = { sua: 0, moi: 0, giu: 0, bo: 0, app: 0, keo: 0 }, hinh = new Map();

for (const f of tex) {
  const s0 = readFileSync(f, 'utf8'), s = s0.replace(/\r\n/g, '\n');
  const ma = s.match(new RegExp('Mã bài:\\s*' + MA.source)) || basename(f).match(MA);
  if (!ma || /Mã tự luận:/.test(s)) { console.warn('Bỏ qua (không có mã bài): ' + f); dem.bo++; continue; }
  // $ lệch / ngoặc {} không cân trong công thức: học sinh thấy nguyên mã LaTeX, không nạp (10/12/2026)
  const ct = keo ? [] : congThucLoi(s);
  if (ct.length) { console.log(`✗ ${ma[1]}: công thức lệch, không nạp`); ct.forEach(e => console.log(`    Dòng ${e.line}: ${e.msg}`)); dem.bo++; continue; }
  for (const b of figBlocks(s)) hinh.set(sha1(b), b);
  const title = (s.match(/\\chude\{([^}]*)\}/) || [])[1] || ma[1];
  const phan = (s.match(/phan:\s*([a-z-]+)/) || [])[1] || 'dai-so';
  const sort = ma[3] ? +ma[3] * 10 : 5;
  const t = cu.find(x => x.chuong === ma[1]) || cu.find(x => !x.chuong && ALIAS[x.slug] === ma[1]);
  if (t) {
    if (t.source === s) { dem.giu++; continue; }
    const appMoiHon = Date.parse(t.updated_at || 0) > statSync(f).mtimeMs;
    if (keo) {
      if (!appMoiHon) { console.log(`· ${ma[1]}: tệp mới hơn bản trên app, không kéo`); continue; }
      console.log(`← ${ma[1]}: kéo bản sửa trên app về ${f}`); dem.keo++;
      if (!thu) writeFileSync(f, t.source.replace(/\r?\n/g, s0.includes('\r\n') ? '\r\n' : '\n'));
      continue;
    }
    if (appMoiHon && !ep) { console.warn(`! ${ma[1]}: thầy đã sửa trên app sau lần lưu tệp. Chạy --keo để kéo về tệp (hoặc --ep để ghi đè).`); dem.app++; continue; }
    console.log(`~ ${ma[1]}: sửa chủ đề ${t.slug} (${t.status})`);
    dem.sua++;
    if (!thu) {
      const { error } = await db.from('ltt_topics').update({ source: s, title, phan, chuong: ma[1], sort, ban_truoc: t.source, updated_at: now }).eq('id', t.id);
      if (error) throw new Error(ma[1] + ': ' + error.message);
    }
  } else if (!keo) {
    console.log(`+ ${ma[1]}: chủ đề mới soan-${ma[1]} (${xuatBan ? 'xuất bản' : 'nháp'})`);
    dem.moi++;
    if (!thu) {
      const { error } = await db.from('ltt_topics').insert({ id: randomUUID(), slug: 'soan-' + ma[1], title, grade: ma[2], status: xuatBan ? 'published' : 'draft', sort, nguon: 'Đang soạn', phan, chuong: ma[1], source: s, updated_at: now });
      if (error) throw new Error(ma[1] + ': ' + error.message);
    }
  }
}

// Hình: chỉ đẩy hình D1 còn thiếu hoặc đang ghi lỗi
if (keo) { console.log(`${thu ? '[chạy thử] ' : ''}Kéo về tệp: ${dem.keo} bài.`); process.exit(0); }
const { data: daCo = [] } = await db.from('ltt_figures').select('hash,error').in('hash', [...hinh.keys()]);
const ok = new Set(daCo.filter(r => !r.error).map(r => r.hash));
const hd = { day: 0, co: 0, thieu: 0 };
for (const [h, b] of hinh) {
  if (ok.has(h)) { hd.co++; continue; }
  const svgz = svgzMay(h);
  if (!svgz) { hd.thieu++; continue; }
  hd.day++;
  if (!thu) {
    const { error } = await db.from('ltt_figures').upsert({ hash: h, tikz: b, svgz, error: null, updated_at: now });
    if (error) throw new Error('hình ' + h.slice(0, 8) + ': ' + error.message);
  }
}
console.log(`${thu ? '[chạy thử] ' : ''}Bài trạm: sửa ${dem.sua}, mới ${dem.moi}, không đổi ${dem.giu}, bỏ qua ${dem.bo}${dem.app ? `, giữ bản sửa trên app ${dem.app} (chạy --keo)` : ''}.`);
console.log(`Hình: đẩy ${hd.day}, D1 đã có ${hd.co}, chưa dịch trên máy ${hd.thieu}${hd.thieu ? ' (chạy scripts/d1-seed.mjs hoặc dich-tikz để dịch trước)' : ''}.`);
