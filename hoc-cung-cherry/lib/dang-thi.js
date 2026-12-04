// Trang giáo viên: lúc này có bao nhiêu em đang thi đấu, bao nhiêu cặp đang đối kháng (thầy yêu cầu 04/12/2026).
// Chỉ đếm (không gửi tên em nào). Dùng ở app/api/admin/dang-thi; máy thầy hỏi lại 20 giây một lần khi đang mở trang chủ.
// - Đang thi đấu: trận chưa nộp (ltt_tran.done = 0) của học sinh, còn trong giờ làm bài (+ 2 phút nộp trễ).
//   Tách: thi đấu đơn, bài kiểm tra thăng hạng, đối kháng (trận thuộc một phòng Đấu 1–1).
// - Cặp đang đối kháng: phòng đã bắt đầu, chưa công bố, bắt đầu chưa quá 30 phút. Phòng đang chờ bạn: chủ phòng còn hỏi phòng.
import { TRE } from './thi-dau.js';
import { CHU_VANG } from './phong.js';

const iso = t => new Date(t).toISOString();

export async function dangThi(exec, now = Date.now()) {
  const tran = await exec(
    `SELECT a.khoi AS khoi, t.kind AS kind, t.phong IS NOT NULL AS dk, count(*) AS n
     FROM ltt_tran t JOIN ltt_accounts a ON a.id = t.account_id
     WHERE t.done = 0 AND t.started_at > ? AND a.role = 'student'
       AND julianday(t.started_at) + (t.tot + ?) / 86400.0 > julianday(?)
     GROUP BY 1, 2, 3`, [iso(now - 3 * 3600e3), TRE, iso(now)]);
  const phong = await exec(
    `SELECT tt, khoi, count(*) AS n FROM ltt_phong
     WHERE (tt = 'dang' AND bat_dau > ? AND (kq_chu IS NULL OR kq_khach IS NULL))
        OR (tt = 'cho' AND coalesce(ping_chu, tao) > ?)
     GROUP BY 1, 2`, [iso(now - 30 * 60e3), iso(now - CHU_VANG)]);
  const kq = { em: 0, don: 0, promo: 0, dk: 0, cap: 0, cho: 0, khoi: {}, at: now };
  const K = k => kq.khoi[k] || (kq.khoi[k] = { em: 0, cap: 0, cho: 0 });
  for (const r of tran) {
    const n = Number(r.n) || 0, loai = Number(r.dk) ? 'dk' : r.kind === 'promo' ? 'promo' : 'don';
    kq.em += n; kq[loai] += n; K(r.khoi || '?').em += n;
  }
  for (const r of phong) { const n = Number(r.n) || 0, f = r.tt === 'dang' ? 'cap' : 'cho'; kq[f] += n; K(r.khoi || '?')[f] += n; }
  return kq;
}
