# Tiến độ: Thanh 3 mục và trang Luyện tập có nhiệm vụ tuần

- Nhánh: `claude/luyen-tap` · PR: #118
- Người đang làm: Claude · Cập nhật lần cuối: 05/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Đã làm xong và chạy thử trên máy. Bản thử thầy đã duyệt: artifact "Học cùng Cherry – thanh 3 mục (bản thử)" (https://claude.ai/artifact/BNR6YeZAgQkKnDzKjSUVoa), khung "Trang Luyện tập".
Mã chính: `client/app.js` (`jdock` = thanh nút dưới bản đồ; khối "Luyện tập (thầy chốt 05/12/2026)": `ltw`, `ltEv`, `ltInfo`, `loadLT`, `soTay`), `client/luyen-tap.js` (bảng Luyện tập, tải riêng), `lib/cherry-vang.js` (`CV_LT`, `CV_LT_MUC`).
Chạy thử trên máy (Cloudflare, 03/12/2026): `npm run db:local`, `npm run build:cf`, `npx wrangler dev` (cần file `.dev.vars` có `SESSION_SECRET` ≥ 32 kí tự). Học sinh mẫu **Học sinh lớp bảy / 1234** (khối 7); giáo viên `thaylinh` / `matkhau123`.

## Mục tiêu
Thầy thấy mục Lý thuyết và Luyện tập kém hấp dẫn so với Thi đấu; nhiều em chỉ thi đấu, không đi bản đồ, nên tự luận mẫu cuối chương ít em làm. Thầy duyệt (05/12/2026): tham khảo cách chia mục của Duolingo, thanh dưới còn 3 mục, gộp các mục luyện vào một trang, mỗi mục gắn một nhiệm vụ có thưởng Quả Cherry vàng.

## Quyết định đã chốt với thầy (05/12/2026)
- Thanh dưới (học sinh): **Nhiệm vụ · Luyện tập · Thi đấu**. Bỏ nút Lý thuyết, Ôn tập, Câu sai khỏi thanh. Giáo viên: Luyện tập · Thi đấu · Giao bài · Theo dõi.
- Lý thuyết: chạm dải tên chương trên bản đồ (có nhãn "Sổ tay") mở mục tóm tắt lý thuyết đúng chương đó.
- Trang Luyện tập chỉ có danh sách mục và số thông báo (thầy: "nhiều chữ rối mắt"), thứ tự: **Bài thầy giao · Sửa sai · Rèn trình bày · Luyện lại kỹ năng · Ôn tập**.
- Tên mục "Bài thầy giao" (không dùng "Bài tập về nhà" để khỏi lẫn với app bài tập về nhà riêng).
- Mỗi mục một **nhiệm vụ tuần** (đặt lại thứ Hai), hiện số quả thưởng; **không ghi "bắt buộc"**, không thêm luật khóa mới (thầy bỏ ý "chưa làm bài trình bày thì chưa được thi thăng hạng").
  - Bài thầy giao: thưởng như cũ (+6 đúng hạn, +3 nếu 3★); tính là xong khi không còn bài nào chưa làm.
  - Sửa sai: sửa 5 câu +3. Rèn trình bày: làm trọn 1 bài tự luận +5. Luyện lại kỹ năng: nâng 2 trạm/màn từ 1–2★ lên 3★ +3. Ôn tập: làm 1 đề +2.
  - Xong cả 5 trong tuần: **rương tuần +5**.
- Bù quả để tổng mỗi tuần gần như cũ (thầy đồng ý): rương nhiệm vụ ngày **bỏ 2 quả** (vẫn có XP); rương tự luận chương **bỏ 2 quả**.

## Đã xong (đã commit)
- [x] Thanh 3 mục; bảng Luyện tập 5 mục + rương tuần — `client/app.js` (`jdock`), `client/luyen-tap.js` (`ltPanel`, `bindLuyen`)
- [x] Bấm mục: Bài thầy giao → danh sách bài chưa làm (`ltGiao`, giáo viên → Giao bài); Sửa sai → `redo`; Rèn trình bày → danh sách tự luận của chương đầu tiên còn bài chưa làm (`bmList`); Luyện lại kỹ năng → danh sách trạm/màn 1–2★ hoặc trạm đã trượt (`ltWeakList`, vào thẳng lượt câu lấy sao); Ôn tập → `onTap`
- [x] Nhiệm vụ tuần `P.ltw`, thưởng `ltEv` gắn vào: gạch câu sai, nâng lên 3★ (`passLevel`), làm trọn bài tự luận, nộp đề ôn (cả đề tự luận dạng chat); lưu lên máy chủ (`myDoc`), gộp hai máy (`mergeP`)
- [x] Bù quả: `CV.nv = 0`, `CV.ruongTL = 0` — `lib/cherry-vang.js`; ghi trong `docs/tien-do/tien-te-golden-cherry.md`
- [x] Sổ tay chương trên dải tên chương — `client/app.js` (`journey`, `soTay`), `client/jbar.css`
- [x] Màn hướng dẫn lần đầu vẽ 3 nút mới — `client/app.js` (`tutFig`)
- [x] Bảng Luyện tập tách ra `public/luyen-tap.js` (tải sẵn 1,5 giây sau khi bản đồ hiện) để app.html không vượt ngân sách dung lượng gốc 1005 KB — `scripts/build-app.mjs`
- [x] Gộp main (#117, phòng thi đấu lớp), 05/12/2026: app.html vượt 1,2 KB nên chuyển thêm `ltAsg`, `ltTL`, `ltWeak`, `ltInfo` sang `luyen-tap.js` (số thông báo trên nút Luyện tập hiện sau khi file tải xong, khoảng 1,5 giây) và xoá mã cũ không còn dùng (`ICO_TN`, `ICO_TL`, `tenMoi`, `MAN_NAME`, `lvlOpen`); app.html nay 1004,3 KB
- [x] Kiểm thử `tests/luyen-tap.test.mjs`
- [x] Trần mềm mỗi ngày (thầy chốt 05/12/2026): quá 12 quả/ngày từ Thi đấu vẫn được 1 quả mỗi trận tốt, thêm tối đa 12; Sửa sai bỏ khỏi trần; Cherry báo khi chạm 12 và 24 — `lib/cherry-vang.js` (`cvNgay`), `client/app.js` (`addCV`), `tests/cherry-vang.test.mjs`. Chạy thử: 6 lần +2, sau đó +1 đến 24 rồi 0, hiện đúng hai lời báo

## Đang làm dở
- Không có.

## Việc tiếp theo
- Thầy thử trên điện thoại sau khi gộp: bấm Luyện tập, từng mục, dải chương (Sổ tay).
- app.html chỉ còn dư khoảng 0,7 KB so với ngân sách gốc 1005 KB: tính năng sau nên tách file riêng như `luyen-tap.js` hoặc gọt mã cũ.
- Ý đã bàn chưa làm: thử thách giữa Luyện tập và Thi đấu (ví dụ thua câu ở chương nào thì gợi ý trạm kỹ năng đó).

## Còn lại
- [x] Chạy kiểm tra (AGENTS.md mục 3) và ghi kết quả vào PR

## File liên quan
- `AGENTS.md`
- `hoc-cung-cherry/client/app.js`
- `hoc-cung-cherry/client/luyen-tap.js`
- `hoc-cung-cherry/client/jbar.css`
- `hoc-cung-cherry/lib/cherry-vang.js`
- `hoc-cung-cherry/scripts/build-app.mjs`
- `hoc-cung-cherry/tests/luyen-tap.test.mjs`
- `docs/tien-do/tien-te-golden-cherry.md`

## Cách kiểm tra
- `npm test`: 355/355 (sau khi gộp main, thêm trần mềm). `npm run build:cf`: qua. `next build`: qua.
- Chạy thử 375×812 bằng `wrangler dev` trên dữ liệu giả:
  - Học sinh lớp bảy: hướng dẫn lần đầu hiện 3 nút; thanh dưới Nhiệm vụ · Luyện tập · Thi đấu; bảng Luyện tập giống bản thử; Rèn trình bày khi khối chưa có bài báo "Khối này chưa có bài Rèn trình bày."; chạm dải "Số hữu tỉ" mở Lý thuyết lớp 7 đúng Chương I; cho xong nhiệm vụ (gọi `ltEv` trong bảng điều khiển) → thông báo "Xong nhiệm vụ Luyện tập!", hiện "Đã nhận", quả tăng; đủ 5/5 → nút "Mở +5", mở rương tuần nhận quả.
  - Giáo viên thaylinh: thanh Luyện tập · Thi đấu · Giao bài · Theo dõi; bảng Luyện tập chỉ có danh sách, không có nhiệm vụ.
- Chưa thử: làm thật đủ các bước (sửa 5 câu, nâng 3★, làm đề) trên app; mới thử phần thưởng bằng cách gọi `ltEv`.

## Lưu ý cho người tiếp quản
- Tiến độ nhiệm vụ tuần lưu ở `P.ltw = {w: thứ Hai của tuần, p: {mục: số}, c: {mục: 1 đã thưởng}, r: 1 rương tuần đã mở}`; máy chủ giữ nguyên trường này (sanitize gộp mọi trường), quả vẫn qua "xô quả".
- `client/luyen-tap.js` chạy bằng `eval` trong `loadLT` (cùng cách `on-tu-luan.js`), nên dùng được biến chung của app (`P`, `JICO`, `CV_LT`…). Hàm trong file được gắn ra `window` bởi `build-app.mjs`.
- Bẫy đã gặp: khi chèn mã bằng `String.replace`, chuỗi thay có `$$` bị đổi thành `$` (lỗi `$(...).forEach`). Dùng hàm thay thế hoặc kiểm lại `$$(`.
- Không ghi gì lên Supabase hay D1 thật.
