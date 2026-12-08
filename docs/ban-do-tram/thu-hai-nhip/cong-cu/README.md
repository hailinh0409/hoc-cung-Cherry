# Công cụ dựng màn học thử
- `pre.js`: hàm chung (ô điền số thập phân, làm tròn, chia dài). `hh.js`: vẽ hình SVG (đường thẳng, tia, cung góc, tam giác).
- `khoi/*.js`: khối màn (QT, DAY, KHEP, SAO) của từng trạm Phần 2 và Hình học.
- Dựng trang: `python3 build2.py <ra.html> "<tên trạm>" "<mô tả>" "<kịch bản>" khoi/<x>.js` (hình học, gốc `base-hh.html`); `build.py` dùng gốc `/tmp/p2/base.html` cho đại số. Hai tệp build đọc đường dẫn /tmp/p2: chép thư mục này về /tmp/p2 trước khi chạy.
- Kiểm tra: `node tt.js <đường dẫn tuyệt đối> dung|sai`, `node gen.js <...>`, `node err.js <...>`.
