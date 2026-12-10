# Tiến độ: Đưa bộ âm thanh mới vào app (màn bản đồ)

- Nhánh: `claude/project-thread-fn51ta` · PR: (xem PR nháp của nhánh)
- Người đang làm: Claude · Cập nhật lần cuối: 10/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Đây là "Bước mã 1" của `docs/tien-do/claude-choi-ma-hoc.md`. Bộ âm mới nằm trong `hoc-cung-cherry/client/fx.js` (sau dòng `BỘ ÂM MỚI`), sao y bảng `NEW` của trang thử `docs/choi-ma-hoc/thu/index.html` (https://claude.ai/artifact/XbZoft6BFoNREDm4S6GacZ).

## Mục tiêu
Thầy (10/12/2026): "tôi nhớ đã tạo âm thanh mới rồi mà. Đã thử trên artifact." Bộ âm mới (PR #151) mới chỉ có ở trang thử, chưa vào app.

## Quyết định đã chốt với thầy
- 08/12/2026: âm, phông, hiệu ứng mới chỉ áp cho màn bản đồ. Ôn tập, Tự luận, Thi đấu, Đấu 1–1 giữ âm cũ.
- 10/12/2026 (mặc định theo trang thử thầy đã nghe, thầy chưa nói khác): giữ Cherry "líu lo"; chỉ dùng âm sinh bằng mã, chưa dùng âm thu sẵn CC0.

## Đã xong
- [x] `client/fx.js`: thêm bộ âm mới (amNote/amNoise, lọc + vang ngắn). Tên cũ `dung, sai, chon, hien, tiep, ket0, ket, ket3` đổi sang âm mới; thêm `cham, nhac, khop, truot, lat, sao, vang, luot, tram, noi`. Đúng liên tiếp cao dần (tối đa 8 nửa cung), sai hoặc xong trạm thì chuỗi về 0. `ok, no, tap, win` giữ âm cũ cho các màn khác; âm thành tích cũ đổi tên `thuong`.
- [x] `client/chat.js` (trạm trên bản đồ): Cherry líu lo khi bóng thoại đổi lời; màn tổng kết truyền số sao cho `ket`.
- [x] `client/bac-thang.js`: tap/ok/no → chon/dung/sai mới; xong lượt → `luot`; bóng thoại → `noi`.
- [x] `client/tram.js`: câu lấy sao đúng/sai → `dung`/`sai` (leo thang); chạm trên bản đồ → `cham`; trạm khoá → `truot`; rương → `vang`.
- [x] `client/app.js`: màn câu hỏi mode `'man'` đúng/sai → âm mới; `passLevel` → `ket3`/`ket(st)`; thành tích → `sfx.thuong`.
- [x] `tests/man-buoc.test.mjs` cập nhật; `npm test` 405/405 đạt; app.html 1 021 513 byte.

## Việc tiếp theo
Thầy nghe trên bản xem trước rồi gộp. Nếu thấy líu lo phiền: xoá dòng `am('noi', ...)` trong `client/chat.js` và `am('noi',btTxt(h))` trong `client/bac-thang.js`. Các âm `nhac, khop, truot, lat` chờ dạng câu kéo thả gọi tới (q2.js hiện chưa gọi).

## File liên quan
- `hoc-cung-cherry/client/fx.js`, `client/chat.js`, `client/bac-thang.js`, `client/tram.js`, `client/app.js`
- `docs/choi-ma-hoc/thu/index.html` (trang thử)

## Cách kiểm tra
`node scripts/build-app.mjs && npm test`. Đã gọi từng âm trong Chromium (Playwright): 23 âm phát không lỗi. Chưa nghe bằng tai trên điện thoại.
