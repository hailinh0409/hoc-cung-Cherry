# Tiến độ: Thách Đấu tính điểm phong độ theo số câu đúng

- Nhánh: `claude/project-thread-fiqxqg` · PR: (xem PR nháp của nhánh)
- Người đang làm: Claude · Cập nhật lần cuối: 15/12/2026
- Trạng thái: xong, chờ thầy duyệt (đổi luật Thi đấu: thầy tự xem rồi mới gộp)

## Bắt đầu từ đâu
Điểm phong độ bậc Thách Đấu nay = tỉ lệ câu đúng trung bình 10 trận gần nhất × 1000. Hàm `tdhTran` trong `hoc-cung-cherry/lib/rank.js` (dùng ở `tinhTran` máy chủ và `finish` trong `client/app.js`). Chạy `npm test`.

## Mục tiêu
Thầy (15/12/2026): "Luật thách đấu tính điểm theo số câu đúng", "Tôi muốn thay đổi cách tính điểm của bậc Thách Đấu".

## Quyết định đã chốt với thầy
- Chỉ đổi bậc Thách Đấu; các bậc dưới giữ như cũ.

## Đã xong (đã commit)
- [x] `tdhTran(nOk, n)` thay `score / max` khi ghi lịch sử phong độ `tdh` — `lib/rank.js`, `client/app.js`
- [x] Dòng luật cho học sinh trong màn Thi đấu — `client/app.js` (`ranked`)
- [x] Kiểm thử — `tests/cham-may-chu.test.mjs`
- [x] Ghi luật — `docs/thi-dau/luat.md`

- [x] Thầy báo một em thoát trận một lần là tụt khỏi Thách Đấu (thoát/tắt app: máy chủ chấm 0 câu đúng, thanh độ vững trừ 20). Thầy chọn: ở Thách Đấu trận thoát (quit/tắt app/nộp trễ) không tính (`tinhTran` tham số `thoat`, `lib/thi-dau.js` truyền `body.quit || tre`; nút Thoát trận đơn nay gửi quit); `sauTran` bỏ thanh độ vững ở Thách Đấu, đủ 5 trận mà phong độ dưới 700 (`PD_TUT`) thì xuống Đại Cao Thủ.

## Việc tiếp theo
- Trả lại bậc Thách Đấu cho em vừa bị tụt vì thoát trận (thầy giao 15/12): sau khi gộp, chạy tay GitHub Actions "Trả bậc Thách Đấu" (`.github/workflows/tra-bac.yml`, `scripts/tra-bac-thach-dau.mjs`): lần 1 để trống mã trận để liệt kê, lần 2 dán mã trận + che_do=tra. Sao lưu ở ltt_sao_luu dot=tra-bac-<mã>.
- `public/app.html` còn dư ~10 byte so với trần 1006 KB.
- Các trận cũ trong `tdh` (tối đa 10) vẫn là tỉ lệ điểm trận kiểu cũ; tự thay dần sau 10 trận. Nếu thầy muốn có thể xoá `tdh` khi gộp.

## Còn lại
- [ ] Thầy duyệt và gộp

## File liên quan
- `hoc-cung-cherry/lib/rank.js`
- `hoc-cung-cherry/client/app.js`
- `hoc-cung-cherry/tests/cham-may-chu.test.mjs`
- `docs/thi-dau/luat.md`

## Cách kiểm tra
`cd hoc-cung-cherry && npm ci && node scripts/build-app.mjs && npm test` (472 pass).

## Lưu ý cho người tiếp quản
Câu không tính điểm (đã gặp) không vào tỉ lệ: máy chủ chỉ đưa câu được tính vào `tinhTran`.
