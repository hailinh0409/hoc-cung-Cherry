# Tiến độ: Hình đổi theo tham số (hình học lớp 9)

- Nhánh: `claude/hinh-theo-tham-so` · PR: #138
- Người đang làm: Claude · Cập nhật lần cuối: 07/12/2026
- Trạng thái: xong (PR #138 đã gộp 07/12/2026; 5 kho đã đưa lên D1)

## Bắt đầu từ đâu
Mã đã xong và có test (`tests/hinh-tham-so.test.mjs`). 5 file Kho Thi đấu Chương 5 lớp 9 đã sửa hình nằm ở `hoc-cung-cherry/ngan-hang/thi-dau/lop9/`, **chưa đẩy lên D1**. Việc còn lại: sau khi thầy gộp PR và Cloudflare đã triển khai, đẩy 5 file này (mục *Việc tiếp theo*).

## Mục tiêu
Thầy (07/12/2026): "Kiểm tra phần hình học của lớp 9. Các câu hỏi có tham số hình vẽ sẽ thay rồi theo vì thế nhiều hình bị sai so với dữ kiện."
Câu có tham số đổi số liệu mỗi lần ra đề nhưng hình TikZ cố định, nên nhiều hình sai với số liệu (góc 50° vẽ thành 100°, bán kính trong gần bằng bán kính ngoài…).

## Quyết định đã chốt với thầy
- Hình phải đổi theo tham số (thầy: "hình vẽ sẽ thay rồi theo").

## Đã xong (đã commit)
- [x] Mã: `{{...}}` dùng được trong TikZ. `lib/params.js`: `fill` in số trong hình dạng dấu chấm, `allEnvs`/`tikzVariants` liệt kê mọi bộ tham số; `lib/figcode.js`: `figBlocks` thay khuôn bằng mọi bản đã điền số (nên `dung-hinh.mjs` tự dịch đủ bản, máy chủ tự đưa đủ khoá vào FIGS); `lib/latex.js`: báo lỗi khi một hình có quá 60 bản.
- [x] App không cần sửa thêm: máy học sinh điền số vào đề (cả hình) rồi tra FIGS theo nguyên văn hình đã điền, trùng khoá với bản đã dịch (test kiểm tra điều này).
- [x] Rà 50 câu có tham số kèm hình của lớp 9 (8 kho Thi đấu Chương 4, 5; các bài học lớp 9 không có câu tham số kèm hình). Sửa 20 câu trong 5 file `k9-c5-dot3..7`: góc ở tâm/cung theo `n`, quạt `360/k`, góc `AMB = m`, kim phút `6t`, tỉ số bán kính vành khuyên, khăn bàn, miệng giếng, `OH/OA = a/b`, `cos = 1/m`, góc `ABC = a`; và vẽ lại đúng tỉ lệ các câu 3-4-5 (`126.87°`), dây 6k/5k, hai đường tròn 24k/10k/13k. Tổng khoảng 180 bản hình.
- [x] Tài liệu soạn bài: thay "Không dùng tham số trong hình TikZ" bằng quy tắc mới (`docs/soan-bai.md`, `docs/gemini-skill-soan-bai.md`, `docs/ban-do-tram/quy-tac-gemini.md`, `docs/skill/nap-bai-cho-cherry/references/cu-phap.md`).
- [x] `scripts/xem-hinh-tham-so.mjs`: dịch thử mọi bản hình của một file .tex thành trang HTML để soát bằng mắt (không ghi D1).

## Việc tiếp theo
**Đã làm 07/12/2026 sau khi gộp:** chờ app tự triển khai (01:46), dịch trước và ghi 172 hình mới vào ltt_figures, rồi đẩy 5 kho k9-c5-dot3..7 (giữ trạng thái published). Đọc lại từ D1: không thiếu hình nào, ra đề thử 980 lần đều trúng hình đã dịch. Việc 1, 2 dưới đây đã xong; còn việc 3.

1. Sau khi gộp và Cloudflare triển khai xong: đẩy 5 file lên D1
   `cd hoc-cung-cherry && node --env-file=.env.local scripts/ngan-hang.mjs day ngan-hang/thi-dau/lop9 --thu` rồi bỏ `--thu`.
   (Không đẩy trước khi mã lên: app cũ không có bản hình đã điền số nên sẽ hiện "Hình chưa dịch".)
2. Chờ GitHub Actions `tu-dich-hinh.yml` (15 phút) dịch khoảng 180 bản hình, hoặc chạy `node scripts/dung-hinh.mjs k9-c5-dot3` … cho từng slug.
3. Rà các khối khác (lớp 6–8, 10–12) theo cùng cách: tìm câu có `%@` kèm `tikzpicture`.

## File liên quan
- `AGENTS.md`
- `hoc-cung-cherry/lib/params.js`, `hoc-cung-cherry/lib/figcode.js`, `hoc-cung-cherry/lib/latex.js`
- `hoc-cung-cherry/tests/hinh-tham-so.test.mjs`
- `hoc-cung-cherry/scripts/xem-hinh-tham-so.mjs`
- `hoc-cung-cherry/ngan-hang/thi-dau/lop9/k9-c5-dot3.tex` … `k9-c5-dot7.tex`

## Cách kiểm tra
Đã làm 07/12/2026: npm test 385/385 qua; kiemtra 5 file hợp lệ; dịch thử 180/180 bản hình không lỗi (cần TeX Live có tkz-euclide: trên máy thầy TinyTeX thiếu gói này, dùng PATH=/c/texlive/2023/bin/windows); soát bằng mắt bản nhỏ nhất, giữa, lớn nhất của cả 15 hình. Riêng câu BF (k9-c5-dot6, m = 4) hình rộng vì OF = 4R, đúng tỉ lệ.

`npm test`; `node scripts/ngan-hang.mjs kiemtra ngan-hang/thi-dau/lop9`; `node scripts/xem-hinh-tham-so.mjs ngan-hang/thi-dau/lop9 --ra xem.html` rồi mở `xem.html`.

## Lưu ý cho người tiếp quản
- Dữ liệu D1 (07/12/2026): ltt_topics k9-c5-dot3, k9-c5-dot4, k9-c5-dot5, k9-c5-dot6, k9-c5-dot7 đã cập nhật (bản cũ lưu ở cột ban_truoc); ltt_figures thêm 172 hình. Máy không có .env.local: lấy khóa tạm bằng `npx wrangler auth token` (CF_ACCOUNT_ID, CF_D1_ID xem wrangler.jsonc / wrangler whoami). 5 file kéo về từ D1 ngày 07/12/2026 (updated_at ghi ở đầu file; `day` sẽ cảnh báo nếu có người sửa trên app sau mốc này).
- Trong TikZ dùng hàm lượng giác của TikZ quanh số tham số: `({acos({{a/b}})}:1.6)`, `({4*cos({{a}})},0)`.
- Mỗi giá trị tham số dùng trong hình là một hình dịch riêng: giữ ít giá trị, dùng `tron(x, 2)` để gộp.
