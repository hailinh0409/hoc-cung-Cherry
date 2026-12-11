# Tiến độ: Bảng xếp hạng Thi đấu chuyển vào mục Xếp hạng

- Nhánh: `claude/xep-hang-tab-thi-dau` · PR: (xem PR của nhánh)
- Người đang làm: Claude · Cập nhật lần cuối: 11/12/2026
- Trạng thái: xong, chờ CI rồi gộp

## Bắt đầu từ đâu
`xhTab()` trong `hoc-cung-cherry/client/trang-chu.js` chèn đầu trang "Xếp hạng" + hai tab vào màn Chăm chỉ (#xhang) và màn bảng Thi đấu (#board, `board()` trong client/app.js gọi `xhTab('board')`).

## Mục tiêu
Thầy (11/12): "Đặt luôn bảng xếp hạng thi đấu trong mục xếp hạng, thêm một tab trong mục xếp hạng… bỏ luôn bảng xếp hạng thi đấu trong mục thi đấu… Mặc định mở xếp hạng là vào mục Chăm chỉ."

## Quyết định đã chốt với thầy
- Mục Xếp hạng có hai tab: Chăm chỉ (mặc định) | Thi đấu.
- Trang Thi đấu bỏ nút "Bảng xếp hạng". Bảng Thử thách (Top 10) vẫn ở trong Thử thách.

## Đã xong (đã commit)
- [x] Tab trong Xếp hạng, #board ẩn thanh Quay lại, có thanh trên (ubar), thanh dưới tô sáng Xếp hạng (GN_THE board:'xh').
- [x] Bỏ nút #rBoard ở trang Thi đấu (client/app.js ranked).

## Việc tiếp theo
Không có.

## File liên quan
- `hoc-cung-cherry/client/trang-chu.js`, `client/trang-chu.css` (cuối file)
- `hoc-cung-cherry/client/app.js` (ranked, board)

## Cách kiểm tra
`npm test` (434 qua). Chạy app cục bộ: bấm Xếp hạng → tab Chăm chỉ; bấm Thi đấu → bảng bậc; trang Thi đấu không còn nút Bảng xếp hạng. Ảnh: project files xep-hang/7-, 8-.
