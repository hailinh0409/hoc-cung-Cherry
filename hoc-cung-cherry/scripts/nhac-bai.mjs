// Nhắc học sinh chưa làm bài thầy giao (gửi thông báo về máy). Mỗi tối 19 giờ Cloudflare tự chạy (worker-cherry.js);
// file này để nhắc bù bằng tay (.github/workflows/nhac-bai.yml).
// Chạy tay trên máy:  node --env-file=.env.local scripts/nhac-bai.mjs
import { scriptDb } from '../lib/db/script.mjs';
import { nhacBai } from '../lib/push-core.mjs';

const db = await scriptDb().catch(e => { console.error(e.message); process.exit(1); });
try {
  const r = await nhacBai(db);
  console.log(`Đã nhắc ${r.hocSinh} học sinh (${r.sent} thông báo).`);
} catch (e) {
  // Bảng ltt_push_subs chưa tạo (chưa chạy sql/ltt_push_subs.sql): báo rõ, không coi là lỗi.
  if (/ltt_push_subs/.test(e?.message || '')) { console.log('Chưa có bảng ltt_push_subs, bỏ qua.'); process.exit(0); }
  console.error(e); process.exit(1);
}
