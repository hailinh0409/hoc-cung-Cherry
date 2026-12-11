# Tiến độ: Bịt kẽ hở học thuộc đáp án trong Thi đấu

- Nhánh: `claude/project-thread-efq8p7` · PR: (điền sau khi mở)
- Người đang làm: Claude · Cập nhật lần cuối: 11/12/2026
- Trạng thái: xong, chờ kiểm tra

## Bắt đầu từ đâu
Mã đã xong, `npm test` qua hết (426/426). Đọc `hoc-cung-cherry/lib/tham-so-yeu.js`, rồi `lib/rut-de.js` (`mucLuc`, `nap`, `mlCu`), `lib/thi-dau.js` (`daThay`, `taoTran`), `lib/validate.js` (khối sang mùa, `rcu`). Kiểm thử: `tests/tham-so-yeu.test.mjs`.

## Mục tiêu
Nghiên cứu 09/12 tìm ra các kẽ hở sau PR #152: (1) câu có tham số mà đáp án không đổi theo số, (2) câu có tham số ít bộ số, (3) sang mùa mới xoá dấu đã gặp nên câu cố định đã xem đáp án lại tính điểm, (4) đáp án lan giữa bạn bè / có sẵn trên máy em.

## Quyết định đã chốt với thầy
- 11/12: thầy bảo "Làm nốt" (làm PR bịt kẽ hở), cho Claude tự gộp khi kiểm tra đạt.
- Câu tham số yếu xử lý như câu cố định; sang mùa giữ dấu câu đã gặp ở `rcu` (docs/thi-dau/luat.md mục 1).

## Đã xong
- [x] `lib/tham-so-yeu.js`: `thamSoYeu(q)` dựng thử 24 lần; yếu khi đáp án không đổi hoặc ≤ 6 đề khác nhau. Trên các file Kho nháp docs/thi-dau: 110/338 câu tham số bị đánh dấu yếu (10 câu có đúng 7 bộ số cũng bị tính yếu do dựng thử 24 lần).
- [x] `lib/rut-de.js`: mục lục ghi 0/2/3; câu yếu nạp như câu cố định; mục lục cũ (có số 1) thì đọc lại bài và ghi đè.
- [x] `lib/thi-dau.js`: câu yếu đã gặp / đã luyện → cờ `cu` (chỉ XP); `daThay(P)` = `P.rcu` ∪ `P.rev` dùng cho rút đề và cờ `cu`.
- [x] `lib/validate.js`: sang mùa chuyển mã `rseen` sang `rcu` (máy chủ giữ, máy em không sửa được), giữ `RCU_GIU` = 3000 mã.
- [x] `docs/thi-dau/luat.md` mục 1.

## Chưa làm (cố ý)
- Kẽ hở 4 không sửa bằng mã: chặn hẳn cần máy chủ dựng đề và gửi đề không kèm đáp án (việc lớn). Cách giảm: đăng Kho Thi đấu có tham số thật (k6 c1,c2,c4,c5, k7, k8, k9 c1,c5 còn nháp).
- Máy em (`client/app.js` `rankRank`, "Còn n câu mới") chưa biết câu yếu nên đếm dư; đề thật vẫn do máy chủ rút. Không sửa vì `public/app.html` sát trần dung lượng.
- Chưa xáo thứ tự ý Đúng/Sai (câu Đ/S luôn cùng mẫu đã bị tính là câu yếu).

## Cách kiểm tra
`cd hoc-cung-cherry && npm ci && node scripts/build-app.mjs && npm test`.

## Lưu ý cho người tiếp quản
- Không đổi cấu trúc bảng. Lần đầu sau khi triển khai, máy chủ đọc lại toàn văn mọi bài có câu tham số (mục lục cũ) rồi ghi mục lục mới vào `ltt_kho`.
