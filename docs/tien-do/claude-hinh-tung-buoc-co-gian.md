# Tiến độ: Hình từng bước trong đề cũng tự co giãn đúng

- Nhánh: `claude/hinh-tung-buoc-co-gian` · PR: (xem PR của nhánh)
- Người đang làm: Claude · Cập nhật lần cuối: 10/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
`qFit()` trong `hoc-cung-cherry/client/app.js` (PR #190 đã gộp). PR này sửa trường hợp hình từng bước (`.hb-pic`, nhiều khung chồng nhau).

## Mục tiêu
Thầy hỏi "Các hình cũ có co giãn tự động không". Hình TikZ cũ trong đề đều co giãn (co giãn lúc hiện, không cần dịch lại). Riêng hình từng bước bị tính mỗi khung là một hình nên bị chia nhỏ chỗ trống; PR này tính cả ô là một hình.

## Quyết định đã chốt với thầy
- Hình co giãn tự động theo chỗ trống còn lại, không theo hệ số cố định (10/12/2026).

## Đã xong (đã commit)
- [x] qFit gom các khung của một hình từng bước thành một hình.

## Đang làm dở
- không có

## Việc tiếp theo
- Chưa co giãn: hình trong lời giải (phiếu sau khi trả lời), Xem lại câu sai, hình trong phương án. Chờ thầy chọn có làm không.

## File liên quan
- `hoc-cung-cherry/client/app.js`

## Cách kiểm tra
- `npm test` 414/414. Playwright 414×860: hình thường giữ 366px như #190; hình từng bước 3 khung 317px (trước khi sửa chỉ khoảng 1/3).
