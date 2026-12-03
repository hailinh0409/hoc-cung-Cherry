# Tiến độ: Soạn câu riêng cho Kho Thi đấu

- Người làm: Claude (cố vấn Toán) · Cập nhật: 01/12/2026
- Trạng thái: **đang soạn các chương HK1** (thầy duyệt mẫu 01/12)
- Mẫu = đợt 1 chương I lớp 6: `docs/thi-dau/mau-k6-c1.tex`, đã ghi nháp Supabase (`lop6-c1-kho-thi-dau-chuong-1-tap-hop-cac-so-tu-nhien-dot-1`)

## Thầy quyết 01/12
1. Mẫu đạt. 2. 40 câu/chương (2 đợt × 20), tỉ lệ mức như dưới. 3. Câu "chia 12 dư 8" chuyển sang chương 2. 4. Câu "ngày thứ 100" giữ. 5. Claude ghi thẳng bản nháp lên Supabase. 6. Soạn hết các chương HK1 (lớp 6–9, chương 1–5 mỗi lớp). 8. Nhờ Gemini soát trùng Kho cũ. Thầy thêm: chia nhỏ việc, soát kĩ; **không câu trùng**, trùng ý tưởng được nhưng tối đa 2 câu mỗi chương.

## 01/12 (lượt 3) — thầy duyệt bỏ câu trùng + yêu cầu cơ chế soát trùng
- Đã bỏ 195 câu trùng ở Kho cũ (6-c3 còn 59, 9-c2 còn 51, 9-c3 còn 68, 9-c4 còn 54); bản cũ lưu ở `ban_truoc`. Chi tiết: `docs/thi-dau/soat-trung-kho-cu.md`.
- App tự soát trùng: `dupScan` trong `hoc-cung-cherry/client/app.js` (cạnh `pasteKho`), chạy khi *Kiểm tra và tạo đợt nháp* và khi *Duyệt* trong tab Thi đấu. Thêm ~1,5 KB gzip (app.html 306,5 KB / ngân sách 330). `npm test` 161/161. Đã thử trên trình duyệt (dữ liệu giả): cảnh báo hiện đúng, sửa nội dung thì nút trở lại. Thử trên 640 câu Kho mới: 0 báo nhầm; bắt được câu chép khuôn đổi số, đổi dấu < / ≤; không bắt câu viết lại lời (để người soát).
- `docs/soan-bai.md` mục Kho Thi đấu: cập nhật số câu, phân mức, luật không trùng, nói rõ app tự soát.
- Chưa commit (thầy chưa cho).

## 01/12 (lượt 4) — đã ghi đủ lên Supabase
- Thầy: "Tất cả các thay đổi có thể ghi trực tiếp trên supabase vì app đang tạm dừng". 21 đợt còn lại đã ghi (3 trợ lý, md5 khớp cả 21). File `docs/thi-dau/kho-thi-dau-cho-ghi.sql` không cần chạy nữa (chạy lại cũng không ghi trùng).
- Kho Thi đấu HK1 hiện có: 16 chương mới × 40 câu (nháp, chờ Duyệt) + 4 chương cũ đã duyệt (6-c3: 59, 9-c2: 51, 9-c3: 68, 9-c4: 54).

## Trạng thái ghi Supabase (bản nháp, lịch sử)
- Đã ghi, khớp md5: 6-c1 (2 đợt), 6-c2 (2), 8-c1 (2), 8-c2 đợt 1, 9-c1 (2), 9-c5 (2).
- Đã soát xong, CHỜ THẦY CHẠY SQL (thầy chọn 01/12): 21 đợt — 6-c4, 6-c5, 7-c1…c5, 8-c2 đợt 2, 8-c3, 8-c4, 8-c5 — gộp trong `docs/thi-dau/kho-thi-dau-cho-ghi.sql`, có bảng đối chiếu md5 ở cuối (mọi dòng phải `true`). Sinh lại bằng `gop-sql.mjs` (thư mục ghi chú chung) nếu sửa file.
- Tổng HK1 sau khi chạy: 16 chương × 40 = 640 câu mới. 4 chương đã có Kho cũ (6-c3, 9-c2, 9-c3, 9-c4) chưa soạn thêm, chờ thầy duyệt danh sách bỏ câu trùng.
- Mỗi đợt mới đều qua: máy kiểm (cú pháp, 2000 bộ số, câu na ná, dấu hai chấm) → người soạn tự giải → một trợ lý khác giải lại độc lập (có dịch hình ra ảnh cho chương hình) → sửa → máy kiểm lại.

## Đang chạy (lịch sử)
- Soạn mới (8 nhóm song song, file trong `docs/thi-dau/k<khối>-c<chương>-dot<d>.tex`): 6-c1 đợt 2, 6-c2, 6-c4, 6-c5, 7-c1…c5, 8-c1…c5, 9-c1, 9-c5. Chương đã có Kho (6-c3, 9-c2, 9-c3, 9-c4) chưa soạn thêm, chờ soát trùng xong.
- Bản giao việc chung: `brief-kho-thi-dau.md` trong thư mục ghi chú chung của phiên.
- Soát trùng Kho cũ: `docs/thi-dau/soat-trung-kho-cu.md` (chưa sửa Supabase, chờ thầy duyệt danh sách bỏ).

