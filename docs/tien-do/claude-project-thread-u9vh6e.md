# Tiến độ: Vỏ môn Tiếng Anh khối 6–9

- Nhánh: `claude/project-thread-u9vh6e` · PR: (xem GitHub)
- Người đang làm: Claude · Cập nhật lần cuối: 12/12/2026
- Trạng thái: xong vỏ, chờ thầy trả lời các câu hỏi và soạn nội dung

## Bắt đầu từ đâu
Vỏ đã chạy cho tài khoản giáo viên. Đọc `docs/tieng-anh/README.md` (luồng, cú pháp soạn Unit, file mã). Chạy thử: AGENTS.md mục 3, đăng nhập thaylinh, quay lại màn chọn môn → Tiếng Anh → Khối 6 → + Dán bài ở Unit 1, dán `docs/tieng-anh/mau-unit.tex`.

## Mục tiêu
Thầy (12/12): "Tạo vỏ cho môn Tiếng Anh. 1. Khối 6 đến 9 dạng danh sách. 2. Mỗi khối chia theo từng Unit (học sinh có thể học từng unit bất kì), trong mỗi unit thì bắt buộc học lần lượt từng bài micro learning, mỗi bài micro learning có 15 câu hỏi, đảm bảo học sinh chỉ làm 2-3 phút. 3. Thiết kế giống môn Toán để có sự đồng bộ. 4. Dạng câu hỏi của môn Anh thì bao gồm trắc nghiệm 4 phương án, ghép từ và nghĩa, sắp xếp thành câu hoàn chỉnh, ... 5. Hỏi tôi điều gì chưa rõ."

## Quyết định đã chốt với thầy
- Unit mở tự do; bài micro trong Unit làm lần lượt; 15 câu, 2–3 phút mỗi bài.
- Thiết kế giống Toán; không nhắc tên sách trong app.
- Đang chờ thầy trả lời (Claude làm theo phương án mặc định): bộ sách Global Success 12 Unit/khối, chưa có Review; mỗi Unit 6 bài (Từ vựng 1–2, Ngữ pháp 1–2, Đọc hiểu, Ôn tập Unit); nghe/phát âm để sau; chỉ giáo viên thấy trước; sao/quả/xếp hạng chung luật Toán.

## Đã xong (đã commit)
- [x] Chọn khối, Trang chủ Unit, trang Unit dùng chung trang bài Toán — `client/anh.js`, `anh.css`, `duong-man.js`, `trang-chu.js`
- [x] Lệnh `\tienganh` (không Trộn nhanh, bài 12–15 câu, trạm tối đa 120 câu) — `lib/latex.js`
- [x] Máy chủ nhận `phan='anh'`, Thi đấu bỏ Unit Anh — `app/api/admin/topic/route.js`, `lib/rut-de.js`
- [x] Test `tests/tieng-anh.test.mjs`, Unit mẫu `docs/tieng-anh/mau-unit.tex`

## Việc tiếp theo
- Thầy trả lời các câu hỏi; nếu khác bộ sách thì sửa `ANH_U` trong `client/anh.js`.
- Soạn nội dung (Claude/Codex soạn, thầy duyệt), mỗi Unit một file `.tex`.
- Mở cho học sinh: bỏ điều kiện `GV()` ở `anh()` và nhãn "Sắp ra mắt" trong `subjects()` (client/app.js); cân nhắc lối vào Tiếng Anh cho học sinh vì app mở thẳng vào Toán (`vaoHoc`).
- Có thể thêm: nút loa đọc từ (giọng đọc có sẵn của máy), dạng xếp từ riêng nếu `exdien` chưa đủ.

## File liên quan
- `AGENTS.md`
- `docs/tieng-anh/README.md`, `docs/tieng-anh/mau-unit.tex`
- `hoc-cung-cherry/client/anh.js`, `client/anh.css`, `client/duong-man.js`, `client/trang-chu.js`, `client/app.js`
- `hoc-cung-cherry/lib/latex.js`, `lib/rut-de.js`, `app/api/admin/topic/route.js`

## Cách kiểm tra
`npm test` (458 đạt). Chạy cục bộ 390×844, giáo viên: chọn khối, danh sách Unit, dán Unit mẫu, trang Unit, câu trắc nghiệm, ghép từ, xếp câu đã thử.

## Lưu ý cho người tiếp quản
- `app.html` sát trần dung lượng: mã Tiếng Anh đặt trong `client/anh.js` (gói vào `public/moi.js`), không vào `app.js`.
- Chưa ghi gì lên D1 thật.
- 12/12: Unit 5 Anh 9 (Our Experiences) soạn xong: hoc-cung-cherry/ngan-hang/tram-luyen/lop9/a9-u5.tex, 26 bài, 390 câu, 2 biển báo TikZ; parseBank không lỗi, không cảnh báo. Chờ thầy duyệt rồi làm Unit 4 → 1.
