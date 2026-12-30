# Tiến độ: Toán 6 Chương VIII (Bài 32–37), trạm luyện màn nhỏ

- Nhánh: `claude/project-thread-oosjsk` · PR: #334
- Người đang làm: Claude · Cập nhật lần cuối: 30/12/2026
- Trạng thái: xong; 6 bài đang giao học sinh trên app từ 11:07 ngày 30/12/2026 (thầy: "Giao luôn cho học sinh"); PR chờ gộp

## Bắt đầu từ đâu
Khung màn ở `docs/ban-do-tram/man-nho/k6.md` mục Chương VIII; bài soạn ở `hoc-cung-cherry/ngan-hang/tram-luyen/lop6/k6-b32.tex` … `k6-b37.tex`. Kiểm: `cd hoc-cung-cherry && node scripts/kiem-tram.mjs ngan-hang/tram-luyen/lop6/k6-b32.tex`.

## Mục tiêu
Thầy (30/12/2026): "Mở các thread song song để soạn lại các màn cho lớp 6 và lớp 7". Luồng này: Chương VIII Toán 6.

## Quyết định đã chốt với thầy
- Claude soạn và soát, không chờ Codex.
- Toán 6: "Ghi đè luôn" bài cũ trên app khi soát xong (30/12), giữ bản cũ để hoàn tác.
- Luật soạn: `docs/ban-do-tram/man-nho/README.md`, `tram-luyen.md`. Bài cuối chương (Bài 37) không có rương.

## Đã xong (đã commit)
- [x] Khung màn nhỏ 6 bài, 14 trạm

## Đang làm dở
- Không có

## Việc tiếp theo
- 210 hình đã dịch đủ. Còn lại: thầy chơi thử vài màn trên điện thoại, gộp PR.

## Còn lại
- [x] Bài 32–37: 344 câu, mọi hình đã dịch thử
- [x] Nạp lên app 30/12: tạo mới 6 bài ở trạng thái nháp (app chưa có bài cũ nào mang các mã này)

## File liên quan
- `AGENTS.md`, `docs/ban-do-tram/tram-luyen.md`, `docs/ban-do-tram/man-nho/k6.md`
- `hoc-cung-cherry/ngan-hang/tram-luyen/lop6/k6-b32.tex` … `k6-b37.tex`

## Cách kiểm tra
`node scripts/kiem-tram.mjs <file>`; dịch thử hình bằng xelatex + tkz-euclide.

## Lưu ý cho người tiếp quản
- Hình không dùng tham số. Câu có hình và số đổi thì hình vẽ đúng tỉ lệ theo một đơn vị chung.
- D1 (30/12/2026), `ltt_topics` tạo mới, đã chuyển published: lop6-b32-diem-va-duong-thang (70 câu), lop6-b33-diem-nam-giua-hai-diem-tia (49), lop6-b34-doan-thang-do-dai-doan-thang (53), lop6-b35-trung-diem-cua-doan-thang (53), lop6-b36-goc (56), lop6-b37-so-do-goc (63).
