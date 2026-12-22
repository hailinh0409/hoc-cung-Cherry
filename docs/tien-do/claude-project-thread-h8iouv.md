# Tiến độ: Sửa lỗi Thi đấu "Đề quá dễ so với bậc của em"

- Nhánh: `claude/project-thread-h8iouv`
- Người đang làm: Claude · Cập nhật lần cuối: 22/12/2026
- Trạng thái: xong, thầy đã cho gộp

## Bắt đầu từ đâu
Mã rút đề ở `hoc-cung-cherry/lib/rut-de.js` (`chon`, `rut`, `rutDon`); tạo trận ở `lib/thi-dau.js` (`taoTran`). Chạy thử: `node --test tests/cau-sai-thi-dau.test.mjs tests/luyen-thi-dau.test.mjs`.

## Mục tiêu
Em bậc cao (Cao Thủ trở lên) đã gặp gần hết câu khó bấm Bắt đầu trận thì bị báo "Chưa bắt đầu được – Đề quá dễ so với bậc của em", bấm lại vẫn lỗi. Nguyên nhân: máy chủ tự rút câu mới ở mức dễ hơn, rồi chốt kiểm tra 80% điểm chuẩn (có từ khi máy học sinh tự chọn câu) chặn chính đề đó.

## Quyết định đã chốt với thầy (22/12/2026)
- Bỏ chốt chặn, em luôn vào được trận.
- Hết câu khó mới thì lấy lại câu khó đã gặp có tham số (đổi số) trước khi hạ mức.

## Đã xong
- [x] Bỏ chốt chặn — `lib/thi-dau.js`
- [x] Trận đơn, bài thăng hạng: mức 2 trở lên lấy câu tham số cùng mức đã gặp trước khi mượn mức khác — `lib/rut-de.js`
- [x] Khối có mốc chương: phần chương cũ lấy đúng số câu còn thiếu của từng mức; trước đây lấy dư rồi cắt mất câu khó nhất (áp dụng cả Đấu 1–1, phòng lớp)
- [x] Kiểm thử mới, cập nhật `docs/thi-dau/luat.md` mục 1

## Việc tiếp theo
Thêm câu mức 3, 4 có tham số vào Kho Thi đấu ở chương đang học để em bậc cao đỡ gặp lại câu cũ.

## File liên quan
- `hoc-cung-cherry/lib/rut-de.js`, `hoc-cung-cherry/lib/thi-dau.js`, `docs/thi-dau/luat.md`

## Cách kiểm tra
`npm test`. Không sửa giao diện, không ghi dữ liệu lên D1.
