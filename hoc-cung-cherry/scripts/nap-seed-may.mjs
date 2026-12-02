// Dữ liệu giả cho bản chạy thử trên máy (FAKE_DB=1, tests/fakedb.cjs). KHÔNG ghi Supabase.
//   node scripts/nap-seed-may.mjs <thư mục bản chạy thử>
// Ghi <thư mục>/tests/seed.json = seed mẫu của repo + mọi bài trạm trong ngan-hang/tram (thay bài cùng mã),
// và đưa hình TikZ của các bài trạm vào bảng ltt_figures giả:
// hình chưa có trong kho ngan-hang/hinh thì dịch trên máy rồi lưu vào kho (scripts/dich-tikz.mjs), có rồi thì không dịch lại.
// Máy chưa có xelatex trong PATH: đặt TEX_BIN (các thư mục cách nhau bởi ;) trỏ tới thư mục chứa xelatex, pdftocairo/dvisvgm.
// Máy thầy: TEX_BIN='C:\texlive\2023\bin\windows' (TinyTeX thiếu gói tkz-euclide mà phần khai báo hình cần).
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, basename, delimiter } from 'node:path';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { figBlocks } from '../lib/figcode.js';

const dst = process.argv[2];
if (!dst) { console.error('Cần thư mục bản chạy thử'); process.exit(1); }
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
seed.ltt_topics = topics;
// Hình: dịch phần còn thiếu vào kho, rồi nạp mọi hình cần dùng vào ltt_figures giả (hình lỗi cũng nạp, kèm lỗi)
const dem = { moi: 0, loi: 0, co: 0 };
for (const [b, bai] of can.values()) { const d = luuHinh([b], bai); for (const k in dem) dem[k] += d[k]; }
const dm = docDanhMuc(), now = new Date().toISOString();
const figs = (seed.ltt_figures || []).filter(r => !can.has(r.hash));
for (const [h, [b]] of can) figs.push({ hash: h, tikz: b, svgz: svgzMay(h), error: svgzMay(h) ? null : dm[h]?.loi || 'Chưa dịch', updated_at: now });
seed.ltt_figures = figs;
writeFileSync(join(dst, 'tests/seed.json'), JSON.stringify(seed));
console.log(`Bài trạm: ${them}, bài tự luận: ${tl}, tổng chủ đề: ${topics.length}`);
console.log(`Hình TikZ bài trạm: ${can.size} (vừa dịch ${dem.moi}, lỗi ${dem.loi}, có sẵn ${dem.co})`);
