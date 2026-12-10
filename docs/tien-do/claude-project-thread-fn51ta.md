# Tiến độ: Đưa bộ âm thanh mới vào app (toàn app)

- Nhánh: `claude/project-thread-fn51ta` · PR: (xem PR nháp của nhánh)
- Người đang làm: Claude · Cập nhật lần cuối: 10/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Đây là "Bước mã 1" của `docs/tien-do/claude-choi-ma-hoc.md`. Bộ âm mới nằm trong `hoc-cung-cherry/client/fx.js` (sau dòng `BỘ ÂM MỚI`), sao y bảng `NEW` của trang thử `docs/choi-ma-hoc/thu/index.html` (https://claude.ai/artifact/XbZoft6BFoNREDm4S6GacZ).

## Mục tiêu
Thầy (10/12/2026): "tôi nhớ đã tạo âm thanh mới rồi mà. Đã thử trên artifact." Bộ âm mới (PR #151) mới chỉ có ở trang thử, chưa vào app.

## Quyết định đã chốt với thầy
- 08/12/2026: âm, phông, hiệu ứng mới chỉ áp cho màn bản đồ.
- 10/12/2026: thầy chốt **đồng bộ âm thanh toàn bộ app** ("sao chỉ có mỗi bản đồ"): `ok, no, tap, win, thuong` cũng dùng bộ âm mới. Phông chữ vẫn theo quyết định 08/12 (chỉ màn bản đồ Nunito).
- 10/12/2026: thầy chốt **không có tiếng líu lo**. Chỉ dùng âm sinh bằng mã, chưa dùng âm thu sẵn CC0.

- 10/12/2026 (chiều): thầy chốt **bỏ âm khi chạm/chọn** (nút, thẻ, phương án, ô): `tap, cham, chon, tiep` thành im lặng. Chỉ kết quả có âm (đúng, sai, chuỗi, xong lượt/trạm, thưởng). Bật lại âm thì kêu `hien` (hai nốt nhẹ).

## Đã xong
- [x] `client/fx.js`: thêm bộ âm mới (amNote/amNoise, lọc + vang ngắn). Tên cũ `dung, sai, chon, hien, tiep, ket0, ket, ket3` đổi sang âm mới; thêm `cham, nhac, khop, truot, lat, sao, vang, luot, tram`. Đúng liên tiếp cao dần (tối đa 8 nửa cung), sai hoặc xong trạm thì chuỗi về 0. `ok, no, tap, win` giữ âm cũ cho các màn khác; âm thành tích cũ đổi tên `thuong`.
- [x] `client/chat.js` (trạm trên bản đồ): màn tổng kết truyền số sao cho `ket`. (Tiếng líu lo đã thêm rồi bỏ theo thầy 10/12; `hien` là hai nốt nhẹ.)
- [x] `client/bac-thang.js`: tap/ok/no → chon/dung/sai mới; xong lượt → `luot`.
- [x] `client/tram.js`: câu lấy sao đúng/sai → `dung`/`sai` (leo thang); chạm trên bản đồ → `cham`; trạm khoá → `truot`; rương → `vang`.
- [x] `client/app.js`: màn câu hỏi mode `'man'` đúng/sai → âm mới; `passLevel` → `ket3`/`ket(st)`; thành tích → `sfx.thuong`.
- [x] PR #160 (đã gộp 10/12): bộ âm mới ở màn bản đồ, bỏ líu lo.
- [x] PR thứ hai (10/12): `ok→dung, no→sai, tap→cham`, `win` = nhạc xong trạm không sao, `thuong` (thành tích) = win + cherry vàng. Âm cũ `tone()` chỉ còn dự phòng.
- [x] PR thứ ba (10/12): bỏ âm chạm/chọn trong `client/fx.js`; `setMute` bật lại âm gọi `sfx.hien`.
- [x] `tests/man-buoc.test.mjs` cập nhật; `npm test` 405/405 đạt; app.html 1 021 513 byte.

## Việc tiếp theo
Thầy nghe trên bản xem trước rồi gộp. Các âm `nhac, khop, truot, lat` chờ dạng câu kéo thả gọi tới (q2.js hiện chưa gọi).

## File liên quan
- `hoc-cung-cherry/client/fx.js`, `client/chat.js`, `client/bac-thang.js`, `client/tram.js`, `client/app.js`
- `docs/choi-ma-hoc/thu/index.html` (trang thử)

## Cách kiểm tra
`node scripts/build-app.mjs && npm test`. Đã gọi từng âm trong Chromium (Playwright): 23 âm phát không lỗi (bản đầu, còn líu lo). Chưa nghe bằng tai trên điện thoại.
