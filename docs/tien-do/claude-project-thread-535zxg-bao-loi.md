# Tiến độ: Sửa các câu lỗi học sinh báo (02/01/2027)

- Nhánh: `claude/project-thread-535zxg`
- Người đang làm: Claude · Cập nhật lần cuối: 02/01/2027
- Trạng thái: mã xong; sau khi gộp thì chạy SQL cập nhật câu trên D1

## Bắt đầu từ đâu
`mDung` (`client/app.js`), `\cachkhac` (`lib/latex.js`, `DN.score` ở `client/q2.js`), `docs/tieng-anh/cach-khac-2027-01-02.sql`.

## Mục tiêu
Thầy giao kiểm tra các câu học sinh báo lỗi: 49 câu, 6 câu lỗi thật (Tiếng Anh).

## Quyết định đã chốt với thầy
- 02/01/2027: "Sửa hết và đưa lên app", rồi đánh dấu đã xử lý 7 lượt báo của 6 câu này.

## Đã xong (đã commit)
- [x] Câu nối có hai vế phải trùng chữ (tall/long – short): chấm theo chữ, cả trạm, đề cuộn và máy chủ Thi đấu.
- [x] Bấm "Không nghe được lúc này": không còn hiện thẻ của câu nghe vừa bỏ trong câu kế (`renderQ` dừng nếu câu đã đổi).
- [x] `\cachkhac{…}` cho câu xếp từ; thêm vào 48 câu ở 13 Unit.

## Đang làm dở
- không có

## Việc tiếp theo
Chạy `docs/tieng-anh/cach-khac-2027-01-02.sql` lên D1 (chỉ sau khi app mới đã lên), kiểm lại số dòng, rồi đặt `status='xong'` cho 7 lượt báo.

## File liên quan
- `hoc-cung-cherry/client/app.js`, `client/q2.js`, `client/de-cuon.js`, `lib/latex.js`, `lib/rank.js`

## Cách kiểm tra
`npm test`; chơi lại đúng các tình huống em báo bằng Playwright.

## Lưu ý cho người tiếp quản
- Chỉ ghi cách xếp bắt đầu bằng thẻ viết hoa. Trạng từ "often" để nguyên một cách vì bài đang dạy vị trí trạng từ.
