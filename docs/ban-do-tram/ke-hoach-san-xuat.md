# Kế hoạch sản xuất nội dung trạm theo chương

> **Cập nhật 10/12/2026 (thầy chốt): thầy KHÔNG soạn tay, chỉ duyệt.** Trạm chỉ gồm câu hỏi (`tram-luyen.md`), khung 440 trạm
> theo luật chia trạm mới (`khung-tram/README.md`). Quy trình tự động cho mỗi chương:
> 1. **Soạn** (Claude): mỗi bài một file `hoc-cung-cherry/ngan-hang/tram-luyen/lopN/kN-bM.tex` theo bài mẫu k7-b13, k9-b1; soạn song song cả chương.
> 2. **Máy kiểm**: `node scripts/kiem-tram.mjs <file>` 0 lỗi, `npm test` (sinh tham số), dịch thử hình.
> 3. **Giải lại độc lập**: một agent chỉ đọc đề, tự giải mọi câu, so đáp án; kiểm câu có đúng kĩ năng trạm, câu khó không lấn trạm sau.
> 4. **Lên app không cần thầy dán** (việc tiếp theo): workflow GitHub chạy `scripts/nap-tram.mjs` (Actions đã có khoá D1) khi gộp PR, bài vào app dạng bản thử chỉ thầy thấy.
> 5. **Thầy duyệt** trên điện thoại, ghi lỗi vào trang Ghi chú duyệt, nhắn "đọc ghi chú"; Claude sửa một lượt.
>
> Các mục dưới đây (lập 30/11 cho trạm có chat) giữ để tham khảo.

Lập ngày 30/11/2026. Đơn vị sản xuất là **một chương**: soạn, kiểm, thử và đưa lên app cùng lúc cả chương.

## 0. Đợt gấp: ôn học kì I (thầy chốt 30/11/2026)

Cả 4 khối đã học hết học kì I (Chương I–V mỗi khối). Theo số liệu đọc từ Supabase ngày 30/11, bài kiểu cũ (3 mức, khoảng 20 câu mỗi bài) đã có sẵn:

| Khối | Đã có | Còn thiếu trong HK I |
|---|---|---|
| 6 | Bài 1–22 và luyện tập chung Chương I–V (đủ) | Không thiếu |
| 7 | Bài 1–16, luyện tập chung Chương I–IV | Chương V: Bài 17–19 |
| 8 | Bài 1–14, luyện tập chung Chương I–III | Chương IV: Bài 15–17; Chương V: Bài 18–20. Bài 6 đang có 2 bản (1 nháp rỗng) |
| 9 | Bài 1–6, 8, 9, "Căn bậc hai và căn thức bậc hai" (chưa gắn mã bài), luyện tập chung Chương I–III | Bài 10 (căn bậc ba); Chương IV: Bài 11–12; Chương V: Bài 13–17 |

**Thầy chốt:** Vercel chỉ mở lại khi app hoàn chỉnh. Mục tiêu của đợt này là mở app với **toàn bộ HK I của 4 khối ở dạng trạm**: 76 bài, 296 trạm, khoảng 1 500 câu lấy sao (khối 6: 22 bài/83 trạm · khối 7: 19/76 · khối 8: 20/71 · khối 9: 15/66).

Cách làm cho nhanh:
- **Không ghi Supabase trong lúc soạn.** Bài nằm trong repo, ở `ngan-hang/tram/lopN/kN-bM.tex`. Thầy thử qua link artifact (`node scripts/build-artifact.mjs ngan-hang/tram`). Đến ngày mở app thì đẩy một lần.
- **Dùng lại câu kiểu cũ.** Mỗi bài đã có khoảng 20 câu trên Supabase, được chia vào các trạm làm câu lấy sao (thêm `\vuasuc`, tham số, lời nhắc không lộ đáp án). Chỉ phải soạn mới phần chat và các câu còn thiếu.
- **17 bài chưa có câu nào** thì soạn mới hoàn toàn: khối 7 Chương V, khối 8 Chương IV–V, khối 9 Bài 10 và Chương IV–V.
- **Soạn song song theo khối**, mỗi bài qua bộ kiểm tự động (`scripts/kiem-tram.mjs`) và một lượt giải lại độc lập trước khi đến tay thầy.
- **Thầy không thử hết 296 trạm.** Mỗi chương thầy thử kỹ 1 bài, các bài còn lại xem lướt; máy kiểm và agent kiểm toán lo phần còn lại.

