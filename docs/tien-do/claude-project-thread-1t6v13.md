# Tiến độ: Bài nghe Anh 7 Unit 3 (Community Service)

- Nhánh: `claude/project-thread-1t6v13` · Người làm: Claude · 14/12/2026
- Mẫu: Anh 9 Unit 5 (thầy duyệt 14/12), quy trình ở `docs/tien-do/claude-project-thread-3nmcah.md`.

## Đã xong
- [x] `ngan-hang/tram-luyen/lop7/a7-u3.tex`: 71 câu đọc gần trùng được thay bằng câu nghe (2–3 câu/bài, mỗi bài vẫn 15 câu).
- [x] Bài `\mannho{Nghe hiểu}` trong trạm Đọc và Viết (trước Tổng hợp): hội thoại Lucy–Ben (~125 từ) + lời kể Anna (~110 từ), mỗi đoạn 3 phần × 2 câu + 1 câu ý chính (14 câu).

## Việc tiếp
- [ ] Sinh 79 file âm trên máy thầy (`node scripts/sinh-nghe.mjs ngan-hang/tram-luyen/lop7/a7-u3.tex` → `python scripts/sinh_nghe.py nghe-can-sinh.json public/nghe`), commit `public/nghe/*.mp3`.
- [ ] Gộp PR, nạp lại Unit 3 bằng `cherry-nap/nap.mjs` (giữ slug `lop7-anh-u3-community-service`).
