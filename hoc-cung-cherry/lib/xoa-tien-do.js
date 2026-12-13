// Xoá tiến trình học của học sinh để các em học lại từ đầu (thầy giao 13/12/2026: khối 9 học lại Toán 9 bản màn nhỏ mới).
// Chạy bằng scripts/xoa-tien-do.mjs (GitHub Actions "Xoá tiến trình học", .github/workflows/xoa-tien-do.yml).
//
// Cách làm: script bỏ các dòng tiến độ của những bài được chọn khỏi hồ sơ (ltt_players.data) và ghi dấu đợt xoá data.xtd.
// Máy học sinh còn giữ tiến độ cũ trong máy (localStorage) và gửi cả hồ sơ lên mỗi lần lưu, nên cần thêm hai chốt:
//   - máy chủ (lib/validate.js sanitize): hồ sơ có xtd mà gói tin gửi lên không mang đúng xtd đó (máy chưa biết đợt xoá,
//     hoặc bản app cũ) thì các trường TRUONG_BAI giữ nguyên bản máy chủ, bỏ phần máy gửi;
//   - máy học sinh (client/app.js mergeP): thấy xtd mới thì bỏ tiến độ bài học trong máy, lấy hẳn bản máy chủ, rồi nhớ xtd.

// Trường tiến độ bài học, khoá theo bài: 'mã bài|số trạm' (best, tq, fails, nh, vuot, lvt, mo), 'mã bài' (thd, tch, otl, deh),
// 'k<khối>-c<chương>' (cc, Bài tập cuối chương).
export const TRUONG_BAI = ['best', 'tq', 'thd', 'tch', 'fails', 'nh', 'vuot', 'cc', 'lvt', 'mo', 'deh', 'otl'];
const THEO_BAI = new Set(['best', 'tq', 'thd', 'tch', 'fails', 'nh', 'vuot', 'lvt', 'mo', 'deh', 'otl']);
// Ôn tập (đề ôn, đề ôn tự luận) chỉ xoá khi chọn
const ON_TAP = new Set(['deh', 'otl']);

const maBai = k => String(k).split('|')[0];

// Bỏ khỏi hồ sơ d các dòng thuộc bài laBai(mã bài) và Bài tập cuối chương laCc(khoá). Trả về { data, bo: {trường: số dòng bỏ} }.
export function xoaTienDo(d, { laBai, laCc = () => false, onTap = false }) {
  const data = { ...(d || {}) }, bo = {};
  for (const f of TRUONG_BAI) {
    const v = data[f];
    if (!v || typeof v !== 'object' || Array.isArray(v)) continue;
    if (ON_TAP.has(f) && !onTap) continue;
    const giu = {};
    let n = 0;
    for (const [k, x] of Object.entries(v)) {
      const xoa = THEO_BAI.has(f) ? laBai(maBai(k)) : laCc(k);
      if (xoa) n++; else giu[k] = x;
    }
    if (n) { data[f] = giu; bo[f] = n; }
  }
  return { data, bo };
}

// Mã bài thuộc đợt xoá: bài Toán của khối (không Tiếng Anh, không Chuyên Toán; Ôn tập/Thi đấu chỉ khi onTap),
// cộng mã bài cũ không còn trong kho mà tên mang dấu khối (k9-…, lop9-…, soan-k9-…).
export function boLocBai(topics, khoi, onTap = false) {
  const k = String(khoi), co = new Set(), conLai = new Set();
  for (const t of topics || []) {
    conLai.add(t.slug);
    if (String(t.grade) !== k || t.chuong === 'chuyen-toan' || t.phan === 'anh') continue;
    if (!onTap && (t.phan === 'on-tap' || t.phan === 'thi-dau')) continue;
    co.add(t.slug);
  }
  const dau = new RegExp(`(^|-)(k${k}|lop-?${k})(-|$)`);
  const laBai = s => co.has(s) || (!conLai.has(s) && dau.test(s) && !/-anh-/.test(s));
  const laCc = s => new RegExp(`^k${k}-c\\d+`).test(s);
  return { laBai, laCc, soBai: co.size };
}
