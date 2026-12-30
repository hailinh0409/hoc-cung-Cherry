# Tiến độ: Soạn lại Toán 6 Chương IX (Bài 38–43)

- Nhánh: `claude/project-thread-a7zupr` · PR: #338
- Người đang làm: Claude · Cập nhật lần cuối: 30/12/2026
- Trạng thái: xong, đã nạp và giao cho học sinh khối 6 (30/12), PR chờ gộp

## Bắt đầu từ đâu
Sáu file `hoc-cung-cherry/ngan-hang/tram-luyen/lop6/k6-b38.tex` … `k6-b43.tex` đã đủ câu. Kiểm tra bằng `node scripts/kiem-tram.mjs ngan-hang/tram-luyen/lop6/k6-b*.tex` (trong `hoc-cung-cherry/`).

## Mục tiêu
Thầy (30/12): "Mở các thread song song để soạn lại các màn cho lớp 6 và lớp 7". Luồng này làm Toán 6 Chương IX theo mẫu màn nhỏ của Toán 8, 9.

## Quyết định đã chốt với thầy
- Toán 6 đang có trên app: "Ghi đè luôn" (30/12). Giữ bản cũ để hoàn tác.
- Trạm chỉ gồm câu hỏi, mỗi câu một bước, không nhắc SGK, đúng thuật ngữ GDPT 2018.

## Đã xong (đã commit)
- [x] Màn nhỏ Chương IX trong `docs/ban-do-tram/man-nho/k6.md`
- [x] Bài 38–43: 15 trạm, 5 rương (Bài 43 là bài cuối chương nên không có rương)
- [x] Dịch thử toàn bộ hình bằng xelatex, dựng thử 80 bộ số mỗi câu có tham số

## Đang làm dở
- Không có.

## Việc tiếp theo
Thầy chơi thử trên điện thoại, nhất là Bài 40, 41 (nhiều hình). 107 hình đã dịch đủ, không lỗi.

## Còn lại
- [x] Nạp lên D1 (30/12)
- [x] Giao cho học sinh (thầy: "Giao luôn cho học sinh", 30/12)

## File liên quan
- `AGENTS.md`
- `docs/ban-do-tram/tram-luyen.md`, `docs/ban-do-tram/man-nho/README.md`
- `hoc-cung-cherry/ngan-hang/tram-luyen/lop6/k6-b38.tex` … `k6-b43.tex`

## Cách kiểm tra
`node scripts/kiem-tram.mjs` cho 0 lỗi. Còn cảnh báo ở vài trạm đọc biểu đồ có ít hơn một nửa câu tham số, vì hình không dùng tham số; các cảnh báo dấu ":" là cú pháp góc và nét vẽ của TikZ.

## Lưu ý cho người tiếp quản
Đã ghi lên D1 (30/12, `ltt_topics`, tạo mới, đang giao): `soan-k6-b38` … `soan-k6-b43`. Trước đó app chưa có bài nào mang các mã này nên không có bản cũ. Câu đọc biểu đồ đổi số bằng cách đổi tên lớp hoặc ngày được hỏi (6A{{i}}), hình giữ nguyên.
