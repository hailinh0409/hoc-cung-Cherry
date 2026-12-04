import { admin } from '@/lib/db/admin';
import { getAccount, json, fail } from '@/lib/session';
import { batDau } from '@/lib/thi-dau';

// Thi đấu chấm trên máy chủ (lib/thi-dau.js)
export async function POST(req) {
  const a = await getAccount();
  if (!a) return fail('Chưa đăng nhập', 401);
  const body = await req.json().catch(() => ({}));
  try { return json(await batDau(admin(), a, body)); }
  catch (e) { if (e.tran) return fail(e.message); console.error('tran', e); return fail('Máy chủ chưa chấm được, em thử lại nhé', 500); }
}
