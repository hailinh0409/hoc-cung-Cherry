import { admin } from '@/lib/db/admin';
import { getAccount, json, fail } from '@/lib/session';
import { sanh, tao, vao, ra, moiRa, moiBan, batDauPhong, trangThai, ghepBanGhi } from '@/lib/phong';

// Đấu 1–1 (lib/phong.js). GET ?id=… : trạng thái phòng; GET không id: sảnh (phòng đang chờ cùng khối)
export async function GET(req) {
  const a = await getAccount();
  if (!a) return fail('Chưa đăng nhập', 401);
  const q = new URL(req.url).searchParams, id = q.get('id');
  try { return json(id ? await trangThai(admin(), a, id) : await sanh(admin(), a, Date.now(), q.get('lan') === '1')); }
  catch (e) { console.error('phong', e); return fail('Máy chủ bận, em thử lại nhé', 500); }
}

// POST {act: tao | vao | ra | moi-ra | moi-ban | bat-dau | ghi, id, ban}  (ghi: chờ lâu không ai vào, đấu với bản ghi trận của bạn)
export async function POST(req) {
  const a = await getAccount();
  if (!a) return fail('Chưa đăng nhập', 401);
  const b = await req.json().catch(() => ({})), db = admin();
  try {
    if (b.act === 'tao') return json(await tao(db, a));
    if (b.act === 'vao') return json(await vao(db, a, b.id));
    if (b.act === 'ra') return json(await ra(db, a, b.id));
    if (b.act === 'moi-ra') return json(await moiRa(db, a, b.id));
    if (b.act === 'moi-ban') return json(await moiBan(db, a, b.id, b.ban));
    if (b.act === 'bat-dau') return json(await batDauPhong(db, a, b.id));
    if (b.act === 'ghi') return json(await ghepBanGhi(db, a, b.id));
    return fail('Thao tác lạ');
  } catch (e) { if (e.tran) return fail(e.message); console.error('phong', e); return fail('Máy chủ bận, em thử lại nhé', 500); }
}
