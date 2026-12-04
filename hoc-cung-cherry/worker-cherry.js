// Cửa vào của app trên Cloudflare (wrangler.jsonc "main"): chặn lượt gọi /api/ quá nhanh (lib/gioi-han.js),
// còn lại chuyển cho Next.js (OpenNext dựng ở .open-next/worker.js).
import next from './.open-next/worker.js';
import { gioiHan } from './lib/gioi-han.js';

export default {
  async fetch(req, env, ctx) {
    return (await gioiHan(req, env)) || next.fetch(req, env, ctx);
  },
};
