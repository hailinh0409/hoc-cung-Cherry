# Tiến độ: Toán 6 Chương VI–VII (Bài 23–31), trạm luyện chia màn nhỏ

- Nhánh: `claude/project-thread-q0yfwq`
- Người đang làm: Claude · Cập nhật lần cuối: 30/12/2026
- Trạng thái: xong, chờ gộp PR #335

## Bắt đầu từ đâu
Khung màn ở `docs/ban-do-tram/man-nho/k6-chuong6-7.md`; mỗi bài một file `hoc-cung-cherry/ngan-hang/tram-luyen/lop6/k6-bNN.tex`. Kiểm: `cd hoc-cung-cherry && node scripts/kiem-tram.mjs ngan-hang/tram-luyen/lop6/k6-bNN.tex`.

## Mục tiêu
Thầy (30/12): "Mở các thread song song để soạn lại các màn cho lớp 6 và lớp 7". Luồng này: Toán 6 Bài 23–31. Các luồng khác làm chương còn lại.

## Quyết định đã chốt với thầy
- Toán 6: soát xong thì **ghi đè luôn** bài đang có trên app (thầy trả lời 30/12), giữ bản cũ để hoàn tác.
- Màn 7–8 câu, mỗi câu dưới 10 giây, số nhỏ đẹp, thuật ngữ GDPT 2018 (xem `man-nho/README.md`).

## Đã xong
- [x] Lập màn nhỏ Bài 23–31
- [x] Soạn 9 bài, 643 câu, 21 hình: b23 78, b24 74, b25 71, b26 71, b27 60, b28 60, b29 92, b30 49, b31 88
- [x] Soát: `kiem-tram.mjs` 0 lỗi, 0 cảnh báo cả 9 bài; thử mọi bộ số (đẳng thức trong lời giải, trùng đáp số, bẫy trùng đáp số); đọc lại từng câu; dịch thử đủ 21 hình bằng pdflatex

## Còn lại
- [x] Nạp lên app 30/12: Bài 23 ghi đè bài đang giao (slug `soan-k6-b23`, hoàn tác được trong app); 8 bài còn lại app chưa có nên tạo mới, ở dạng nháp
- [x] Hình đã dịch đủ 21/21
- [x] Đã giao Bài 24–31 cho học sinh (thầy 30/12: "Giao luôn cho học sinh")
- [ ] Chơi thử trên điện thoại
- [ ] Thầy gộp PR #335

## Slug trên app
`soan-k6-b23`, `lop6-b24-so-sanh-phan-so-hon-so-duong`, `lop6-b25-phep-cong-va-phep-tru-phan-so`, `lop6-b26-phep-nhan-va-phep-chia-phan-so`, `lop6-b27-hai-bai-toan-ve-phan-so`, `lop6-b28-so-thap-phan`, `lop6-b29-tinh-toan-voi-so-thap-phan`, `lop6-b30-lam-tron-va-uoc-luong`, `lop6-b31-mot-so-bai-toan-ve-ti-so-va-ti-so-phan-tram`

## Lưu ý
- Tên màn (`\\mannho`) và mục tiêu (`\\muctieu`) không được chứa dấu %, bộ đọc coi là chú thích.
- Bài 27 và 31 là bài cuối chương nên không có rương.

## File liên quan
- `docs/ban-do-tram/man-nho/k6-chuong6-7.md`, `docs/ban-do-tram/tram-luyen.md`