Thứ tự: bài chuẩn (Bài 1, Bài 3 lớp 6) → Chương I của cả 4 khối → Chương II → … → Chương V. Như vậy khối nào cũng có dần nội dung, và lỗi quy trình lộ ra sớm.

## 1. Quy mô

| Lớp | Chương | Bài | Trạm | Câu lấy sao (5 câu/trạm) |
|---|---|---|---|---|
| 6 | 9 | 43 | 154 | ~770 |
| 7 | 10 | 37 | 138 | ~690 |
| 8 | 10 | 39 | 142 | ~710 |
| 9 | 10 | 32 | 124 | ~620 |
| **Cộng** | **39** | **151** | **558** | **~2 800** |

Trung bình một chương có 4 bài, 14 trạm và khoảng 70 câu. Số trạm lấy theo khung `khung-tram/k6…k9.md`.

## 2. Việc làm một lần, trước khi chạy hàng loạt

1. **Gộp hai PR và mở lại Vercel.** Gộp `claude/giam-truy-cap` trước, sau đó gộp `claude/ban-do-tram`. Nếu chưa gộp thì app thật chưa đọc được `\begin{tram}`.
2. **Chốt hai bài chuẩn:** Bài 1 và Bài 3 lớp 6, sửa theo đánh giá 30/11 (xem `docs/tien-do/claude-ban-do-tram.md`). Mọi bài sau sẽ chép theo đúng mẫu này, nên hai bài này phải thật ổn.
3. **Cập nhật `cu-phap.md`:**
   - Luật sao mới: 0★ vẫn qua trạm.
   - Lời nhắc khi sai không được lộ đáp án.
   - Câu Đ/S 4 ý được tính đúng khi đúng 3/4 ý.
   - Cách viết tham số `%@`.
4. **Viết bộ kiểm tự động** (`scripts/kiem-tram.mjs`). Bộ này bắt lỗi trước khi thầy phải đọc (chi tiết ở mục 4).
5. **Cho bản thử artifact đọc thư mục bài.** `build-artifact.mjs` nhận thêm thư mục `ngan-hang/lopN/`, để thầy thử cả chương trên điện thoại trước khi ghi lên Supabase.
6. **Cập nhật skill `nap-bai-cho-cherry`:** thêm chế độ "soạn chương có trạm", trỏ tới cú pháp, hai bài chuẩn và bảng kiểm.

## 3. Quy trình một chương

| Bước | Ai làm | Việc | Kết quả |
|---|---|---|---|
| 0. Chốt khung | Thầy (10 phút) | Duyệt tên và số trạm của các bài trong chương; ghi những hình cần có | Khung chương đã chốt |
| 1. Soạn | Claude | Soạn mỗi bài một file `ngan-hang/lopN/<slug>.tex` theo hai bài chuẩn | Bản nháp cả chương |
| 2. Kiểm tự động | Script | Chạy `kiem-tram.mjs`, sửa đến khi hết lỗi | Không còn lỗi đỏ |
| 3. Kiểm toán | Một agent khác, chỉ đọc đề | Tự giải lại mọi câu rồi so với đáp án; đọc lời nhắc xem có lộ đáp án không | Danh sách câu nghi sai, đã sửa |
| 4. Thầy thử | Thầy, trên điện thoại | Mở link artifact, học thử từng trạm; góp ý theo mã, ví dụ `k6-b4 t2 c3: …` | Danh sách góp ý |
| 5. Sửa và đẩy | Claude | Sửa theo góp ý, chạy `ngan-hang.mjs day` (bài mới ở trạng thái **nháp**) | Bài nằm trên Supabase |
| 6. Giao | Thầy | Chuyển bài sang "giao" khi lớp sắp học | Học sinh thấy bài |

Mỗi chương đi hết các bước rồi mới tính là xong. Chương sau có thể soạn (bước 1–3) trong lúc thầy đang thử chương trước (bước 4).

