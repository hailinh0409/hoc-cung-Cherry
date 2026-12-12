import { admin, adminExec } from '@/lib/db/admin';
import { ghiTheoDoi } from '@/lib/xep-hang';
import { ghiHoSo } from '@/lib/ho-so';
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
  // Ghi không đè lượt ghi của máy chủ (chấm trận, cộng thắng/thua) chen vào cùng lúc: lib/ho-so.js
  let cu, clean;
  try { ({ cu, moi: clean } = await ghiHoSo(db, a.id, old => sanitize(old, doc, a))); }
  catch (e) { return e.tran || e.message === 'Dữ liệu không hợp lệ' || e.message === 'Dữ liệu quá lớn' ? fail(e.message) : fail('Chưa lưu được', 500); }
  // Bảng ai theo dõi ai (lib/xep-hang.js): chỉ ghi khi danh sách theo dõi đổi
  if (JSON.stringify(cu?.follow || {}) !== JSON.stringify(clean.follow || {})) await ghiTheoDoi(adminExec(), a.id, clean.follow).catch(() => {});
  if (lam) await ghiLam(adminExec(), a.id, lam).catch(e => console.error('elo', e));
  return json({ ok: true, xp: clean.xp, lp: clean.lp, spent: clean.spent, own: clean.own, eq: clean.eq, gc: clean.gc, gc0: clean.gc0, gcm: clean.gcm, gcL: clean.gcL, gcH: clean.gcH, gs: clean.gs, fzm: clean.fzm, fz: clean.st && clean.st.shields });
}
