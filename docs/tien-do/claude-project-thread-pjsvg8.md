# Tiến độ: Sửa câu Thi đấu hiện mã LaTeX thô, chặn công thức lệch

- Nhánh: `claude/project-thread-pjsvg8` · PR: (xem PR mở từ nhánh này)
- Người đang làm: Claude · Cập nhật lần cuối: 10/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Hàm `congThucLoi` trong `hoc-cung-cherry/lib/latex.js` tìm công thức `$…$` thiếu dấu `$` đóng hoặc ngoặc `{}` không cân. Chạy `npm test` (tests/cong-thuc-lech.test.mjs).

## Mục tiêu
Thầy gửi ảnh câu Kho Thi đấu khối 9, Chương 3 (Căn bậc hai và căn bậc ba), đợt 1, Mức 2 hiện nguyên mã LaTeX:
"Tính giá trị biểu thức $M = \dfrac{\sqrt{15}+\sqrt{5}}{\sqrt{3}+1} + \sqrt{30 - 10\sqrt{5}$". Tìm nguyên nhân, sửa, quét toàn kho, thêm kiểm tra tự động.

## Nguyên nhân
Câu trên D1 thiếu một dấu `}` ở cuối `\sqrt{30 - 10\sqrt{5}}`. MathJax không nhận công thức có ngoặc lệch nên in nguyên mã.
Chữ `M${}=` trong ảnh là do app tự cắt công thức dài trước dấu "=" (`mathBreak` trong client/app.js), không phải lỗi thêm.
Đáp số 5 đúng: (√15+√5)/(√3+1) = √5; √(30−10√5) = √((5−√5)²) = 5−√5; tổng 5.

## Quyết định đã chốt
- Công thức lệch chỉ là CẢNH BÁO trong `parseBank` (không làm ẩn cả bài/đợt khỏi học sinh), nhưng bị CHẶN khi lưu trên app
  (máy chủ `app/api/admin/topic/route.js`: chặn nếu bản mới có nhiều công thức lệch hơn bản cũ) và khi soạn/nạp từ máy
  (`ngan-hang.mjs kiemtra|day`, `kiem-tram.mjs`, `nap-tram.mjs`).

## Đã xong (đã commit)
- [x] `congThucLoi` + cảnh báo trong `parseBank` — `lib/latex.js`
- [x] Máy chủ chặn lưu thêm công thức lệch — `app/api/admin/topic/route.js`
- [x] Ngân hàng câu hỏi: nút "⚠ Câu công thức lỗi (N)" lọc ra các câu lệch; ô sửa câu báo lỗi ngay — `client/gv.js`
- [x] Script soạn/nạp chặn — `scripts/ngan-hang.mjs`, `scripts/kiem-tram.mjs`, `scripts/nap-tram.mjs`
- [x] Test + quét mọi file .tex trong repo (161 file, không còn câu lệch) — `tests/cong-thuc-lech.test.mjs`

## Việc tiếp theo
- Câu lỗi nằm trên D1 thật (Kho Thi đấu khối 9 chương 3 đợt 1 không có trong repo), Claude không vào được D1 từ máy cloud.
  Sau khi gộp, thầy vào Ngân hàng câu hỏi → Khối 9 → bấm "⚠ Câu công thức lỗi" để thấy và sửa mọi câu lệch trên app.

## File liên quan
- `hoc-cung-cherry/lib/latex.js`
- `hoc-cung-cherry/app/api/admin/topic/route.js`
- `hoc-cung-cherry/client/gv.js`
- `hoc-cung-cherry/tests/cong-thuc-lech.test.mjs`

## Cách kiểm tra
`cd hoc-cung-cherry && node scripts/build-app.mjs && npm test` → 419 test qua.
