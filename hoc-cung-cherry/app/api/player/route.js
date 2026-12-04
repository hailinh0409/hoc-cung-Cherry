import { adminExec } from '@/lib/db/admin';
import { getAccount, json, fail } from '@/lib/session';
import { hoSo } from '@/lib/xep-hang';

// Hồ sơ công khai đầy đủ của một bạn (trang cá nhân, thành tích) + những người bạn ấy theo dõi / theo dõi bạn ấy.
// Đồng bộ chỉ gửi thẻ gọn (lib/xep-hang.js); mở trang của bạn nào mới tải chi tiết bạn đó.
export async function GET(request) {
  const a = await getAccount();
  if (!a) return fail('Chưa đăng nhập', 401);
  const id = String(new URL(request.url).searchParams.get('id') || '').slice(0, 64);
  if (!id) return fail('Thiếu mã');
  const r = await hoSo(adminExec(), id, a.id, { gv: a.role === 'teacher' });
  return r ? json(r) : fail('Không tìm thấy', 404);
}
