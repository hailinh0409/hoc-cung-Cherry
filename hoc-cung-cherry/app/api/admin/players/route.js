import { adminExec } from '@/lib/db/admin';
import { needTeacher, json, fail } from '@/lib/session';

// Trang Theo dõi khối (giáo viên): toàn bộ tiến độ học sinh MỘT khối. Đồng bộ chỉ gửi thẻ gọn của mọi em (lib/xep-hang.js).
export async function GET(request) {
  if (!(await needTeacher())) return fail('Chỉ giáo viên', 403);
  const k = String(new URL(request.url).searchParams.get('khoi') || '').slice(0, 4);
  if (!k) return fail('Thiếu khối');
  const rows = await adminExec()(`SELECT p.account_id AS id, p.data, p.mau FROM ltt_players p
    JOIN ltt_accounts a ON a.id = p.account_id AND a.active = 1 AND a.role = 'student'
    WHERE p.khoi = ? OR (p.khoi IS NULL AND json_extract(p.data, '$.khoi') = ?)`, [k, k]);
  return json({ players: rows.map(r => { let d = {}; try { d = JSON.parse(r.data || '{}'); } catch {} return { ...d, id: r.id, mau: !!r.mau, _full: 1 }; }) });
}
