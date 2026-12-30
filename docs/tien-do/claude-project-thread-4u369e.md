# Tiến độ: soạn lại Toán 7 Chương IX–X (Bài 31–37) theo màn nhỏ

- Nhánh: `claude/project-thread-4u369e`
- Người đang làm: Claude · Cập nhật lần cuối: 30/12/2026
- Trạng thái: soạn và soát xong, đã giao cho học sinh, chờ thầy gộp PR

## Bắt đầu từ đâu
Bài soạn nằm ở `hoc-cung-cherry/ngan-hang/tram-luyen/lop7/k7-b31.tex` đến `k7-b37.tex`; màn nhỏ ở `docs/ban-do-tram/man-nho/k7.md` (Chương IX, X).
Kiểm tra bằng `cd hoc-cung-cherry && node scripts/kiem-tram.mjs ngan-hang/tram-luyen/lop7/k7-b31.tex`.

## Mục tiêu
Thầy (30/12/2026): "Mở các thread song song để soạn lại các màn cho lớp 6 và lớp 7". Nhánh này làm Toán 7 Chương IX–X; các chương khác ở nhánh khác.

## Quyết định đã chốt với thầy
- 13/12: Toán 7 ghi đè bài cũ khi soát xong, giữ bản cũ để hoàn tác.
- Mỗi màn 7 câu, mỗi câu một bước, không quá 10 giây; số nhỏ, đẹp; thuật ngữ GDPT 2018; hình TikZ + tkz-euclide.

## Đã xong (đã commit)
- Màn nhỏ Chương IX, X trong `docs/ban-do-tram/man-nho/k7.md` (khớp với file bài).
- 7 file bài, 443 câu: Bài 31 (60), 32 (49), 33 (67), 34 (56), 35 (49), 36 (88), 37 (74). Khoảng 280 câu có hình.
- Bài 35 và Bài 37 là bài cuối chương nên không có rương.
- Kiểm: `kiem-tram.mjs` 0 lỗi; mọi hình dịch được bằng pdflatex; câu có tham số thử 60 bộ số, không có đáp số lẻ hay phương án trùng đáp án; `npm test` 486 đạt. Chưa chơi thử trong app.

## Việc tiếp theo
- [x] Nạp 7 bài lên D1 ngày 30/12 (tạo mới, không ghi đè bài nào).
- [x] Workflow "Tự dịch hình TikZ" đã dịch đủ hình, 0 lỗi.
- [x] Giao cho học sinh lúc 11:43 ngày 30/12 (thầy đồng ý ngày 30/12).
- [ ] Thầy xem và gộp PR #333.

## File liên quan
- `AGENTS.md`, `docs/ban-do-tram/tram-luyen.md`, `docs/ban-do-tram/man-nho/README.md`, `docs/ban-do-tram/khung-tram/k7.md`

## Lưu ý cho người tiếp quản
- Slug trên D1: `lop7-b31-quan-he-giua-goc-va-canh-doi-dien`, `lop7-b32-duong-vuong-goc-va-duong-xien`, `lop7-b33-quan-he-giua-ba-canh-cua-mot-tam-giac`, `lop7-b34-ba-duong-trung-tuyen-ba-duong-phan-giac`, `lop7-b35-ba-duong-trung-truc-ba-duong-cao`, `lop7-b36-hinh-hop-chu-nhat-va-hinh-lap-phuong`, `lop7-b37-hinh-lang-tru-dung`. Sửa file .tex thì phải nạp lại.
