// Ghi hồ sơ học sinh (ltt_players.data) không đè nhau (thầy duyệt 04/12/2026).
// Có nhiều nơi cùng ghi một hồ sơ: máy học sinh lưu tiến độ (app/api/me/save), máy chủ chấm trận (lib/thi-dau.js),
// máy chủ cộng thắng/thua Đấu 1–1 (lib/phong.js). Mỗi nơi đọc → sửa → ghi cả hồ sơ; hai lượt trùng lúc thì lượt sau
// đè mất phần sửa của lượt trước. Cách chống: cột saved_at làm "số phiên bản". Chỉ ghi khi saved_at vẫn như lúc đọc;
// có người vừa ghi trước thì đọc lại bản mới và sửa lại từ đầu (tối đa vài lần).
import { cotXepHang } from './xep-hang.js';

const LAN = 6;

// sua(dataCũ) → dataMới (có thể ném lỗi để dừng). Trả về { cu, moi }. Chưa có hồ sơ thì tạo mới.
export async function ghiHoSo(db, id, sua, now = Date.now()) {
  for (let lan = 0; lan < LAN; lan++) {
    const { data: row } = await db.from('ltt_players').select('data,saved_at').eq('account_id', id).maybeSingle();
    const cu = row?.data || null, moi = sua(cu);
    let at = new Date(now).toISOString();
    if (row && at === row.saved_at) at = new Date(now + 1).toISOString(); // phiên bản mới phải khác phiên bản cũ
    if (!row) {
      const { error } = await db.from('ltt_players').upsert({ account_id: id, data: moi, saved_at: at, ...cotXepHang(moi) });
      if (error) throw error;
      return { cu, moi };
    }
    const { data: ok, error } = await db.from('ltt_players').update({ data: moi, saved_at: at, ...cotXepHang(moi) })
      .eq('account_id', id).eq('saved_at', row.saved_at ?? null).select('account_id');
    if (error) throw error;
    if (ok && ok.length) return { cu, moi };
    now += 1; // có lượt ghi khác chen vào: đọc lại
  }
  throw Object.assign(new Error('Hồ sơ đang được lưu ở nơi khác, em thử lại nhé.'), { tran: true });
}
