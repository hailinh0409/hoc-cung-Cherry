# Tiến độ: Hình đổi theo tham số, các khối 6, 7, 8, 10

- Nhánh: `claude/hinh-ts-cac-khoi` · PR: #140
- Người đang làm: Claude · Cập nhật lần cuối: 07/12/2026
- Trạng thái: xong, chờ thầy duyệt; **chưa đẩy bài lên D1**

## Bắt đầu từ đâu
Tiếp nối PR #138 (lớp 9). Mã `{{...}}` trong TikZ đã có trên main. Nhánh này chỉ sửa dữ liệu bài (10 file .tex) và hạ trần liệt kê tham số khi dựng hình (`lib/params.js`, `allEnvs` 20000 → 5000 bộ). Việc còn lại: đẩy 10 file lên D1 (mục *Việc tiếp theo*).

## Mục tiêu
Thầy (07/12/2026): "Rà tiếp các khối" — làm cho các khối khác giống lớp 9: câu có tham số kèm hình thì hình phải đổi theo số liệu.

## Đã xong
- [x] Lọc trên D1 mọi kho có câu `%@` kèm `tikzpicture` chưa dùng `{{...}}` (trừ lớp 9): 14 kho ở lớp 6, 7, 8, 10 (lớp 11, 12 không có). Kéo về máy bản gốc (commit đầu của nhánh).
- [x] Sửa 10 file, khoảng 30 hình: góc theo tham số (lớp 7 Chương 3: so le, đồng vị, trong cùng phía, tia Ox/Oy; Chương 4: tam giác, hình bình hành, cánh diều), tứ giác/hình thang lớp 8 (góc, cạnh, hình thang cân theo ba cạnh), mảnh vườn và cánh diều lớp 6, hình chữ nhật và lực lớp 10. Góc làm tròn theo bước 10° hoặc 15° để mỗi hình ≤ 60 bản.
- [x] Đổi khoảng tham số vài câu lớp 8 để hình đúng và gọn: tứ giác góc A, B, C dùng `chon(...)` bước 5°; hình thang cân cạnh bên `c` thêm điều kiện `b - a <= c` (tránh hình dẹt gần như thẳng).
- [x] 4 kho còn lại (lớp 7 Chương 4 luyện tập 2, lớp 6 Chương 4 đợt 1, Chương 5 đợt 1, lớp 10 đợt 3) có hình không phụ thuộc số liệu: giữ nguyên.

## Việc tiếp theo
1. Thầy duyệt thì đẩy 10 file lên D1 (mã đã có trên main nên không cần chờ gộp):
   dịch trước hình vào `ltt_figures` (`node scripts/dung-hinh.mjs <slug>` sau khi đẩy, hoặc chờ `tu-dich-hinh.yml`), rồi
   `cd hoc-cung-cherry && node --env-file=.env.local scripts/ngan-hang.mjs day <thư mục> --thu`, bỏ `--thu` khi đúng.
2. Kiểm tra lại trên D1: mọi bản hình có trong `ltt_figures`, ra đề thử không trượt hình.

## File liên quan
- `hoc-cung-cherry/lib/params.js`
- `hoc-cung-cherry/ngan-hang/lop7/lop7-c3-lt1-luyen-tap-chung.tex`, `lop7-c4-lt1-luyen-tap-chung.tex`
- `hoc-cung-cherry/ngan-hang/lop8/lop8-c3-lt1-luyen-tap-chung.tex`
- `hoc-cung-cherry/ngan-hang/thi-dau/lop6/…-hinh-phang-dot-2.tex`, `…-tinh-doi-xung-dot-2.tex`
- `hoc-cung-cherry/ngan-hang/thi-dau/lop7/…-chuong-3-…-dot-1.tex`, `…-dot-2.tex`, `…-chuong-4-…-dot-2.tex`
- `hoc-cung-cherry/ngan-hang/thi-dau/lop10/k10-c4-dot1.tex`, `k10-c4-dot2.tex`

## Cách kiểm tra
Đã làm 07/12/2026: `npm test` 385/385 qua; `ngan-hang.mjs kiemtra` 14 file hợp lệ; soát bằng mắt 6 bản trải đều của mỗi hình (26 hình); dịch thử mọi bản hình của 10 file: 723 bản, lỗi 0 (TeX Live 2023, khoảng 35 phút).