## Vì sao cần soạn riêng
Theo luật chốt 30/11 (`docs/thi-dau/luat.md`): câu trạm không vào Thi đấu; câu cố định em đã gặp không tính điểm lại trong mùa; trận tính điểm và bài thăng hạng chỉ dùng câu mới. Vậy Kho Thi đấu phải đủ **cả 4 mức** (bậc Đồng–Vàng rút chủ yếu mức 1–2), và **nhiều câu có tham số** (ra lại thì đổi số, vẫn là câu mới).

Hiện có Kho: lớp 6 chương 3 (5 đợt, ~127 câu), lớp 9 chương 2, 3, 4 (~300 câu). Lớp 7, 8 chưa có.

## Thể thức câu Thi đấu (đọc từ mã)
- Trận 10 câu, giờ tính cả trận: mức 1 = 30 giây, mức 2 = 45, mức 3 = 60, mức 4 = 90 (`RANK_TIME`). Điểm 10/15/20/30, sai trừ 1/3.
- Bậc thấp nhiều mức 1–2, bậc cao nhiều mức 3–4 (`RANK_BY_TIER`). Kho theo chương; mốc chương do thầy đặt, khoảng nửa trận thuộc chương mới nhất.
- Không gợi ý trong trận (`\goiy` chỉ dùng khi xem lại).

## Chuẩn một câu Thi đấu
- Đọc trong 10 giây, làm nhẩm hoặc nháp 1–3 dòng; không bài dài cần giấy.
- Đáp án rõ, duy nhất. Nhiễu là lỗi thật hay gặp, mỗi nhiễu có `\sai`; `exfb` có `\saithuong`.
- Không trùng ý với câu trạm của chương (kiểm bằng tìm chữ trong `ngan-hang/tram/`).
- Chỉ dùng kiến thức từ chương đó trở về trước. Mệnh đề đủ điều kiện, đủ đối tượng.
- Không dùng dấu hai chấm làm dấu câu sát số hay công thức (dấu `:` chỉ để chia).

## Đề xuất số lượng (mỗi chương, đợt đầu)
| Mức | Thời gian | Số câu | Có tham số |
|---|---|---|---|
| 1 Nhận biết | 30 giây | 12 | ≥ 8 |
| 2 Thông hiểu | 45 giây | 12 | ≥ 8 |
| 3 Vận dụng | 60 giây | 10 | ≥ 6 |
| 4 Vận dụng cao | 90 giây | 6 | ≥ 2 |
| **Tổng** | | **40** (2 đợt × 20) | ≥ 60% |

Dạng câu: `ex` ~45%, `exfb` ~30%, `extf` ~15%, `exmatch`/`exsx`/`exsd` ~10% (chương hình có chứng minh thì thêm `exsd`).

Cả 4 khối 6–9: 39 chương × 40 ≈ 1 560 câu, trừ phần đã có. Thứ tự: chương đang học HK1 trước (6: c1–c5, 7: c1–c4, 8: c1–c4, 9: c1, c5), rồi HK2. Mỗi lượt soạn 2–3 chương.

## Quy trình mỗi đợt
1. Claude soạn 20 câu (Gemini chỉ đọc chéo; Gemini soạn nháp sai nhiều, sửa tốn hơn tự soạn).
2. Máy kiểm: bộ đọc của app (`parseBank`, không lỗi), 2000 bộ số mỗi câu tham số (không còn `{{`, 4 phương án luôn khác nhau, đáp số không âm, bẫy khác đáp án). Script: `kiem-kho-thi-dau.mjs` trong thư mục ghi chú chung.
3. Kiểm trùng câu trạm cùng chương.
4. Gemini đọc chéo (tự giải lại, chỉ báo LỖI có phép tính). Claude tự kiểm từng điều Gemini nêu, chỉ nhận điều đúng.
5. Claude tự giải lại cả đợt lần cuối, ghi file `docs/thi-dau/k<khối>-c<chương>-dot<d>.tex`.
6. Thầy xem file → nạp (thầy dán ở *Ngân hàng câu hỏi → Thi đấu → + Dán câu Thi đấu*, hoặc thầy cho phép Claude ghi nháp Supabase) → thầy **Duyệt** trong app.

## Mẫu lớp 6 chương I (đã làm)
20 câu: mức 1 = 6, mức 2 = 6, mức 3 = 5, mức 4 = 3. Dạng: `ex` 8, `exfb` 7, `extf` 3, `exmatch` 1, `exsx` 1. Có tham số 10/20. Phủ đủ Bài 1–7.
- Máy kiểm: 0 lỗi cú pháp; 2000 bộ số mỗi câu đều ổn.
- Trùng câu trạm: 2 câu (số La Mã XXIV ở Bài 2; xe chở học sinh ở Bài 5) đã thay bằng câu khác.
- Gemini đọc chéo: 20/20 không lỗi; nhận 2 góp ý (số mũ nhiễu không ra $a^1$; hai số mũ khác nhau), không nhận 2 góp ý (câu nối ý "dễ quá", câu sắp xếp "vụn quá": giữ vì đúng chuẩn dạng câu của app).

## Chờ thầy quyết
Xem câu hỏi đánh số trong báo cáo của phiên.
