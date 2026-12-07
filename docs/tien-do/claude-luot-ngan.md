# Tiến độ: Lý thuyết chia lượt ngắn 2–3 phút (làm thử Toán 6 Bài 1 Trạm 1)

- Nhánh: `claude/luot-ngan` · PR: (điền sau)
- Người đang làm: Claude · Cập nhật lần cuối: 07/12/2026
- Trạng thái: đang làm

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
- (chưa)

## Còn lại
- [ ] Bộ máy lượt trong `client/bac-thang.js`; soát trong `scripts/ly-thuyet.mjs`; cú pháp `docs/ly-thuyet-bac-thang/cu-phap.md`
- [ ] Nối `client/tram.js`: lưu lượt vào `P.btl`, cộng XP, học lại từ đầu
- [ ] Chia `k6-b1.js` trạm 1 thành 4 lượt
- [ ] Kiểm tra, xem thử 390×844

## File liên quan
- `AGENTS.md`, `docs/ly-thuyet-bac-thang/cu-phap.md`
- `hoc-cung-cherry/client/bac-thang.js`, `hoc-cung-cherry/client/tram.js`
- `hoc-cung-cherry/scripts/ly-thuyet.mjs`, `hoc-cung-cherry/ly-thuyet/k6-b1.js`

## Cách kiểm tra
`node scripts/kiem-ly-thuyet.mjs`, `node scripts/build-app.mjs`, `npm test`.

## Lưu ý cho người tiếp quản
Không ghi gì lên D1. Trường mới `P.btl` (lượt đang học của từng trạm) đi qua `lib/validate.js` như mọi trường thường.
