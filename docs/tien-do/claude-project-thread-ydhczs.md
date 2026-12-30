# Tiến độ: Soạn lại Toán 6 Chương IV–V (Bài 18–22) theo màn nhỏ

- Nhánh: `claude/project-thread-ydhczs`
- Người đang làm: Claude · Cập nhật lần cuối: 30/12/2026
- PR: #330
- Trạng thái: xong, 5 bài đã lên app 30/12, PR chờ gộp

## Bắt đầu từ đâu
Màn nhỏ của từng trạm ở `docs/ban-do-tram/man-nho/k6.md` (Chương IV, V). Mỗi bài một file `hoc-cung-cherry/ngan-hang/tram-luyen/lop6/k6-bNN.tex`. Soát: `node scripts/kiem-tram.mjs ngan-hang/tram-luyen/lop6/k6-b18.tex`.

## Mục tiêu
Thầy nhắn 30/12: "Mở các thread song song để soạn lại các màn cho lớp 6 và lớp 7". Luồng này làm Toán 6 Bài 18–22; các chương khác do luồng khác làm.

## Quyết định đã chốt với thầy
- Trạm chỉ gồm câu hỏi, chia màn nhỏ 7–8 câu, mỗi câu dưới 10 giây, thuật ngữ GDPT 2018.
- Thầy trả lời 30/12: Toán 6 "Ghi đè luôn" (bản cũ giữ ở `ban_truoc` để hoàn tác).

## Đã xong (đã commit)
- [x] Màn nhỏ Chương IV, V trong `man-nho/k6.md`
- [x] k6-b18 (81 câu), k6-b19 (84), k6-b20 (104), k6-b21 (56), k6-b22 (49): 374 câu
- [x] `kiem-tram.mjs` 0 lỗi; thử 120 bộ số mỗi câu tham số, không trùng đáp án; dịch thử 184 hình bằng xelatex, không lỗi; `npm test` đạt

## Còn lại
- [x] Đã ghi đè lên D1 ngày 30/12 (slug lop6-b18-tam-giac-deu-hinh-vuong-luc-giac-deu, lop6-b19-hcn-hinh-thoi-hbh-hinh-thang-can, lop6-b20-chu-vi-dien-tich-tu-giac, lop6-b21-hinh-co-truc-doi-xung, lop6-b22-hinh-co-tam-doi-xung), hình đã dịch đủ
- [ ] Gộp PR #330

## Lưu ý cho người tiếp quản
- Bài 20 và Bài 22 là bài cuối chương nên không có `\ruong`.
- Vẽ tam giác đều theo cách ê ke góc 60°, hình thoi và hình bình hành theo cách kẻ đường thẳng song song.
- Bài 21, 22 ít câu tham số vì chủ yếu nhìn hình.

## Việc tiếp theo
Thầy chơi thử 5 bài trên điện thoại, ghi chỗ cần sửa.
