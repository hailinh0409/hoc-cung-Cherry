// Cửa vào của app trên Cloudflare (wrangler.jsonc "main"): chặn lượt gọi /api/ quá nhanh (lib/gioi-han.js),
// còn lại chuyển cho Next.js (OpenNext dựng ở .open-next/worker.js).
import next from './.open-next/worker.js';
import { gioiHan } from './lib/gioi-han.js';
import { taoDb, d1Exec } from './lib/db/d1.js';
import { nhacBai } from './lib/push-core.mjs';

export default {
  async fetch(req, env, ctx) {
    return (await gioiHan(req, env)) || next.fetch(req, env, ctx);
  },
  // Lịch hằng ngày (wrangler.jsonc "triggers"): 19:00 giờ Việt Nam nhắc học sinh còn bài thầy giao chưa làm.
  // Lỗi thì để văng ra: Cloudflare ghi lần chạy là thất bại (Workers → hoc-cung-cherry → Settings → Trigger Events).
  async scheduled(event, env) {
    const r = await nhacBai(taoDb(d1Exec(env.DB)), event.scheduledTime);
    console.log(`Đã nhắc ${r.hocSinh} học sinh (${r.sent} thông báo).`);
  },
};
