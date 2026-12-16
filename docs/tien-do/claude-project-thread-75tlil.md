# Tiến độ: Giao bài cho nhóm Chuyên Toán

- Nhánh: `claude/project-thread-75tlil` · PR: (xem PR của nhánh)
- Người đang làm: Claude · Cập nhật lần cuối: 16/12/2026
- Trạng thái: xong

## Bắt đầu từ đâu
Đã xong. Bài giao Chuyên Toán lưu `ltt_assignments.class = 'chuyen-toan'`. Mã chính: `app/api/admin/assign/route.js`, `app/api/sync/route.js`, `lib/push-core.mjs`, `client/chuyen-toan.js` (ctMoDe), `client/gv.js` (asgForm).

## Mục tiêu
Thầy (16/12): "Tôi không giao được bài cho khối chuyên Toán". Nguyên nhân: khu Chuyên Toán không có nút Giao bài (thanh Giao bài/Theo dõi chỉ ở bản đồ khối), đề Chuyên Toán không nằm trong danh sách giao của khối 6–12, và máy chủ chỉ gửi bài giao theo khối (em chuyên khối 9 không nhận bài lớp 'chuyen-toan').

## Quyết định đã chốt với thầy
- Khu Chuyên Toán chỉ mở cho em được đánh dấu môn Chuyên Toán (PR #252); bài giao Chuyên Toán đi theo đúng nhóm đó, không theo khối.

## Đã xong (đã commit)
- [x] Thầy: bấm một đề trong khu Chuyên Toán → nút **Giao bài** (chỉ đề đang giao cho học sinh và có câu; thẻ Phương pháp NN0 không giao được). Bảng giao ghi "Giao bài Chuyên Toán".
- [x] Máy chủ: đề có `chuong = 'chuyen-toan'` luôn lưu lớp `chuyen-toan`; /api/sync gửi bài đó cho mọi em có quyền vào khu Chuyên Toán (khối nào cũng vậy), ghi `khoi` = khối của em để hwLeft, Bài thầy giao, thưởng quả đúng hạn chạy như bài khối mình.
- [x] Thông báo đẩy: "Chuyên Toán: <đề>" gửi em có môn Chuyên Toán; nhắc 19h cũng vậy (tests/thong-bao.test.mjs).
- [x] asgFor chỉ so topicId (bớt so khối) để nhãn "Thầy giao" hiện ở đề Chuyên Toán trên máy em.
- [x] Theo dõi khối và báo cáo phụ huynh: có cột bài Chuyên Toán cho em chuyên; đề tự luận xong (st = 0, có t) nay tính là xong.
- [x] Luyện tập → Bài thầy giao → bấm đề Chuyên Toán mở khu Chuyên Toán.

## Đang làm dở
- không có

## Việc tiếp theo
- Thầy thử giao một đề trên điện thoại. Không có.

## File liên quan
- `hoc-cung-cherry/app/api/admin/assign/route.js`
- `hoc-cung-cherry/app/api/sync/route.js`
- `hoc-cung-cherry/lib/push-core.mjs`
- `hoc-cung-cherry/client/chuyen-toan.js`
- `hoc-cung-cherry/client/gv.js`
- `hoc-cung-cherry/client/luyen-tap.js`

## Cách kiểm tra
`npm test` (477 qua). Chạy thử cục bộ 420×860: thầy vào Chuyên Toán → bấm đề → Giao bài → lưu được; học sinh khối 7 có môn Chuyên Toán thấy "Luyện tập 1", Bài thầy giao mở đúng đề, đề có nhãn "Thầy giao"; học sinh khối 9 không có môn Chuyên Toán nhận 0 bài.

## Lưu ý cho người tiếp quản
- public/app.html sát trần 1006 KB: sửa app.js phải bớt bằng đó; PR này bớt 17 byte.
