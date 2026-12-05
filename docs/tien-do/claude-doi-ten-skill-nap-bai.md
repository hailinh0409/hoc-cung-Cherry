# Tiến độ: Skill "Nạp bài cho Cherry" (thay `nap-bai-leo-thap`)

- Nhánh: `claude/doi-ten-skill-nap-bai` · PR: (xem PR của nhánh)
- Người đang làm: Claude · Cập nhật lần cuối: 05/12/2026
- Trạng thái: xong, chờ thầy duyệt

## Bắt đầu từ đâu
Skill mới nằm ở `docs/skill/nap-bai-cho-cherry/` (bản lưu trong repo) và `~/.claude/skills/nap-bai-cho-cherry/` trên máy thầy (bản Claude Code đang dùng). Chạy thử: `node docs/skill/nap-bai-cho-cherry/scripts/nap.mjs xem --khoi 10 --phan on-tap`.

## Mục tiêu
Thầy: "Viết lại 1 skill để đẩy bài lên app Cherry từ các project khác. Ví dụ tôi đang muốn đẩy bài ôn tập Vec tơ lớp 10 lên phần ôn tập." Sau đó: "Xóa luôn tên cũ, đổi tên thành nạp bài cho Cherry."

## Quyết định đã chốt với thầy
- Tên skill: **Nạp bài cho Cherry** (`nap-bai-cho-cherry`); bỏ tên cũ `nap-bai-leo-thap`.
- Skill cũ ghi vào Supabase, nhưng app đã chuyển sang Cloudflare D1, nên skill mới đẩy bài qua `scripts/ngan-hang.mjs` (bộ đọc và lệnh nạp của app).

## Đã xong (đã commit)
- [x] Skill mới: `docs/skill/nap-bai-cho-cherry/SKILL.md`, `scripts/nap.mjs`, `references/cu-phap.md` (chép `docs/soan-bai.md` + phần đề ôn tập TN/TL).
- [x] `nap.mjs` lấy `lib/` và `scripts/ngan-hang.mjs` từ `origin/main` vào thư mục tạm (không phụ thuộc nhánh đang mở), dùng `CF_*` nếu có, không thì dùng phiên `wrangler login` (quyền D1 write).
- [x] Đổi tên skill trong `docs/soan-bai.md`, `docs/bai-giang/ke-hoach.md`, `docs/ban-do-tram/ke-hoach-san-xuat.md`, `docs/thi-dau/luat.md`, `hoc-cung-cherry/README.md`. File tiến độ cũ giữ nguyên (nhật ký).

## Đang làm dở
- Không có.

## Việc tiếp theo
- Thầy gỡ skill cũ `nap-bai-leo-thap` trên claude.ai (không gỡ được từ máy).
- Đề nháp "Ôn tập Vectơ" lớp 10 (`lop10-de-on-tap-vecto`) trên app đang là vỏ rỗng; thầy soạn từ project Toán 10 bằng skill mới.
- Đề "Ôn tập Học kì 1 Toán 10 – Trắc nghiệm" (`lop10-de-on-tap-hk1`) có dòng `%%% slug…` bị dán lẫn vào nội dung: thầy xem lại.
- Khi sửa `docs/soan-bai.md`, chép lại vào `docs/skill/nap-bai-cho-cherry/references/cu-phap.md` và bản trên máy thầy.

## File liên quan
- `docs/skill/nap-bai-cho-cherry/SKILL.md`
- `docs/skill/nap-bai-cho-cherry/scripts/nap.mjs`
- `docs/soan-bai.md`
- `hoc-cung-cherry/scripts/ngan-hang.mjs`, `hoc-cung-cherry/lib/db/script.mjs`

## Cách kiểm tra
- `nap.mjs xem --khoi 10 --phan on-tap`: đọc được D1 bằng phiên wrangler (thấy 2 đề lớp 10).
- `nap.mjs keo --khoi 10 --phan on-tap --ra <thư mục>`: kéo về đúng 2 file.
- Thêm 2 câu vào `lop10-de-on-tap-vecto.tex`: `kiemtra` báo 2 câu, 0 lỗi; `thu` báo "SẼ CẬP NHẬT (trạng thái giữ nguyên: draft)". **Không chạy `day`**, chưa ghi gì lên D1.

## Lưu ý cho người tiếp quản
- `tar` của Git Bash hiểu `C:` là tên máy: script giải nén bằng đường dẫn tương đối.
- Lệnh `day --thu` của `ngan-hang.mjs` vẫn in "N đã ghi" dù chỉ chạy thử; `nap.mjs thu` in thêm dòng nói rõ chưa ghi.
- Không ghi dữ liệu nào lên D1 trong việc này.
