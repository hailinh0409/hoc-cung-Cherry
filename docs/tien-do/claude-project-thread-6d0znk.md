# Tăng cỡ chữ Trang chủ dạng danh sách

- Người đang làm: Claude · Trạng thái: xong, chờ gộp
- Mục tiêu: thầy nhắn (11/12) "Tăng cỡ chữ lên 1 chút cho dễ đọc" kèm ảnh Trang chủ trạm kĩ năng (PR #196).

## Đã làm
Chỉ sửa `hoc-cung-cherry/client/trang-chu.css` (nạp cùng gv.js, không đụng ngân sách app.html):
- Tên bài 15,5 → 18px, cho xuống 2 dòng thay vì cắt "…"; dòng "Bài N · Trạm" 12 → 14px.
- Tên chủ đề 18 → 20px, xuống 2 dòng; nhãn "Đại số · Chủ đề N" 11,5 → 13px; số sao 12 → 14px.
- Tab Đại số/Hình học 15 → 17px (cao 38 → 42px, đầu chủ đề dính `top` 50 → 54px).
- Bảng trạm của bài: dòng trạm 15 → 17px, tiêu đề 20 → 22px.
- Nhãn thanh dưới (Trang chủ, Nhiệm vụ…) 10,5 → 12,5px (chỉ thanh mới `.gnav`).
- Không đổi cỡ chữ câu hỏi (đã chốt 20px).

## Kiểm tra
`npm test` 429/429 đạt; chạy thử cục bộ tài khoản thaylinh, Khối 9, khung 390×844: ảnh trước/sau ở thư mục dự án `trang-chu-luoi/co-chu/`.

## Việc tiếp theo
Không có, trừ khi thầy muốn to hơn nữa.
