# Tiến độ: Phiếu nhận xét không che phương án

- Nhánh: `claude/phieu-khong-che-1796962085` · PR: (xem PR của nhánh)
- Người đang làm: Claude · Cập nhật lần cuối: 11/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Hàm `phieuNe()` ngay trên `sheetOpen` trong `hoc-cung-cherry/client/app.js`; một dòng CSS cuối `client/tram.css`.

## Mục tiêu
Thầy (11/12): "Khi bấm phát sinh vấn đề mới, kho chọn đáp án thì phần nhận xét cho luôn phương án" — sau PR #215 phương án neo nửa dưới màn nên phiếu nhận xét trượt lên che mất phương án đã tô đúng/sai.

## Quyết định đã chốt với thầy
- Giữ bố cục một tay của PR #215.

## Đã xong (đã commit)
- [x] `phieuNe()`: khi phiếu hiện, thêm đệm dưới #stage đúng phần phiếu đè lên, rồi cuộn để khối phương án nằm ngay trên phiếu (khối cao hơn chỗ trống thì canh đầu khối). Gọi lúc phiếu hiện, sau khi dựng công thức, và sau 400ms. renderQ xoá đệm.
- [x] Lúc phiếu hiện, bóng chat Cherry thôi dính trên (`#play.phieu .cbtalk{position:static}`) để có chỗ thấy phương án.
- [x] npm test 433 đạt. Ảnh: project files `mot-tay/phieu-sau.png`.

## Đang làm dở
- Không có.

## Việc tiếp theo
Câu đúng/sai 4 ý có lời giải dài: phiếu cao nên ý cuối vẫn bị phiếu che (cuộn được). Nếu thầy thấy vướng thì thu gọn phiếu.

## Còn lại
- [ ] Không có.

## File liên quan
- `AGENTS.md`
- `hoc-cung-cherry/client/app.js`
- `hoc-cung-cherry/client/tram.css`

## Cách kiểm tra
`npm test`; chạy app, trả lời sai một câu trạm/Ôn tập ở cỡ 414×896.

## Lưu ý cho người tiếp quản
Không ghi gì lên D1 thật.
