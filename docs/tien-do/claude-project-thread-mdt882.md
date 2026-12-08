# Tiến độ: Nút Back trên Android không thoát app, giữ bài đang làm

- Nhánh: `claude/project-thread-mdt882` · PR: #153
- Người đang làm: Claude · Cập nhật lần cuối: 08/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Đã xong, chờ thầy gộp. Mã nút Back: `client/app.js`, khối "Nút Back của điện thoại" ngay sau `flushMine` (hàm `bkChan`, `bkLam`, sự kiện `popstate`), hằng `BK_NHA` ngay trên `show()`. Lưu câu lấy sao dở: `client/tram.js` (`saoLuot`, `saoDoKey`), `client/chat.js` (`options.saoId`, `cungLuot`).

## Mục tiêu
Thầy: "Học sinh sử dụng điện thoại Android nói rằng khi bấm nút back trên điện thoại thì app bị thoát ra và không lưu lại tiến độ bài làm. Cần sửa lỗi này. Trên Iphone thì không bị vì không có nút này."

## Quyết định đã chốt với thầy
- (chưa có; cách làm dưới đây chờ thầy duyệt trong PR)

## Đã xong (đã commit)
- [x] Nút Back trong app: giữ một mục "chặn" trong lịch sử trình duyệt (`history.pushState({cherry:1})`) khi em ở màn trong hoặc có hộp thoại. Back → app bấm hộ nút đóng/quay lại của màn đang hiện, rồi đặt lại mục chặn. Thứ tự: hộp thoại (nút Làm tiếp/Đóng/Hủy/Quay lại/Để sau/Bỏ qua/Về…, hộp một nút thì bấm nút đó) → Sổ tay bậc thang → nút ✕ màn làm bài (`#quit`, mở hộp "Thoát?") → nút có nhãn "Đóng…" → nút "Quay lại" → thanh Học (thẻ Cá nhân) → trang chủ. Ở trang chủ/đăng nhập (`BK_NHA`) không chặn: Back thoát app như thường. — `client/app.js`
- [x] Câu lấy sao làm dở không mất: bộ câu đã sinh số của lượt lưu trên máy (`localStorage` khoá `ltt-saodo:<tài khoản>:<bài>:<trạm>`), chat giữ các câu đã trả lời khi cùng `saoId`. Chấm xong lượt hoặc "Học lại trạm" thì xoá. Thầy (GV) không lưu. — `client/tram.js`, `client/chat.js`
- [x] Ngân sách dung lượng `app.html` gốc 1006 KB: vẫn trong ngân sách (sau khi gộp main #152: 1030127 / 1030144 byte), không nâng.

## Việc tiếp theo
- Thầy thử trên một máy Android thật: vào trạm, bấm Back (về bản đồ), vào lại trạm (học tiếp đúng chỗ); đang làm câu lấy sao, vuốt tắt app rồi mở lại (câu đã làm còn nguyên).
- Chưa làm: lượt lý thuyết bậc thang (`client/bac-thang.js`) đang dở giữa lượt vẫn học lại từ đầu lượt đó (lượt ngắn khoảng 10 câu; các lượt đã xong vẫn giữ). Màn làm bài kiểu cũ (`play`) và Thi đấu không lưu giữa chừng; Back ở đó mở hộp "Thoát?" để em không lỡ tay thoát.
- Ngân sách dung lượng gốc gần chạm trần (còn khoảng 17 byte): việc sau thêm mã vào `app.html` sẽ phải thu gọn hoặc xin thầy nâng.

## File liên quan
- `AGENTS.md`
- `hoc-cung-cherry/client/app.js`
- `hoc-cung-cherry/client/tram.js`
- `hoc-cung-cherry/client/chat.js`
- `hoc-cung-cherry/tests/kich-thuoc.test.mjs`

## Cách kiểm tra
- `npm test`: 387/387 đạt.
- Chạy thử trên máy (`npm run db:local`, `npm run build:cf`, `npx wrangler dev`), Playwright 390×844, học sinh "Học sinh thử" / 0000 (khối 6), dùng `page.goBack()` thay nút Back:
  - Hộp "Quả Cherry vàng" → Back đóng hộp; hướng dẫn đầu bản đồ → Back = Bỏ qua.
  - Bản đồ → Back → Chọn khối → Back → Trang chủ → Back → rời app (như cũ).
  - Trong trạm (Bài 1 Trạm 1) → Back → về bản đồ.
  - Cửa hàng → Back → về màn Học vừa rời.
  - Câu lấy sao: trả lời câu 1, Back, tải lại trang, vào lại trạm: vẫn bộ câu cũ (cùng `saoId`), câu 1 vẫn đã trả lời, ★1.
- Chưa thử trên iPhone thật; mã chỉ dùng `history.pushState`/`popstate` (iOS 16 có), không dùng `eval`. Vuốt quay lại trên iPhone cũng đi qua đường này.

## Lưu ý cho người tiếp quản
- Chrome bỏ qua mục lịch sử thêm khi người dùng chưa chạm vào trang; vì học sinh luôn chạm khi chuyển màn nên mục chặn có hiệu lực. Nếu em bấm Back hai lần liền mà không chạm màn hình, lần hai có thể vẫn thoát.
- Thêm nút đóng/quay lại mới: đặt `aria-label="Đóng…"` hoặc `aria-label="Quay lại"` để Back tự nhận.
