import { admin } from '@/lib/supabase/admin';
import { getAccount, json, fail } from '@/lib/session';
import { touchSeen, seenFor } from '@/lib/online-db';

// Máy đang mở app (tab đang hiện) báo "còn đây" khoảng 2 phút một lần (client/real.js),
// nhận lại giờ hoạt động của bạn bè hai chiều (lib/online-db.js). Lần đồng bộ /api/sync cũng làm việc này.
export async function POST() {
  const a = await getAccount();
  if (!a) return fail('Chưa đăng nhập', 401);
  const db = admin();
  await touchSeen(db, a);
  return json({ seen: await seenFor(db, a) });
}
