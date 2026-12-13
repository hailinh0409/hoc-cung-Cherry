# Tiến độ: Tiếng Anh tách Thi đấu, Xếp hạng; thêm Đề ôn tập

- Nhánh: `claude/project-thread-x5ssuh` · PR: (xem PR nháp của nhánh)
- Người đang làm: Claude · Cập nhật lần cuối: 13/12/2026
- Trạng thái: xong mã, chờ thầy duyệt

## Bắt đầu từ đâu
Mã ở `hoc-cung-cherry/client/anh.js` (cuối file: anhDe, anhThiDau, anhXh), `client/trang-chu.js` (gnavDi, xhTab, xepHang), `client/luyen-tap.js` (ltPanelA, bindLuyen). Chạy `node scripts/build-app.mjs && npm test`.

## Mục tiêu (thầy giao 13/12/2026)
1. Thi đấu đang chung Toán và Anh: tách ra. Phần Anh chưa có nội dung thì để đó.
2. Luyện tập Tiếng Anh thêm đề ôn tập giống Toán; nạp đề dần.
3. Xếp hạng Tiếng Anh: Chăm chỉ tính chung với Toán; Thi đấu và Thử thách tách riêng.

## Quyết định đã chốt
- Ở môn Tiếng Anh, nút Thi đấu mở trang "Thi đấu Tiếng Anh sắp có" (không vào Thi đấu, Thử thách Toán). Luật Thi đấu Toán không đổi.
- Xếp hạng ở môn Anh: tab Chăm chỉ (chung, bảng XP tuần như cũ) | Thi đấu | Thử thách (bảng riêng của Anh, đang trống "sắp có").
- Đề ôn tập Anh: chủ đề `phan='anh'`, `chuong='a<khối>-de<số>'` (vd a9-de1), câu trong `\man{1}{Đề}` như đề ôn tập Toán. File .tex nạp bằng script cần `%%% phan: anh` và `%%% chuong: a9-de1`. Giáo viên cũng dán được trong app (Luyện tập › Đề ôn tập › + Dán đề mới). Làm đề Anh không tính nhiệm vụ ngày "Làm xong 1 đề ôn tập" của Toán.

## Đã xong
- [x] Thi đấu Anh trang trống (anhThiDau), icon thanh dưới đổi khi ở môn Anh
- [x] Đề ôn tập Anh (anhDe, anhDeDs, anhDan(k,n,1)); onTap() ở môn Anh về danh sách đề Anh; máy chủ nhận mã a<khối>-de<số>
- [x] Xếp hạng Anh (xhTab nhánh MON_ANH, anhXh)
- [x] Kiểm thử tests/tieng-anh.test.mjs; app.html 1029893 byte (trần 1030144)

## Việc tiếp theo
- Soạn và nạp đề ôn tập Anh đầu tiên (vd Anh 9 a9-de1) khi thầy giao.
- Khi có Thi đấu Tiếng Anh thật: kho câu, bảng riêng (cần thầy chốt luật).

## File liên quan
- `hoc-cung-cherry/client/anh.js`, `anh.css`, `trang-chu.js`, `luyen-tap.js`, `app.js` (onTap)
- `hoc-cung-cherry/app/api/admin/topic/route.js`
- `docs/tieng-anh/README.md`
