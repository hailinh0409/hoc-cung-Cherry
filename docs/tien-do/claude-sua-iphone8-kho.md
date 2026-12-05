# Tiến độ: iPhone 8 kẹt ở màn mở đầu

- Nhánh: `claude/sua-iphone8-kho` · PR: (xem PR cùng tên nhánh)
- Người đang làm: Claude · Cập nhật lần cuối: 05/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Đã sửa xong. File chính: `hoc-cung-cherry/client/kho-bai.js` (hàm `khoMo`, `khoDoc`). Chạy thử: `cd hoc-cung-cherry && node --test tests/kho-bai.test.mjs`.

## Mục tiêu
Thầy báo: "Học sinh báo lại sử dụng iPhone 8 dừng ở màn mở đầu."

## Nguyên nhân
- Học sinh đã đăng nhập từ trước: app mở, `/api/me` trả phiên, `onLogin` (`client/real.js`) chờ `khoDoc` đọc kho bài trên máy (IndexedDB, thêm ở commit 2c699f2 cùng ngày).
- Safari iOS cũ có lúc mở IndexedDB không bao giờ gọi lại (không thành công, không báo lỗi). `khoDoc` không có hạn giờ nên app chờ mãi, màn mở đầu không đổi. Biển báo vàng "Máy của em chưa chạy được app" cũng không hiện vì mã đã chạy (`__cherryUp=1`).
- Đã kiểm tra cú pháp JS trong `app.html`: chỉ tới ES2018, các hàm mới (`.at`, `Object.hasOwn`, `<dialog>`) đều đã có bù; không phải lỗi cú pháp.

## Quyết định đã chốt với thầy
- (chưa có)

## Đã xong (đã commit)
- [x] `khoMo`: hạn 2,5 giây, bắt cả `onblocked`; mở được muộn thì đóng lại.
- [x] `khoDoc`: cả lượt đọc tối đa 5 giây, quá giờ coi như không có kho (app tải bài từ máy chủ như trước khi có kho).
- [x] Phép thử `tests/kho-bai.test.mjs`: IndexedDB không trả lời thì `khoDoc` vẫn trả `null`.
- [x] Chạy `node scripts/build-app.mjs`, `npm test` (367/367 đạt).

## Việc tiếp theo
- Thầy nhờ em dùng iPhone 8 mở lại app (tắt hẳn Safari rồi mở lại) sau khi bản này lên mạng. Nếu vẫn kẹt, hỏi em có thấy dải vàng ở đáy màn hình không và chụp lại dòng chữ nhỏ trong đó.
- Nếu mạng yếu, `loadAll` (`/api/sync`) cũng chưa có hạn giờ; có thể thêm hạn giờ và nút "Thử lại" nếu còn báo kẹt.

## Còn lại
- [ ] Thầy thử trên iPhone 8 thật.

## File liên quan
- `AGENTS.md`
- `hoc-cung-cherry/client/kho-bai.js`
- `hoc-cung-cherry/client/real.js` (hàm `onLogin`)
- `hoc-cung-cherry/tests/kho-bai.test.mjs`

## Cách kiểm tra
`cd hoc-cung-cherry && node scripts/build-app.mjs && npm test`

## Lưu ý cho người tiếp quản
Mọi chỗ dùng IndexedDB trên máy học sinh phải có hạn giờ (xem thêm `ctMo` trong `client/ct-gia.js`/`head`, đã có hạn 2 giây).
