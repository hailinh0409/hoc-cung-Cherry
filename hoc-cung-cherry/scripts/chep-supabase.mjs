// Chép dữ liệu cũ từ Supabase sang D1 (03/12/2026, chuyển sang Cloudflare). Chỉ ĐỌC Supabase, không sửa gì ở đó.
//   node --env-file=.env.local scripts/chep-supabase.mjs [bảng...] [--thu] [--may]
//   Cần thêm vào .env.local: NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY (khoá cũ) và CF_ACCOUNT_ID, CF_D1_ID, CF_API_TOKEN.
//   Không ghi tên bảng: chép mọi bảng ltt_*. --thu: chỉ đếm số dòng. --may: ghi D1 trên máy thay vì Cloudflare.
// Ghi kiểu upsert (chạy lại được, dòng trùng khoá thì ghi đè). Cột Supabase có mà D1 không có thì bỏ.
// Thời gian Postgres (…+00:00) đổi sang dạng ISO …Z như app ghi.
import { scriptExec } from '../lib/db/script.mjs';
import { taoDb } from '../lib/db/d1.js';

const BANG = ['ltt_accounts', 'ltt_topics', 'ltt_players', 'ltt_assignments', 'ltt_figures', 'ltt_reports', 'ltt_settings', 'ltt_push_subs'];
const KHOA = { ltt_accounts: 'id', ltt_topics: 'id', ltt_players: 'account_id', ltt_assignments: 'id', ltt_figures: 'hash', ltt_reports: 'id', ltt_settings: 'key', ltt_push_subs: 'endpoint' };
const args = process.argv.slice(2), thu = args.includes('--thu');
const chon = args.filter(a => !a.startsWith('--'));
const ds = chon.length ? BANG.filter(b => chon.includes(b)) : BANG;
const { NEXT_PUBLIC_SUPABASE_URL: url, SUPABASE_SERVICE_ROLE_KEY: key } = process.env;
if (!url || !key) { console.error('Thiếu NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY.'); process.exit(1); }

async function doc(bang) {
  const out = [];
  for (let tu = 0; ; tu += 500) {
    const r = await fetch(`${url}/rest/v1/${bang}?select=*&order=${KHOA[bang]}.asc&limit=500&offset=${tu}`, { headers: key.startsWith('eyJ') ? { apikey: key, Authorization: 'Bearer ' + key } : { apikey: key } });
    if (r.status === 404) return null; // bảng chưa có trên Supabase
    if (!r.ok) throw new Error(`${bang}: Supabase trả ${r.status} ${await r.text()}`);
    const j = await r.json();
    out.push(...j);
    if (j.length < 500) return out;
  }
}
const GIO = /^\d{4}-\d\d-\d\d[T ]\d\d:\d\d:\d\d(\.\d+)?([+-]\d\d(:?\d\d)?|Z)$/;
const isoHoa = v => (typeof v === 'string' && GIO.test(v) ? new Date(v.replace(' ', 'T')).toISOString() : v);

const exec = await scriptExec(), db = taoDb(exec);
for (const bang of ds) {
  const rows = await doc(bang);
  if (!rows) { console.log(`${bang}: không có trên Supabase, bỏ qua`); continue; }
  const coD1 = new Set((await exec('SELECT name FROM pragma_table_info(?)', [bang])).map(r => r.name));
  let ghi = 0;
  for (const r of rows) {
    const d = {};
    for (const [k, v] of Object.entries(r)) if (coD1.has(k)) d[k] = isoHoa(v);
    if (thu) { ghi++; continue; }
    const { error } = await db.from(bang).upsert(d, { onConflict: KHOA[bang] });
    if (error) { console.error(`✗ ${bang} ${d[KHOA[bang]]}: ${error.message}`); continue; }
    ghi++;
    if (ghi % 100 === 0) console.log(`  ${bang}: ${ghi}/${rows.length}`);
  }
  console.log(`${thu ? '[chạy thử] ' : ''}${bang}: Supabase ${rows.length} dòng, ${thu ? 'sẽ chép' : 'đã chép'} ${ghi}`);
}
