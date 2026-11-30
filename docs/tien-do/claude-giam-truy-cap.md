# Tiến độ: Giảm truy cập máy chủ (Vercel, Supabase)

- Nhánh: `claude/giam-truy-cap` (tách từ `main` 30/11/2026, không kèm bản đồ trạm) · PR: (thầy mở/gộp)
- Người đang làm: Claude · Cập nhật lần cuối: 30/11/2026
- Trạng thái: xong, chờ thầy gộp

## Mục tiêu
Thầy báo 30/11/2026: "Vercel hiện đã tạm dừng app, Supabase hiện cảnh báo vì truy xuất liên tục". Hạn chế việc app trên máy học sinh liên tục gọi máy chủ.

## Nguyên nhân tìm thấy
1. `client/real.js`: mỗi máy đang mở app gọi `/api/sync` **mỗi 60 giây** (mỗi lần 3–4 truy vấn Supabase + 1 lần chạy hàm Vercel); 10 phút một lần kèm dữ liệu **mọi học sinh** (bảng xếp hạng).
2. `client/app.js` `syncMine`: **sau mỗi câu trả lời** 1,2 giây gửi **toàn bộ hồ sơ** lên `/api/me/save`; máy chủ đọc bản cũ rồi ghi đè cả bản (có thể hàng trăm KB).
3. Mỗi lần gọi còn thêm 1 truy vấn kiểm tra tài khoản (`lib/session.js getAccount`).

## Đã làm
- [x] Làm mới dữ liệu chung: học sinh 5 phút một lần (giáo viên 1 phút), chỉ khi app đang hiện — `client/real.js` (`REFRESH_EVERY`)
- [x] Danh sách người chơi: học sinh 30 phút, giáo viên 10 phút — `PLAYERS_EVERY`
- [x] Lưu tiến độ: gom thay đổi, chờ 20 giây yên lặng, đang làm liên tục thì tối đa 2 phút gửi một lần (`SYNC_QUIET`, `SYNC_MAX`) — `client/app.js`
- [x] Chỉ gửi các trường đã đổi so với lần gửi trước (`pushMine`, `lastSent`); máy chủ đã gộp với bản cũ (`lib/validate.js sanitize`), không phải sửa máy chủ. Không có gì đổi thì không gửi. Hai lần gọi liền nhau không gửi trùng; gửi hỏng thì lần sau gửi lại
- [x] App bị ẩn/đóng (`visibilitychange`, `pagehide`) thì gửi ngay phần còn chờ bằng `fetch keepalive`; đăng xuất thì gửi xong rồi mới huỷ phiên — `client/real.js` (`api(..., keepalive)`), `scripts/build-app.mjs`
- [x] `reconcile` không chỉnh XP đã tiêu khi gói tin không có trường `spent` (gói tin giờ chỉ gồm phần đã đổi) — `client/real.js`
- [x] Kiểm tra: `npm test` 60/60; chạy thử dữ liệu giả (cổng 3002, học sinh "Học sinh thử"): đổi biệt danh không gửi ngay; lần đầu sau tải trang gửi đủ, lần sau chỉ gửi `nick` (93 byte so với cả hồ sơ); tải lại trang vẫn giữ

## Ước tính
- Gọi `/api/sync`: 60 → 12 lần/giờ mỗi học sinh đang mở app (−80%); tải danh sách người chơi 6 → 2 lần/giờ.
- Lưu tiến độ: từ 1 lần/câu xuống tối đa khoảng 30 lần/giờ khi làm liên tục, thường ít hơn nhiều; mỗi lần chỉ vài trăm byte thay vì cả hồ sơ.

## Việc tiếp theo (nếu vẫn vượt hạn mức)
- Xem trên Vercel (Usage) chỉ số nào chạm trần: số lần gọi hàm, thời gian chạy hàm hay dung lượng truyền; trên Supabase xem Egress/Database IO.
- Có thể: tải danh sách người chơi chỉ khi mở Bảng xếp hạng/Bạn bè; `getAccount` đọc tài khoản từ cookie đã ký thay vì truy vấn mỗi lần (cần cân nhắc khoá tài khoản bị xoá).
- `pushMine` chưa gửi `bm`, `tlr` (tự luận) dù `mergeP` có gộp — lỗi cũ, chưa sửa ở nhánh này.

## Lưu ý cho người tiếp quản
- Nhánh `claude/ban-do-tram` sửa cùng `client/app.js` (`pushMine` thêm `tq`, `tch`): khi gộp cả hai cần thêm `tq:P.tq||{},tch:P.tch||{}` vào `myDoc()`.
