import { adminExec } from '@/lib/db/admin';
import { getAccount, json, fail } from '@/lib/session';
import { timBan } from '@/lib/xep-hang';

// Tìm bạn theo tên / nickname (màn Bạn bè → Tìm bạn): máy chủ tìm, máy không cần giữ danh sách mọi học sinh
export async function GET(request) {
  const a = await getAccount();
  if (!a) return fail('Chưa đăng nhập', 401);
  const p = new URL(request.url).searchParams;
  return json({ players: await timBan(adminExec(), p.get('q') || '', String(p.get('k') || '').slice(0, 4), a.id) });
}
