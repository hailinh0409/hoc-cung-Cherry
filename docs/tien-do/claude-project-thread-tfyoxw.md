# Tiến độ: Soạn lại Toán 7 Chương III–IV (Bài 8–16) theo màn nhỏ

- Nhánh: `claude/project-thread-tfyoxw`
- Người đang làm: Claude · Cập nhật lần cuối: 30/12/2026
- Trạng thái: soạn và soát xong, đang nạp lên app
- PR: #339 (nháp)

## Bắt đầu từ đâu
Mỗi bài một file `hoc-cung-cherry/ngan-hang/tram-luyen/lop7/k7-bN.tex`, soạn theo khung `docs/ban-do-tram/khung-tram/k7.md` và luật `docs/ban-do-tram/man-nho/README.md`. Kiểm: `cd hoc-cung-cherry && node scripts/kiem-tram.mjs ngan-hang/tram-luyen/lop7/k7-b8.tex`.

## Mục tiêu
Thầy yêu cầu (30/12): "Mở các thread song song để soạn lại các màn cho lớp 6 và lớp 7". Phần này: Toán 7 Bài 8–16. Các chương khác do luồng khác làm.

## Quyết định đã chốt với thầy
- 13/12: Toán 7 ghi đè bài cũ khi soát xong, giữ bản cũ để hoàn tác.
- Màn 7–8 câu, mỗi câu một bước dưới 10 giây, thuật ngữ GDPT 2018, không nhắc SGK.
- 30/12: bài mới (app chưa có) giao luôn cho học sinh khi hình hiện đủ.

## Đã xong (đã commit)
- [x] Chương III (k7-b8 đến k7-b11): 251 câu
- [x] Chương IV (k7-b12 đến k7-b16): 347 câu; b13, b14 thay bản trạm luyện cũ chưa chia màn
- [x] Màn nhỏ Chương III–IV trong `docs/ban-do-tram/man-nho/k7.md` (khớp với file bài)
- [x] Kiểm: `kiem-tram.mjs` 0 lỗi; thử mọi bộ tham số (đáp số nguyên, không trùng trong màn); dịch thử mọi bản hình; đọc lại cả 598 câu; `npm test` đạt. Chưa chơi thử trong app.

## Còn lại
- [ ] Nạp 9 bài lên app một lượt (bài đã có: ghi đè, giữ `ban_truoc`)
- [ ] Bài mới: giao cho học sinh khi hình đã dịch đủ (thầy chốt 30/12)
- [ ] Thầy xem và gộp PR

## Lưu ý cho người tiếp quản
- Hình dùng tham số `{{a}}` (lib/params.js cho phép, tối đa 60 bản hình mỗi câu) để số đo hiện ngay trên hình.
- `kiem-tram.mjs` báo dấu ":" ở toạ độ cực TikZ `(60:2)`: không phải lỗi.
- Không dùng tên "hai góc trong cùng phía": yêu cầu cần đạt chỉ có so le trong, đồng vị.
