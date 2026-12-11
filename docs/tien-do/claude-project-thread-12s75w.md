# Tiến độ: Bảng xếp hạng Chăm chỉ tuần ở thanh dưới

- Nhánh: `claude/project-thread-12s75w` · PR: (xem PR nháp của nhánh)
- Người đang làm: Claude · Cập nhật lần cuối: 11/12/2026
- Trạng thái: đang làm (mã xong, đang chụp ảnh app thật)

## Bắt đầu từ đâu
Nút "Xếp hạng" thứ 5 ở thanh dưới mở màn `#xhang` (hàm `xepHang()` trong `hoc-cung-cherry/client/trang-chu.js`, ghép vào `public/moi.js`).
Điểm = `P.wk.xp` (XP tuần). Chạy thử: AGENTS.md mục 3 (`npm run db:local`, `npm run preview`).

## Mục tiêu
Thầy (11/12): "Bảng chăm chỉ xếp hạng theo tuần, reset theo tuần, hiện điểm kinh nghiệm theo tuần ở bảng xếp hạng chăm chỉ cũng được để các em biết mình cần bao nhiêu điểm để vào top". Làm gì cũng tính: trạm, luyện, thi đấu, thử thách.

## Quyết định đã chốt với thầy
- Một bảng "Chăm chỉ tuần" ở thanh dưới, cùng hàng Trang chủ, Nhiệm vụ, Thi đấu, Luyện tập. Làm mới thứ Hai.
- Xếp theo XP kiếm trong tuần, gọi là "Điểm chăm chỉ" và HIỆN số điểm (XP vẫn ẩn ở mọi chỗ khác).
- Top 10 + hàng của chính em. Bảng Thi đấu riêng giữ trong trang Thi đấu; bảng Thử thách giữ trong Thử thách.
- Đề xuất đã nêu, thầy chưa phản đối: cân điểm để 1 phút ở hoạt động nào cũng gần bằng; làm lại cùng câu trong ngày chỉ tính lần đầu.

## Đã xong (đã commit)
- [x] Nút Xếp hạng + màn bảng: `client/trang-chu.js` (xepHang), `client/trang-chu.css` (cuối file, thẻ kem)
- [x] Phạm vi: Khối em (mặc định) / Toàn CLB
- [x] Cân điểm: `client/app.js` recordQ (câu đúng 10; Thi đấu 2× điểm câu = 20/30/40/60; câu đã đúng hôm nay không cộng nữa, `wst[key].dd`), `client/thu-thach.js` ttHet (3 điểm mỗi điểm Thử thách, hiện "+N điểm chăm chỉ")
- [x] Máy chủ chặn wk.xp tăng quá XP nhận được: `lib/validate.js` sanitize + test `tests/validate.test.mjs`
- [x] Bỏ tab "Tiến bộ tuần" khỏi bảng Thi đấu (`client/app.js` board) vì đã có bảng Chăm chỉ

## Việc tiếp theo
- Thầy duyệt ảnh và cách cân điểm, rồi gộp.

## File liên quan
- `hoc-cung-cherry/client/trang-chu.js`, `client/trang-chu.css`
- `hoc-cung-cherry/client/app.js` (recordQ, board)
- `hoc-cung-cherry/client/thu-thach.js`
- `hoc-cung-cherry/lib/validate.js`, `lib/xep-hang.js` (máy chủ gửi top 50 tuần theo wk_xp)

## Cách kiểm tra
`npm test` (434 qua). Chạy app cục bộ, bấm Xếp hạng ở thanh dưới (tài khoản học sinh mẫu).

## Lưu ý cho người tiếp quản
- app.html sát trần dung lượng: mã mới đặt trong trang-chu.js (moi.js), không đặt trong app.js.
