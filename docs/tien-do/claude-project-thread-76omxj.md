# Tiến độ: Chơi thử, sửa lỗi Toán 7 (Bài 1–37)

- Nhánh: `claude/project-thread-76omxj` · PR: #342
- Người đang làm: Claude · Cập nhật lần cuối: 30/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Toàn bộ 37 bài đã được bấm thử tự động ở cỡ 360×640. Lỗi tìm thấy đã sửa trong `client/` và các file `.tex`; 6 bài đã nạp lên app.

## Mục tiêu
Thầy chọn "Chơi thử và sửa lỗi": "tìm câu khó đọc, hình nhỏ, sao cũ bị lệch, rồi sửa và báo thầy".

## Quyết định đã chốt với thầy
- Không đổi tiến độ hay sao của học sinh khi chưa hỏi thầy (đã gửi thẻ hỏi về Bài 11–17).

## Đã xong (đã commit)
- [x] Màn thấp: hình trong đề không nhỏ hơn 1,1 lần cỡ gốc; ô đáp số luôn nằm trên bàn phím; phím và bóng chat thấp hơn; câu xếp bước, câu nhiều ô tự cuộn tới dòng đang điền. File `client/app.js` (qFit), `client/tram.css`, `client/q2.js` (q2Draw).
- [x] Bài 9: câu xếp bước nhắc góc không có trên hình, đổi thành góc x có vẽ. Bài 18: chữ `\%` hiện thô. Bài 15: bỏ dấu bằng nhau dễ hiểu nhầm. Bài 34, 35: góc bằng nhau vẽ bằng cung 1, 2, 3 nét; dời nhãn I, G khỏi đường kẻ. Bài 37: dời nhãn C, D khỏi nét đứt.
- [x] Lời giải: phân số ở hai dòng liền nhau không còn chạm nhau (`client/app2.css`, `.mrow>svg`).
- [x] Bấm lại cả 37 bài sau khi sửa, làm đúng và làm sai: 0 lỗi.
- [x] Đã nạp Bài 9, 15, 18, 34, 35, 37 và 16 hình lên app (30/12). Bản cũ ở ban_truoc và máy thầy D:/cherry-ban-cu/2026-12-30-toan7-choi-thu.
- [x] Giả lập em đã học bản cũ Bài 11–17: app hiện đúng, không khoá nhầm.

## Việc tiếp theo
Gộp PR để phần sửa giao diện lên app.

## Còn lại
- [ ] Chờ thầy chọn cách xử lý sao cũ

## File liên quan
- `hoc-cung-cherry/client/app.js`, `client/tram.css`, `client/q2.js`
- `hoc-cung-cherry/ngan-hang/tram-luyen/lop7/`

## Cách kiểm tra
`npm test`; `node scripts/kiem-tram.mjs <file.tex>`; mở app ở cỡ 360×640, vào Bài 13 trạm 4 câu nhập đáp số.

## Lưu ý cho người tiếp quản
PR 341 (Toán 6) cũng sửa `client/q2.js` (nhãn kho khối, dấu chấm rớt dòng) và nét hình ở `app/hinh/[hash]/route.js`.
