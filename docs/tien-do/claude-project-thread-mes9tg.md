# Tiến độ: Thử thách 60 giây (trò chơi tốc độ) trong trang Thi đấu

- Nhánh: `claude/project-thread-mes9tg` · PR: #168 (nháp)
- Người đang làm: Claude · Cập nhật lần cuối: 10/12/2026
- Trạng thái: bản thử xong, chờ thầy duyệt

## Bắt đầu từ đâu
Mã chính ở `hoc-cung-cherry/client/thu-thach.js` + `thu-thach.css`, ghép vào `public/gv.js` (chỉ giáo viên tải) qua `scripts/gv-nguon.mjs`.
App chỉ có vài dòng móc: `ranked()` gọi `ttDai()`, nhiệm vụ ngày `tt` trong `QUESTS`. Bảng xếp hạng: thẻ gọn `the.tt` (lib/xep-hang.js), kiểm ở lib/validate.js.

## Mục tiêu
Thầy (10/12): "Nghiên cứu đặt thêm phần Thử thách (trò chơi dạng ghép cặp tốc độ, tính nhẩm tốc độ, suy luận logic)… các trò chơi trong phần góc đố của Cherry". Sau đó: chốt đặt ở A (trang Thi đấu) và D (nhiệm vụ ngày); "Thêm bảng xếp hạng thử thách, chỉ cần top 10 thôi".

## Quyết định đã chốt với thầy
- Đặt ở trang Thi đấu, dưới nút Thi đấu đơn (phương án A, ảnh thử: project files thu-thach/so-sanh-4-cho-dat.png).
- Thêm nhiệm vụ ngày "Chơi 1 lượt Thử thách" (phương án D).
- Bảng xếp hạng Thử thách chỉ top 10.
- Chỉ tài khoản giáo viên thấy (bản thử), mọi thay đổi khác học sinh không thấy.
- Không nhái game có sẵn: cơ chế chung (ghép cặp, đồng hồ, đúng/sai), không mượn tên/hình/luật.

## Mặc định em chọn (thầy chưa nói, đổi được)
- 3 trò, mỗi lượt 60 giây, sai trừ 3 giây: Nối nhanh (ghép cặp), Nhẩm chớp (tính nhẩm, bàn phím số), Phán quyết (đúng/sai). Số tự sinh theo khối 6–9 (khối 10–12 dùng bộ lớp 9).
- Thưởng: mỗi trò mỗi ngày +1 quả lượt đầu đạt mốc, +2 quả khi phá kỷ lục của chính mình; tính chung trần 20 quả/ngày (addCV(n,1)).
- Khoá khi còn bài thầy giao (như Thi đấu); ngày nghỉ thi vẫn chơi.
- Bảng xếp hạng: theo tuần (điểm cao nhất tuần, làm mới thứ Hai), trong khối của em, mỗi trò một bảng.

## Đã xong (đã commit)
- [x] Dải Thử thách trong trang Thi đấu (dưới Thi đấu đơn), khoá khi còn bài giao.
- [x] Màn chơi chung 60 giây (đếm 3-2-1, thanh giờ, sai −3 giây) và 3 trò Nối nhanh, Nhẩm chớp, Phán quyết, số tự sinh khối 6–9.
- [x] Thưởng quả + kỷ lục (P.tt), nhiệm vụ ngày `tt` (chỉ thêm khi ttMo() đúng, tức giáo viên).
- [x] Bảng xếp hạng top 10 tuần theo khối (the.tt, 3 truy vấn trong danhSachHs), kiểm dữ liệu ở validate.js.
- [x] npm test 405/405; chạy thử bằng Playwright trên wrangler dev (khối 7, 8): đủ 3 trò, kết quả, bảng top 10, nhiệm vụ ngày, không lỗi trang.

## Việc tiếp theo
Chờ thầy chơi thử và duyệt. Khi thầy chốt cho học sinh: đổi `ttMo()` (thu-thach.js) và chuyển mã từ gv.js sang app; cân nhắc chống gian lận điểm tt (máy chủ hiện chỉ chặn 0..200).

## File liên quan
- `AGENTS.md`
- `hoc-cung-cherry/client/thu-thach.js`, `thu-thach.css`
- `hoc-cung-cherry/scripts/gv-nguon.mjs`
- `hoc-cung-cherry/client/app.js` (ranked, QUESTS, dq)
- `hoc-cung-cherry/lib/xep-hang.js`, `lib/validate.js`

## Cách kiểm tra
`npm test`, `npm run build:cf`, `npx wrangler dev`, đăng nhập thaylinh/matkhau123 → Thi đấu.
