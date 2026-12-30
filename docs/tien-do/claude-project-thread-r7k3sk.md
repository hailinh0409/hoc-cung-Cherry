# Tiến độ: Soạn lại Toán 6 Chương I (Bài 1–7) theo màn nhỏ

- Nhánh: `claude/project-thread-r7k3sk`
- Người đang làm: Claude · PR: #331 · Cập nhật lần cuối: 30/12/2026
- Trạng thái: soạn và soát xong, đang nạp lên app

## Bắt đầu từ đâu
Mỗi bài một file `hoc-cung-cherry/ngan-hang/tram-luyen/lop6/k6-bN.tex`, khung màn ở `docs/ban-do-tram/man-nho/k6.md`. Soát bằng `node scripts/kiem-tram.mjs ngan-hang/tram-luyen/lop6/k6-b1.tex`.

## Mục tiêu
Thầy (30/12/2026): "Mở các thread song song để soạn lại các màn cho lớp 6 và lớp 7". Luồng này làm Toán 6 Chương I, Bài 1–7.

## Quyết định đã chốt với thầy
- Trạm chỉ gồm câu hỏi, mỗi câu một bước dưới 10 giây, số nhỏ, đúng thuật ngữ.
- 30/12: thầy chốt ghi đè luôn Toán 6 đang có trên app (giữ bản cũ để hoàn tác); bài mới thì giao luôn cho học sinh khi hình đã hiện đủ.

## Đã xong (đã commit)
- [x] `k6-b1.tex` … `k6-b7.tex`: 620 câu (74, 77, 84, 106, 113, 88, 78), theo khung `man-nho/k6.md`; Bài 1–6 có rương, Bài 7 là bài cuối chủ đề nên không có.
- [x] Soát: `kiem-tram.mjs` 0 lỗi; máy tính lại mọi đẳng thức và đáp số theo từng bộ tham số; 16 hình dịch thử đạt; mở từng câu trên app cục bộ 390×844, không tràn màn.

## Việc tiếp theo
- Nạp lên app trên máy thầy, chạy workflow dịch hình, rồi thầy chơi thử trên điện thoại.
- Trạm số La Mã (Bài 2) không có câu tham số vì tham số chỉ sinh được số thường.

## Dữ liệu đã ghi lên D1
Chưa ghi gì.
