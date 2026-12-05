# Tiến độ: Sân khấu — thẻ tên không che người, che đường cắt nhân vật

- Nhánh: `claude/san-khau-mep` · PR: (xem PR mở từ nhánh này)
- Người đang làm: Claude · Cập nhật lần cuối: 05/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Sửa tiếp Sân khấu (PR #121 đã gộp, nhật ký đầy đủ ở `docs/tien-do/claude-san-khau.md`). Mã ở `hoc-cung-cherry/client/ca-nhan.js` (`skStage`, CSS `.sk-mep`, `.sk-ten`, `.sk-nv`).

## Mục tiêu
Thầy (05/12/2026): "1. Thẻ tên đang che mất phần thân của Avatar. 2. Đang bị lộ nửa thân dưới không được vẽ (nhìn khá vô duyên). Làm cách nào để sửa"

## Quyết định đã chốt với thầy
- Thẻ tên không che thân nhân vật; không để lộ đường cắt của ảnh nhân vật.

## Đã xong (đã commit)
- [x] Thẻ tên dời xuống dưới sân khấu (chồng nhẹ lên mép).
- [x] Mép sân khấu (sàn gỗ cong, đèn chân, rèm đỏ viền vàng) do Codex vẽ: `public/san-khau/mep.webp` (gốc `assets/san-khau/mep.webp`), đứng trước nhân vật, che đường cắt ngang ngực.
- [x] Nhân vật đặt cao 8%; động tác Bay bổng tối đa 22px, Bật cao 30px để đường cắt luôn nằm sau mép (đã thử ở đỉnh cú nhảy).

## Đang làm dở
Không có.

## Việc tiếp theo
- Thầy xem trên điện thoại. Hướng 2, 3 (Chòm sao; Câu đố chào khách, sticker cổ vũ) vẫn chờ thầy chọn.

## Còn lại
- [x] `npm test` qua.

## File liên quan
- `hoc-cung-cherry/client/ca-nhan.js`
- `hoc-cung-cherry/public/san-khau/mep.webp`

## Cách kiểm tra
Chạy thử 390×844 (`npm run db:local`, `npx next dev`, giáo viên `thaylinh` / `matkhau123`): trang Cá nhân. Ảnh: `docs/trang-ca-nhan/y-tuong-ca-tinh/san-khau-mep.jpg` (trái: đứng yên; phải: đỉnh cú bật cao).

## Lưu ý cho người tiếp quản
- Ảnh nhân vật (`public/avatar/lon/`) chỉ vẽ tới ngực, cắt ngang ở mép dưới ảnh. Động tác nào nhấc nhân vật lên quá ~35px sẽ lộ đường cắt.
