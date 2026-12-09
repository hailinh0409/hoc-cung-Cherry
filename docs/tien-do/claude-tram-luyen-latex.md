# Tiến độ: Trạm kĩ năng chỉ gồm câu hỏi, soạn bằng LaTeX

- Nhánh: `claude/tram-luyen-latex` · PR: (xem PR nháp cùng tên nhánh)
- Người đang làm: Claude · Cập nhật lần cuối: 09/12/2026
- Trạng thái: đang làm

## Bắt đầu từ đâu
Bộ đọc câu hỏi `hoc-cung-cherry/lib/latex.js` (dạng câu mới, trạm luyện), giao diện dạng câu kéo thả `hoc-cung-cherry/client/q2.js`
(tách ra `public/q2.js`, tải khi cần), luồng trạm `client/tram.js` + `client/app.js startLevel`. Cú pháp: `docs/ban-do-tram/tram-luyen.md`.

## Mục tiêu
Thầy (09/12/2026): "Chúng ta thay đổi cách thiết kế, không làm lý thuyết nữa. Quay về làm các câu hỏi dạng Trắc nghiệm, nối ý, điền đáp án,
đúng sai, sơ đồ đi lên, sắp xếp lời giải cho các trạm kĩ năng thôi." · "Khi các trạm kĩ năng chuyển thành toàn câu hỏi, chúng ta có nên
chuyển về soạn bằng latex để đồng bộ với phần thi đấu và ôn tập" · "OK triển khai hết luôn đi" · "Làm luôn trên app, chỉ thay đổi trong
tài khoản giáo viên, khi nào chốt thì cho cả học sinh làm".

## Quyết định đã chốt với thầy
- Trạm kĩ năng chỉ gồm câu hỏi, không lý thuyết, không màn game riêng.
- Soạn bằng LaTeX cùng định dạng với Thi đấu và Ôn tập.
- Thêm các dạng: phân loại, luôn đúng/có khi đúng/không bao giờ đúng, tìm dòng sai, điền thẻ vào chỗ trống, nhiều ô đáp số, ước lượng
  bằng thanh trượt (chọn trên hình làm sau cùng).
- Bản mới chỉ thầy thấy (chủ đề nháp cùng mã bài); thầy bấm một nút để thay bản đang giao cho học sinh.

## Đã xong (đã commit)
- [ ] (đang làm)

## Việc tiếp theo
Xem mục Còn lại.

## Còn lại
- [ ] Bộ đọc: dạng mới + trạm luyện + nhãn kĩ năng
- [ ] Giao diện dạng mới, tách q2 ra file tải khi cần
- [ ] Trạm luyện chạy bằng màn câu hỏi
- [ ] Nút "Cho học sinh dùng bản này" (thay bản đang giao)
- [ ] Chương Tam giác bằng nhau (k7-b13, k7-b14) bản LaTeX
- [ ] Chạy kiểm tra (AGENTS.md mục 3) và ghi kết quả vào PR

## File liên quan
- `AGENTS.md`
- `hoc-cung-cherry/lib/latex.js`
- `hoc-cung-cherry/client/q2.js`
- `hoc-cung-cherry/client/tram.js`

## Cách kiểm tra
`cd hoc-cung-cherry && node scripts/build-app.mjs && npm test`

## Lưu ý cho người tiếp quản
Chưa ghi gì lên D1.
