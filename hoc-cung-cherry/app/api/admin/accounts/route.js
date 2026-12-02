import { admin } from '@/lib/supabase/admin';
import { needTeacher, json, fail } from '@/lib/session';
import { hashSecret } from '@/lib/secret';
import { normName, plainName, cleanName } from '@/lib/names';

const MON = ['toan', 'anh', 'chuyen-toan'];
export async function POST(req) {
  if (!(await needTeacher())) return fail('Chỉ giáo viên', 403);
  const b = await req.json().catch(() => ({}));
  const db = admin();
  if (b.action === 'create') {
    const name = cleanName(b.name), khoi = String(b.khoi || '');
    const mon = (Array.isArray(b.mon) ? b.mon : ['toan']).filter(m => MON.includes(m));
    if (!name || !/^(6|7|8|9|1[0-2])$/.test(khoi) || !mon.some(m => m !== 'chuyen-toan')) return fail('Thiếu họ tên, khối hoặc môn');
    const { data: same } = await db.from('ltt_accounts').select('id').eq('role', 'student').eq('active', true).eq('name_norm', normName(name)).eq('khoi', khoi);
    if (same?.length) return fail('Đã có học sinh này', 409);
    const { error } = await db.from('ltt_accounts').insert({ role: 'student', name, name_norm: normName(name), name_plain: plainName(name), khoi, mon, secret_hash: hashSecret('0000'), is_default: true });
    return error ? fail('Chưa tạo được', 500) : json({ ok: true });
  }
  if (b.action === 'reset') {
    const { error } = await db.from('ltt_accounts').update({ secret_hash: hashSecret('0000'), is_default: true, reset_req: false, fails: 0, locked_until: null }).eq('id', b.id).eq('role', 'student');
    return error ? fail('Chưa lưu được', 500) : json({ ok: true });
  }
  if (b.action === 'mon') {
    const mon = (Array.isArray(b.mon) ? b.mon : []).filter(m => MON.includes(m));
    if (!mon.some(m => m !== 'chuyen-toan')) return fail('Mỗi tài khoản cần ít nhất một môn');
    const { error } = await db.from('ltt_accounts').update({ mon }).eq('id', b.id).eq('role', 'student');
    return error ? fail('Chưa lưu được', 500) : json({ ok: true });
  }
  // Xoá tài khoản: chỉ ẩn (active = false), không xoá tiến độ, để khôi phục được khi lỡ tay
  if (b.action === 'remove') {
    const { error } = await db.from('ltt_accounts').update({ active: false, reset_req: false }).eq('id', b.id).eq('role', 'student');
    return error ? fail('Chưa xoá được', 500) : json({ ok: true });
  }
  if (b.action === 'restore') {
    const { data: acc } = await db.from('ltt_accounts').select('id,name_norm,khoi').eq('id', b.id).eq('role', 'student').maybeSingle();
    if (!acc) return fail('Không tìm thấy tài khoản', 404);
    const { data: same } = await db.from('ltt_accounts').select('id').eq('role', 'student').eq('active', true).eq('name_norm', acc.name_norm).eq('khoi', acc.khoi);
    if (same?.length) return fail('Khối này đã có một tài khoản cùng họ tên đang dùng', 409);
    const { error } = await db.from('ltt_accounts').update({ active: true }).eq('id', b.id).eq('role', 'student');
    return error ? fail('Chưa khôi phục được', 500) : json({ ok: true });
  }
  // Mở trạm hộ (thầy chốt 02/12/2026): em làm nhiều lượt chưa qua trạm, thầy xem rồi mở để em đi tiếp.
  // Ghi vào dữ liệu người chơi (data.mo[mã bài|số trạm] = ngày); học sinh không tự ghi được (lib/validate.js).
  if (b.action === 'motram') {
    const k = String(b.k || '');
    if (!/^[\w-]{1,80}\|\d{1,2}$/.test(k)) return fail('Trạm không hợp lệ');
    const { data: row } = await db.from('ltt_players').select('data').eq('account_id', b.id).maybeSingle();
    if (!row) return fail('Không tìm thấy học sinh', 404);
    const data = { ...(row.data || {}), mo: { ...(row.data?.mo || {}), [k]: new Date().toISOString().slice(0, 10) } };
    const { error } = await db.from('ltt_players').update({ data }).eq('account_id', b.id);
    return error ? fail('Chưa lưu được', 500) : json({ ok: true });
  }
  return fail('Thao tác không hợp lệ');
}
