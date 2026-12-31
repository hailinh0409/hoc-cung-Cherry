import { admin } from '@/lib/db/admin';
import { getAccount, json, fail } from '@/lib/session';
import { sanh, tao, vao, dong, moiBan, trangThai, di, thua, hoa, dauLai } from '@/lib/co-vua';

export const dynamic = 'force-dynamic';

// Cờ vua (lib/co-vua.js). GET ?id=… : trạng thái ván; GET không id: sảnh (bàn đang chờ)
export async function GET(req) {
  const a = await getAccount();
  if (!a) return fail('Chưa đăng nhập', 401);
  const q = new URL(req.url).searchParams, id = q.get('id');
  try { return json(id ? await trangThai(admin(), a, id) : await sanh(admin(), a, Date.now(), q.get('lan') === '1')); }
  catch (e) { console.error('co-vua', e); return fail('Máy chủ bận, em thử lại nhé', 500); }
}

// POST {act: tao | vao | dong | moi | di | thua | hoa | khong-hoa | lai, id, ban, so, nuoc}
export async function POST(req) {
  const a = await getAccount();
  if (!a) return fail('Chưa đăng nhập', 401);
  const b = await req.json().catch(() => ({})), db = admin();
  try {
    if (b.act === 'tao') return json(await tao(db, a));
    if (b.act === 'vao') return json(await vao(db, a, b.id));
    if (b.act === 'dong') return json(await dong(db, a, b.id));
    if (b.act === 'moi') return json(await moiBan(db, a, b.id, b.ban));
    if (b.act === 'di') return json(await di(db, a, b.id, b.so, b.nuoc));
    if (b.act === 'thua') return json(await thua(db, a, b.id));
    if (b.act === 'hoa' || b.act === 'khong-hoa') return json(await hoa(db, a, b.id, b.act === 'khong-hoa'));
    if (b.act === 'lai') return json(await dauLai(db, a, b.id));
    return fail('Thao tác lạ');
  } catch (e) { if (e.tran) return fail(e.message); console.error('co-vua', e); return fail('Máy chủ bận, em thử lại nhé', 500); }
}
