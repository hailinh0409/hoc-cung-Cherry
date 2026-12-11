# Tiến độ: Trang trí giao diện kiểu C "Thẻ kem dịu mắt"

- Nhánh: `claude/trang-tri-the-kem` · PR: #210
- Người đang làm: Claude · Cập nhật lần cuối: 11/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Chỉ sửa CSS (không đổi hành vi). Mở `hoc-cung-cherry/client/trang-chu.css` (Trang chủ, thanh dưới), `client/tram.css` (màn câu hỏi trạm `#play.sang`), `client/app2.css` (Thi đấu `#rankedBody`). Ảnh mẫu phương án: thư mục project `trang-tri/` (p-C.png, mau.html).

## Mục tiêu
Thầy hỏi trang trí app đẹp hơn, tối giản. Có 4 phương án ảnh thử (A Phẳng tĩnh, B Kính phát sáng, C Thẻ kem, D Vở ô li) + 3 phương án của Codex. Thầy chốt tiêu chí: "dễ đọc và đọc lâu không mỏi mắt là ưu tiên hàng đầu", chọn **C. Thẻ kem (dịu mắt)**.

## Quyết định đã chốt với thầy
- Kiểu C: thẻ màu kem ngà (không trắng tinh) trên nền xanh tối hiện tại, chữ xanh than đậm `#12313a`, dòng thưa; không hoạ tiết sau nội dung câu hỏi.
- Giữ: Baloo 2 cho giao diện, LM Sans chỉ cho nội dung câu; câu hỏi 20px; tên bài 18px, tên chủ đề 20px; Đại số xanh dương, Hình học xanh lá.

## Đã xong (đã commit)
- [x] Trang chủ: tab đang chọn, thẻ bài, hàng Ôn tập màu kem ngà `#fffaf2`, chữ `#12313a`; số bài chưa tới màu be; sao vàng đậm `#b07d00` cho đọc rõ trên nền kem; bỏ mờ (opacity) ở bài khoá — `client/trang-chu.css` (khối cuối file)
- [x] Thi đấu: thẻ bậc nền kem, viền màu bậc, tên bậc pha màu bậc đậm với xanh than (`color-mix`) — `client/app2.css` (cuối file)
- [x] Đầu màn bị dải tối mờ trên iPhone (thầy hỏi 11/12, ảnh màn câu trạm): iPhone tô vùng thanh trạng thái theo nền trang (`html,body` nền tối `--bg2`) và theme-color, rồi làm mờ dần xuống nội dung. Sửa: `nenTren()` trong `client/app.js` (cạnh `show`) lấy màu nền phần tử ở mép trên màn, gán cho `html`, `body` và `<meta name=theme-color>`; MutationObserver gọi lại khi đổi màn.
- [x] Màn câu hỏi: đã là nền kem `#fffaf2`/`#fbf6ec`, chữ xanh than, viền kem ấm nên giữ nguyên (đúng kiểu C).

## Việc tiếp theo
Thầy xem trên điện thoại. Chưa đổi: thanh dưới (nút tròn màu), màn chọn khối, Nhiệm vụ; nền chưa có hoạ tiết ký hiệu Toán mờ như ảnh mẫu (bỏ để đỡ nhiễu mắt). Làm nếu thầy muốn.

## File liên quan
- `AGENTS.md`
- `hoc-cung-cherry/client/trang-chu.css`
- `hoc-cung-cherry/client/tram.css`
- `hoc-cung-cherry/client/app2.css`

## Cách kiểm tra
`node scripts/build-app.mjs && npm test`; chạy thử cục bộ (AGENTS.md mục 3), tài khoản "Học sinh lớp bảy"/1234.
