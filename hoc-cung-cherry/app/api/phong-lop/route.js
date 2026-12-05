import { admin } from '@/lib/db/admin';
import { getAccount, json, fail } from '@/lib/session';
import { sanhLop, mo, vao, ra, moiRa, huy, batDauLop, ketThuc, trangThai } from '@/lib/phong-lop';

// Phòng thi đấu cả lớp do thầy mở (lib/phong-lop.js). GET ?id=… : trạng thái phòng; GET không id: phòng lớp của khối em / phòng thầy đang mở
export async function GET(req) {
  const a = await getAccount();
  if (!a) return fail('Chưa đăng nhập', 401);
  const id = new URL(req.url).searchParams.get('id');
  try { return json(id ? await trangThai(admin(), a, id) : await sanhLop(admin(), a)); }
  catch (e) { console.error('phong-lop', e); return fail('Máy chủ bận, em thử lại nhé', 500); }
}

// POST {act, id, …}
//   thầy: mo {khoi, mk, muc} · moi-ra {id, hs} · bat-dau {id, so, muc} · ket-thuc {id} · huy {id}
//   học sinh: vao {id, mk} · ra {id}
export async function POST(req) {
  const a = await getAccount();
  if (!a) return fail('Chưa đăng nhập', 401);
  const b = await req.json().catch(() => ({})), db = admin();
  const so = v => (v === undefined || v === null || v === '' ? undefined : Number(v));
  try {
    if (b.act === 'mo') return json(await mo(db, a, { khoi: b.khoi, mk: b.mk, muc: so(b.muc) }));
    if (b.act === 'vao') return json(await vao(db, a, b.id, b.mk));
    if (b.act === 'ra') return json(await ra(db, a, b.id));
    if (b.act === 'moi-ra') return json(await moiRa(db, a, b.id, b.hs));
    if (b.act === 'bat-dau') return json(await batDauLop(db, a, b.id, { so: so(b.so), muc: so(b.muc) }));
    if (b.act === 'ket-thuc') return json(await ketThuc(db, a, b.id));
    if (b.act === 'huy') return json(await huy(db, a, b.id));
    return fail('Thao tác lạ');
  } catch (e) { if (e.tran) return fail(e.message); console.error('phong-lop', e); return fail('Máy chủ bận, em thử lại nhé', 500); }
}
