import { adminExec } from '@/lib/db/admin';
import { needTeacher, json, fail } from '@/lib/session';

// Trang Theo dõi khối (giáo viên): toàn bộ tiến độ học sinh MỘT khối, kèm Elo ngầm (lib/elo.js, học sinh không thấy). Đồng bộ chỉ gửi thẻ gọn của mọi em (lib/xep-hang.js).
export async function GET(request) {
  if (!(await needTeacher())) return fail('Chỉ giáo viên', 403);
  const k = String(new URL(request.url).searchParams.get('khoi') || '').slice(0, 4);
  if (!k) return fail('Thiếu khối');
  const rows = await adminExec()(`SELECT p.account_id AS id, p.data, p.mau, e.elo, e.n AS elo_n FROM ltt_players p
    JOIN ltt_accounts a ON a.id = p.account_id AND a.active = 1 AND a.role = 'student'
    LEFT JOIN ltt_hs_elo e ON e.account_id = p.account_id
    WHERE p.khoi = ? OR (p.khoi IS NULL AND json_extract(p.data, '$.khoi') = ?)`, [k, k]);
  return json({ players: rows.map(r => { let d = {}; try { d = JSON.parse(r.data || '{}'); } catch {} return { ...d, id: r.id, mau: !!r.mau, elo: r.elo == null ? null : { e: Math.round(r.elo), n: r.elo_n }, _full: 1 }; }) });
}
