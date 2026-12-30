# Tiến độ: Soạn lại Toán 7 Chương III–IV (Bài 8–16) theo màn nhỏ

- Nhánh: `claude/project-thread-tfyoxw`
- Người đang làm: Claude · Cập nhật lần cuối: 30/12/2026
- Trạng thái: đang làm

## Bắt đầu từ đâu
Mỗi bài một file `hoc-cung-cherry/ngan-hang/tram-luyen/lop7/k7-bN.tex`, soạn theo khung `docs/ban-do-tram/khung-tram/k7.md` và luật `docs/ban-do-tram/man-nho/README.md`. Kiểm: `cd hoc-cung-cherry && node scripts/kiem-tram.mjs ngan-hang/tram-luyen/lop7/k7-b8.tex`.

## Mục tiêu
Thầy yêu cầu (30/12): "Mở các thread song song để soạn lại các màn cho lớp 6 và lớp 7". Phần này: Toán 7 Bài 8–16. Các chương khác do luồng khác làm.

## Quyết định đã chốt với thầy
- 13/12: Toán 7 ghi đè bài cũ khi soát xong, giữ bản cũ để hoàn tác.
- Màn 7–8 câu, mỗi câu một bước dưới 10 giây, thuật ngữ GDPT 2018, không nhắc SGK.

## Đã xong (đã commit)
- [x] Chương III: k7-b8, k7-b9, k7-b10, k7-b11

## Còn lại
- [ ] Chương IV: k7-b12 đến k7-b16 (b13, b14 bản cũ là trạm luyện chưa chia màn, soạn lại)
- [ ] Màn nhỏ Chương III–IV trong `docs/ban-do-tram/man-nho/k7.md`
- [ ] Nạp lên app một lượt

## Lưu ý cho người tiếp quản
- Hình dùng tham số `{{a}}` (lib/params.js cho phép, tối đa 60 bản hình mỗi câu) để số đo hiện ngay trên hình.
- `kiem-tram.mjs` báo dấu ":" ở toạ độ cực TikZ `(60:2)`: không phải lỗi.
- Không dùng tên "hai góc trong cùng phía": yêu cầu cần đạt chỉ có so le trong, đồng vị.
