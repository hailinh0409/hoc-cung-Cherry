# Tiến độ: Trang trí giao diện kiểu C "Thẻ kem dịu mắt"

- Nhánh: `claude/trang-tri-the-kem` · PR: (điền sau)
- Người đang làm: Claude · Cập nhật lần cuối: 11/12/2026
- Trạng thái: đang làm

## Bắt đầu từ đâu
Chỉ sửa CSS (không đổi hành vi). Mở `hoc-cung-cherry/client/trang-chu.css` (Trang chủ, thanh dưới), `client/tram.css` (màn câu hỏi trạm `#play.sang`), `client/app2.css` (Thi đấu `#rankedBody`). Ảnh mẫu phương án: thư mục project `trang-tri/` (p-C.png, mau.html).

## Mục tiêu
Thầy hỏi trang trí app đẹp hơn, tối giản. Có 4 phương án ảnh thử (A Phẳng tĩnh, B Kính phát sáng, C Thẻ kem, D Vở ô li) + 3 phương án của Codex. Thầy chốt tiêu chí: "dễ đọc và đọc lâu không mỏi mắt là ưu tiên hàng đầu", chọn **C. Thẻ kem (dịu mắt)**.

## Quyết định đã chốt với thầy
- Kiểu C: thẻ màu kem ngà (không trắng tinh) trên nền xanh tối hiện tại, chữ xanh than đậm `#12313a`, dòng thưa; không hoạ tiết sau nội dung câu hỏi.
- Giữ: Baloo 2 cho giao diện, LM Sans chỉ cho nội dung câu; câu hỏi 20px; tên bài 18px, tên chủ đề 20px; Đại số xanh dương, Hình học xanh lá.

## Đã xong (đã commit)
- [ ] (chưa)

## Việc tiếp theo
Áp CSS cho 3 màn, chạy thử 390×844, chụp ảnh gửi thầy.

## File liên quan
- `AGENTS.md`
- `hoc-cung-cherry/client/trang-chu.css`
- `hoc-cung-cherry/client/tram.css`
- `hoc-cung-cherry/client/app2.css`

## Cách kiểm tra
`node scripts/build-app.mjs && npm test`; chạy thử cục bộ (AGENTS.md mục 3), tài khoản "Học sinh lớp bảy"/1234.
