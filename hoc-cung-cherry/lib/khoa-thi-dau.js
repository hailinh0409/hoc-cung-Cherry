// KHÔNG CÒN DÙNG từ 12/12/2026: thầy bỏ khoá Thi đấu khi còn bài giao. Không file nào nhập; giữ lại để tham khảo, xoá được.
// Khoá Thi đấu khi còn bài thầy giao chưa làm (thầy chốt 09/12/2026). Máy chủ tự xét, không tin máy học sinh:
// dùng ở lib/thi-dau.js (vào trận đơn, Đấu 1–1, bài kiểm tra thăng hạng) và lib/phong.js (tạo/vào phòng Đấu 1–1).
// Phòng thi đấu cả lớp (thầy mở) không khoá: thầy chủ động cho cả lớp cùng thi.
// "Xong" như máy học sinh (client/app.js asgStatus): qua đủ số màn/trạm thầy giao (không quá số màn của bài).
import { tomTat } from './tom-tat.js';
import { giaoKhoa } from './bai-giao.js';

const SO_MAN = new Map(); // số màn của bài, nhớ theo bài + lần sửa
async function soMan(db, rows) {
  const khoa = t => t.slug + '|' + (t.updated_at || '');
  const thieu = rows.filter(t => !SO_MAN.has(khoa(t))).map(t => t.slug);
  if (thieu.length) {
    const { data, error } = await db.from('ltt_topics').select('slug,source,updated_at').in('slug', [...new Set(thieu)]);
    if (error) throw error;
    if (SO_MAN.size > 2000) SO_MAN.clear();
    for (const t of data || []) SO_MAN.set(khoa(t), Math.max(1, tomTat(t.source || '').tram));
  }
  return t => SO_MAN.get(khoa(t)) || 1;
}

// Danh sách bài còn khoá Thi đấu: [{ slug, title }]. P: hồ sơ em trên máy chủ (best[mã bài|màn] = { st, t }).
export async function baiConThieu(db, acc, P, now = Date.now()) {
  if (!acc || acc.role !== 'student') return [];
  const { data, error } = await db.from('ltt_assignments').select('id,levels,due_at,created_at,topic:ltt_topics(slug,title,grade,chuong,status,updated_at)').eq('class', String(acc.khoi));
  if (error) throw error;
  const ct = (acc.mon || []).includes('chuyen-toan');
  const ds = (data || []).filter(a => a.topic && a.topic.status === 'published' && (a.topic.chuong === 'chuyen-toan' ? ct : String(a.topic.grade) === String(acc.khoi))
    && giaoKhoa({ due: a.due_at, created: a.created_at }, now));
  if (!ds.length) return [];
  const man = await soMan(db, ds.map(a => a.topic));
  const best = P && P.best && typeof P.best === 'object' ? P.best : {};
  const qua = k => { const b = best[k]; return !!b && (typeof b === 'object' ? !!b.t || b.st > 0 : b > 0); };
  return ds.filter(a => {
    const need = Math.max(1, Math.min(Number(a.levels) || 1, man(a.topic)));
    for (let l = 0; l < need; l++) if (!qua(a.topic.slug + '|' + l)) return true;
    return false;
  }).map(a => ({ slug: a.topic.slug, title: a.topic.title }));
}

export const KHOA_TXT = 'Em làm xong bài thầy giao rồi vào Thi đấu nhé.';
// Tự đọc hồ sơ em (lib/phong.js: tạo/vào phòng Đấu 1–1). Còn bài thì báo lỗi như lỗi trận (e.tran: hiện nguyên câu cho em).
export async function chanThiDau(db, acc, now = Date.now()) {
  if (!acc || acc.role !== 'student') return;
  const { data } = await db.from('ltt_players').select('data').eq('account_id', acc.id).maybeSingle();
  if ((await baiConThieu(db, acc, data?.data || {}, now)).length) throw Object.assign(new Error(KHOA_TXT), { tran: true });
}
