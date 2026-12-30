# Tiến độ: Mở app vào thẳng bài thầy giao

- Nhánh: `claude/project-thread-3tyfz8`
- Người đang làm: Claude · Cập nhật lần cuối: 30/12/2026
- Trạng thái: đang làm

## Bắt đầu từ đâu
Mã chính: `hoc-cung-cherry/client/vao-giao.js` (ghép vào `public/moi.js`), gọi từ `enter()` trong `client/app.js` qua `giaoDi()`.

## Mục tiêu
Thầy: "Cập nhật, nếu có bài tập thầy giao thì học sinh mở app (hoặc bấm vào link) sẽ vào thẳng phần bài tập để làm luôn."

## Cách làm (Claude tự chọn, thầy có thể đổi)
- Còn bài giao chưa xong: mở app là vào thẳng câu hỏi của màn chưa làm kế tiếp (đề ôn tập: vào thẳng đề; đề tự luận: mục lục ý).
- Nhiều bài: còn hạn, hạn gần nhất trước; rồi bài không hạn; bài quá hạn sau cùng (quá 14 ngày thì thôi).
- Thoát ra vẫn về trang bài / Trang chủ như thường. Hết bài giao, hoặc tài khoản giáo viên: mở app như cũ.
- Thông báo "Thầy giao bài mới" mở đúng bài vừa giao (`/?bai=<mã bài>`). App đang mở mà em đang làm bài thì không bị kéo đi.
- App để nền từ 30 phút, mở lại ở trang chủ: cũng vào thẳng bài giao.
- Luyện tập → Bài thầy giao dùng chung `giaoMo()`: vào đúng màn nhỏ (trước đây vào cả trạm).

## Còn lại
- [ ] Chơi thử trên màn điện thoại

## File liên quan
- `hoc-cung-cherry/client/vao-giao.js`, `client/app.js`, `client/luyen-tap.js`, `public/sw.js`, `lib/push-core.mjs`, `app/api/admin/assign/route.js`, `tests/vao-giao.test.mjs`
