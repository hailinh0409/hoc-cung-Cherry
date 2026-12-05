# Tiến độ: Thanh 3 mục và trang Luyện tập có nhiệm vụ tuần

- Nhánh: `claude/luyen-tap` · PR: (điền sau khi mở)
- Người đang làm: Claude · Cập nhật lần cuối: 05/12/2026
- Trạng thái: đang làm

## Bắt đầu từ đâu
Bản thử thầy đã duyệt: artifact "Học cùng Cherry – thanh 3 mục (bản thử)" (https://claude.ai/artifact/BNR6YeZAgQkKnDzKjSUVoa), khung "Trang Luyện tập". Mã chính: `client/app.js` (`jdock` = thanh nút dưới bản đồ; khối "Luyện tập: nhiệm vụ tuần"), `lib/cherry-vang.js` (số quả). Chạy thử: `node scripts/build-app.mjs && FAKE_DB=1 SESSION_SECRET=… npx next build && npx next start`.

## Mục tiêu
Thầy thấy mục Lý thuyết và Luyện tập kém hấp dẫn so với Thi đấu; học sinh nhiều em chỉ thi đấu, không đi bản đồ, nên tự luận mẫu cuối chương ít em làm. Thầy duyệt (05/12/2026): tham khảo cách chia mục của Duolingo, thanh dưới còn 3 mục, gộp các mục luyện vào một trang, mỗi mục gắn một nhiệm vụ có thưởng Quả Cherry vàng.

## Quyết định đã chốt với thầy (05/12/2026)
- Thanh dưới (học sinh): **Nhiệm vụ · Luyện tập · Thi đấu**. Bỏ nút Lý thuyết, Ôn tập, Câu sai khỏi thanh.
- Lý thuyết: chạm dải tên chương trên bản đồ mở **Sổ tay** của chương (tóm tắt lý thuyết các bài trong chương).
- Trang Luyện tập chỉ có danh sách mục và số thông báo (thầy: "nhiều chữ rối mắt"), thứ tự: **Bài thầy giao · Sửa sai · Rèn trình bày · Luyện lại kỹ năng · Ôn tập**.
- Tên mục "Bài thầy giao" (không dùng "Bài tập về nhà" để khỏi lẫn với app bài tập về nhà riêng).
- Mỗi mục một **nhiệm vụ tuần** (đặt lại thứ Hai), hiện số quả thưởng; **không ghi "bắt buộc"**, không thêm luật khóa mới (thầy bỏ ý "chưa làm bài trình bày thì chưa được thi thăng hạng").
  - Bài thầy giao: thưởng như cũ (+6 đúng hạn, +3 nếu 3★), xong khi không còn bài nào chưa làm.
  - Sửa sai: sửa 5 câu +3. Rèn trình bày: làm trọn 1 bài tự luận +5. Luyện lại kỹ năng: nâng 2 trạm/màn lên 3★ +3. Ôn tập: làm 1 đề +2.
  - Xong cả 5 trong tuần: **rương tuần +5**.
- Bù quả để tổng mỗi tuần gần như cũ (thầy đồng ý): rương nhiệm vụ ngày **bỏ 2 quả** (vẫn có XP); rương tự luận chương **bỏ 2 quả** (thay bằng nhiệm vụ Rèn trình bày +5).

## Đã xong (đã commit)
- (chưa)

## Đang làm dở
- Viết mã thanh 3 mục, trang Luyện tập, nhiệm vụ tuần.

## Việc tiếp theo
- Thầy thử trên điện thoại sau khi gộp.

## Còn lại
- [ ] Thanh 3 mục + trang Luyện tập
- [ ] Nhiệm vụ tuần, thưởng quả, rương tuần, bù quả
- [ ] Sổ tay chương trên bản đồ
- [ ] Chạy kiểm tra (AGENTS.md mục 3) và ghi kết quả vào PR

## File liên quan
- `AGENTS.md`
- `hoc-cung-cherry/client/app.js`
- `hoc-cung-cherry/client/jbar.css`
- `hoc-cung-cherry/lib/cherry-vang.js`
- `docs/tien-do/tien-te-golden-cherry.md`

## Cách kiểm tra
(điền sau)

## Lưu ý cho người tiếp quản
- Tiến độ nhiệm vụ tuần lưu ở `P.ltw = {w: thứ Hai của tuần, p: {mục: số}, c: {mục: 1 đã thưởng}, r: 1 rương tuần đã mở}`; máy chủ giữ nguyên trường này (sanitize gộp mọi trường), quả vẫn qua "xô quả".
