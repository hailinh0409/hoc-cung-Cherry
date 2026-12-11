# Tiến độ: Phương án trong tầm một tay

- Nhánh: `claude/project-thread-n8bea2` · PR: (đang mở)
- Người đang làm: Claude · Cập nhật lần cuối: 11/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Màn câu hỏi (renderQ trong `hoc-cung-cherry/client/app.js`, chung Trạm/Ôn tập/Thi đấu). CSS bố cục ở `client/tram.css` (cuối file, mục "Một tay").

## Mục tiêu
Thầy (11/12): "Hãy tính toán để có thể bấm chọn đáp án bằng 1 tay ... nhiều câu hỏi đang quá cao nên phải dùng cả 2 tay ... Có nhiều câu hỏi mà phương án lại quá thấp (đáy màn hình)".
Hướng làm: đề ở trên, phương án neo về nửa dưới màn (vùng ngón cái), chừa lề đáy an toàn; câu dài thì cuộn.

## Quyết định đã chốt với thầy
- Giữ chữ câu 20px, qFit (tối thiểu 30% chiều cao, tối đa 3×), bóng chat Cherry cố định trên, kiểu Thẻ kem.

## Đã xong (đã commit)
- [x] renderQ (`client/app.js`): thẻ câu thêm lớp `qtay`, chèn `<i class="qday">` giữa đề và phương án. (Đừng dùng tên lớp `.mt`: app2.css đã có `.mt` là nhãn tròn.)
- [x] CSS cuối `client/tram.css` (chỉ màn ≤640px): #stage flex cột, thẻ câu giãn hết chiều cao, `.qday` giãn → phương án/ô nối/Đ-S/ô điền/dòng sắp xếp neo đáy. Lề đáy `--tay = clamp(16px, 9vh, 80px)` khi không có nút dưới (trạm chấm ngay); có nút Kiểm tra/bàn phím/khay thẻ thì nhấc chúng lên `0.6 × --tay`. Bỏ 2 khoảng giãn 1:2 cũ của trạm trên điện thoại.
- [x] qFit trừ phần giãn của `.qday` (giữ tối thiểu 12px) khi tính chỗ cho hình, nên hình vẫn co giãn như cũ.
- [x] Ngân sách app.html: bỏ CSS chết `.tbub` (tram.css) và `.bmrow…` (lesson.css, không còn mã nào dùng) để bù phần thêm; app.html 1029344 byte (< 1006 KB).
- [x] Ảnh trước/sau: project files `mot-tay/`.

## Đang làm dở
- Không có.

## Việc tiếp theo
Thầy thử trên điện thoại thật; nếu thấy phương án vẫn thấp/cao thì chỉnh một số `--tay` trong client/tram.css.

## Còn lại
- [x] Chụp ảnh trước/sau (iPhone SE 375×667, iPhone 11 414×896, Android 360×740)
- [x] npm test: 432 đạt, 0 lỗi

## File liên quan
- `AGENTS.md`
- `hoc-cung-cherry/client/app.js` (renderQ, qFit)
- `hoc-cung-cherry/client/tram.css`

## Cách kiểm tra
`npm test`; chạy app cục bộ theo docs, mở trạm/Ôn tập/Thi đấu ở cỡ điện thoại.

## Lưu ý cho người tiếp quản
Không ghi gì lên D1 thật.
