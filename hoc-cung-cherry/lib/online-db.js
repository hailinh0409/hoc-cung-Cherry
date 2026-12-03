// Lần cuối hoạt động trên máy chủ (cột ltt_accounts.last_seen, sql/ltt_accounts_last_seen.sql).
// Riêng tư: học sinh chỉ nhận giờ hoạt động của bạn bè hai chiều (em theo dõi bạn và bạn theo dõi em);
// giáo viên nhận của mọi học sinh (giáo viên vốn xem được toàn bộ dữ liệu học sinh).
// Cột chưa tạo trong cơ sở dữ liệu thì mọi lệnh ở đây lặng lẽ bỏ qua, app vẫn chạy như cũ.
import { banHaiChieu } from './online.js';

// Học sinh báo "còn đây"
export async function touchSeen(db, a, now = new Date()) {
  if (!a || a.role !== 'student') return;
  try { await db.from('ltt_accounts').update({ last_seen: now.toISOString() }).eq('id', a.id); } catch { /* chưa có cột */ }
}

const followOf = r => (r && (r.follow || (r.data && r.data.follow))) || {};

// {id: giờ ISO} mà người đang đăng nhập a được phép xem
export async function seenFor(db, a) {
  try {
    if (!a) return {};
    let ids;
    if (a.role === 'teacher') ids = null;
    else if (a.role === 'student') {
      const { data: me } = await db.from('ltt_players').select('account_id,follow:data->follow').eq('account_id', a.id).maybeSingle();
      const mine = followOf(me), cand = Object.keys(mine).filter(id => id !== a.id);
      if (!cand.length) return {};
      const { data: rows } = await db.from('ltt_players').select('account_id,follow:data->follow').in('account_id', cand);
      ids = banHaiChieu(a.id, mine, (rows || []).map(r => ({ id: r.account_id, follow: followOf(r) })));
      if (!ids.length) return {};
    } else return {};
    let q = db.from('ltt_accounts').select('id,last_seen,active').eq('role', 'student');
    if (ids) q = q.in('id', ids);
    const { data, error } = await q;
    if (error) return {};
    const out = {};
    for (const r of data || []) if (r.active !== false && r.last_seen && (!ids || ids.includes(r.id))) out[r.id] = r.last_seen;
    return out;
  } catch { return {}; }
}
