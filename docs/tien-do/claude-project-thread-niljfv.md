# Tiến độ: Ôn tập dạng cuộn, nộp bài mới công bố điểm

- Nhánh: `claude/project-thread-niljfv` · PR: xem GitHub
- Người đang làm: Claude · Cập nhật lần cuối: 27/12/2026
- Trạng thái: đang làm

## Bắt đầu từ đâu
Mã chính: `hoc-cung-cherry/client/de-cuon.js` (và `.css`), gói trong `public/moi.js`. `startDe` (client/app.js) gọi `cuonMo`; `cuonVe` vẽ cả đề, `cuonNop` chấm, `cuonXem` là trang xem lại.

## Mục tiêu
Thầy (27/12/2026): "Phần ôn tập trong app cherry có nên làm dạng cuộn không nhỉ? Sau khi học sinh làm xong thì bấm nộp bài. Sau đó mới công bố điểm". Thầy chọn "Làm và mở luôn": mọi đề ôn tập chuyển sang dạng cuộn cho học sinh ngay khi xong.

## Quyết định đã chốt với thầy
- Đề ôn tập trắc nghiệm (Toán và Tiếng Anh) làm dạng cuộn, nộp bài mới biết điểm, mở luôn cho học sinh.
- Trạm luyện vẫn chấm ngay từng câu. Thi đấu, Thử thách, đề tự luận không đổi.

## Claude tự chọn (thầy đổi được)
- Bài làm dở lưu trên máy đang làm, không chuyển sang máy khác.
- Bỏ trống quá nửa đề vẫn nộp được, nhưng không tính nhiệm vụ, chuỗi ngày, quả thưởng làm đề. Chưa làm câu nào thì không nộp được.
- Quả của các câu đúng cộng một lượt lúc nộp (mức và combo như cũ).
- "Làm lại câu sai" ngay sau khi nộp chỉ gồm câu đổi được số hoặc có câu khác thay (luật 28/11/2026); câu còn lại mở vào ngày mai.
- Câu nghe Tiếng Anh không tự đọc, em bấm loa mới phát. "Không nghe được lúc này" thì hiện chữ thay tiếng.

## Đã xong
- [x] Màn cuộn đủ các dạng câu, thanh "Đã làm x/n câu", tự lưu, nộp bài, xem lại, làm lại câu sai
- [x] Giáo viên xem số câu bỏ trống trong lịch sử làm đề (`client/gv.js` deHistBox)

## Việc tiếp theo
- Chạy thử cỡ điện thoại, `npm test`, `npm run build:cf`.

## File liên quan
- `AGENTS.md`
- `hoc-cung-cherry/client/de-cuon.js`, `client/de-cuon.css`
- `hoc-cung-cherry/client/app.js` (onTap, startDe, finish, nút quit), `client/q2.js`, `client/qua.js`, `client/anh.js`
- `hoc-cung-cherry/scripts/gv-nguon.mjs`, `scripts/nen-sang.mjs`

## Cách kiểm tra
Chạy cục bộ (AGENTS.md mục 3), đăng nhập "Trần Thị Bình" / 1234 (khối 8), Luyện tập › Ôn tập › TN1.

## Lưu ý cho người tiếp quản
- Câu điền số và kéo thẻ dùng chung `#dock`; mỗi lúc chỉ một thẻ mang id `qc`/`q2a` (cuonMoO), thẻ khác vẽ tĩnh (cuonTinh).
- Không ghi gì lên D1 thật.
