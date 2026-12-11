# Ô số bài đổi màu theo tiến độ

- Người đang làm: Claude · Trạng thái: xong
- Thầy hỏi 11/12 có tô mỗi bài một màu không; chốt thay bằng màu theo TIẾN ĐỘ, giữ màu mạch.

## Đã làm (client/trang-chu.js tcVe, client/trang-chu.css)
- Bài xong (`.xong`): ô số màu đậm của mạch, viền vàng, dấu tích vàng góc trên (bỏ dấu ✓ sau tên).
- Bài đang học (`.cur`): ô sáng nhất, viền trắng, toả sáng.
- Bài chưa tới (`.chua`, mới): ô xám xanh nhạt. Ô "Ôn" giữ kiểu viền. Bài khoá mờ .85 thay .7.

## Kiểm tra
`npm test` 431/431; chạy thử "Học sinh thử" khối 6 (390×844), không lỗi. Ảnh: thư mục dự án `trang-chu-luoi/khoi-bai/ban-that/4-…, 5-…` (ảnh 5 giả lập bài 1 xong bằng đổi lớp).
