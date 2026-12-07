# Tiến độ: Lý thuyết chia lượt ngắn 2–3 phút (làm thử Toán 6 Bài 1 Trạm 1)

- Nhánh: `claude/luot-ngan` · PR: #144
- Người đang làm: Claude · Cập nhật lần cuối: 07/12/2026
- Trạng thái: xong, chờ thầy cho em học thử

## Bắt đầu từ đâu
Bộ máy `hoc-cung-cherry/client/bac-thang.js` (lượt, màn thưởng, nói nhanh), nối vào app ở `client/tram.js` (`batLy`), nội dung `hoc-cung-cherry/ly-thuyet/k6-b1.js` trạm 1.

## Mục tiêu
Thầy (07/12/2026): "Mỗi màn của Duolingo chỉ 2–3 phút… Tôi không muốn học sinh bỏ app trước khi học được gì đó, đầu tiên phải giữ chân được các em." Thầy duyệt làm thử Trạm 1 Bài 1 Toán 6:
- Chia phần học của trạm thành 4 lượt, mỗi lượt một ý, 2–3 phút.
- Xong lượt có thưởng ngay (màn mừng, XP), thanh trên cùng hiện tiến độ theo lượt.
- Bỏ giữa trạm vẫn giữ lượt đã xong, lần sau học tiếp lượt đang dở.
- Bỏ thời gian chết: Cherry nói ngay, màn mẫu ngắn.

## Quyết định đã chốt với thầy
- Làm thử trên Bài 1 Trạm 1 trước, thầy cho em học thử rồi mới áp dụng cho bài khác.
- Câu lấy sao giữ nguyên 4 câu cuối trạm (thành "lượt lấy sao"), chưa tách theo lượt.

## Đã xong (đã commit)
- [x] Bộ máy lượt trong `client/bac-thang.js`: thanh trên cùng theo lượt (ô đang học đầy dần), dòng "Lượt k/N" ở đầu màn, màn mừng sau mỗi lượt (Cherry ăn mừng, danh sách lượt có dấu ✓, +5 XP, pháo giấy; nút "Học lượt N ›" và "Nghỉ đã"), màn `xong` hiện hàng lượt gọn và nút "Học lại".
- [x] Học tiếp lượt dở: mở trạm từ lượt đang học, dải giữ mạch và Sổ tay của các lượt trước được điền sẵn.
- [x] Cherry nói nhanh hơn ở trạm có lượt.
- [x] Soát trong `scripts/ly-thuyet.mjs` (màn 1 phải có `luot`, mỗi lượt ≥ 2 màn; cảnh báo lượt > 5 màn hoặc tên > 14 kí tự); cú pháp ở `docs/ly-thuyet-bac-thang/cu-phap.md` mục "Lượt ngắn".
- [x] Nối `client/tram.js`: `P.btl` (lượt đang học), `P.btx` (lượt xa nhất đã thưởng, để không cộng XP hai lần), nút "Học lại" đưa về lượt 1.
- [x] `ly-thuyet/k6-b1.js` trạm 1 chia 4 lượt: Tập hợp (3 màn) · Cách viết (3) · Kí hiệu ∈, ∉ (5) · Kể bằng lời (4); hai màn mẫu rút còn 3 bước.

## Việc tiếp theo
Thầy cho vài em học thử Trạm 1 Bài 1 bằng tài khoản giáo viên (`hocsinh: false`), bấm giờ từng lượt, xem em có học hết không. Ổn thì chia lượt cho các trạm và bài khác.

## Còn lại
- [ ] Thầy cho em học thử, duyệt.

## File liên quan
- `AGENTS.md`, `docs/ly-thuyet-bac-thang/cu-phap.md`
- `hoc-cung-cherry/client/bac-thang.js`, `hoc-cung-cherry/client/tram.js`
- `hoc-cung-cherry/scripts/ly-thuyet.mjs`, `hoc-cung-cherry/ly-thuyet/k6-b1.js`

## Cách kiểm tra
- `node scripts/kiem-ly-thuyet.mjs`, `node scripts/build-app.mjs`, `npm test` (385/385 đạt).
- Đã xem ở khung 390×844 bằng trang thử riêng: học tiếp từ lượt 2 và lượt 4, màn mừng, màn `xong` (cả bản học sinh và bản thầy) không tràn. Chưa chạy thử cả app có đăng nhập.

## Lưu ý cho người tiếp quản
Không ghi gì lên D1. Trường mới `P.btl` (lượt đang học của từng trạm) đi qua `lib/validate.js` như mọi trường thường.
