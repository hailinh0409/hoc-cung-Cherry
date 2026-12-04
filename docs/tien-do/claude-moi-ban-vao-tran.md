# Tiến độ: Mời bạn vào trận Đấu 1–1

- Nhánh: `claude/moi-ban-vao-tran` · PR: (xem trên GitHub)
- Người đang làm: Claude · Cập nhật lần cuối: 04/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Máy chủ: `lib/phong.js` hàm `moiBan`; giao diện: `client/dau.js` hàm `dauMoiBan`. Chạy `npm test` (test "mời bạn vào trận" trong `tests/phong.test.mjs`).

## Mục tiêu
Thầy: "Bổ sung thêm nút mời bạn vào trận." (sau khi bàn: không làm chat gõ chữ tự do, chỉ lời mời có sẵn.)

## Quyết định đã chốt với thầy
- Không chat gõ chữ tự do; lời mời chỉ có biệt danh người mời ("<biệt danh> mời em vào trận").

## Đã xong (đã commit)
- [x] Cột `moi` của `ltt_phong` (`migrations/0009_phong_moi.sql`, tự chạy khi deploy)
- [x] `moiBan`: chỉ chủ phòng, phòng đang chờ, bạn cùng khối; tối đa 5 bạn/phòng, 10 lời mời/10 phút; báo điện thoại (Web Push) tối đa 1 lần/10 phút cho cùng một bạn
- [x] Sảnh: phòng mời em nằm đầu danh sách, có viền vàng "💌 Mời em vào trận"; vào được dù Elo chênh hơn 150
- [x] Phòng chờ (chủ phòng, chưa có bạn): nút "💌 Mời bạn vào trận" → danh sách bạn cùng khối (bạn bè lên đầu), nút Mời / Đã mời ✓
- [x] Chạm thông báo: mở app (`/?dau=<phòng>`) rồi mở sảnh Đấu 1–1; app đang mở thì `sw.js` báo app mở sảnh

## Việc tiếp theo
- Thầy thử trên điện thoại với hai tài khoản học sinh cùng khối (một máy đã bật thông báo).
- Có thể thêm sau: chat nhanh bằng câu mẫu, "Không nhận lời mời từ bạn này".

## Còn lại
- [ ] Thầy duyệt, gộp (gộp vào main là tự deploy và tự chạy migration 0009)

## File liên quan
- `hoc-cung-cherry/lib/phong.js`
- `hoc-cung-cherry/app/api/phong/route.js`
- `hoc-cung-cherry/client/dau.js`, `client/dau.css`, `client/app.js` (dauMoiMo)
- `hoc-cung-cherry/public/sw.js`
- `hoc-cung-cherry/lib/db/d1.js` (cột JSON `moi`)
- `hoc-cung-cherry/migrations/0009_phong_moi.sql`
- `hoc-cung-cherry/tests/phong.test.mjs`

## Cách kiểm tra
`npm test`: 338/338 đạt. Cú pháp `public/dau.js`, `public/sw.js`, script trong `app.html` đã soát bằng node. Chưa thử trên trình duyệt (máy hết chỗ chạy máy chủ thử).

## Lưu ý cho người tiếp quản
- Danh sách bạn để mời lấy từ `PLAYERS` trên máy em (máy chủ chỉ gửi top 50 + bạn bè), nên có thể thiếu vài bạn cùng khối ít hoạt động; bạn đó vẫn thấy phòng nếu Elo hợp.
- Không thêm hỏi máy chủ định kỳ để báo lời mời trong app (giữ ít lượt gọi D1); bạn được mời biết qua thông báo điện thoại hoặc khi mở sảnh.
- App nặng thêm: app.html +0,1 KB gzip; dau.js (chỉ tải khi mở Đấu 1–1) +0,8 KB gzip.
