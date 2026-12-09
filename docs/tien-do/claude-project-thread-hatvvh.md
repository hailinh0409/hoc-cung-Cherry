# Tiến độ: Khoá Thi đấu khi còn bài thầy giao chưa làm

- Nhánh: `claude/project-thread-hatvvh` · PR: (xem PR của nhánh)
- Người đang làm: Claude · Cập nhật lần cuối: 09/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Luật đã viết xong và có kiểm thử. Máy chủ: `hoc-cung-cherry/lib/khoa-thi-dau.js` (`baiConThieu`, `chanThiDau`), gọi ở `lib/thi-dau.js` (taoTran) và `lib/phong.js` (tao, vao). Máy học sinh: `client/app.js` hàm `hwLeft`, `ranked`. Chạy `npm test`.

## Mục tiêu
Thầy (09/12/2026): "Sửa thêm một luật cho thi đấu (nếu còn đề thầy giao chưa làm thì không được thi đấu)".

## Quyết định đã chốt với thầy
- Còn bài thầy giao chưa làm thì khoá cả Thi đấu (trận đơn, bài kiểm tra thăng hạng, Đấu 1–1), không chỉ lúc thăng hạng như trước.
- Claude tự chọn (ghi trong PR, chờ thầy duyệt): bài quá hạn hơn 14 ngày thì thôi khoá (`GIAO_KHOA_NGAY`, `lib/bai-giao.js`); bài không hạn coi hạn là lúc giao + 7 ngày. Phòng thi đấu cả lớp do thầy mở vẫn vào được. Bài nháp, bài khối khác không tính.

## Đã xong (đã commit)
- [x] `lib/bai-giao.js`: mốc hết khoá dùng chung máy chủ + máy học sinh
- [x] `lib/khoa-thi-dau.js`: máy chủ tự xét bài còn thiếu từ hồ sơ (best[mã|màn] có giờ qua hoặc có sao), số màn của bài như máy học sinh (`tomTat().tram`)
- [x] Chặn ở `lib/thi-dau.js` (mọi trận trừ phòng lớp) và `lib/phong.js` (tạo/vào phòng Đấu 1–1)
- [x] Màn Thi đấu: thẻ "Còn N bài thầy giao" + nút "Làm bài" (mở danh sách Bài thầy giao); ẩn Thi đấu đơn và đối kháng
- [x] Gửi tiến độ ngay trước khi vào trận (`guiNgay`), để máy chủ thấy bài vừa làm xong
- [x] Rút gọn câu "nghỉ thi" để app.html không vượt ngân sách 1006 KB
- [x] `tests/khoa-thi-dau.test.mjs`

## Đang làm dở
- không có

## Việc tiếp theo
- Thầy thử trên điện thoại: giao một bài cho khối, mở Thi đấu bằng tài khoản học sinh.

## Còn lại
- [ ] Thầy duyệt và gộp

## File liên quan
- `hoc-cung-cherry/lib/bai-giao.js`
- `hoc-cung-cherry/lib/khoa-thi-dau.js`
- `hoc-cung-cherry/lib/thi-dau.js`
- `hoc-cung-cherry/lib/phong.js`
- `hoc-cung-cherry/client/app.js`
- `hoc-cung-cherry/client/dau.js`
- `hoc-cung-cherry/scripts/build-app.mjs`
- `hoc-cung-cherry/tests/khoa-thi-dau.test.mjs`

## Cách kiểm tra
`cd hoc-cung-cherry && npm test` (399 bài kiểm tra qua).

## Lưu ý cho người tiếp quản
- Máy chủ tin `best` trong hồ sơ do máy học sinh gửi (như mọi tiến độ học), nên người cố ý sửa gói tin vẫn lách được; đủ để chặn bấm nút thường.
- app.html còn khoảng 175 byte dưới trần 1006 KB.
- Không ghi gì lên D1 thật.
