# Tiến độ: Chia lại trạm kĩ năng (gộp trạm + rương trộn, cả khung)

- Nhánh: `claude/project-thread-4pmo2u` · PR: #184
- Người đang làm: Claude · Cập nhật lần cuối: 10/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Luật chia trạm mới ở `docs/ban-do-tram/khung-tram/README.md` (mục "Luật chia trạm"). Ba bài mẫu đã chia lại:
`hoc-cung-cherry/ngan-hang/tram-luyen/lop7/k7-b13.tex`, `k7-b14.tex`, `lop9/k9-b1.tex`. Kiểm: `cd hoc-cung-cherry && node scripts/kiem-tram.mjs <file>` và `npm test`.

## Mục tiêu
Thầy hỏi (10/12): "Việc soạn bài phải làm tự động, tôi không thể nào soạn tay toàn bộ được, tôi chỉ duyệt nội dung thôi! Bạn thử xem cách chia trạm bây giờ có khoa học hay không?"
Claude đánh giá: khung 558 trạm (29/11) lập cho trạm có chat nên nhiều trạm chỉ "nhận ra/gọi tên"; câu khó lấn kĩ năng trạm sau; rương chỉ trang trí.
Thầy chọn: **gộp trạm + rương trộn, áp cho cả khung**.

## Quyết định đã chốt với thầy
- Thầy KHÔNG soạn tay; Claude soạn tự động, thầy chỉ duyệt (10/12).
- Chia lại trạm theo 4 luật (10/12): (1) mỗi trạm là MỘT việc làm được, câu nhận biết là câu \muc{1} của trạm dùng nó, không tách trạm "nhận ra/gọi tên"; (2) câu \muc{3} chỉ dùng kĩ năng trạm này và trạm trước; (3) mỗi bài kết thúc bằng rương trộn `\ruong` 6–8 câu (trộn các trạm + vận dụng), mỗi chương có Ôn chủ đề trộn; (4) mỗi bài 2–4 trạm kĩ năng, mỗi trạm 10–13 câu.

## Đã xong (đã commit)
- [x] Cú pháp `\ruong` (lib/latex.js parseTram + parseBank), tóm tắt `ru` (lib/tom-tat.js), ô rương trên bản đồ (client/tram.js isRuong) và Trang chủ lưới (client/trang-chu.js); test ở tests/tram-luyen.test.mjs.
- [x] scripts/kiem-tram.mjs hiểu trạm luyện: bỏ luật phần chat (\vuasuc, Thử ngay…), so khung không tính rương, không báo ":" trong \kinang/\kn.
- [x] k7-b13: 6 → 4 trạm + rương; k7-b14: 5 → 3 trạm + rương; k9-b1: giữ 4 trạm + rương (câu lập phương trình/hệ từ bài toán thực tế và câu tìm tham số khó chuyển vào rương).

- [x] Khung lớp 6–9 lập lại theo 4 luật: 558 → 440 trạm (lớp 6: 123, 7: 106, 8: 118, 9: 93), mỗi bài 2–4 trạm; client/khung-tram.js sinh lại; README khung có mục "Luật chia trạm".
- [x] Tài liệu: tram-luyen.md (cú pháp \ruong), ke-hoach-san-xuat.md (quy trình tự động, thầy chỉ duyệt).

## Đang làm dở
- Không có.

## Việc tiếp theo
- Thầy duyệt khung mới (bảng tên trạm) một lần.
- Workflow GitHub tự nạp `ngan-hang/tram-luyen` lên D1 (scripts/nap-tram.mjs, Actions đã có khoá CF_*) để thầy khỏi dán bài.
- Bổ sung tham số cho các trạm k7-b13/b14 còn < một nửa câu có tham số (kiem-tram cảnh báo).

## Còn lại
- [ ] Chạy thử giao diện ô rương trên máy (D1 cục bộ) — chưa làm, đổi giao diện nhỏ (ô trạm cuối vẽ hình rương).

## File liên quan
- `AGENTS.md`
- `docs/ban-do-tram/khung-tram/README.md`, `k6.md`…`k9.md`
- `docs/ban-do-tram/tram-luyen.md`
- `hoc-cung-cherry/lib/latex.js`, `lib/tom-tat.js`, `client/tram.js`, `client/trang-chu.js`, `scripts/kiem-tram.mjs`
- `hoc-cung-cherry/ngan-hang/tram-luyen/lop7/k7-b13.tex`, `k7-b14.tex`, `lop9/k9-b1.tex`

## Cách kiểm tra
`cd hoc-cung-cherry && npm test && node scripts/kiem-tram.mjs ngan-hang/tram-luyen/lop7/k7-b13.tex`

## Lưu ý cho người tiếp quản
- Các bài trạm CHAT cũ ở `ngan-hang/tram/` vẫn theo khung cũ (số trạm khác khung mới): kiem-tram sẽ cảnh báo lệch khung, không sao vì hướng chat đã bỏ.
- scripts/kiem-tram.mjs đọc khung bằng lastIndexOf('};') vì mô tả trạm gộp có chuỗi "{ };".
- Số trạm của k7-b13/k7-b14 đổi (6→5, 5→4 tính cả rương): tiến độ học sinh lưu theo số thứ tự trạm (P.best[mã|i]), nên khi dán bản mới thay bài đang học thì sao cũ lệch trạm. Hai bài này mới ở bản thử/giáo viên nên chấp nhận được.
- Rương trộn là trạm cuối có `\ruong`; rương thưởng cuối bài (P.tch) vẫn như cũ, mở khi qua hết các trạm kể cả rương trộn.
