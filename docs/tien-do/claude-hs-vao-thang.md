# Học sinh học nhiều môn cũng mở app vào thẳng Toán

Nhánh: claude/hs-vao-thang · 12/12/2026

Thầy báo tài khoản học sinh vẫn ra màn chọn môn, chọn khối. Nguyên nhân: `vaoHoc` chỉ vào thẳng khi em có đúng một môn; nhiều em có thêm `chuyen-toan` hoặc `anh` nên vẫn ra màn chọn môn.

- [x] `vaoHoc` (client/app.js): em có Toán là vào thẳng Trang chủ Toán khối của em (Tiếng Anh chưa mở; Chuyên Toán vẫn vào qua nút quay lại).
- [x] npm test 443/443; chạy thử cục bộ tài khoản có Toán + Chuyên Toán + Anh: mở app vào thẳng Trang chủ.
