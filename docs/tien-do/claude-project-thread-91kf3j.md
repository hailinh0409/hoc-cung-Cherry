# Tiến độ: Tách bài giao theo môn Toán và Anh

- Nhánh: `claude/project-thread-91kf3j` · PR: (xem PR của nhánh)
- Người đang làm: Claude · Cập nhật lần cuối: 14/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Đã xong. Hàm chung ở `hoc-cung-cherry/lib/mon-bai.mjs` (monBai, hocMon); phía máy thầy là `asgMon`, `asgCho` trong `client/gv.js`. Chạy `npm test` trong `hoc-cung-cherry/`.

## Mục tiêu
Thầy: "Bài tập giao bên Toán sẽ không bắt lớp Anh làm, bài tập giao bên Anh không bắt lớp Toán làm."

## Quyết định đã chốt với thầy
- Môn của bài: chủ đề phần `anh` là Anh, còn lại là Toán. Tài khoản chưa ghi môn coi là Toán. Em học cả hai nhận cả hai.

## Đã xong (đã commit)
- [x] Máy chủ chỉ gửi cho học sinh bài giao đúng khối VÀ đúng môn — `app/api/sync/route.js`
- [x] Thông báo "bài mới" khi giao chỉ gửi em học môn của bài (trước đây chỉ gửi em học Toán, nên bài Anh không báo cho em chỉ học Anh) — `app/api/admin/assign/route.js`, `lib/push-core.mjs` baoBaiMoi
- [x] Nhắc 19h theo môn từng bài (trước đây bỏ hẳn em không học Toán) — `lib/push-core.mjs` nhacBai
- [x] App học sinh: nhắc hạn, thưởng bài giao, Luyện tập tự đúng môn vì máy chủ chỉ gửi bài đúng môn (không sửa `client/app.js` để giữ app.html trong ngân sách 1006 KB)
- [x] Theo dõi khối (GV): ô bài giao của em không học môn đó hiện "·", cột bài Anh ghi "Anh ·"; báo cáo phụ huynh chỉ liệt kê bài đúng môn — `client/gv.js`
- [x] Bài kiểm tra — `tests/thong-bao.test.mjs`

## Đang làm dở
Không có.

## Việc tiếp theo
Không có.

## File liên quan
- `hoc-cung-cherry/lib/mon-bai.mjs`, `lib/push-core.mjs`, `app/api/sync/route.js`, `app/api/admin/assign/route.js`, `client/gv.js`

## Cách kiểm tra
`npm test` (470+ bài qua), `node scripts/build-app.mjs`.
