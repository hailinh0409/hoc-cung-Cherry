# claude/kho-thi-dau — chống cạn kho Thi đấu

Thầy chốt 05/12/2026 làm 3 việc:

1. [x] Câu có tham số đã gặp, máy đổi số rồi thì vẫn tính là câu mới (`lib/thi-dau.js`: ghi `cuH` = mã đề cũ;
   lúc chấm, đề ra trùng đề cũ thì mới coi là câu cũ).
2. [x] Bài kiểm tra thăng hạng cần ít nhất `PROMO_MOI` = 8/12 câu mới; thiếu thì báo chờ thầy thêm câu,
   không ghi trận, không tính lượt thi (`lib/rank.js`, `lib/thi-dau.js`).
3. [x] Trận ít câu mới cộng/trừ theo tỉ lệ câu mới (`tinhTran` thêm `he`); trận toàn câu cũ không +1 số trận
   (nên không cày được mốc 10 trận nhận thưởng mùa). Màn kết quả báo tỉ lệ (`client/app.js`).

Test: `tests/cham-may-chu.test.mjs` (4 test mới). `npm test`: test "mục lục kho" (tests/phong.test.mjs) lỗi cả trên main, không liên quan.

Còn lại: thầy xem PR rồi gộp.
