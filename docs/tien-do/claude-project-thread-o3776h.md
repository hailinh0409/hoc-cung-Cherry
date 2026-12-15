# Tiến độ: Quả Cherry bay về kho, kinh tế quả mới

- Nhánh: `claude/project-thread-o3776h` · PR: (xem PR nháp của nhánh)
- Người đang làm: Claude · Cập nhật lần cuối: 15/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Mã chính: `hoc-cung-cherry/client/qua.js` + `qua.css` (gói vào public/moi.js qua `scripts/gv-nguon.mjs`), `lib/cherry-vang.js` (CV_X, QUA_CAU, QUA_CB), `lib/validate.js` (cvNhan, bỏ xô quả). Chạy thử: `npm run db:local`, `npm run build:cf`, `npx wrangler dev` (xem memory chay-thu-app).

## Mục tiêu
Thầy (15/12/2026): sửa giao diện giống game hơn. Dải trên màn làm bài: bỏ nút ôn lý thuyết và nút tắt âm, thay bằng biểu tượng quả Cherry + số quả. Trả lời đúng: quả vàng bay từ giữa màn vào ô quả, số tăng (thay pháo hoa). Mỗi câu đúng +5 quả; combo 5/10/15 câu đúng thưởng thêm. Kho quả mỗi màn cố định: ôn lại chỉ nhận quả câu bị sai, không combo. Cuối màn tổng kết sao + quả.

## Quyết định đã chốt với thầy
- Mỗi câu đúng lần đầu +5 quả. Combo = đúng liên tiếp (sai về 0), mốc 5/10/15 thêm +10/+20/+30; chuỗi nối sang màn sau khi bấm "Màn tiếp".
- Ôn lại: chỉ câu chưa từng nhận quả (P.qq theo mã câu); câu đã từng đúng trước 15/12 coi như đã nhận (lấy từ P.wst). "Thử câu tương tự" không có quả.
- Áp dụng Trạm/màn nhỏ, Đề ôn tập, Làm lại câu sai. Thi đấu giữ thưởng cuối trận.
- Giá đồ ×10, mọi nguồn thưởng khác ×10, số quả các em đang có ×10 (một lần, dấu `_x10`).
- BỎ thưởng theo sao. BỎ "xô quả" giới hạn theo giờ ở máy chủ (em chăm kiếm thêm quả). Trần ngày CV_NGAY cho nguồn lặp lại (trận, Thử thách, câu sai) vẫn giữ, nhân 10 (= 200).
- Nút tắt âm chỉ còn ở trang Cá nhân; nút ôn lý thuyết bỏ hẳn. Tim giữ.
- Pháo hoa khi đúng thay bằng quả bay; pháo hoa cuối màn, mở rương vẫn giữ. Thầy muốn có cả âm thanh và hình ảnh phấn khích: tiếng "ting" khi quả vào kho, kèn khi đạt combo, dải "Combo N!".

## Đã xong (đã commit)
- [x] Kinh tế: `lib/cherry-vang.js`, `lib/items.js`, `client/items.js`, `lib/validate.js`, tests
- [x] App: `client/qua.js`, `client/qua.css`, `client/app.js` (result, newG, hud, cvX, mergeP, myDoc, finish), `client/duong-man.js` (manKet), `client/tram.js`, `client/body.html`, `client/lesson.js`

## Đang làm dở
- Không có. Đã chạy thử cục bộ (Playwright): quả bay, combo 5, tổng kết, ôn lại không có quả. Ảnh ở project files qua-bay/

## Việc tiếp theo
- Thầy thử trên điện thoại: hiệu ứng quả bay, âm, số quả; xem có cần chỉnh mức combo/giá.

## File liên quan
- `AGENTS.md`
- `hoc-cung-cherry/client/qua.js`, `hoc-cung-cherry/client/qua.css`
- `hoc-cung-cherry/lib/cherry-vang.js`, `hoc-cung-cherry/lib/validate.js`, `hoc-cung-cherry/lib/items.js`
- `hoc-cung-cherry/client/app.js`, `hoc-cung-cherry/client/duong-man.js`

## Cách kiểm tra
`npm test` (471 bài qua). Chạy app cục bộ, đăng nhập "Học sinh thử"/0000, vào một màn nhỏ, trả lời đúng.

## Lưu ý cho người tiếp quản
- app.html còn ~1 KB dưới trần 1006 KB: mã mới đặt trong public/moi.js (client/qua.js), app.js chỉ gọi qua `window.quaDung&&…`.
- Máy chủ và máy cùng nhân số quả cũ ×10 (lib/validate.js cvNhan, client/app.js cvX), dấu `_x10` do máy chủ ghi.
