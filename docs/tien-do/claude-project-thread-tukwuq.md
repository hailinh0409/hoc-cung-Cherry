# Tiến độ: Trạm kĩ năng (trạm luyện) Toán 9, bắt đầu từ Bài 1

- Nhánh: `claude/project-thread-tukwuq` · PR: #165
- Người đang làm: Claude · Cập nhật lần cuối: 10/12/2026
- Trạng thái: Bài 1, Bài 2 xong, chờ thầy duyệt Bài 2

## Bắt đầu từ đâu
Soạn bản trạm luyện (chỉ câu hỏi LaTeX) cho Toán 9, file `hoc-cung-cherry/ngan-hang/tram-luyen/lop9/k9-b<n>.tex`.
Mẫu: `ngan-hang/tram-luyen/lop7/k7-b13.tex`; cú pháp: `docs/ban-do-tram/tram-luyen.md`. Kiểm: `cd hoc-cung-cherry && node --test tests/tram-luyen.test.mjs`.

## Mục tiêu
Thầy (10/12/2026): "Chúng ta triển khai trạm kĩ năng cho lớp 9. Soạn từ bài 1. Ưu tiên các câu hỏi có tham số để học sinh học lại vẫn ra câu hỏi mới."

## Quyết định đã chốt với thầy
- Dán bản mới là thay luôn bài học sinh đang học, không qua bản thử (10/12, thầy nói rõ: "dán là thay luôn bài học sinh đang học").
- Bấm Học vào trạm luyện là làm câu 1 ngay, không có nút Bắt đầu (10/12).
- Trạm chỉ gồm câu hỏi, 10–15 câu/trạm, dễ → khó, có câu hình vẽ, không lý thuyết, không nhắc SGK.
- Ưu tiên câu có tham số (`%@ ... ngaunhien`).
- Làm xong Bài 1 thì gửi thầy duyệt rồi mới làm tiếp.
- Cùng số trạm, cùng thứ tự với bản đang giao `ngan-hang/tram/lop9/k9-b<n>.tex` để giữ tiến độ học sinh.

## Đã xong (đã commit)
- [x] Bài 1 `ngan-hang/tram-luyen/lop9/k9-b1.tex`: 4 trạm (13, 12, 12, 14 câu), 30/51 câu có tham số, 5 hình mặt phẳng tọa độ (1 hình theo tham số, 5 bản). Đủ dạng mới expl, exld, exloi, exdien, exfbs, exsx.
- [x] Thầy chốt 10/12: nút "Dán bản mới (thay bài đang học)" thay thẳng nội dung bài đang giao (client/gv.js `pasteThu` gọi `saveText`, bản cũ ở ban_truoc, hoàn tác được). Chạy thử cục bộ: dán k9-b1 vào soan-k9-b1 → bài đang giao thành 4 trạm luyện. Sửa docs/ban-do-tram/tram-luyen.md mục 3.
- [x] Thầy chốt 10/12: trạm luyện bấm Học là vào câu 1 luôn, bỏ màn giới thiệu có nút Bắt đầu (client/app.js `startLevel`; vẫn chờ tải trước, hiện "Đang chuẩn bị…"). Đã chạy thử cục bộ (wrangler dev, tài khoản giáo viên): vào thẳng câu 1.
- [x] 10/12: thầy dán Bài 1 trước khi bản mới lên app nên tạo bản thử rồi "Duyệt cho học sinh" → hai bài đang giao trùng mã k9-b1 (hai hàng trên Trang chủ). Sửa: bản thử đã giao mà trùng bài cũ hiện nhãn "Bản trùng" và nút "Gộp vào bài cũ (bỏ bản trùng)" (máy chủ: action `thay` nhận cả bản published có nguon "Bản thử…"); bản nháp trùng bài đang giao thì ẩn nút "Duyệt cho học sinh", chỉ còn "Cho học sinh dùng bản này". Chạy thử cục bộ: gộp xong chỉ còn soan-k9-b1, 4 trạm luyện.
- [x] `tests/tram-luyen.test.mjs`: kiểm mọi thư mục `ngan-hang/tram-luyen/lop*/` (trước chỉ lop7).

- [x] Bài 2 `ngan-hang/tram-luyen/lop9/k9-b2.tex` (10/12 tối, theo khung chia lại #184): 3 trạm (12, 12, 12 câu) + rương 7 câu; 31/43 câu có tham số; 3 hình mặt phẳng tọa độ.

## Đang làm dở
- Không có. Chờ thầy duyệt Bài 1.

## Việc tiếp theo
Thầy dán bản thử Bài 1 (Mục tiêu → Cài đặt & sửa câu hỏi → Dán bản thử), duyệt; sau đó soạn Bài 2.

## Còn lại
- [ ] Bài 2 trở đi (chờ thầy duyệt Bài 1)

## File liên quan
- `AGENTS.md`
- `docs/ban-do-tram/tram-luyen.md`
- `docs/ban-do-tram/khung-tram/k9.md`
- `hoc-cung-cherry/ngan-hang/tram/lop9/k9-b1.tex` (bản đang giao)
- `hoc-cung-cherry/ngan-hang/tram-luyen/lop9/k9-b1.tex`

## Cách kiểm tra
`cd hoc-cung-cherry && node --test tests/tram-luyen.test.mjs` (6/6 đạt). `node scripts/kiem-tram.mjs ngan-hang/tram-luyen/lop9` báo lỗi "chưa có câu \vuasuc" và cảnh báo "Thử ngay", "hình minh họa": các mục này dành cho trạm kiểu chat cũ, bản lớp 7 cũng báo y hệt, bỏ qua. Dấu ":" chỉ còn ở `\kinang{k9-b1:1}` (mã, không hiện ra).
Hình đã dịch thử bằng xelatex với phần đầu của `scripts/dich_hinh.py`: 5 hình đều dịch được.

## Lưu ý cho người tiếp quản
Không ghi gì lên D1 thật.
- Câu điền số: tránh hệ số $\pm 1$ trong tham số (in ra "1x"); tham số dấu dùng `{{+b}}`, thay số âm dùng `{{~x0}}`.
- Tránh dấu ":" sát công thức (thầy quy định): viết "thì", "được", "nên".
- exsx kiểm nghiệm hệ: thứ tự (1) rồi (2).
