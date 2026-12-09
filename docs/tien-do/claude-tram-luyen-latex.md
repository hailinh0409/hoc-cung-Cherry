# Tiến độ: Trạm kĩ năng chỉ gồm câu hỏi, soạn bằng LaTeX

- Nhánh: `claude/tram-luyen-latex` · PR: (xem PR nháp cùng tên nhánh)
- Người đang làm: Claude · Cập nhật lần cuối: 09/12/2026
- Trạng thái: xong phần mã, chờ thầy gộp PR rồi dán bản thử lên app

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
- [x] Bộ đọc: 6 dạng mới (`expl`, `exld`, `exloi`, `exdien`, `exfbs`, `exuoc`), trạm luyện (khối `tram` chỉ có câu hỏi), `\muc`, `\kn`, `\kinang`; tham số điền cả nhóm/ô/thanh.
- [x] Giao diện dạng mới trong `client/q2.js` + `client/q2.css`, dựng ra `public/q2.js` tải khi cần (app.html gốc giảm từ khoảng 1006 KB xuống 995 KB).
- [x] Trạm luyện chạy thẳng màn câu hỏi (tim, câu tương tự, sao).
- [x] Nút "Cho học sinh dùng bản này" (`action:'thay'` trong `app/api/admin/topic/route.js`), nhãn "Bản thử · chỉ thầy thấy".
- [x] Chương Tam giác bằng nhau: `ngan-hang/tram-luyen/lop7/k7-b13.tex` (6 trạm), `k7-b14.tex` (5 trạm), mỗi trạm 9 câu (5 câu sao cũ + 4 câu mới), giữ nguyên 55 khoá câu cũ.
- [x] Hướng dẫn cú pháp `docs/ban-do-tram/tram-luyen.md`, trỏ từ AGENTS.md mục 5.
- [x] Kiểm tra: `npm test` 405/405; chạy thử 390×844 tài khoản thầy (chơi hết trạm 13:0, 13:1, 13:3, 13:5 và bài thử đủ dạng) và học sinh (không thấy bản thử, không lỗi trang).

## Việc tiếp theo
- Thầy gộp PR, dán `k7-b13.tex`, `k7-b14.tex` bằng "Dán bài mới", chơi thử, rồi bấm "Cho học sinh dùng bản này".

## Còn lại (làm sau)
- [ ] Dạng "chọn trên hình" (chạm điểm/cạnh trên hình vẽ).
- [ ] Đưa dạng mới vào Thi đấu (`RANK_TYPES` hiện chỉ có `ex`, `exfb`, `extf`, `exmatch`).
- [ ] Lọc câu theo nhãn kĩ năng `kn` giữa các chủ đề (nhãn đã lưu, chưa dùng).
- [ ] Chuyển các chương khác sau khi thầy duyệt mẫu.

## File liên quan
- `AGENTS.md`
- `hoc-cung-cherry/lib/latex.js`
- `hoc-cung-cherry/client/q2.js`
- `hoc-cung-cherry/client/tram.js`

## Cách kiểm tra
`cd hoc-cung-cherry && node scripts/build-app.mjs && npm test`

## Lưu ý cho người tiếp quản
Chưa ghi gì lên D1 thật. `public/app.html` gần trần 1006 KB (kiểm tra kich-thuoc tính trên app.html thô); mã giao diện dạng câu mới để trong q2.js, đừng đưa lại vào app.js.
