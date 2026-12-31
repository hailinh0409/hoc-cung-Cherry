# Tiến độ: Thử thách ra màn chọn môn; Cờ vua hai người qua mạng

- Nhánh: `claude/project-thread-kk4v0e`
- Người đang làm: Claude · Cập nhật lần cuối: 31/12/2026
- Trạng thái: đợt 4 (cờ vua 3 mục, Đố thế cờ) xong, chờ thầy duyệt; đợt 3 (PR #348) đã lên app

## Đợt 4 (31/12): Cờ vua 3 mục
Thầy: "Thêm 3 mục cho môn cờ vua. 1. Chơi với bạn. 2. Chơi với máy. 3. Đố thế cờ."
- [x] Màn đầu ba mục (`coNha`); sảnh chơi với bạn, chọn mức máy tách màn riêng — `client/co-vua.js`
- [x] Đố thế cờ: chiếu hết trong 1, 2, 3 nước (40, 40, 20 thế) — `client/co-vua-the.js`; nước đầu là duy nhất, `tests/co-vua.test.mjs` tính lại từng thế. Thêm thế mới thì nối vào cuối danh sách.
- [x] Thế đã giải lưu ở `P.tt.tc`, đi theo tài khoản (`lib/validate.js`, `ttGop`)
- [ ] Thầy duyệt PR

## Đợt 3 (31/12): Cờ vua
Thầy: "Bổ sung trò cờ vua vào thử thách. Cho phép nối mạng chơi 2 người."
- [x] Luật cờ tự viết, dùng chung máy chủ và máy em — `lib/co-vua-luat.js` (đếm perft khớp); máy chơi ba mức — `lib/co-vua-may.js`
- [x] Ván qua mạng — `lib/co-vua.js`, `app/api/co-vua/route.js`, bảng mới `migrations/0012_co_vua.sql` (tự chạy khi gộp vào main)
- [x] Giao diện — `client/co-vua.js`, `co-vua.css`, `co-vua-quan.js` → `public/co-vua.js` (tải khi mở, từ `ttCoVua` ở `client/thu-thach.js`)
- [x] Kiểm thử — `tests/co-vua.test.mjs`
- [x] Chạy thử hai máy cục bộ: chơi hết ván, xin hòa, tải lại giữa ván, đấu lại, mất mạng, rời ván, link mời, chơi với máy; `npm test` 508 đạt
- [x] Thầy duyệt, PR #348 đã gộp và lên app

Claude tự chọn (thầy chưa chốt): mỗi em 10 phút, mỗi nước cộng 5 giây; khác khối vẫn chơi được với nhau; không cộng quả, không xếp hạng; rời bàn 90 giây thì thua; chỉ tài khoản học sinh chơi qua mạng.

## Bắt đầu từ đâu
Đợt 1 đã gộp ở PR #346; đợt 2 (31/12) thay bố cục. `ttDai()` (`hoc-cung-cherry/client/thu-thach.js`) thêm thẻ Thử thách vào màn chọn môn, bấm vào `ttDs()` ra danh sách trò. Thêm trò: thêm một dòng vào `TT_TRO`, hàng tự hiện.

## Mục tiêu
Thầy (31/12): "Đưa phần Thử thách từ mục thi đấu sang màn hình chọn môn, ta sẽ bổ sung thêm một số trò chơi, hiện tại mới chỉ có 2 trò chơi".

## Quyết định đã chốt với thầy
- Thử thách ở màn chọn môn, không còn trong trang Thi đấu.
- Thầy (31/12, đợt 2): "1. Học sinh vào app thì đưa vào màn hình chọn môn. 2. Gom tất cả các trò chơi vào chung một mục: Thử thách (học sinh bấm vào sẽ ra một danh sách các trò chơi)". Thay quyết định 12/12 (chỉ học Toán thì vào thẳng Toán).
- Còn bài thầy giao (hoặc bấm link) thì vẫn vào thẳng bài (30/12); đang chờ thầy xác nhận lại.

## Đã xong
- [x] Mọi em mở app vào màn chọn môn (`vaoHoc`); nút Học tiếp ở đó mở trang chọn màn nhỏ như ở Trang chủ
- [x] Một thẻ Thử thách, bấm vào ra danh sách trò; bỏ khỏi trang Thi đấu — `client/thu-thach.js`, `thu-thach.css`, `app.js`
- [x] Em chỉ học Toán: nút ‹ ở Trang chủ về màn chọn môn (em có Chuyên Toán vẫn về danh sách khối trước)
- [x] Nhiệm vụ "Chơi 1 lượt Thử thách" có nút Chơi — `client/trang-chu.js`
- [x] Em chỉ học Tiếng Anh xem được bảng Thử thách chung
- [x] Khối của câu hỏi lấy theo khối của em (trước theo khối đang mở, ở khu Chuyên Toán thành lớp 6)

## Việc tiếp theo
Thầy chọn trò mới. Đề xuất đã có: Cân bí ẩn, Tháp số (bản chơi thử 12/12), Cờ Cherry 1–1 (21/12); Nhẩm chớp và Phán quyết đang ẩn (`an:1`).

## File liên quan
- `hoc-cung-cherry/client/thu-thach.js`, `thu-thach.css`, `do-iq.js`, `trang-chu.js`, `app.js`
- `hoc-cung-cherry/tests/thu-thach.test.mjs`

## Cách kiểm tra
`npm test` (496 đạt); `npm run build:cf` được. Chơi thử cục bộ 390×844 nền sáng: em chỉ Toán, em chỉ Tiếng Anh, thầy; 360×640 nền tối. Có bài giao thì vào thẳng bài.

## Lưu ý cho người tiếp quản
`public/app.html` còn khoảng 1 KB dưới trần 1006 KB. Không ghi gì lên D1 thật.
- 31/12: lần đưa PR #347 lên app bị chặn vì `tests/phong-lop.test.mjs` đỏ oan: mã phòng ngẫu nhiên tình cờ chứa "1234", trùng mật khẩu thử. Đã sửa bài kiểm tra (bỏ mã phòng khi dò mật khẩu).
