// Dữ liệu giả cho D1 trên máy (wrangler dev, 03/12/2026 thay cho FAKE_DB + tests/fakedb.cjs). CHỈ ghi bản trên máy.
//   npm run db:local   (= wrangler d1 migrations apply cherry --local && node scripts/d1-seed.mjs)
// Xoá sạch rồi nạp: seed mẫu của repo (tests/seed.json: giáo viên thaylinh, học sinh thử…) + mọi bài trạm trong ngan-hang/tram
// (thay bài cùng mã), và hình TikZ của các bài trạm vào ltt_figures:
// hình chưa có trong kho ngan-hang/hinh thì dịch trên máy rồi lưu vào kho (scripts/dich-tikz.mjs), có rồi thì không dịch lại.
// Máy chưa có xelatex trong PATH: đặt TEX_BIN (các thư mục cách nhau bởi ;) trỏ tới thư mục chứa xelatex, pdftocairo/dvisvgm.
// Máy thầy: TEX_BIN='C:\texlive\2023\bin\windows' (TinyTeX thiếu gói tkz-euclide mà phần khai báo hình cần).
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, basename, delimiter } from 'node:path';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { figBlocks } from '../lib/figcode.js';

if (process.env.TEX_BIN) process.env.PATH = process.env.TEX_BIN + delimiter + process.env.PATH;
const { luuHinh, sha1, docDanhMuc, svgzMay } = await import('./dich-tikz.mjs');
const repo = fileURLToPath(new URL('..', import.meta.url));
const seed = JSON.parse(readFileSync(join(repo, 'tests/seed.json'), 'utf8'));
const ALIAS = JSON.parse(readFileSync(join(repo, 'client/app.js'), 'utf8').match(/const ALIAS=(\{[^}]*\})/)[1].replace(/'/g, '"'));
const tex = [];
const walk = p => statSync(p).isDirectory() ? readdirSync(p).sort().forEach(f => walk(join(p, f))) : /\.tex$/.test(p) && tex.push(p);
walk(join(repo, 'ngan-hang/tram'));
let topics = seed.ltt_topics, them = 0, tl = 0;
const mk = (slug, title, grade, phan, chuong, sort, source) => ({ id: randomUUID(), slug, title, grade, status: 'published', sort, nguon: 'Đang soạn', phan, chuong, source, ban_truoc: null });
const can = new Map(); // sha1 → [khối, mã bài]
for (const f of tex) {
  const s = readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
  for (const b of figBlocks(s)) can.set(sha1(b), [b, basename(f, '.tex')]);
  const t = s.match(/Mã tự luận:\s*(k(\d+)-c(\d+))/);
  if (t) { topics.push(mk('tl-' + basename(f, '.tex'), (s.match(/\\chude\{([^}]*)\}/) || [])[1] || t[1], t[2], 'bai-mau', t[1], 10, s)); tl++; continue; }
  // mã bài: k8-b3 (bài), k8-c1-lt1 (Luyện tập chung chương 1, ô thứ nhất), k8-c1-cc (Bài tập cuối chương) — 02/12/2026
  const MA = /(k(\d+)-(?:b(\d+)|c\d+-(?:lt\d+|cc)))/;
  const ma = s.match(new RegExp('Mã bài:\\s*' + MA.source)) || basename(f).match(MA);
  if (!ma) { console.warn('Bỏ qua: ' + f); continue; }
  topics = topics.filter(x => !(x.chuong === ma[1] || (!x.chuong && ALIAS[x.slug] === ma[1])));
  topics.push(mk('soan-' + ma[1], (s.match(/\\chude\{([^}]*)\}/) || [])[1] || ma[1], ma[2], (s.match(/phan:\s*([a-z-]+)/) || [])[1] || 'dai-so', ma[1], ma[3] ? +ma[3] * 10 : 5, s));
  them++;
}
// Bản thử trạm luyện (ngan-hang/tram-luyen, 09/12/2026): chủ đề NHÁP cùng mã bài, chỉ giáo viên thấy (như thầy dán trên app)
{ const nh = []; const w2 = p => statSync(p).isDirectory() ? readdirSync(p).sort().forEach(f => w2(join(p, f))) : /\.tex$/.test(p) && nh.push(p);
  try { w2(join(repo, 'ngan-hang/tram-luyen')); } catch {}
  for (const f of nh) { const s = readFileSync(f, 'utf8').replace(/\r\n/g, '\n'), ma = basename(f, '.tex').match(/^k(\d+)-b(\d+)$/); if (!ma) continue;
    for (const b of figBlocks(s)) can.set(sha1(b), [b, basename(f, '.tex')]);
    topics.push({ ...mk('luyen-' + ma[0], (s.match(/\\chude\{([^}]*)\}/) || [])[1] || ma[0], ma[1], 'hinh-hoc', ma[0], +ma[2] * 10 + 1, s), status: 'draft', nguon: 'Bản thử trạm luyện' }); them++; } }
seed.ltt_topics = topics;
// Hình: dịch phần còn thiếu vào kho, rồi nạp mọi hình cần dùng vào ltt_figures giả (hình lỗi cũng nạp, kèm lỗi)
const dem = { moi: 0, loi: 0, co: 0 };
for (const [b, bai] of can.values()) { const d = luuHinh([b], bai); for (const k in dem) dem[k] += d[k]; }
const dm = docDanhMuc(), now = new Date().toISOString();
const figs = (seed.ltt_figures || []).filter(r => !can.has(r.hash));
for (const [h, [b]] of can) figs.push({ hash: h, tikz: b, svgz: svgzMay(h), error: svgzMay(h) ? null : dm[h]?.loi || 'Chưa dịch', updated_at: now });
seed.ltt_figures = figs;
// Bài giao trỏ tới bài mẫu đã bị bài trạm thay thì bỏ
const coBai = new Set(seed.ltt_topics.map(t => t.id));
seed.ltt_assignments = (seed.ltt_assignments || []).filter(a => coBai.has(a.topic_id));
// Ghi vào D1 trên máy: xoá sạch (con trước, cha sau) rồi thêm (cha trước)
const { fileD1May, moSqlite, dbSqlite } = await import('../lib/db/may.mjs');
const file = fileD1May(repo);
if (!file) { console.error('Chưa có D1 trên máy: chạy `npx wrangler d1 migrations apply cherry --local` trước.'); process.exit(1); }
const sq = moSqlite(file, null), db = dbSqlite(sq);
for (const t of ['ltt_lam', 'ltt_hs_elo', 'ltt_q_elo', 'ltt_follows', 'ltt_push_subs', 'ltt_reports', 'ltt_assignments', 'ltt_players', 'ltt_figures', 'ltt_settings', 'ltt_topics', 'ltt_accounts']) sq.exec(`DELETE FROM ${t}`);
for (const t of ['ltt_accounts', 'ltt_topics', 'ltt_players', 'ltt_assignments', 'ltt_figures']) {
  for (const r of seed[t] || []) { const { error } = await db.from(t).insert(r); if (error) throw new Error(t + ': ' + error.message); }
}
sq.close();
console.log('Đã nạp vào ' + file);
console.log(`Bài trạm: ${them}, bài tự luận: ${tl}, tổng chủ đề: ${topics.length}`);
console.log(`Hình TikZ bài trạm: ${can.size} (vừa dịch ${dem.moi}, lỗi ${dem.loi}, có sẵn ${dem.co})`);
