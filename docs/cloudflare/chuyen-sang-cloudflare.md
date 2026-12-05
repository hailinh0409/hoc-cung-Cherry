# Chuyển app sang Cloudflare (Workers + D1)

Soạn ngày 03/12/2026. Mã đã sẵn trên nhánh `claude/cloudflare` (thư mục `hoc-cung-cherry/`). Chi phí: gói **Workers Paid 5 USD/tháng**, đã gồm D1 (5 GB, dư cho ~1000 học sinh).

Đã soát 03/12/2026: `npm test` đạt 302/302, `npm run build:cf` chạy được, `wrangler deploy --dry-run` nhận đủ D1 + assets (nén 3,2 MB). Chỉ còn phần tài khoản của thầy.

**Việc của thầy, gọn:** (1) tạo tài khoản → (2) chọn Workers Paid → (3) tên miền (không bắt buộc) → (4) `wrangler login` → (5) tạo D1, dán `database_id` → (6) chạy migration (gồm cả `0003_elo.sql`) → (7) đặt `SESSION_SECRET` → (8) `npm run deploy` → (9) dữ liệu (mục 6) → (10) token + Secrets GitHub (mục 2, 7).

**Tên biến/bí mật cần có** (chỉ thầy tự nhập giá trị):
- Trên Cloudflare (`wrangler secret put`): `SESSION_SECRET` (bắt buộc, ≥ 32 ký tự). `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY` không bắt buộc.
- `.env.local` trên máy: `CF_ACCOUNT_ID`, `CF_D1_ID`, `CF_API_TOKEN` (thêm `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` nếu chép dữ liệu cũ).
- GitHub Secrets: `CF_ACCOUNT_ID`, `CF_D1_ID`, `CF_API_TOKEN`.

Thầy làm bước 1–2 trên trang Cloudflare. Các bước sau gõ lệnh trong PowerShell, ở thư mục `hoc-cung-cherry`. Em làm cùng thầy được.

## 1. Tài khoản và gói
1. Tạo tài khoản ở dash.cloudflare.com.
2. Vào **Workers & Pages → Plans** và chọn **Workers Paid** (5 USD). Gói miễn phí không đủ vì mã app nén là 3,2 MB, vượt giới hạn 3 MB.
3. Nếu mua tên miền (ví dụ `hoccungcherry.vn`): trỏ DNS về Cloudflare. Tên miền mua ở Cloudflare Registrar thì tự có sẵn.

## 2. Khoá API cho script và GitHub
Vào **My Profile → API Tokens → Create Token**, chọn mẫu **Edit Cloudflare Workers** (Use template), bấm **+ Add more** thêm dòng **Account · D1 · Edit**, rồi **Continue → Create Token**.
- Cần đủ hai quyền vì wrangler đọc `.env.local`: khi có `CF_API_TOKEN` thì wrangler dùng token này thay cho `wrangler login`. Token chỉ có quyền D1 thì `wrangler deploy` và `wrangler secret put` sẽ báo lỗi quyền.
- Chép token vào file `.env.local` ở dòng `CF_API_TOKEN=` (file này không lên GitHub; mẫu ở `.env.example`).
- Lấy **Account ID** (trang Workers & Pages, cột phải) và điền vào `CF_ACCOUNT_ID=`.

## 3. Đăng nhập wrangler và tạo cơ sở dữ liệu
```powershell
npx wrangler login
```
```powershell
npx wrangler d1 create cherry
```
Lệnh tạo sẽ in ra `database_id`. Dán mã đó vào hai chỗ:
- `wrangler.jsonc`, thay `THAY-BANG-MA-D1-THAT`;
- `.env.local`, dòng `CF_D1_ID=`.

Sau đó tạo bảng (chạy cả 3 file trong `migrations/`, kể cả `0003_elo.sql`):
```powershell
npx wrangler d1 migrations apply cherry --remote
```

## 4. Khoá ký phiên đăng nhập
Một lệnh tự tạo chuỗi 64 ký tự và gửi thẳng lên, không chép dán (dán tay vào ô ẩn dễ chỉ vào 1 ký tự → app báo thiếu SESSION_SECRET):
```powershell
node -e "process.stdout.write(require('crypto').randomBytes(32).toString('hex'))" | npx wrangler secret put SESSION_SECRET
```

