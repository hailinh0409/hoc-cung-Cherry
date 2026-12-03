import { adminExec } from '@/lib/db/admin';
import { eloKhoi } from '@/lib/elo';
import { needTeacher, json, fail } from '@/lib/session';

// Elo từng câu của một khối (lib/elo.js), chỉ giáo viên: Ngân hàng câu hỏi, Sửa câu hỏi.
export async function GET(request) {
  if (!(await needTeacher())) return fail('Chỉ giáo viên', 403);
  const k = String(new URL(request.url).searchParams.get('khoi') || '').slice(0, 40);
  if (!k) return fail('Thiếu khối');
  return json({ q: await eloKhoi(adminExec(), k) });
}
