# Dạy học sinh trình bày tự luận: nghiên cứu và đề xuất

Lập ngày 30/11/2026, theo yêu cầu của thầy Linh. Chưa làm mã; chờ thầy chọn hướng.

## 1. App đang có gì

Chặng **Tự luận** (`client/tuluan.js`, cú pháp `docs/tu-luan/yeu-cau-gemini.md`) dạy theo chat. Mỗi bước có trình tự:
1. Cherry nêu mục tiêu và hướng (`\huong`).
2. Học sinh **tự viết vào vở**. Bí thì bấm "Tớ bí rồi" để xem gợi ý (`\goiy`).
3. Học sinh trả lời một câu kiểm tra kết quả của bước (`\kiemtra`).
4. App hiện **dòng trình bày mẫu** để học sinh so với vở.

Cuối bài có bảng tự kiểm 4 ý: có lý do, có "Gọi …", có đối chiếu điều kiện, có "Vậy …".

**Chỗ hở:**
- App không biết học sinh đã viết gì vào vở. Phần trình bày (thứ tự lập luận, căn cứ, câu kết luận) không được luyện bằng thao tác trên màn hình, học sinh chỉ đọc dòng mẫu rồi tự so.
- Học sinh yếu dễ bấm "viết xong" mà không viết. Học sinh khá thì phải xem lại mẫu ngay cả khi đã viết đúng.

## 2. Nghiên cứu nói gì

| Cách | Kết quả chính | Áp dụng |
|---|---|---|
| **Ví dụ mẫu rồi rút dần bước** (worked examples, *backward fading*: Renkl, Atkinson và cộng sự 2002–2004) | Chuyển từ xem mẫu sang tự giải mượt hơn đưa ngay bài tự làm. Rút từ bước cuối lên ("bỏ trống bước cuối, rồi hai bước cuối…") cho kết quả tốt với kỹ năng toán thuần. | Mỗi lần làm lại một bài, app bỏ trống thêm bước, bắt đầu từ bước cuối. |
| **Xếp dòng lời giải** (Proof Blocks, Poulsen và cộng sự 2022–2023, kiểu bài Parsons) | Trong thử nghiệm ngẫu nhiên, sinh viên học được ngang với tự viết chứng minh nhưng mất ít thời gian hơn nhiều. Hiệu quả hơn khi đã đọc tài liệu hay mẫu trước. Thêm dòng nhiễu có thể giúp thêm, nhưng chưa có ý nghĩa thống kê. | Kéo các dòng trình bày (đã có sẵn trong `\buocgiai`) vào đúng thứ tự. Chấm theo quan hệ phụ thuộc nên nhiều thứ tự đúng đều được nhận. |
| **Tìm lỗi trong bài giải sai** (erroneous examples, Adams và cộng sự 2014; McLaren, Adams, Mayer 2015: học sinh lớp 6–8, số thập phân) | Kiểm tra ngay sau học không hơn tự giải. Kiểm tra sau một tuần thì hơn rõ (d = 0,62 và 0,33). Học sinh thích hoạt động này ít hơn. | "Bài làm của bạn Bơ": chạm dòng sai, chọn lỗi. Chỉ dùng vừa phải, gắn với nhân vật cho đỡ chán. |
| **Tự giải thích từng dòng** (Hodds, Alcock, Inglis 2014, *JRME* 45(1)) | Học sinh được hướng dẫn "dòng này suy ra từ đâu" hiểu chứng minh tốt hơn, cách đọc giống chuyên gia hơn. Hiệu quả còn sau gần 3 tuần. | Sau dòng mẫu, hỏi "Vì sao có dòng này?" và cho chọn căn cứ: c.g.c, định lí, giả thiết, bước trước… |

Lưu ý: các nghiên cứu này làm ở Mỹ, Anh, Đức, phần lớn với học sinh lớn tuổi hơn hoặc sinh viên. Chỉ có nghiên cứu tìm lỗi là làm với học sinh THCS. Nên làm thử, rồi xem số liệu học sinh trong app.

## 3. Đề xuất: thang 5 mức cho mỗi bài tự luận

Lần làm đầu ở mức 1. Mỗi lần làm lại tăng một mức. Học sinh khá có thể bấm "Tự viết luôn" để nhảy thẳng lên mức 5.

| Mức | Học sinh làm | Soạn thêm |
|---|---|---|
| 1. **Xem mẫu và giải thích** | Như hiện nay, thêm câu "Vì sao có dòng này?" (chọn căn cứ) ở 1–2 dòng then chốt | Không. App lấy `{vì sao}` của `\buocgiai` làm đáp án đúng, các căn cứ khác trong bài làm phương án nhiễu |
| 2. **Xếp dòng** | Các dòng trình bày của một câu bị xáo trộn; học sinh kéo vào đúng thứ tự (chạm chọn → Kiểm tra) | Không: lấy dòng từ `\buocgiai`. Tuỳ chọn `\nhieu{…}`: 1 dòng nhiễu (lỗi hay gặp) |
| 3. **Điền khung** | Lời giải có chỗ trống, rút dần từ cuối: chọn từ nối (Xét, Ta có, Suy ra, Vậy), chọn căn cứ trong ngoặc, chọn câu kết luận | Không (tự sinh từ `\buocgiai`) |
| 4. **Sửa bài bạn Bơ** | Đọc bài làm có 1–2 lỗi trình bày, chạm dòng sai, chọn lỗi gì | Có: `\baisai{k}{dòng sai}{lỗi gì}` thay cho dòng của bước k |
| 5. **Tự viết** | Viết vở như hiện nay, so mẫu, tự chấm theo bảng kiểm | Không |

