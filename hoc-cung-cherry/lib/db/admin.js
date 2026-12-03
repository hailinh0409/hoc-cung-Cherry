import 'server-only';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { taoDb, d1Exec } from './d1.js';
// Cơ sở dữ liệu của app: Cloudflare D1 (binding DB trong wrangler.jsonc), 03/12/2026 chuyển từ Supabase.
// Chỉ máy chủ dùng; trình duyệt không bao giờ gọi thẳng cơ sở dữ liệu.
// Cách gọi giữ như supabase-js (lib/db/d1.js), nên các route không phải đổi.
export function admin() {
  return taoDb(d1Exec(getCloudflareContext().env.DB));
}
// Câu SQL tự viết (lib/xep-hang.js: bảng xếp hạng cần JOIN, xếp theo nhóm)
export function adminExec() {
  return d1Exec(getCloudflareContext().env.DB);
}
