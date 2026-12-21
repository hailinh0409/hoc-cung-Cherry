# Tiến độ: Đổi máy không mất tiến độ, câu đã lưu

- Nhánh: `claude/project-thread-bvjfkd` · PR: (xem PR của nhánh)
- Người đang làm: Claude · Cập nhật lần cuối: 21/12/2026
- Trạng thái: xong

## Mục tiêu
Thầy (21/12): học sinh phản ánh câu hỏi đã lưu hoặc tiến độ chỉ lưu trên một máy, đổi máy khác thì không thấy.

## Nguyên nhân tìm được (chạy thử hai trình duyệt cùng một tài khoản)
- `myDoc` (client/app.js) không gửi `P.tt` (kỷ lục Thử thách, Đố IQ) và `P.otl` (tiến độ từng ý đề ôn tự luận): hai phần này chưa bao giờ lên máy chủ.
- `mergeP` lấy câu đã lưu của máy chủ chỉ khi máy chủ có NHIỀU câu hơn máy; máy có sẵn câu cũ bỏ qua câu của máy kia rồi ghi đè lên máy chủ.
- Tiến độ gửi sau 20 giây yên lặng; em qua màn rồi đóng app ngay thì lần gửi lúc đóng app có thể hỏng (gói lớn hơn 60 KB không gửi kiểu keepalive), lần mở sau trên cùng máy cũng không gửi lại cho tới khi em làm câu mới.

## Đã sửa (đã commit)
- [x] `myDoc` gửi thêm `tt`, `otl`; `mergeP` gộp `tt` qua `ttGop` (client/thu-thach.js: lấy số lớn hơn).
- [x] Câu đã lưu gộp cả hai máy (`{...d.saved,...P.saved}`).
- [x] Qua màn / làm xong đề ôn: gửi ngay (`pushMine`), không chờ 20 giây.
- [x] Mở app (đăng nhập hoặc vào lại): sau 3 giây gửi toàn bộ tiến độ máy đang có (client/real.js onLogin), nên dữ liệu cũ kẹt ở một máy sẽ lên máy chủ khi em mở bản mới trên máy đó.
- [x] tests/dong-bo-may.test.mjs; app.html 1030052 byte (trần 1030144).

## Còn lại / lưu ý
- Câu đã lưu bị xoá ở một máy có thể hiện lại nếu máy kia còn giữ và gửi lên trước (đổi lấy việc không mất câu).