Sao của bài tự luận tính theo mức cao nhất học sinh tự làm đúng, để khuyến khích đi lên mức tự viết.

**Ưu điểm lớn:** mức 1, 2, 3, 5 **tự sinh từ bài tự luận đã soạn**, nên mọi bài cũ có ngay 4 mức mà không phải soạn lại. Chỉ mức 4 cần soạn thêm một dòng cho mỗi lỗi.

## 4. Khung câu trình bày

Một thẻ "Khung trình bày" hiện ở đầu bài, và dùng làm thẻ kéo ở mức 2–3. Mỗi dạng bài một khung chuẩn THCS (sách KNTT):

- **Chứng minh hai tam giác bằng nhau:** Xét $\triangle ABC$ và $\triangle DEF$ có: … (gt); … (cmt); … (cạnh chung). Do đó $\triangle ABC=\triangle DEF$ (c.g.c). Suy ra … (hai góc tương ứng).
- **Giải bài toán bằng cách lập phương trình / hệ:** Gọi … là … (đơn vị, điều kiện). Biểu diễn các đại lượng khác. Lập phương trình. Giải. Đối chiếu điều kiện. Vậy …
- **Rút gọn biểu thức:** Điều kiện xác định. Biến đổi từng bước. Vậy $P=…$ với ….
- **Tính, chứng minh đẳng thức:** Ta có … = … = …. Vậy ….

Khung soạn một lần cho mỗi dạng bài, đặt trong một tệp dùng chung. Mỗi bài tự luận chỉ ghi tên khung, ví dụ `\khung{tam-giac-bang-nhau}`.

## 5. Dùng chung với trạm kỹ năng

Thao tác "xếp dòng" và "điền khung" cũng dùng được trong chat của trạm, ví dụ Toán 7 Bài 13 trạm 5 "Trình bày chứng minh c.c.c". Bản thử bản đồ trạm trước đây đã có kéo thả xếp thẻ lời giải, nhưng bộ chat chưa có lệnh tương ứng. Có thể thêm lệnh `\xepdong{lệnh}{dòng 1 \\ dòng 2 \\ …}` cho trạm.

## 6. Ảnh vở và AI nhận xét (để sau)

Học sinh chụp vở, AI đọc và nhận xét phần trình bày. Đây là phản hồi thật trên chính bài viết, nhưng có những chỗ cần cân nhắc:
- Mỗi lần nhận xét tốn phí gọi AI.
- Ảnh vở là dữ liệu của học sinh, cần thầy và phụ huynh đồng ý.
- Chữ viết tay và hình vẽ dễ bị đọc sai.
- App đang tránh gọi máy chủ nhiều (Supabase đã cảnh báo).

Nên làm thử với một nhóm nhỏ sau khi có các mức 1–5.

## 7. Thứ tự làm đề xuất

1. **Mức 2 Xếp dòng**, tự sinh từ `\buocgiai`. Không phải soạn thêm và có bằng chứng tốt nhất. Làm bản thử trong artifact để thầy dùng thử trên điện thoại.
2. **Mức 1 "Vì sao có dòng này?"** và **mức 3 Điền khung**.
3. **Khung câu** cho 4 dạng ở mục 4.
4. **Mức 4 Sửa bài bạn Bơ** (cần soạn `\baisai`).
5. Lệnh `\xepdong` trong trạm.
6. Ảnh vở và AI: thử với nhóm nhỏ.

## Nguồn

- Poulsen và cộng sự, *Efficiency of Learning from Proof Blocks Versus Writing Proofs*, SIGCSE 2023: https://arxiv.org/pdf/2211.09609 ; công cụ Proof Blocks: https://arxiv.org/abs/2106.11032 ; dòng nhiễu: https://arxiv.org/pdf/2311.00792
- McLaren, Adams, Mayer 2015, *Delayed learning effects with erroneous examples*: https://www.cs.cmu.edu/~bmclaren/projects/AdaptErrEx/publications.html
- Hodds, Alcock, Inglis 2014, *Self-explanation training improves proof comprehension*, JRME 45(1): https://mjinglis.github.io/files/JRME_SelfExpl_Paper.pdf
- Renkl, Atkinson và cộng sự, fading worked examples: https://faculty.engineering.asu.edu/mre/wp-content/uploads/sites/31/2020/02/Exp_Rev_LI06.pdf
