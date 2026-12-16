// Quả Cherry vàng (Golden Cherry): tiền mua đồ trong cửa hàng. XP chỉ để lên cấp.
// Thầy chốt 01/12/2026, kế hoạch: docs/tien-do/tien-te-golden-cherry.md.
// Dùng chung cho giao diện (scripts/build-app.mjs ghép vào app) và máy chủ (lib/validate.js).

// 15/12/2026 thầy chốt đổi kinh tế quả: mỗi câu đúng +5 quả ngay (client/qua.js), combo đúng liên tiếp 5/10/15 thêm 10/20/30.
// Mọi nguồn thưởng khác, giá đồ (lib/items.js) và số quả các em đang có cùng nhân CV_X = 10 (lib/validate.js, client/app.js cvX).
// Bỏ thưởng theo sao, bỏ "xô quả" của máy chủ (em chăm kiếm thêm quả).
export const CV_X = 10;
export const QUA_CAU = 5;                      // mỗi câu đúng lần đầu (kho quả mỗi màn cố định: ôn lại chỉ nhận câu chưa từng đúng)
export const QUA_CB = { 5: 10, 10: 20, 15: 30 }; // combo đúng liên tiếp (chỉ tính câu nhận quả)
// Thưởng từng nguồn (số quả)
export const CV = {
  chuoi: 2 * CV_X, moc7: 5 * CV_X, moc30: 20 * CV_X,   // chuỗi ngày: mỗi ngày học (1 → 2 ngày 10/12/2026), mốc mỗi 7 ngày, mốc mỗi 30 ngày (cộng thêm)
  giao: 6 * CV_X, giao3: 3 * CV_X,              // bài thầy giao xong đúng hạn; thêm nếu mọi màn được giao đạt 3★
  ruong: 2 * CV_X,                     // rương bài trạm (lần đầu)
  ruongTL: 0,                     // rương tự luận chương: bỏ quả (05/12/2026), thay bằng nhiệm vụ tuần Rèn trình bày
  de: 2 * CV_X, de80: 1 * CV_X,               // đề ôn tập lần đầu nộp; thêm nếu từ 80%
  sua: 1 * CV_X,                       // gạch 1 câu khỏi Làm lại câu sai
  nv: 0,                          // rương nhiệm vụ ngày: bỏ quả (05/12/2026, bù cho nhiệm vụ tuần Luyện tập), vẫn có XP
  khoi: 10 * CV_X,                     // thử thách cả khối (tuần)
};
// Thành tích (thầy chốt 01/12/2026): thưởng ít, 1 lần, theo độ khó. Dễ 5 · vừa 10 · khó 15 · rất khó 20 (18 thành tích, tổng 200).
// Em chăm tuần đầu thường đạt ~8 thành tích dễ/vừa ≈ 55 quả; về sau mỗi thành tích cách nhau nhiều tuần.
// Chỉ thưởng thành tích đạt từ nay (P.achcv ghi đã thưởng); thành tích đạt trước đó không thưởng bù.
export const CV_ACH = Object.fromEntries(Object.entries({
  start: 5, perfect: 5, top: 5, c100: 5, combo5: 5, col10: 5,
  fix10: 10, combo10: 10, s7: 10, chest7: 10, gold: 10,
  c500: 15, combo20: 15, dia: 15, col50: 15,
  s30: 20, chal: 20, col150: 20,
}).map(([k, v]) => [k, v * CV_X]));
export const cvAch = id => CV_ACH[id] || 0;
// Nhiệm vụ tuần ở trang Luyện tập (thầy chốt 05/12/2026), đặt lại mỗi thứ Hai. Mỗi mục thưởng 1 lần/tuần khi đủ mức.
// Bài thầy giao không có thưởng riêng ở đây (đã có CV.giao, CV.giao3); xong khi không còn bài nào chưa làm.
export const CV_LT = { sua: 3 * CV_X, tl: 5 * CV_X, sao: 3 * CV_X, de: 2 * CV_X, ruong: 5 * CV_X };
export const CV_LT_MUC = { sua: 5, tl: 1, sao: 2, de: 1 }; // sửa 5 câu · làm trọn 1 bài tự luận · nâng 2 bài lên 3★ · làm 1 đề ôn
export const CV_NGAY = 20 * CV_X;        // trần mỗi ngày cho nguồn lặp lại: trận, câu sai, rương nhiệm vụ (12 → 20 ngày 10/12/2026)
export const FZ_GIA = 20 * CV_X;         // một Đóng băng chuỗi (lib/srs.js FZ_MAX), thầy giao 12/12/2026: ~1,5 ngày quả của em học đều
export const CV_HINT = 0;           // gợi ý miễn phí (thầy chốt 01/12/2026: gợi ý không mất Quả Cherry vàng)
export const CV_GIAO_NGAY = 7;      // bài giao không có hạn: xong trong 7 ngày kể từ lúc giao là đúng hạn
export const CV_KHOI_CAU = 40, CV_KHOI_MIN = 200, CV_KHOI_GOP = 15; // thử thách cả khối
export const CV_MUA = [5, 10, 15, 25, 35, 50, 70, 100].map(v => v * CV_X); // thưởng cuối mùa theo bậc lúc hết mùa
export const CV_MUA_TRAN = 10;      // cần từ 10 trận tính điểm trong mùa

