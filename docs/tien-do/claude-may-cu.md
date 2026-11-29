# Bàn giao: app chạy trên máy cũ / cấu hình thấp

**Trạng thái:** xong, chờ thầy gộp PR. Nhánh `claude/may-cu`.

## Vấn đề
Mã trong `public/app.html` dùng cú pháp JavaScript mới (`?.`, `??`, `||=`) và CSS mới (`inset`).
Chỉ một chỗ `||=` là cả app không chạy trên Chrome/WebView < 85 (Android cũ, máy giá rẻ) và Safari < 14 (iPhone đời cũ).
Ngoài ra, phần học lý thuyết chat dùng `<dialog>.showModal()` (Safari < 15.4 không có), `globalThis`, `matchAll`, `Object.fromEntries`.

Đo với CPU chậm 6 lần trên dữ liệu cỡ thật: app vẫn mượt (60 khung hình/giây, mở bản đồ < 0,5 giây).
Vậy nguyên nhân chính là trình duyệt cũ, không phải máy yếu.

## Đã làm
- `scripts/build-app.mjs`: hàm `oldPhones()` hạ cấp toàn bộ JS và CSS trong trang về Chrome 64 / Safari 12 bằng esbuild (thêm `esbuild` vào devDependencies), tự đổi `inset:` thành `top/right/bottom/left`, gọn khoảng trắng (trang nhỏ hơn bản cũ: 683 KB, gzip 198 KB so với 211 KB).
- `client/head.html`: bù `globalThis`, `Object.fromEntries`, `flat/flatMap`, `matchAll`, `queueMicrotask`, `Promise.finally`, và `<dialog>` giả lập (lớp `.dlg-shim`).
- `tests/may-cu.test.mjs`: kiểm thử mới, báo lỗi nếu trang còn cú pháp mới hoặc `inset`.

## Lưu ý cho người tiếp quản
- Viết mã bình thường trong `client/`, `lib/`; bước build tự hạ cấp. Nhớ chạy `node scripts/build-app.mjs` trước khi commit `public/app.html`.
- Không hạ cấp được: CSS `:has()` (chỉ dùng cho bố cục ngang, máy cũ bỏ qua) và `gap` trong flex (Safari < 14.1 sẽ sát nhau hơn, vẫn dùng được).
- Chưa thử trên máy thật đời cũ.
