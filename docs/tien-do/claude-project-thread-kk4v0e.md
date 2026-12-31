# Tiến độ: Chuyển Thử thách ra màn chọn môn

- Nhánh: `claude/project-thread-kk4v0e`
- Người đang làm: Claude · Cập nhật lần cuối: 31/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Mục Thử thách do `ttDai()` (`hoc-cung-cherry/client/thu-thach.js`) vẽ, `subjects()` (`client/app.js`) gọi. Thêm trò: thêm một dòng vào `TT_TRO`, ô tự hiện trong lưới 2 cột.

## Mục tiêu
Thầy (31/12): "Đưa phần Thử thách từ mục thi đấu sang màn hình chọn môn, ta sẽ bổ sung thêm một số trò chơi, hiện tại mới chỉ có 2 trò chơi".

## Quyết định đã chốt với thầy
- Thử thách ở màn chọn môn, không còn trong trang Thi đấu.
- Giữ quyết định 12/12: em chỉ học Toán mở app vào thẳng Toán (Claude giữ nguyên, thầy có thể đổi).

## Đã xong
- [x] Lưới trò ở màn chọn môn; bỏ khỏi trang Thi đấu — `client/thu-thach.js`, `thu-thach.css`, `app.js`
- [x] Em chỉ học Toán: nút ‹ ở Trang chủ về màn chọn môn (em có Chuyên Toán vẫn về danh sách khối trước)
- [x] Nhiệm vụ "Chơi 1 lượt Thử thách" có nút Chơi — `client/trang-chu.js`
- [x] Em chỉ học Tiếng Anh xem được bảng Thử thách chung
- [x] Khối của câu hỏi lấy theo khối của em (trước theo khối đang mở, ở khu Chuyên Toán thành lớp 6)

## Việc tiếp theo
Thầy chọn trò mới. Đề xuất đã có: Cân bí ẩn, Tháp số (bản chơi thử 12/12), Cờ Cherry 1–1 (21/12); Nhẩm chớp và Phán quyết đang ẩn (`an:1`).

## File liên quan
- `hoc-cung-cherry/client/thu-thach.js`, `thu-thach.css`, `do-iq.js`, `trang-chu.js`, `app.js`
- `hoc-cung-cherry/tests/thu-thach.test.mjs`

## Cách kiểm tra
`npm test` (496 đạt); `npm run build:cf` được. Chơi thử cục bộ 390×844 nền sáng: em chỉ Toán, em chỉ Tiếng Anh, thầy; 360×640 nền tối với 3 ô.

## Lưu ý cho người tiếp quản
`public/app.html` còn khoảng 1 KB dưới trần 1006 KB. Không ghi gì lên D1 thật.
