// Quả Cherry vàng (Golden Cherry): tiền mua đồ trong cửa hàng. XP chỉ để lên cấp.
// Thầy chốt 01/12/2026, kế hoạch: docs/tien-do/tien-te-golden-cherry.md.
// Dùng chung cho giao diện (scripts/build-app.mjs ghép vào app) và máy chủ (lib/validate.js).

// Thưởng từng nguồn (số quả)
export const CV = {
  chuoi: 1, moc7: 5, moc30: 20,   // chuỗi ngày: mỗi ngày học, mốc mỗi 7 ngày, mốc mỗi 30 ngày (cộng thêm)
  giao: 6, giao3: 3,              // bài thầy giao xong đúng hạn; thêm nếu mọi màn được giao đạt 3★
  ruong: 2,                       // rương bài trạm (lần đầu)
  ruongTL: 0,                     // rương tự luận chương: bỏ quả (05/12/2026), thay bằng nhiệm vụ tuần Rèn trình bày
  de: 2, de80: 1,                 // đề ôn tập lần đầu nộp; thêm nếu từ 80%
  sua: 1,                         // gạch 1 câu khỏi Làm lại câu sai
  nv: 0,                          // rương nhiệm vụ ngày: bỏ quả (05/12/2026, bù cho nhiệm vụ tuần Luyện tập), vẫn có XP
  khoi: 10,                       // thử thách cả khối (tuần)
};
// Thành tích (thầy chốt 01/12/2026): thưởng ít, 1 lần, theo độ khó. Dễ 5 · vừa 10 · khó 15 · rất khó 20 (18 thành tích, tổng 200).
// Em chăm tuần đầu thường đạt ~8 thành tích dễ/vừa ≈ 55 quả; về sau mỗi thành tích cách nhau nhiều tuần.
// Chỉ thưởng thành tích đạt từ nay (P.achcv ghi đã thưởng); thành tích đạt trước đó không thưởng bù.
export const CV_ACH = {
  start: 5, perfect: 5, top: 5, c100: 5, combo5: 5, col10: 5,
  fix10: 10, combo10: 10, s7: 10, chest7: 10, gold: 10,
  c500: 15, combo20: 15, dia: 15, col50: 15,
  s30: 20, chal: 20, col150: 20,
};
export const cvAch = id => CV_ACH[id] || 0;
// Nhiệm vụ tuần ở trang Luyện tập (thầy chốt 05/12/2026), đặt lại mỗi thứ Hai. Mỗi mục thưởng 1 lần/tuần khi đủ mức.
// Bài thầy giao không có thưởng riêng ở đây (đã có CV.giao, CV.giao3); xong khi không còn bài nào chưa làm.
export const CV_LT = { sua: 3, tl: 5, sao: 3, de: 2, ruong: 5 };
export const CV_LT_MUC = { sua: 5, tl: 1, sao: 2, de: 1 }; // sửa 5 câu · làm trọn 1 bài tự luận · nâng 2 bài lên 3★ · làm 1 đề ôn
// Trần mềm mỗi ngày cho nguồn lặp lại (trận Thi đấu, rương nhiệm vụ), thầy chốt 05/12/2026: 12 quả đầu nhận đủ;
// quá mức mỗi lần nhận tối đa 1 quả, thêm tối đa CV_NGAY_THEM. Sửa sai không còn tính trần (số câu sai có hạn).
export const CV_NGAY = 12, CV_NGAY_THEM = 12;
// Số quả thật nhận khi nguồn lặp lại cho n quả, hôm nay đã nhận da quả từ các nguồn này
export const cvNgay = (n, da) => {
  n = Math.max(0, Math.floor(n || 0)); da = Math.max(0, Math.floor(da || 0));
  const a = Math.max(0, Math.min(n, CV_NGAY - da));
  return a + (n > a ? Math.max(0, Math.min(1, CV_NGAY + CV_NGAY_THEM - da - a)) : 0);
};
export const CV_HINT = 0;           // gợi ý miễn phí (thầy chốt 01/12/2026: gợi ý không mất Quả Cherry vàng)
export const CV_GIAO_NGAY = 7;      // bài giao không có hạn: xong trong 7 ngày kể từ lúc giao là đúng hạn
export const CV_KHOI_CAU = 40, CV_KHOI_MIN = 200, CV_KHOI_GOP = 15; // thử thách cả khối
export const CV_MUA = [5, 10, 15, 25, 35, 50, 70, 100]; // thưởng cuối mùa theo bậc lúc hết mùa
export const CV_MUA_TRAN = 10;      // cần từ 10 trận tính điểm trong mùa
export const CV_TOK = 100, CV_TOK_GIO = 4; // máy chủ: "xô quả" chứa tối đa 100, nạp 4 quả mỗi giờ

// Sao mới ở một trạm/màn: chỉ phần sao tăng thêm (làm lại trạm đã 3★ không có quả)
export const cvSao = (cu, moi) => Math.max(0, Math.floor(moi || 0) - Math.floor(cu || 0));
// Ngày giữ/tăng chuỗi lên s ngày
export const cvChuoi = s => (s > 0 ? CV.chuoi + (s % 7 === 0 ? CV.moc7 : 0) + (s % 30 === 0 ? CV.moc30 : 0) : 0);
// Trận tính điểm: đúng từ 80% được 2, từ 50% được 1, dưới 50% (kể cả đoán bừa) không có
export const cvTran = (dung, n) => (n > 0 && dung / n >= 0.8 ? 2 : n > 0 && dung / n >= 0.5 ? 1 : 0);
// Lên bậc mới lần đầu trong mùa (bậc 1 = Bạc … 7 = Thách Đấu)
export const cvBac = t => 5 * Math.max(0, Math.floor(t || 0));
// Thưởng cuối mùa: bậc lúc hết mùa, cần đủ số trận
export const cvMua = (t, tran) => (tran >= CV_MUA_TRAN ? CV_MUA[Math.max(0, Math.min(CV_MUA.length - 1, Math.floor(t || 0)))] : 0);
// Thưởng ra mắt (1 lần): 3 quả mỗi ngày của chuỗi dài nhất, tối đa 90
export const cvRaMat = best => Math.min(90, 3 * Math.max(0, Math.floor(best || 0)));
// Mục tiêu tuần của thử thách cả khối (số bạn = cả em)
export const cvKhoiMuc = soBan => Math.max(CV_KHOI_MIN, CV_KHOI_CAU * soBan);
// Đề ôn tập lần đầu
export const cvDe = pc => CV.de + (pc >= 80 ? CV.de80 : 0);
// Đề ôn tự luận dạng chat, lần đầu làm trọn (thầy chốt 04/12/2026): theo tỉ lệ ⭐ của chính em (⭐ đạt / ⭐ tối đa),
// không xếp hạng giữa các em. Từ 90% được 3, từ 70% được 2, làm trọn đề được 1.
export const cvTL = pc => (pc >= 90 ? 3 : pc >= 70 ? 2 : 1);
// Tổng số gợi ý tự luận đã mở (P.tlh: {mã câu: số gợi ý})
export const cvSoGoiY = tlh => Object.values(tlh || {}).reduce((s, c) => s + (Number(c) || 0), 0);
