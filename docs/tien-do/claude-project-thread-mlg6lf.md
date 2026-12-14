# Tiến độ: Nền sáng toàn app, chế độ tối tự động

- Nhánh: `claude/project-thread-mlg6lf` · PR: #316
- Người đang làm: Claude · Cập nhật lần cuối: 14/12/2026
- Trạng thái: đang làm

## Bắt đầu từ đâu
Giao diện gốc (client/*.css) là bản TỐI (nền xanh đậm). `scripts/nen-sang.mjs` tự sinh `public/sang.css` (đổi màu nền tối → sáng);
app.html nạp file đó bằng `<link media=(prefers-color-scheme:light)>` cuối `<head>`. Sửa tay chỗ chưa đẹp ở `client/sang.css`.
Chạy `node scripts/build-app.mjs` sau khi sửa CSS bất kỳ (sang.css sinh lại theo).

## Mục tiêu
Thầy (14/12/2026): "OK, để mặc định nền sáng toàn app và thêm chế độ tối tự động". Ưu tiên: dễ đọc, đọc lâu không mỏi mắt.

## Quyết định đã chốt với thầy
- Mặc định nền sáng; chế độ tối tự theo cài đặt máy (prefers-color-scheme), KHÔNG thêm nút chọn.
- Chế độ tối = giao diện xanh đậm hiện có (thầy đã duyệt từng phần trước đây). Máy cũ không biết chế độ sáng/tối cũng giữ giao diện này.
- Hàng bài Trang chủ ở nền sáng: thẻ kem #fffaf2 chữ #12313a (kiểu C, PR #210).
- Giữ cỡ chữ đã chốt, phông Baloo 2 (giao diện) / LM Sans (nội dung câu).

## Đã xong (đã commit)
- [x] `scripts/nen-sang.mjs`: đọc mọi CSS theo thứ tự trong trang, đổi màu theo luật (OKLab), bỏ bản đổi khi quy tắc gốc sau đặt lại thuộc tính; CSS chèn sau (moi.js, dau.js, q2.js, ca-nhan.js) thêm `:root ` để thắng.
- [x] `client/sang.css`: biến màu sáng, nền #app, hàng bài thẻ kem, sao chưa đạt, ẩn sao trời.
- [x] `client/trang-chu.js` nenTren(): màu đầu màn #app lấy từ biến `--dau` (sáng/tối đúng màu thanh trạng thái iPhone/Android).
- [x] Bỏ `<meta theme-color>` cố định trong app.html (nenTren tự đặt) để bù dung lượng cho thẻ link; app.html 1030138/1030144 byte.
- [x] `public/sw.js`: lưu đệm `/sang.css?v=…` (mở app không mạng vẫn sáng).

## Đang làm dở
- Soát thêm màn ít gặp (giáo viên, Chuyên Toán, Tiếng Anh, Đấu 1–1).

## Việc tiếp theo
- Màn câu hỏi (#play.sang) vốn đã sáng ở cả hai chế độ; nếu thầy muốn chế độ tối tối luôn màn câu hỏi thì cần làm bản tối riêng cho thẻ câu, hình TikZ (img.fig nền trắng) và công thức.
- Ảnh khởi động PWA (manifest background_color #06303a) vẫn màu tối, không đổi theo chế độ được.

## Còn lại
- [ ] Chạy kiểm tra (AGENTS.md mục 3) và ghi kết quả vào PR

## File liên quan
- `AGENTS.md`
- `hoc-cung-cherry/scripts/nen-sang.mjs`
- `hoc-cung-cherry/client/sang.css`
- `hoc-cung-cherry/scripts/build-app.mjs`
- `hoc-cung-cherry/client/trang-chu.js`
- `hoc-cung-cherry/public/sw.js`

## Cách kiểm tra
`npm test`; chạy thử cục bộ, Playwright `colorScheme: 'light'` và `'dark'`, khổ 390×844, tài khoản "Học sinh thử"/0000.

## Lưu ý cho người tiếp quản
- Màu đặt trong mã JS (style="…") không qua script: sửa tay ở client/sang.css nếu lộ.
- Chữ màu `var(--c|sun|ok|coral)` trên nền sáng tự đổi sang bản đậm (`var(--d)`…).
- app.html chỉ còn ~6 byte dưới trần 1006 KB.

## Sửa sau khi gộp (14/12/2026, PR sửa lỗi)
- Thầy báo hộp "Lời giải" trong phiếu nhận xét (nền #fff9 trên phiếu màu) bị đổi thành xanh than, chữ không đọc được.
  Nguyên nhân: script đổi MỌI lớp trắng trong suốt thành lớp xanh. Sửa: chỉ đổi trắng mỏng (< 40%); trắng đục (≥ 40%) là ô sáng đặt trên thẻ màu, giữ nguyên.
  Kéo theo: nhãn trạm trên bản đồ (.tlab, .tdots), chấm "open" ở hàng bài, viền nút thanh dưới cũng giữ như gốc.
