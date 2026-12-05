# Tiến độ: Câu sai Thi đấu vào Làm lại câu sai và tính khóa Thi đấu

- Nhánh: `claude/cau-sai-thi-dau`
- Người đang làm: Claude · Cập nhật lần cuối: 05/12/2026
- Trạng thái: đang làm

## Mục tiêu
Thầy (05/12/2026): "Có thể có em chỉ làm thi đấu thì câu sai rất nhiều nhưng không bị khóa." Trước đây câu sai Thi đấu (trận đơn, Đấu 1–1, phòng lớp, thi thăng hạng) không vào Làm lại câu sai nên không tính vào khóa Thi đấu (quá 10 câu sai chưa sửa).

## Quyết định đã chốt với thầy (05/12/2026)
- Câu sai Thi đấu vào danh sách Làm lại câu sai và tính vào khóa Thi đấu như câu sai Bản đồ.
- Làm lại bằng câu Bản đồ **cùng chương, gần mức nhất** em chưa làm đúng; không đưa câu kho Thi đấu (không lộ đáp án kho).
- Mỗi trận đưa **tối đa 3 câu** sai (ưu tiên mức cao nhất).
- Câu bỏ trống (không làm, hết giờ) **tính như câu sai**.

## Đã xong (đã commit)
- (chưa)

## Đang làm dở
- Ghi câu sai sau `rkSubmit` (client/app.js), câu thay thế cùng chương (`pickTwin`), `nbList`, chữ hướng dẫn.

## Còn lại
- [ ] Hàm chọn câu sai đưa vào (lib/srs.js) + test
- [ ] Nối vào client/app.js, chạy `node scripts/build-app.mjs`
- [ ] npm test, next build, chạy thử trên máy 390×844

## File liên quan
- `hoc-cung-cherry/lib/srs.js`, `hoc-cung-cherry/tests/cau-sai.test.mjs`
- `hoc-cung-cherry/client/app.js` (`recordQ`, `rkSubmit`, `nbList`, `pickTwin`, `redo`, `startReview`, `rankLock`)

## Lưu ý cho người tiếp quản
- Mục câu sai Thi đấu trong `P.rev`: `{in_notebook, td:1, ch:<số chương>, level, tid}`; khoá là mã câu Thi đấu. Chỉ đưa vào khi chương có bài Bản đồ có câu hỏi (không thì em không gạch được, khóa mãi).
