# Tiến độ: Sửa bài kiểm tra "mục lục kho" hay trượt chập chờn

- Nhánh: `claude/sua-test-muc-luc-kho` · PR: (xem PR của nhánh)
- Người đang làm: Claude · Cập nhật lần cuối: 11/12/2026
- Trạng thái: xong, chờ CI rồi gộp

## Bắt đầu từ đâu
`hoc-cung-cherry/tests/phong.test.mjs`, bài "mục lục kho: máy chủ mới khởi động đọc ltt_kho…".

## Mục tiêu
Bài kiểm tra này thỉnh thoảng trượt trên CI, làm kẹt bước đưa app lên Cloudflare sau khi gộp (PR #213, #218 phải chạy lại).

## Nguyên nhân
Trigger `ltt_topics_touch` (migrations/0001) đặt `updated_at` theo mili giây. Bài kiểm tra tạo bài rồi sửa ngay; nếu hai việc rơi cùng một mili giây thì `updated_at` không đổi, `khoKhoi` (lib/rut-de.js) đúng ra coi như bài chưa sửa nên không đọc lại toàn văn → bài kiểm tra trượt. Mã app không lỗi (thực tế hai lần sửa bài không cách nhau dưới 1 ms).

## Đã xong (đã commit)
- [x] Bài kiểm tra đặt hẳn `updated_at` mới khi sửa bài.

## Việc tiếp theo
Không có.

## File liên quan
- `hoc-cung-cherry/tests/phong.test.mjs`
- `hoc-cung-cherry/lib/rut-de.js`

## Cách kiểm tra
`node --test --test-name-pattern="mục lục kho" tests/phong.test.mjs` (chạy 5 lần đều qua), `npm test`.
