import { admin } from '@/lib/db/admin';
import { needTeacher, json, fail } from '@/lib/session';
import { baoBaiMoi } from '@/lib/push-core.mjs';
import { monBai } from '@/lib/mon-bai.mjs';
import { SPECIAL_TOPIC } from '@/lib/topics';

export async function POST(req) {
  if (!(await needTeacher())) return fail('Chỉ giáo viên', 403);
  const b = await req.json().catch(() => ({}));
  const db = admin();
  const { data: t } = await db.from('ltt_topics').select('id,title,status,phan,chuong').eq('slug', String(b.topicId || '')).maybeSingle();
  if (!t) return fail('Không tìm thấy chủ đề', 404);
  const due = b.due ? new Date(b.due) : null;
  if (due && isNaN(due)) return fail('Hạn nộp không hợp lệ');
  // Đề khu Chuyên Toán giao cho nhóm Chuyên Toán (mọi em được đánh dấu môn này), không theo khối (16/12/2026)
  const lop = t.chuong === SPECIAL_TOPIC ? SPECIAL_TOPIC : String(b.khoi);
  const { error } = await db.from('ltt_assignments').insert({ class: lop, topic_id: t.id, levels: Math.max(1, Math.min(20, Number(b.levels) || 1)), due_at: due ? due.toISOString() : null, note: String(b.note || '').slice(0, 200) });
  if (error) return fail('Chưa lưu được', 500);
  // Báo ngay về máy học sinh khối đó, chỉ em học đúng môn của bài (chỉ khi bài đã duyệt cho học sinh). Lỗi gửi thông báo không làm hỏng việc giao bài.
  let thongBao = 0;
  if (t.status === 'published') { try { thongBao = (await baoBaiMoi(db, { khoi: lop, mon: lop === SPECIAL_TOPIC ? SPECIAL_TOPIC : monBai(t.phan), title: t.title, slug: String(b.topicId), due: due ? due.toISOString() : null })).sent || 0; } catch {} }
  return json({ ok: true, thongBao });
}
export async function DELETE(req) {
  if (!(await needTeacher())) return fail('Chỉ giáo viên', 403);
  const id = new URL(req.url).searchParams.get('id');
  const { error } = await admin().from('ltt_assignments').delete().eq('id', id);
  return error ? fail('Chưa xoá được', 500) : json({ ok: true });
}
