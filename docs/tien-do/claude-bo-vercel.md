# Tiến độ: Bỏ Vercel/Supabase khỏi hướng dẫn, ghi đúng Cloudflare + D1

- Nhánh: `claude/bo-vercel` · PR: (xem PR của nhánh)
- Người đang làm: Claude · Cập nhật lần cuối: 05/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Chỉ sửa tài liệu. Từ 03/12/2026 app chạy Cloudflare Workers + D1 (`hoc-cung-cherry/README.md`, `.github/workflows/kiem-tra.yml` tự deploy khi gộp vào `main`), nhưng `AGENTS.md` vẫn hướng dẫn Vercel, Supabase và `FAKE_DB` (không còn).

## Mục tiêu
Thầy: "Gỡ luôn giúp tôi liên kết Github và Vercel được không? Dự án đã chuyển sang CloudFlare" → "Sửa đi" (sửa các chỗ nhắc Vercel trong hướng dẫn).

## Quyết định đã chốt với thầy
- Dự án đã chuyển hẳn sang Cloudflare; không dùng Vercel nữa.
- Gỡ ứng dụng Vercel khỏi GitHub: thầy tự bấm (token `gh` không có quyền quản lý ứng dụng cài vào GitHub).

## Đã xong (đã commit)
- [x] `AGENTS.md` mục 2–4, 7: Cloudflare Workers, D1, `migrations/`, tự deploy khi gộp, lệnh kiểm tra `npm run build:cf`, chạy thử `npm run preview`, chỗ đặt khoá bí mật.
- [x] `docs/gemini-tiep-quan.md`, `docs/soan-bai.md`: Supabase → D1, bỏ bản xem trước Vercel.
- [x] `docs/cloudflare/chuyen-sang-cloudflare.md` mục 8: cách gỡ ứng dụng Vercel khỏi GitHub.

## Đang làm dở
Không có.

## Việc tiếp theo
- Thầy gỡ ứng dụng Vercel ở github.com/settings/installations (Vercel → Configure → bỏ kho hoặc Uninstall).
- Các file nhật ký cũ trong `docs/tien-do/`, `docs/ban-giao-ly-thuyet-tuong-tac.md`, `docs/ban-do-tram/ke-hoach-san-xuat.md` vẫn nhắc Vercel/Supabase: để nguyên vì là nhật ký.
- Skill `nap-bai-leo-thap` (ngoài repo) có thể vẫn hướng dẫn ghi Supabase: kiểm tra khi dùng.

## File liên quan
- `AGENTS.md`
- `docs/gemini-tiep-quan.md`
- `docs/soan-bai.md`
- `docs/cloudflare/chuyen-sang-cloudflare.md`

## Cách kiểm tra
Chỉ sửa tài liệu; đối chiếu với `hoc-cung-cherry/README.md`, `package.json` (scripts `build:cf`, `preview`, `db:local`) và `.github/workflows/kiem-tra.yml`.

## Lưu ý cho người tiếp quản
Không ghi dữ liệu lên D1 hay Supabase.
