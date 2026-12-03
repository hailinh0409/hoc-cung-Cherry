import { admin, adminExec } from '@/lib/db/admin';
import { cotXepHang, ghiTheoDoi } from '@/lib/xep-hang';
import { ghiLam } from '@/lib/elo';
import { getAccount, json, fail } from '@/lib/session';
import { sanitize } from '@/lib/validate';

export async function POST(req) {
  const a = await getAccount();
  if (!a || a.role !== 'student') return fail('Chưa đăng nhập', 401);
  const { doc } = await req.json().catch(() => ({}));
  // Lượt làm câu lần đầu (tính Elo ngầm, lib/elo.js): không lưu vào hồ sơ
  const lam = doc && typeof doc === 'object' ? doc.lam : null;
  if (lam) delete doc.lam;
  const db = admin();
  const { data: row } = await db.from('ltt_players').select('data').eq('account_id', a.id).maybeSingle();
  let clean;
  try { clean = sanitize(row?.data, doc, a); } catch (e) { return fail(e.message); }
  const { error } = await db.from('ltt_players').upsert({ account_id: a.id, data: clean, saved_at: new Date().toISOString(), ...cotXepHang(clean) });
  if (error) return fail('Chưa lưu được', 500);
  // Bảng ai theo dõi ai (lib/xep-hang.js): chỉ ghi khi danh sách theo dõi đổi
  if (JSON.stringify(row?.data?.follow || {}) !== JSON.stringify(clean.follow || {})) await ghiTheoDoi(adminExec(), a.id, clean.follow).catch(() => {});
  if (lam) await ghiLam(adminExec(), a.id, lam).catch(e => console.error('elo', e));
  return json({ ok: true, xp: clean.xp, lp: clean.lp, spent: clean.spent, own: clean.own, eq: clean.eq, gc: clean.gc, gc0: clean.gc0, gcm: clean.gcm, gcL: clean.gcL, gcH: clean.gcH, gs: clean.gs });
}
