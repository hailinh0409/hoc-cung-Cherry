# Tiến độ: Màn chào dùng Cherry toàn thân ôm sách

- Nhánh: `claude/cherry-man-chao` · PR: (xem PR của nhánh này)
- Người đang làm: Claude · Cập nhật lần cuối: 07/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Màn chào (`#intro`, `#imas`) đã đổi sang ảnh Cherry toàn thân ôm sách vẫy tay. Hằng `introSVG` ở `hoc-cung-cherry/client/art.js`; dùng ở `client/app.js` (dòng `$('#imas').innerHTML=introSVG`). Chạy `node scripts/build-app.mjs` sau khi sửa `client/`.

## Mục tiêu
Thầy: "Lấy hình Cherry cầm quyển sách này thay cho hình ở màn hình chào đi" (bản 3 trong 3 bản Cherry toàn thân Codex vẽ ngày 07/12/2026).

## Quyết định đã chốt với thầy
- Màn chào dùng ảnh Cherry toàn thân, một tay ôm sách, một tay vẫy (bản 3 Codex vẽ).
- Chỉ đổi màn chào; đầu trang đăng nhập và các chỗ khác vẫn dùng ảnh `chao.webp` cũ.

## Đã xong (đã commit)
- [x] Ảnh `hoc-cung-cherry/public/cherry/chao-sach.webp` (334×600, ~39 KB, nền trong suốt, đã cắt sát viền)
- [x] `client/art.js`: thêm `'chao-sach'` vào danh sách `CHERRY_IMG`, thêm `introSVG` (khung 100×184)
- [x] `client/app.js`: màn chào dùng `introSVG` thay `owlSVG`
- [x] `client/app2.css`: `.imas` rộng 150px (ảnh dọc nên hẹp lại để không quá cao)
- [x] Dựng lại `public/app.html`

## Đang làm dở
Không có.

## Việc tiếp theo
- Thầy mở app trên điện thoại xem màn chào. Nếu muốn Cherry to hơn, đổi `width:150px` của `.imas` trong `client/app2.css`.
- Ảnh vẫn là ảnh AI. Thầy đang cân nhắc nhân vật vector (bản phác ở máy, không trong PR này).

## Còn lại
Không có.

## File liên quan
- `AGENTS.md`
- `hoc-cung-cherry/client/art.js`
- `hoc-cung-cherry/client/app.js`
- `hoc-cung-cherry/client/app2.css`
- `hoc-cung-cherry/public/cherry/chao-sach.webp`

## Cách kiểm tra
- `node scripts/build-app.mjs` → tạo lại `public/app.html` (1003 KB).
- `npm test` → 385 đạt, 0 lỗi.
- Mở `public/app.html` qua máy chủ tĩnh ở cỡ 375×812: màn chào hiện Cherry toàn thân ôm sách, nhún nhảy như cũ.

## Lưu ý cho người tiếp quản
- Bản artifact (`scripts/build-artifact.mjs`) tự nhúng mọi ảnh trong `public/cherry/`, nên ảnh mới có sẵn ở đó. Bản artifact hiện báo lỗi `theGop is not defined` khi chạy: lỗi có từ trước, không do PR này.
