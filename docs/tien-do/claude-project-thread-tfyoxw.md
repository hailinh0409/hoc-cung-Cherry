# Tiến độ: Soạn lại Toán 7 Chương III–IV (Bài 8–16) theo màn nhỏ

- Nhánh: `claude/project-thread-tfyoxw`
- Người đang làm: Claude · Cập nhật lần cuối: 30/12/2026
- Trạng thái: soạn và soát xong, đã lên app cả 9 bài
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
- [x] Nạp lên app 30/12: ghi đè Bài 8–12, 14–16 (đều đang giao, giữ `ban_truoc`)
- [x] Ghi đè Bài 13 (thầy chọn trên thẻ 30/12) vào chủ đề đang giao (30 câu cũ); bản nháp đuôi `-2` để nguyên
- [x] Dịch đủ 446 hình của 9 bài, 0 hình lỗi
- [ ] Thầy xem và gộp PR

## Slug trên app
`lop7-b8-goc-o-vi-tri-dac-biet-tia-phan-giac-cua-mot-goc`, `lop7-b9-goc-o-vi-tri-dac-biet-tia-phan-giac-cua-mot-goc`, `lop7-b10-tien-de-euclid-tinh-chat-cua-hai-duong-thang-song-song`, `lop7-b11-dinh-li-va-chung-minh-dinh-li`, `lop7-b12-tong-cac-goc-trong-mot-tam-giac`, `lop7-b13-hai-tam-giac-bang-nhau-truong-hop-bang-nhau-thu-nhat-cua-tam`, `lop7-b14-truong-hop-bang-nhau-thu-hai-va-thu-ba-cua-tam-giac`, `lop7-b15-cac-truong-hop-bang-nhau-cua-tam-giac-vuong`, `lop7-b16-tam-giac-can-duong-trung-truc-cua-doan-thang`

## Lưu ý cho người tiếp quản
- Số trạm đổi so với bài cũ (Bài 11: 3 còn 2, Bài 12: 3 lên 4, Bài 13: 6 còn 5, Bài 14 và 15: 5 còn 4, Bài 16: 5 còn 3). App giữ tiến độ theo số thứ tự trạm nên em đã học bài cũ có thể thấy tiến độ lệch.
- Hình dùng tham số `{{a}}` (lib/params.js cho phép, tối đa 60 bản hình mỗi câu) để số đo hiện ngay trên hình.
- `kiem-tram.mjs` báo dấu ":" ở toạ độ cực TikZ `(60:2)`: không phải lỗi.
- Không dùng tên "hai góc trong cùng phía": yêu cầu cần đạt chỉ có so le trong, đồng vị.
