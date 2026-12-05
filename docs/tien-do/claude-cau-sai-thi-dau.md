# Tiến độ: Câu sai Thi đấu vào Làm lại câu sai và tính khóa Thi đấu

- Nhánh: `claude/cau-sai-thi-dau`
- Người đang làm: Claude · Cập nhật lần cuối: 05/12/2026
- Trạng thái: xong, chờ thầy duyệt (PR #120)

## Mục tiêu
Thầy (05/12/2026): "Có thể có em chỉ làm thi đấu thì câu sai rất nhiều nhưng không bị khóa." Trước đây câu sai Thi đấu (trận đơn, Đấu 1–1, phòng lớp, thi thăng hạng) không vào Làm lại câu sai nên không tính vào khóa Thi đấu (quá 10 câu sai chưa sửa).

## Quyết định đã chốt với thầy (05/12/2026)
- Câu sai Thi đấu vào danh sách Làm lại câu sai và tính vào khóa Thi đấu như câu sai Bản đồ.
- Làm lại bằng câu Bản đồ **cùng chương, gần mức nhất** em chưa làm đúng; không đưa câu kho Thi đấu (không lộ đáp án kho).
- Mỗi trận đưa **tối đa 3 câu** sai (ưu tiên mức cao nhất).
- Câu bỏ trống (không làm, hết giờ) **tính như câu sai**.

## Đã xong (đã commit)
- [x] `lib/srs.js`: `tdSai` (chọn câu sai đưa vào sổ, tối đa `TD_MOI_TRAN` = 3, mức cao trước), `tdChon` (chọn câu thay thế: chưa gặp → gặp chưa đúng → đã đúng; mức gần nhất, cao hơn trước). Test trong `tests/cau-sai.test.mjs`.
- [x] `client/app.js`: `rkSubmit` gom câu sai + bỏ trống rồi gọi `tdGhi`; `nbList` đếm câu `td` (nên tính khóa); `pickTwin` → `tdTwin` lấy câu Bản đồ cùng chương (`tdBai`); danh sách hiện "Thi đấu · Chương n"; nhãn "Câu mới cùng chương"; chữ hướng dẫn Thi đấu.
- [x] Ngân sách dung lượng gốc nâng 1005 → 1006 KB (`tests/kich-thuoc.test.mjs`), đã thu gọn mã trước; báo thầy trong PR.
- [x] `npm test` 353/353; chạy thử trên máy (wrangler dev, 390×844): trận bỏ trống 10 câu → sổ có đúng 3 câu "Thi đấu · Chương 2/3/4"; Làm lại ra câu Bản đồ chương 2; 4 trận → 12 câu → Thi đấu khóa.

## Đang làm dở
- Không có.

## Còn lại
- [ ] Thầy gộp, theo dõi các em hay chơi Thi đấu có bị khóa nhiều quá không (nếu nhiều: hạ `TD_MOI_TRAN` hoặc nâng `NB_LOCK`).

## File liên quan
- `hoc-cung-cherry/lib/srs.js`, `hoc-cung-cherry/tests/cau-sai.test.mjs`
- `hoc-cung-cherry/client/app.js` (`recordQ`, `rkSubmit`, `nbList`, `pickTwin`, `redo`, `startReview`, `rankLock`)

## Lưu ý cho người tiếp quản
- Mục câu sai Thi đấu trong `P.rev`: `{in_notebook, td:1, ch:<số chương>, level, tid}`; khoá là mã câu Thi đấu. Chỉ đưa vào khi chương có bài Bản đồ có câu hỏi (không thì em không gạch được, khóa mãi).
