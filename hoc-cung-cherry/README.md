# Học cùng Cherry · CLB Toán - Anh NGỌC LINH

App bài tập Toán dạng game trên điện thoại. Chạy trên **Cloudflare Workers** (Next.js 15 qua OpenNext), dữ liệu ở **Cloudflare D1** (SQLite, các bảng `ltt_*`, cấu trúc trong `migrations/`). Từ 03/12/2026 thay cho Vercel + Supabase.

## Triển khai lên Cloudflare
Làm theo [docs/cloudflare/chuyen-sang-cloudflare.md](../docs/cloudflare/chuyen-sang-cloudflare.md): tạo cơ sở dữ liệu D1, đặt `SESSION_SECRET`, `npm run deploy`, tạo tài khoản giáo viên, nạp bài.

Sau đó: mở app → **Giáo viên đăng nhập** → **Tài khoản học sinh** → dán danh sách, mỗi dòng `Họ tên; khối; môn` (môn: `Toán`, `Anh` hoặc `Toán Anh`). Mật khẩu mặc định của học sinh là `0000`. Gửi link cho học sinh; trên điện thoại: Chia sẻ → **Thêm vào Màn hình chính**.

## Chạy thử trên máy
```bash
npm install
npm run db:local          # tạo D1 trên máy + nạp dữ liệu mẫu (giáo viên thaylinh / matkhau123, học sinh mật khẩu 0000) và bài trạm
echo SESSION_SECRET=local-dev-secret-0123456789abcdef0123456789abcdef > .dev.vars
npm run preview           # dựng bản Cloudflare rồi chạy ở http://localhost:8787
```
`npm run dev` (next dev, cổng 3000) cũng dùng D1 trên máy này. Script trên máy: thêm `--may` để dùng D1 trên máy, bỏ `--may` để ghi lên Cloudflare (cần `.env.local`, xem `.env.example`).

## Cấu trúc

- `client/` — mã giao diện (một trang). `scripts/build-app.mjs` ghép thành `public/app.html` và sinh `lib/items.js` (danh mục vật phẩm cho máy chủ). Sửa giao diện xong chạy `node scripts/build-app.mjs`.
- `app/api/` — máy chủ: đăng nhập, đồng bộ, lưu tiến độ, chức năng giáo viên.
- `lib/validate.js` — máy chủ kiểm tra dữ liệu học sinh gửi lên: XP tăng theo thời gian có giới hạn, đồ mua phải đủ XP (giá tính trên máy chủ), đồ đặc biệt phải đạt điều kiện, điểm thi đấu tối đa +30 mỗi trận, gói tin thiếu không làm mất dữ liệu.
- `lib/secret.js` — mã PIN/mật khẩu băm bằng scrypt. Sai 5 lần khoá 1 phút, sai 10 lần khoá 15 phút.
- `scripts/dung-hinh.mjs`, `scripts/dich_hinh.py` — dịch hình TikZ thành SVG (cần TeX Live). GitHub Actions `tu-dich-hinh.yml` tự chạy `dung-hinh.mjs` mỗi 15 phút.
- `tests/` — kiểm thử: `npm test` (cần Node ≥ 22.13: lớp nối D1 được thử trên SQLite thật `node:sqlite`).
- `lib/db/` — cơ sở dữ liệu: `d1.js` dịch cách gọi kiểu supabase-js (`db.from('ltt_…').select().eq()…`) sang SQL của D1; `admin.js` cho app; `script.mjs` cho script node (D1 qua API hoặc `--may`).

## Câu hỏi
Câu hỏi soạn bằng LaTeX, lưu ở bảng `ltt_topics` (cột `source`). Claude soạn và đẩy bài bằng skill *Nạp bài cho Cherry* (`nap-bai-cho-cherry`, xem `docs/skill/`) rồi thầy duyệt trong app (bấm vào tấm biển chủ đề trên bản đồ ở chế độ giáo viên). Sửa từng câu: nút ✎ hoặc **Sửa câu hỏi**.

**Ngân hàng câu hỏi** (chỉ giáo viên, nút ở màn chọn môn): xem mọi câu của một khối, lọc theo bài/mức/dạng/trạng thái, tìm theo chữ; thẻ *Thi đấu* xem kho câu Thi đấu (mọi mức của các bài đã duyệt) và thêm câu Mức 4; thẻ *Ôn tập* tạo đề mới (nháp) và ghép đề bằng nút *Chép vào đề…*. Khi lưu, máy chủ từ chối nếu bài vừa bị sửa ở nơi khác (tránh ghi đè). Làm việc hàng loạt trên máy: `scripts/ngan-hang.mjs` (xem `ngan-hang/HUONG-DAN.md`).

## Giới hạn hiện tại
- Chấm bài diễn ra trên điện thoại (đáp án được gửi kèm đề). Máy chủ chặn các kiểu gian lận lớn (tự cộng XP, tự thêm đồ, tự nâng hạng) nhưng học sinh rành kỹ thuật vẫn có thể xem đáp án trong mã trang.
- Chưa gửi báo cáo phụ huynh tự động: thầy sao chép báo cáo trong trang Theo dõi.
