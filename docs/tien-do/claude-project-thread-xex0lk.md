# Tiến độ: Soạn lại Toán 7 Chương VII–VIII (Bài 24–30) theo màn nhỏ

- Nhánh: `claude/project-thread-xex0lk`
- Người đang làm: Claude · Cập nhật lần cuối: 30/12/2026
- Trạng thái: xong, đã giao cho học sinh, chờ thầy gộp PR · PR: #340

## Bắt đầu từ đâu
7 file `hoc-cung-cherry/ngan-hang/tram-luyen/lop7/k7-b24.tex` … `k7-b30.tex` đã đủ câu. Chạy thử: `node scripts/kiem-tram.mjs ngan-hang/tram-luyen/lop7/k7-b24.tex` (đổi số bài).

## Mục tiêu
Thầy (30/12): "Mở các thread song song để soạn lại các màn cho lớp 6 và lớp 7". Luồng này làm Chương VII, VIII Toán 7. Các luồng khác làm chương còn lại.

## Quyết định đã chốt với thầy
- Trạm chỉ gồm câu hỏi, màn nhỏ khoảng 7 câu, câu dưới 10 giây, số nhỏ đẹp (09–11/12).
- Không nhắc SGK; thuật ngữ GDPT 2018.

## Đã xong
- [x] Bài 24: 2 trạm + rương, 61 câu
- [x] Bài 25: 3 trạm + rương, 82 câu
- [x] Bài 26: 3 trạm + rương, 75 câu
- [x] Bài 27: 3 trạm + rương, 82 câu
- [x] Bài 28: 2 trạm (bài cuối chương, không rương), 49 câu
- [x] Bài 29: 2 trạm + rương, 49 câu
- [x] Bài 30: 2 trạm (bài cuối chương, không rương), 49 câu

## Lựa chọn khi soạn
- Toán 7 chỉ có xác suất của biến cố chắc chắn, không thể và của k biến cố đồng khả năng (1/k). Không dùng "kết quả thuận lợi" (Toán 8). "Rút được số chẵn" chỉ hỏi khi số thẻ chẵn và lẻ bằng nhau.
- Tên màn khác bản nháp ở vài chỗ cho rõ nghĩa (vd "Thu gọn rồi mới tìm bậc" thay "Bẫy thu gọn").

## Còn lại
- [x] Nạp lên D1 ngày 30/12, cả 7 bài tạo mới, trạng thái nháp.
- [x] 30/12 thầy chốt "Giao luôn cho học sinh": 7 bài đã published, đủ 23 hình.
- [ ] Thầy chơi thử. Chưa chơi thử các màn này trong app.

## Cách kiểm tra
- `kiem-tram.mjs`: 7 file, 0 lỗi. Còn cảnh báo dấu ":" ở Bài 29, 30: là toạ độ trong mã hình, không hiện ra màn.
- Mọi bộ tham số được sinh ra và rà đáp án trùng, đẳng thức trong lời giải bằng sympy.
- 23 hình dịch thử bằng xelatex, đã xem từng hình.

## Lưu ý cho người tiếp quản
Đã ghi D1 (`ltt_topics`, published): `lop7-b24-bieu-thuc-dai-so`, `lop7-b25-da-thuc-mot-bien`, `lop7-b26-phep-cong-va-phep-tru-da-thuc-mot-bien`, `lop7-b27-phep-nhan-da-thuc-mot-bien`, `lop7-b28-phep-chia-da-thuc-mot-bien`, `lop7-b29-lam-quen-voi-bien-co`, `lop7-b30-lam-quen-voi-xac-suat-cua-bien-co`. Sửa file .tex thì phải nạp lại.

## File liên quan
- `docs/ban-do-tram/tram-luyen.md`, `docs/ban-do-tram/khung-tram/k7.md`
