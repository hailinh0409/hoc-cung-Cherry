// Cơ sở dữ liệu cho script chạy bằng node (nạp bài, dịch hình, nhắc bài, tạo giáo viên…).
//   --may (hoặc D1_MAY=1): bản D1 trên máy của `wrangler dev` (chạy `npm run db:local` trước)
//   còn lại: D1 trên Cloudflare qua API, cần 3 biến môi trường:
//     CF_ACCOUNT_ID  (mã tài khoản Cloudflare), CF_D1_ID (mã cơ sở dữ liệu cherry), CF_API_TOKEN (khoá API quyền D1:Edit)
import { taoDb } from './d1.js';

export const httpExec = ({ account, database, token }) => async (sql, params = []) => {
  const r = await fetch(`https://api.cloudflare.com/client/v4/accounts/${account}/d1/database/${database}/query`, {
    method: 'POST', headers: { Authorization: 'Bearer ' + token, 'content-type': 'application/json' },
    body: JSON.stringify({ sql, params: params.map(v => (v === undefined ? null : v)) }),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.success) throw new Error('D1: ' + ((j.errors || []).map(e => e.message).join('; ') || r.status));
  return j.result?.[0]?.results || [];
};

// Bộ chạy câu SQL: exec(sql, params) → Promise<dòng[]>
export async function scriptExec() {
  if (process.argv.includes('--may') || process.env.D1_MAY === '1') {
    const { fileD1May, moSqlite, sqliteExec } = await import('./may.mjs');
    const f = fileD1May();
    if (!f) throw new Error('Chưa có D1 trên máy: chạy `npm run db:local` trước.');
    return sqliteExec(moSqlite(f, null));
  }
  const { CF_ACCOUNT_ID: account, CF_D1_ID: database, CF_API_TOKEN: token } = process.env;
  if (!account || !database || !token) throw new Error('Thiếu CF_ACCOUNT_ID / CF_D1_ID / CF_API_TOKEN (hoặc thêm --may để dùng D1 trên máy).');
  return httpExec({ account, database, token });
}
export const scriptDb = async () => taoDb(await scriptExec());
