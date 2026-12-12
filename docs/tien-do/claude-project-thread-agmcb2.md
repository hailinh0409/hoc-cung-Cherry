# Đóng băng chuỗi ngày học (claude/project-thread-agmcb2)

Thầy chọn 12/12/2026 (việc 1 trong 5 việc giữ chân học sinh).

- [x] lib/srs.js: lỡ k ngày, còn ≥ k đóng băng thì tự dùng; tối đa 2 (FZ_MAX); tặng 1 mỗi mốc 7 ngày như cũ.
- [x] lib/cherry-vang.js: FZ_GIA = 20 quả.
- [x] lib/validate.js: fzm (số đã mua, chỉ tăng) trừ vào ví; số đóng băng giữ không vượt số cũ + đã trả + được tặng.
- [x] Giao diện: ô lửa thanh trên bấm được (chuoiMo, client/trang-chu.js), khối băng thay khiên, nút Đóng băng trong Cửa hàng.
- [x] tests/dong-bang-chuoi.test.mjs
- [x] Ảnh trước/sau (project files dong-bang-chuoi/), PR #237.
- [ ] Gộp khi kiem-tra qua.