// Ngày giữ/tăng chuỗi lên s ngày
export const cvChuoi = s => (s > 0 ? CV.chuoi + (s % 7 === 0 ? CV.moc7 : 0) + (s % 30 === 0 ? CV.moc30 : 0) : 0);
// Trận tính điểm: đúng từ 80% được 3, từ 50% được 2, dưới 50% (kể cả đoán bừa) không có (tăng từ 2/1 ngày 10/12/2026)
export const cvTran = (dung, n) => CV_X * (n > 0 && dung / n >= 0.8 ? 3 : n > 0 && dung / n >= 0.5 ? 2 : 0);
// Lên bậc mới lần đầu trong mùa (bậc 1 = Bạc … 7 = Thách Đấu)
export const cvBac = t => 5 * CV_X * Math.max(0, Math.floor(t || 0));
// Thưởng cuối mùa: bậc lúc hết mùa, cần đủ số trận
export const cvMua = (t, tran) => (tran >= CV_MUA_TRAN ? CV_MUA[Math.max(0, Math.min(CV_MUA.length - 1, Math.floor(t || 0)))] : 0);
// Thưởng ra mắt (1 lần): 3 quả mỗi ngày của chuỗi dài nhất, tối đa 90
export const cvRaMat = best => CV_X * Math.min(90, 3 * Math.max(0, Math.floor(best || 0)));
// Mục tiêu tuần của thử thách cả khối (số bạn = cả em)
export const cvKhoiMuc = soBan => Math.max(CV_KHOI_MIN, CV_KHOI_CAU * soBan);
// Đề ôn tập lần đầu
export const cvDe = pc => CV.de + (pc >= 80 ? CV.de80 : 0);
// Đề ôn tự luận dạng chat, lần đầu làm trọn (thầy chốt 04/12/2026): theo tỉ lệ ⭐ của chính em (⭐ đạt / ⭐ tối đa),
// không xếp hạng giữa các em. Từ 90% được 3, từ 70% được 2, làm trọn đề được 1.
export const cvTL = pc => CV_X * (pc >= 90 ? 3 : pc >= 70 ? 2 : 1);
// Thưởng thêm cho tự luận (thầy chốt 16/12/2026), nhận ngay, mỗi ý/câu một lần, không tính trần ngày CV_NGAY:
// ý đề ôn tự luận xong lần đầu: 2 quả mỗi ⭐ (ý tối đa 10⭐ = 20 quả); bài tự luận cuối chương làm trọn lần đầu: 20 quả mỗi câu.
export const cvTLY = xp => 2 * Math.min(10, xp);
// Tổng số gợi ý tự luận đã mở (P.tlh: {mã câu: số gợi ý})
export const cvSoGoiY = tlh => Object.values(tlh || {}).reduce((s, c) => s + (Number(c) || 0), 0);
