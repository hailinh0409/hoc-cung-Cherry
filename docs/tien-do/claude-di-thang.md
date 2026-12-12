# Tiến độ: Luồng học "đi thẳng"

- Nhánh: `claude/di-thang` · Người làm: Claude · 12/12/2026
- Trạng thái: xong, chờ thầy dùng thử

## Bắt đầu từ đâu
`bmtCho`, `bmtDi` ở cuối `hoc-cung-cherry/client/duong-man.js`; `tcVao` trong `client/trang-chu.js`; `vaoHoc` cạnh `subjects()` trong `client/app.js`.

## Mục tiêu (thầy 12/12)
"Luồng học đã tối giản chưa, nhiều học sinh không quan tâm tên bài mà chỉ đi theo đường." "Duolingo bật app là vào thẳng chỗ cần học." "Tên trạm không cần thiết." Thầy chọn phương án "Đi thẳng".

## Quyết định đã chốt với thầy
- Đi thẳng, thay cho quyết định 11/12 "xong màn LUÔN quay ra trang bài".
- Thầy chốt lại (12/12 14:12): GIỮ tên trạm; BỎ tên màn nhỏ: màn chỉ là ô tròn (số/biểu tượng + sao), bấm ô hiện bảng giữa màn (tên màn, sao, Vào học/Học lại), bấm ra ngoài thì tắt (bmtPop).

## Đã xong
- [x] Mở app (học sinh chỉ học Toán): vào thẳng Trang chủ khối của em, bỏ màn chọn môn và chọn khối (nút ‹ vẫn về đó).
- [x] Học tiếp ở Trang chủ vào thẳng màn chưa xong đầu tiên (bmtDi), không qua trang bài.
- [x] Phiếu xong màn / xong trạm: "Màn tiếp ›" (đi liền; hết bài sang bài kế trong mạch; hết thì về Trang chủ), nút phụ "Về bài".
- [x] Trang bài: tên trạm giữ; màn nhỏ là hàng ô tròn không tên; bấm ô hiện bảng Vào học (bmtPop). Phiếu xong trạm không ghi tên trạm.

## Việc tiếp theo
- Màn nhỏ (trang bài một trang) vẫn chỉ giáo viên thấy (`GV()` trong `bmtCo`, `manCua`); học sinh đang đi luồng trạm cũ (Học tiếp → `startTram`).
- Chưa chạy thử trọn một màn bằng máy (dạng nối ý khó tự động); thầy chơi thử một màn để xem nút Màn tiếp.

## File liên quan
- `hoc-cung-cherry/client/duong-man.js`, `client/trang-chu.js`, `client/app.js`
