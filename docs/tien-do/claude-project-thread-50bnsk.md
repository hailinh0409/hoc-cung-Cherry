# Tiến độ: Chặn học thuộc đáp án trong Thi đấu

- Nhánh: `claude/project-thread-50bnsk` · PR: (xem PR nháp của nhánh này)
- Người đang làm: Claude · Cập nhật lần cuối: 08/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Mã đã xong, `npm test` qua hết (393/393). Mở `hoc-cung-cherry/lib/rut-de.js` (`rutDon`, `uuTien`) và `lib/thi-dau.js` (`taoTran`, cờ `cu`). Kiểm thử mới: `tests/luyen-thi-dau.test.mjs`.

## Mục tiêu
Sửa cách tính "câu đã gặp" ở Thi đấu: câu cố định đã làm ở luyện tập tính là đã gặp và không tính điểm; câu có tham số vẫn tính là mới; khi rút câu ưu tiên Kho Thi đấu riêng và câu có tham số.

## Quyết định đã chốt với thầy
- "Đã làm ở luyện tập" = câu có dòng trong `P.rev` (lịch ôn: Hành trình, Ôn tập, Bài tập cuối chương, Làm lại câu sai). Thi đấu không ghi `P.rev`, nên câu gặp ở mùa Thi đấu trước không bị tính là đã luyện.
- Câu cố định đã luyện: xếp như "cố định đã đúng" (chỉ ra khi cạn câu mới, nhãn "Ôn, chỉ tính XP", không tính điểm), không được làm câu thay cho câu cố định đang sai.
- Câu có tham số đã luyện: vẫn là câu mới, tính điểm; chỉ xếp sau câu có tham số chưa luyện.
- Thứ tự trong nhóm câu chưa gặp: Kho Thi đấu có tham số → Kho Thi đấu cố định → bài học có tham số → bài học cố định. Áp dụng cho trận đơn, bài kiểm tra thăng hạng, Đấu 1–1 và phòng lớp.

## Đã xong (đã commit)
- [x] `lib/rank.js` `hangDon(params, v, L, luyen)`: thêm tham số luyen
- [x] `lib/rut-de.js`: `uuTien`, cờ `x.kho` trong `khoKhoi`, `rutDon(..., luyen)`, `hangCua`/`hangDem` dùng `uuTien`
- [x] `lib/thi-dau.js`: truyền `P.rev` vào `rutDon`; câu cố định đã luyện có cờ `cu` (không tính điểm, máy hiện nhãn ôn)
- [x] `lib/validate.js`: máy gửi thiếu `P.rev` không xoá được dòng cũ (chống xoá lịch ôn để biến câu đã luyện thành câu mới)
- [x] `client/app.js` `rankRank`: đếm "Còn n câu mới" theo luật mới; dựng lại `public/app.html`
- [x] `tests/luyen-thi-dau.test.mjs`

## Đang làm dở
- Không có.

## Việc tiếp theo
- Đấu 1–1 và phòng lớp: rút đề chưa xét lịch luyện tập của cả nhóm (chỉ xét `rseen`); điểm của từng em vẫn không tính câu cố định em đã luyện. Nếu thầy muốn, đọc thêm `data->rev` của các em trong `lib/phong.js` / `lib/phong-lop.js` (phòng lớp tới 40 em, cần cân nhắc dung lượng).
- Bản rút đề trên máy (`client/app.js` `rankPick`, chỉ để hiện màn "Sẵn sàng?") chưa có thứ tự ưu tiên Kho Thi đấu; đề thật do máy chủ rút.
- Cập nhật đoạn luật cho học sinh trên màn Thi đấu nếu thầy muốn nói rõ "câu đã làm ở luyện tập chỉ tính XP".

## File liên quan
- `AGENTS.md`
- `docs/thi-dau/luat.md`
- `hoc-cung-cherry/lib/rank.js`
- `hoc-cung-cherry/lib/rut-de.js`
- `hoc-cung-cherry/lib/thi-dau.js`
- `hoc-cung-cherry/lib/validate.js`
- `hoc-cung-cherry/client/app.js`
- `hoc-cung-cherry/tests/luyen-thi-dau.test.mjs`

## Cách kiểm tra
`cd hoc-cung-cherry && npm ci && node scripts/build-app.mjs && npm test` (393/393 qua ngày 08/12/2026).

## Lưu ý cho người tiếp quản
- Không đổi cơ sở dữ liệu, không có migration.
- `x.kho` được gán lên đối tượng câu đang nhớ trong `BO` mỗi lần gọi `khoKhoi`.
