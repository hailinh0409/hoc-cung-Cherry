# Tiến độ: Phương án trong tầm một tay

- Nhánh: `claude/project-thread-n8bea2` · PR: (đang mở)
- Người đang làm: Claude · Cập nhật lần cuối: 11/12/2026
- Trạng thái: đang làm

## Bắt đầu từ đâu
Màn câu hỏi (renderQ trong `hoc-cung-cherry/client/app.js`, chung Trạm/Ôn tập/Thi đấu). CSS bố cục ở `client/tram.css` (cuối file, mục "Một tay").

## Mục tiêu
Thầy (11/12): "Hãy tính toán để có thể bấm chọn đáp án bằng 1 tay ... nhiều câu hỏi đang quá cao nên phải dùng cả 2 tay ... Có nhiều câu hỏi mà phương án lại quá thấp (đáy màn hình)".
Hướng làm: đề ở trên, phương án neo về nửa dưới màn (vùng ngón cái), chừa lề đáy an toàn; câu dài thì cuộn.

## Quyết định đã chốt với thầy
- Giữ chữ câu 20px, qFit (tối thiểu 30% chiều cao, tối đa 3×), bóng chat Cherry cố định trên, kiểu Thẻ kem.

## Đã xong (đã commit)
- [ ] (chưa)

## Đang làm dở
- Bố cục CSS + khoảng đệm `.qday` trong renderQ, sửa qFit trừ khoảng đệm.

## Việc tiếp theo
Không có.

## Còn lại
- [ ] Chụp ảnh trước/sau (iPhone SE 375×667, iPhone 11 414×896, Android 360×740)
- [ ] Chạy kiểm tra (AGENTS.md mục 3) và ghi kết quả vào PR

## File liên quan
- `AGENTS.md`
- `hoc-cung-cherry/client/app.js` (renderQ, qFit)
- `hoc-cung-cherry/client/tram.css`

## Cách kiểm tra
`npm test`; chạy app cục bộ theo docs, mở trạm/Ôn tập/Thi đấu ở cỡ điện thoại.

## Lưu ý cho người tiếp quản
Không ghi gì lên D1 thật.
