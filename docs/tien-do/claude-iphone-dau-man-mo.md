# Tiến độ: Đầu màn trên iPhone bị mờ

- Nhánh: `claude/iphone-dau-man-mo` · PR: (xem PR của nhánh)
- Người đang làm: Claude · Cập nhật lần cuối: 11/12/2026
- Trạng thái: xong, chờ thầy kiểm tra trên iPhone

## Bắt đầu từ đâu
Hàm `nenTren()` ở cuối `hoc-cung-cherry/client/trang-chu.js` (ghép vào `public/moi.js`). Trước đó (PR #210) hàm nằm trong `client/app.js`; đã chuyển sang đây vì `app.html` chạm trần 1006 KB.

## Mục tiêu
Thầy gửi ảnh iPhone (11/12): đầu màn câu hỏi có dải mờ, chữ tiêu đề trạm bị nhoè.

## Nguyên nhân
- iPhone tô vùng giờ/pin theo nền trang (`html, body` nền tối) → PR #210 đã cho `html`, `body`, `theme-color` lấy màu đầu màn.
- Từ iOS 26 (Liquid Glass), app thêm vào màn hình chính bị phủ lớp mờ dần khoảng 105pt đầu màn ("scroll edge effect"); `theme-color` không tắt được. WebKit chỉ thay lớp mờ bằng màu liền khi ở mép trên có phần tử `position:fixed` rộng hết màn, cao trên 10px, nền đặc. Tài liệu: https://github.com/rexdotsh/ios-pwa-top-blur

## Đã xong
- [x] Dải `#dauMan` (fixed, cao 12px, không bắt chạm, z-index cao nhất) cùng màu đầu màn đang mở; ở Trang chủ dùng cả nền gradient của `.app` để liền mạch.

## Việc tiếp theo
Thầy kiểm tra trên iPhone (đóng hẳn app rồi mở lại). Nếu vẫn mờ: kiểm tra trang có `apple-mobile-web-app-status-bar-style` không (hiện không có, đúng), thử tăng chiều cao dải.

## File liên quan
- `hoc-cung-cherry/client/trang-chu.js`
- `hoc-cung-cherry/client/app.js`
