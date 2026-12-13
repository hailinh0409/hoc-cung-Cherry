// Xoá tiến trình học Toán của một khối để học sinh học lại từ đầu (lib/xoa-tien-do.js). Thầy giao 13/12/2026 cho khối 9.
// Mặc định CHỈ ĐẾM (không ghi gì). Thêm --that để sao lưu rồi xoá thật.
//   node scripts/xoa-tien-do.mjs --khoi 9 --dot k9-20261213            đếm
//   node scripts/xoa-tien-do.mjs --khoi 9 --dot k9-20261213 --that     sao lưu vào bảng ltt_sao_luu + file, rồi xoá
//   node scripts/xoa-tien-do.mjs --dot k9-20261213 --hoan-tac           ghi lại hồ sơ đã sao lưu (trả lại tiến độ)
//   --on-tap: xoá cả tiến độ đề Ôn tập của khối. --may: chạy với D1 trên máy.
// Giữ nguyên: XP, quả, đồ, chuỗi ngày, Thi đấu, Thử thách, Luyện tập tự luận, thành tích.
// GitHub Actions: .github/workflows/xoa-tien-do.yml (chạy tay, dùng 3 khoá CF_ACCOUNT_ID, CF_D1_ID, CF_API_TOKEN).
import { writeFileSync, mkdirSync } from 'node:fs';
import { scriptExec } from '../lib/db/script.mjs';
import { taoDb } from '../lib/db/d1.js';
import { ghiHoSo } from '../lib/ho-so.js';
import { xoaTienDo, boLocBai } from '../lib/xoa-tien-do.js';

const arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : ''; };
const co = k => process.argv.includes(k);
const khoi = arg('--khoi'), dot = arg('--dot'), that = co('--that'), hoanTac = co('--hoan-tac'), onTap = co('--on-tap');
if (!/^[a-z0-9-]{3,40}$/.test(dot)) { console.error('Thiếu --dot (vd k9-20261213).'); process.exit(1); }

const exec = await scriptExec().catch(e => { console.error(e.message); process.exit(1); });
const db = taoDb(exec);
await exec(`CREATE TABLE IF NOT EXISTS ltt_sao_luu (dot TEXT NOT NULL, account_id TEXT NOT NULL, data TEXT, saved_at TEXT, at TEXT NOT NULL,
  PRIMARY KEY (dot, account_id))`);

if (hoanTac) {
  const rows = await exec('SELECT account_id, data FROM ltt_sao_luu WHERE dot = ?', [dot]);
  if (!rows.length) { console.error('Không có bản sao lưu đợt ' + dot); process.exit(1); }
  let n = 0;
  // Ghi lại nguyên bản sao lưu nhưng giữ phần máy chủ đổi sau đó ngoài tiến độ bài học (XP, quả, Thi đấu…)
  for (const r of rows) {
    const cu = JSON.parse(r.data || '{}');
    await ghiHoSo(db, r.account_id, now => {
      const d = { ...(now || {}) };
      for (const f of ['best', 'tq', 'thd', 'tch', 'fails', 'nh', 'vuot', 'cc', 'lvt', 'mo', 'deh', 'otl']) { if (cu[f] !== undefined) d[f] = cu[f]; }
      delete d.xtd;
      return d;
    });
    n++;
  }
  console.log(`Đã trả lại tiến độ cho ${n} học sinh (đợt ${dot}).`);
  process.exit(0);
}

if (!/^\d{1,2}$/.test(khoi)) { console.error('Thiếu --khoi (vd 9).'); process.exit(1); }
const topics = await exec('SELECT slug, grade, phan, chuong FROM ltt_topics');
const loc = boLocBai(topics, khoi, onTap);
const hs = await exec(`SELECT a.id, p.data, p.saved_at FROM ltt_accounts a JOIN ltt_players p ON p.account_id = a.id
  WHERE a.role = 'student' AND a.khoi = ? AND COALESCE(p.mau, 0) = 0`, [khoi]);
console.log(`Khối ${khoi}: ${loc.soBai} bài Toán trong kho${onTap ? ' (gồm Ôn tập)' : ''}, ${hs.length} học sinh có hồ sơ.`);

const tong = {}, viec = [];
let coTienDo = 0;
for (const r of hs) {
  const d = JSON.parse(r.data || '{}');
  if (d.xtd === dot) continue; // đã xoá ở lần chạy trước
  const { bo } = xoaTienDo(d, { ...loc, onTap });
  const n = Object.values(bo).reduce((s, x) => s + x, 0);
  if (n) coTienDo++;
  for (const [f, x] of Object.entries(bo)) tong[f] = (tong[f] || 0) + x;
  viec.push({ id: r.id, data: d, saved_at: r.saved_at, n });
}
console.log(`${coTienDo} học sinh có tiến độ sẽ xoá; số dòng theo trường:`, JSON.stringify(tong));
console.log('Số dòng mỗi em (mã rút gọn):', viec.filter(v => v.n).map(v => v.id.slice(0, 6) + ':' + v.n).join(' '));
if (!viec.length) { console.log('Không còn hồ sơ nào cần xoá ở đợt này.'); process.exit(0); }
if (!that) { console.log('Chỉ đếm, chưa ghi gì. Thêm --that để sao lưu rồi xoá.'); process.exit(0); }

// 1. Sao lưu: file (GitHub Actions giữ làm artifact) + bảng ltt_sao_luu trong D1
const at = new Date().toISOString();
mkdirSync('sao-luu', { recursive: true });
writeFileSync(`sao-luu/xoa-tien-do-${dot}.json`, JSON.stringify({ dot, khoi, at, hs: viec.map(v => ({ id: v.id, saved_at: v.saved_at, data: v.data })) }));
for (const v of viec) {
  await exec('INSERT OR IGNORE INTO ltt_sao_luu (dot, account_id, data, saved_at, at) VALUES (?, ?, ?, ?, ?)', [dot, v.id, JSON.stringify(v.data), v.saved_at, at]);
}
const [{ c }] = await exec('SELECT COUNT(*) AS c FROM ltt_sao_luu WHERE dot = ?', [dot]);
if (c < viec.length) { console.error(`Sao lưu thiếu (${c}/${viec.length}), dừng, chưa xoá gì.`); process.exit(1); }
console.log(`Đã sao lưu ${c} hồ sơ vào bảng ltt_sao_luu (đợt ${dot}) và file sao-luu/xoa-tien-do-${dot}.json.`);

// 2. Xoá: ghi theo hồ sơ mới nhất (không đè lượt lưu của máy học sinh chen vào), gắn dấu đợt xoá xtd
let xong = 0;
for (const v of viec) {
  await ghiHoSo(db, v.id, cu => ({ ...xoaTienDo(cu, { ...loc, onTap }).data, xtd: dot }));
  xong++;
}
console.log(`Đã xoá tiến trình học của ${xong} học sinh khối ${khoi} (đợt ${dot}).`);
