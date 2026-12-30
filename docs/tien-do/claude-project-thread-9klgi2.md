# Tiến độ: Chơi thử và sửa lỗi Toán 6 Bài 1–43 (bản màn nhỏ)

- Nhánh: `claude/project-thread-9klgi2` · PR #341
- Người đang làm: Claude · Cập nhật lần cuối: 30/12/2026
- Trạng thái: đã sửa xong mã và bài, đang nạp lại 9 bài lên app

## Bắt đầu từ đâu
Bài ở `hoc-cung-cherry/ngan-hang/tram-luyen/lop6/k6-bNN.tex`. Chạy app cục bộ ở cỡ 390×844, chơi từng màn bằng Playwright (một lượt trả lời đúng, một lượt trả lời sai).

## Mục tiêu
Thầy (30/12/2026) chọn "Chơi thử và sửa lỗi": chơi như học sinh ở cỡ màn hình điện thoại, tìm câu khó đọc, hình nhỏ, sao cũ bị lệch, rồi sửa và báo thầy. Luồng này: Toán 6. Toán 7 ở luồng khác.

## Quyết định đã chốt với thầy
- Không đổi tiến độ hay sao của học sinh trên app khi chưa hỏi thầy. Đã đăng thẻ hỏi về sao cũ lệch.
- Khi nạp lại: đẩy hình lên trước rồi mới ghi đè bài.

## Đã xong
- [x] Lượt trả lời đúng: đủ 43 bài, không câu nào chấm sai, không tràn chữ, không thiếu hình
- [x] Xem ảnh các câu có hình, đối chiếu đáp số
- [x] Bài 37: thước đo góc to hơn, hai vòng số hai màu, tia không đè số
- [x] Bài 3, 13, 14, 40, 41, 20, 21: chữ trong hình to hơn; câu "gấp hình" xếp 4 hình một hàng
- [x] Bài 40, 41: 4 câu vừa bảng vừa biểu đồ chuyển bảng vào đề để biểu đồ to ra; đổi "Cam" thành "Xoài" ở câu có cột màu cam
- [x] Bài 20, 21: cm² không bị ngắt giữa cm và số 2; "hình bên" thành "hình dưới đây" (Bài 18, 20)
- [x] App: nét hình 0,2pt của tkz-euclide làm đậm lên 0,8pt khi trả hình (`damNet`, `/hinh/<mã>`), áp dụng cho mọi khối sau khi gộp; máy đã lưu hình cũ thì vẫn thấy nét cũ
- [x] App: "Kho khối · có khối sai lẫn vào" chỉ hiện khi thật sự có khối sai; dấu câu sau ô trống không rớt xuống dòng riêng

## Còn lại
- [ ] Đẩy 55 hình mới (`dung-hinh.mjs --tu-may`, hình đã ở `ngan-hang/hinh`), rồi ghi đè Bài 3, 13, 14, 18, 20, 21, 37, 40, 41
- [ ] Thầy chọn cách xử lý sao cũ. Bài đổi thứ tự trạm: 1, 2, 3, 6, 7, 8, 10, 13, 15–19, 21, 22, 23
