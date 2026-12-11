# Tiến độ: Hình trong lời giải và Xem lại câu sai tự co giãn

- Nhánh: `claude/hinh-loi-giai-co-gian` · PR: (xem PR của nhánh)
- Người đang làm: Claude · Cập nhật lần cuối: 11/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
`figFit()` / `figFitIn()` trong `hoc-cung-cherry/client/app.js` (ngay trên `qFitAll`). Theo dõi `#sheet`, `#redoBody`, `#panel`: có hình mới thì co giãn.

## Mục tiêu
Tiếp #190, #191. Thầy chọn (11/12, "Làm nốt"): hình trong lời giải và Xem lại câu sai cũng co giãn.

## Quyết định đã chốt với thầy
- Hình co giãn tự động, không theo hệ số cố định (10/12). Lời giải và Xem lại cũng co giãn (11/12).

## Đã xong (đã commit)
- [x] Hình ở phiếu lời giải sau khi trả lời, màn Xem lại bài làm Thi đấu, Làm lại câu sai, câu đã lưu: rộng tới hết cột chữ, không quá 3 lần cỡ gốc, cao không quá 45% màn (phiếu lời giải 32% để còn thấy đề).

## Đang làm dở
- không có

## Việc tiếp theo
- Hình trong phương án vẫn cỡ gốc.

## File liên quan
- `hoc-cung-cherry/client/app.js`

## Cách kiểm tra
- `npm test`. Playwright 414×860: phiếu lời giải 122px → 275px; Xem lại 122px → 358px.
