# Tiến độ: Công thức vẽ sẵn, không hiện mã LaTeX thô khi mở câu

- Nhánh: `claude/project-thread-7hzik1` · PR: xem trên GitHub
- Người đang làm: Claude · Cập nhật lần cuối: 12/12/2026
- Trạng thái: xong, chờ CI rồi gộp

## Bắt đầu từ đâu
Lỗi đã sửa. Đọc `ttBanHien`, `ttLamAm` trong `hoc-cung-cherry/client/tai-truoc.js` và `ctCho` trong `client/app.js`.

## Mục tiêu
Thầy (12/12): "Khi bấm vào câu hỏi thì ban đầu vẫn hiện mã latex thô, sau khoảng 0,5 giây mới hiện công thức… khi nạp đề thì vẽ luôn công thức, học sinh vào học thì mọi thứ đã được chuẩn bị sẵn."

## Nguyên nhân
App đã có bước vẽ trước (taiTruoc lúc "Đang chuẩn bị…": xin máy chủ vẽ cả lô công thức của màn). Nhưng lúc hiện câu, app cắt/đổi công thức (`brOut`/`mathBreak`: công thức dài có dấu = bị cắt thành nhiều mảnh để xuống dòng đẹp; `noiCT`: công thức lớn sau "biểu thức:" thành công thức riêng dòng). Các mảnh này khác công thức đã vẽ trước, nên mỗi câu như vậy lại xin máy chủ (~0,3–0,5 s), trong lúc đó hiện mã thô.

## Đã xong
- [x] Vẽ trước theo đúng các bước hiện: `gomNguon` trả thêm `chu` (cả đoạn chữ có công thức); `ttLamAm` vẽ ngầm cả `tex(s)` và `tex(noiCT(s))`.
- [x] Chốt chặn: `renderQ` ẩn câu (lớp `.ctcho`, client/tram.css) tới khi công thức vẽ xong; đã có sẵn thì không chậm khung nào; quá 2,5 s mới hiện chữ thô.
- [x] Kiểm thử `tests/tai-truoc.test.mjs`.

## Đo (máy cục bộ, CPU chậm 4 lần, mạng trễ 300 ms, trạm Toán 7 Bài 13, 12 câu)
- Trước: 8 lần xin máy chủ lúc hiện câu; 7/12 câu hiện mã thô khoảng 21 khung hình (~0,35 s).
- Sau: 0 lần xin máy chủ; 0 khung hình có mã thô.

## Việc tiếp theo
Không có. (Phiếu lời giải dùng cùng `tex`, đã được vẽ trước nhờ `chu`.)

## File liên quan
- `hoc-cung-cherry/client/tai-truoc.js`
- `hoc-cung-cherry/client/app.js` (ctCho, renderQ)
- `hoc-cung-cherry/client/tram.css`
