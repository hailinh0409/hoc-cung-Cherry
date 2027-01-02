# Tiến độ: Đề thi Chuyên Toán hiện cả đề, lời giải ẩn

- Nhánh: `claude/project-thread-bdw3fv` · PR: #353
- Người đang làm: Claude · Cập nhật lần cuối: 02/01/2027
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Trang đề: `ctDeGiay` trong `hoc-cung-cherry/client/chuyen-toan.js`, gọi từ `tlDe` (`client/app.js`). Dán file .tex của thầy: `danDeTex` trong `client/gv-dan-de.js`.

## Mục tiêu
Nguyên văn thầy (02/01/2027): "Tôi chuẩn bị up đề ôn thi học sinh giỏi lên mục chuyên Toán. 1. Tôi muốn học sinh bấm vào sẽ hiển thị toàn bộ đề thi. 2. Tại mỗi câu hỏi có phần lời giải chi tiết được ẩn, các em chỉ cần bấm vào là hiện lời giải chi tiết. Bỏ qua dạng chat cho đơn giản. 3. Phần này dành cho học sinh tự học nên không cần cầu kì."

## Quyết định đã chốt với thầy
- Đề thi Chuyên Toán: không chat, hiện trọn đề, lời giải từng câu ẩn.
- Claude hiểu yêu cầu chỉ cho tab Đề thi; đề nhỏ tab Chuyên đề có kịch bản `huongdan` vẫn chat từng ý (bỏ thì sửa một điều kiện trong `tlDe`).

## Đã xong (đã commit)
- [x] Trang đề + nút Xem lời giải (lấy `\loigiai`; thiếu thì ghép `\buocgiai` của kịch bản cũ), nút Em đã làm xong. Hàng trong danh sách ghi số câu, xong có ✓.
- [x] "+ Thêm đề" có ô dán file .tex; "Sửa toàn bộ LaTeX" cũng tự đổi `\begin{ex}[2,0 điểm]…\loigiai{…}\end{ex}` sang `extl`, kèm lệnh viết tắt của CLB (`\hoac`, `\heva`, `\vg`…).
- [x] Hình TikZ nhiều dòng trong đề tự luận không còn bị tách dòng (`tlStem`).

## Việc tiếp theo
Thầy nạp đề HSG thật; xem có lệnh LaTeX nào chưa vẽ được thì thêm vào `DAN_TAT`.

## Còn lại
- [x] Chạy kiểm tra

## File liên quan
- `hoc-cung-cherry/client/chuyen-toan.js`, `client/chuyen-toan.css`, `client/gv-dan-de.js`, `client/gv.js`, `client/app.js`
- `hoc-cung-cherry/tests/chuyen-toan-de-giay.test.mjs`

## Cách kiểm tra
`npm test`; chạy app cục bộ, học sinh mẫu "Học sinh chuyên": Toán → ‹ → Chuyên Toán → Đề thi.

## Lưu ý cho người tiếp quản
- Làm xong đề không thưởng quả (em tự báo làm xong); trước đây chat từng ý có thưởng. Tiến độ chat cũ `P.otl` vẫn giữ nguyên.
- Không ghi gì lên D1 thật.