Khoá thông báo (VAPID) không cần đặt: app tự tạo một lần rồi lưu trong D1.

## 5. Đưa app lên
```powershell
npm run deploy
```
Lần đầu wrangler có thể hỏi đặt tên miền con `workers.dev`: gõ một tên ngắn. Xong sẽ có địa chỉ `https://hoc-cung-cherry.<tên-tài-khoản>.workers.dev`. Gắn tên miền riêng ở **Workers → hoc-cung-cherry → Settings → Domains & Routes**.

## 6. Dữ liệu
Chọn **một** trong hai cách:

**Cách A — bắt đầu mới** (học sinh mới dùng thử một tuần):
```powershell
node --env-file=.env.local scripts/create-teacher.mjs thaylinh "MatKhauManh" "Tên thầy"
```
Rồi vào app và tạo lại tài khoản học sinh (Giáo viên → Tài khoản học sinh).

**Cách B — chép từ Supabase** (giữ tài khoản, tiến độ, bài cũ): thêm `NEXT_PUBLIC_SUPABASE_URL` và `SUPABASE_SERVICE_ROLE_KEY` vào `.env.local`. Chạy thử trước, lệnh này chỉ đếm:
```powershell
node --env-file=.env.local scripts/chep-supabase.mjs --thu
```
Sau đó chép thật:
```powershell
node --env-file=.env.local scripts/chep-supabase.mjs
```
Script chỉ đọc Supabase, không sửa gì ở đó.

**Bài trạm** (89 bài trong `ngan-hang/tram`, làm sau cách A hoặc B). Chạy thử trước:
```powershell
node --env-file=.env.local scripts/nap-tram.mjs --thu
```
Rồi nạp thật:
```powershell
node --env-file=.env.local scripts/nap-tram.mjs --xuat-ban
```
- Bài đã có chủ đề cùng mã thì được sửa tại chỗ, giữ bài giao.
- Bài mới: có `--xuat-ban` thì hiện ngay cho học sinh; không có thì để nháp.
- Thầy sửa trạm trên app (nút **✎ Sửa** trong trạm, tài khoản giáo viên): lệnh nạp không ghi đè bản đó mà báo `!`. Kéo bản sửa về tệp trên máy:
```powershell
node --env-file=.env.local scripts/nap-tram.mjs --keo
```

## 7. GitHub Actions (dịch hình, nhắc bài)
Vào repo → **Settings → Secrets and variables → Actions**:
- thêm `CF_ACCOUNT_ID`, `CF_D1_ID`, `CF_API_TOKEN`;
- xoá hai khoá Supabase cũ khi đã chuyển xong.

## 8. Tắt Vercel và Supabase
Khi app trên Cloudflare đã chạy ổn khoảng một tuần, xoá project trên Vercel. Gỡ cả ứng dụng Vercel khỏi GitHub để PR không còn dấu ✗ Vercel: github.com/settings/installations → Vercel → Configure → bỏ kho `hoc-cung-Cherry` (hoặc Uninstall). Có thể giữ Supabase (gói miễn phí) một thời gian làm bản sao lưu.

## Chạy thử trên máy
Ghi trong `hoc-cung-cherry/README.md`, mục *Chạy thử trên máy*: `npm run db:local`, `.dev.vars`, `npm run preview`, mở http://localhost:8787.

## Ghi chú kỹ thuật
- `lib/db/d1.js`: lớp nối giữ cách gọi kiểu supabase-js. Các route trong `app/api` không phải đổi. Kiểm thử ở `tests/d1.test.mjs`, chạy trên SQLite thật.
- `migrations/`: cấu trúc bảng. Đổi cấu trúc thì thêm file `0004_….sql`, rồi chạy `wrangler d1 migrations apply cherry --remote`.
- D1 có **Time Travel**: khôi phục dữ liệu về bất kỳ thời điểm nào trong 30 ngày (`npx wrangler d1 time-travel restore cherry --timestamp …`).
- OpenNext cảnh báo Windows chưa hỗ trợ đầy đủ. Bản dựng trên máy thầy đã chạy được. Nếu `npm run deploy` lỗi trên Windows thì chạy trong WSL, hoặc để GitHub Actions dựng (`kiem-tra.yml` đã dựng bản Cloudflare trên Linux).
