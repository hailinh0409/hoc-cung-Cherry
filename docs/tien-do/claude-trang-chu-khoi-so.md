# Trang chủ: mỗi bài một khối nổi có số, chỉ đếm sao

- Người đang làm: Claude · Trạng thái: xong
- Thầy chốt 11/12 (sau ảnh thử): khối bài nổi, đánh số (bỏ chữ "Bài"), bỏ chấm trạm và rương, chỉ đếm sao; bấm bài ra danh sách trạm.

## Đã làm (client/trang-chu.js tcVe, tcBai; client/trang-chu.css)
- Hàng bài: ô số màu mạch (`.tc-so`; Ôn tập là ô viền chữ "Ôn"), tên bài, `★ sao/tối đa` (`.tc-sao`, topicStars / nMan×3). Bỏ `.tc-dots`, rương bài.
- Bài đang học: viền vàng + Học tiếp (bỏ dòng "Trạm n/N").
- Bảng trạm: số thứ tự (khoá thì ổ khoá), 3 sao luôn hiện; trạm rương đổi tên "Tổng hợp", không vẽ rương.
- `--c/--d` đặt trên `.tc-cd` để ô số theo màu mạch.

## Kiểm tra
`npm test` 429/429; chạy thử "Học sinh thử" khối 6, 390×844, không lỗi. Ảnh: thư mục dự án `trang-chu-luoi/khoi-bai/ban-that/`.

## Việc tiếp theo
Việc chia trạm nhỏ (màn siêu ngắn) làm ở luồng khác; danh sách đếm sao theo số trạm nên tự khớp.
