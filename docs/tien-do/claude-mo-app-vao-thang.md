# Mở app vào thẳng Trang chủ (cả tài khoản giáo viên)

Nhánh: claude/mo-app-vao-thang · 12/12/2026

Thầy báo: bật app vẫn chưa vào thẳng chỗ cần học. Nguyên nhân: PR #239 chỉ cho học sinh vào thẳng; tài khoản giáo viên vẫn ra màn chọn môn/khối.

- [x] vaoHoc (client/app.js): giáo viên cũng vào thẳng Trang chủ, khối đã xem lần trước (store `ltt:k`).
- [x] trangChu (client/trang-chu.js): giáo viên mở Trang chủ khối nào thì lưu khối đó.
- [x] Build, npm test 440/440, chạy thử cục bộ: đăng nhập lại vào thẳng Trang chủ khối 9 có nút Học tiếp.