## 4. Bảng kiểm một trạm

Bộ kiểm tự động (máy kiểm):
- [ ] Không có lỗi cú pháp; trạm có `\muctieu` và `\yccd`.
- [ ] Có 4–6 câu lấy sao, trong đó 1–2 câu `\vuasuc`. Câu Đ/S không làm câu vừa sức.
- [ ] Ít nhất một nửa số câu có tham số. Sinh thử 50 lần: lần nào cũng thỏa điều kiện, đáp án không trùng phương án sai.
- [ ] Mọi phương án sai đều có `\sai{…}`; câu `exfb` có `\saithuong`.
- [ ] Lời nhắc không chứa nguyên văn đáp án đúng.
- [ ] Mỗi lời Cherry tối đa khoảng 15 chữ; một lượt chat vừa một màn hình.
- [ ] Kí hiệu toán (≤, ∈, phân số…) nằm trong `$…$`; số từ 4 chữ số trở lên có dấu cách `\,`.
- [ ] Câu lấy sao không trùng ví dụ hay câu Thử ngay trong phần chat.

Người kiểm:
- [ ] Trạm dạy đúng một kỹ năng, đúng `\muctieu`.
- [ ] Có ít nhất một Thử ngay cùng dạng với câu vừa sức.
- [ ] Hình nói thay chữ ở chỗ có thể (hình mẫu, `\bt{…}`).
- [ ] Câu khó hơn dần: vừa sức → thường.

## 5. Hình mẫu: việc dễ bị tắc nhất

Hiện mới có hình **tập hợp** và **tia số/trục số nguyên**. Chương nào cần hình mới thì phải dựng hình đó **trước khi soạn chương ấy**.

| Hình mẫu | Dùng cho | Ưu tiên |
|---|---|---|
| Thanh/hình tròn chia phần | Phân số (6.VI), tỉ số (6.VII) | Cao |
| Trục số bước tùy chọn (0,1; 1/2) | Số thập phân (6.VII), số hữu tỉ, số thực (7.I–II) | Cao |
| Hình học JSXGraph: điểm, đường, tia, góc, tam giác, tứ giác | 6.VIII, 7.III–IV, 7.IX, 8.III–IV, 8.IX, 9.IV | Cao (cần nhiều nhất) |
| Mặt phẳng tọa độ, đồ thị | 8.VII, 9.VI | Trung bình |
| Biểu đồ tranh/cột/quạt/đoạn thẳng | 6.IX, 7.V, 8.V, 9.VII | Trung bình |
| Lưới ô vuông (chu vi, diện tích, đối xứng) | 6.IV–V | Trung bình |
| Đường tròn | 9.V, 9.IX | Thấp (học kì II lớp 9) |

Chưa có hình mẫu thì tạm dùng hình TikZ tĩnh qua `\hinh{…}` (đã có đường dựng hình), không chặn việc soạn.

## 6. Thứ tự và nhịp

- **Chương thử: Chương I lớp 6** (7 bài, 28 trạm). Đã có Bài 1–3 làm mẫu, chỉ cần hình đã có sẵn. Chạy hết quy trình trên chương này để đo thời gian thật, rồi chỉnh lại kế hoạch.
- **Sau đó đi trước lịch dạy 1–2 tuần.** Mỗi khối soạn chương sắp dạy trên lớp, để bài nào ra là dùng được ngay. Các chương đã dạy qua thì lấp sau, dùng để ôn.
- **Nhịp đề xuất: 2 chương/tuần** (mỗi chương thầy thử khoảng 1 giờ). Như vậy 39 chương mất khoảng 20 tuần. Chọn nhịp 3 chương/tuần thì còn khoảng 13 tuần.

## 7. Theo dõi

Bảng tiến độ đặt ở cuối file này. Mỗi chương một dòng, ghi trạng thái: khung đã chốt · đã soạn · đã kiểm · thầy đã thử · đã đẩy · đã giao.

| Chương | Trạm | Trạng thái | Ghi chú |
|---|---|---|---|
| 6.I Tập hợp các số tự nhiên | 28 | Bài 1–3 có bản nháp | Chương thử |
