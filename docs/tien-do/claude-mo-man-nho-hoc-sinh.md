# Mở đường màn nhỏ cho học sinh

Nhánh: claude/mo-man-nho-hoc-sinh · 12/12/2026

Thầy báo máy học sinh không thấy trang bài dạng màn nhỏ (ô tròn 1, 2, 3, ⚡, 🏆). Trước đây chỉ tài khoản giáo viên thấy (GV() ở bmtCo và manCua).

- [x] Bỏ GV() ở bmtCo (client/duong-man.js) và manCua (client/app.js). Số câu vẫn chỉ giáo viên thấy.
- [x] Trạm em đã qua theo kiểu cũ (chưa có P.man): coi mọi màn đã xong, giữ số sao cũ (bmtRec), để Học tiếp không bắt em làm lại từ màn 1.
- [x] npm test 443/443; chạy thử cục bộ học sinh khối 9: Học tiếp vào thẳng màn "Rút một ẩn".
