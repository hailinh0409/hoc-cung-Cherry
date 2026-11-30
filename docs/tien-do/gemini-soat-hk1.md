# Gemini soát toàn bộ nội dung HK I (78 bài trạm)

Phiên gemini-soat, 01/12/2026. **Chưa sửa file `.tex` nào.** Sửa khi thầy duyệt (mỗi file chạy `node scripts/kiem-tram.mjs <file>` tới 0 lỗi).

## Cách làm
- Mỗi bài một cuộc trò chuyện mới trên gemini.google.com (mô hình "Phân tích sâu hơn", mức Trung bình). Mỗi lần gửi cùng một khuôn câu hỏi: đóng vai giáo viên Toán THCS, bám SGK Kết nối tri thức, kèm danh sách các quyết định thầy đã chốt.
- Nội dung gửi: chủ đề, khối `lythuyet`, toàn bộ phần chat từng trạm (lời Cherry, thẻ, hình, Thử ngay) và các câu lấy sao **không có tham số**. Câu có tham số `%@` đã lược, nên **Gemini chưa soát các câu này**.
- Tôi kiểm lại từng góp ý kiến thức trên file (số dòng `d…` lấy theo file hiện tại), rồi xếp vào một trong ba loại: **Đúng**, **Sai** (Gemini nhầm) hoặc **Cần thầy quyết**. Góp ý đi ngược quyết định thầy đã chốt (câu treo ở trạm 1, cho sẵn giá trị máy tính, độ dài thẻ của k7-b2…) chỉ được ghi chú.
- Chi tiết sư phạm và độ hấp dẫn của từng bài: [gemini-soat-hk1-chi-tiet.md](gemini-soat-hk1-chi-tiet.md).

## Kết luận nhanh
1. **Không có đáp án hay lời giải Thử ngay nào sai toán.** Có **1 lỗi nặng** đã xác minh: k6-b2, lời nhắc "Mỗi lớp phải đủ ba chữ số" mâu thuẫn với chính thẻ Tách lớp. Có khoảng **80 lỗi nhẹ**, phần lớn thuộc ba nhóm:
   - Thẻ quy tắc thiếu chủ ngữ hoặc đối tượng. Điều kiện chỉ nằm ở tiêu đề thẻ, ví dụ "Bỏ ngoặc, giữ nguyên dấu…" mà không nói "khi ngoặc có dấu + đằng trước". Đây là vi phạm luật "mệnh đề đủ ý".
   - Thẻ chỉ gọi tên tính chất, không ghi đẳng thức, trong khi câu hỏi lại bắt nhận ra đẳng thức đó.
   - Số liệu hoặc hình không khớp: k6-b19 đường chéo 144 cm; k8-b9 hình 6x²+9x khác ví dụ 3x²+6x; k8-b20 lưu ý nói "biểu đồ cột" nhưng hình là đoạn thẳng.
2. **Gemini hay báo "NẶNG" quá tay.** Có khoảng 20 lần nó báo nặng nhưng tôi chỉ xác nhận 1. Có 26 góp ý tôi xếp vào loại Sai, trong đó có 4 lần Gemini đọc nhầm đáp án hoặc cú pháp: k7-b17 `dung=2,4,6`, k8-b2 lời nhắc 68 nghìn, k9-b4 Đ/S, k8-b15 thẻ Thalès.
3. **Điểm Gemini trung bình:**

   | Khối | Sư phạm | Hấp dẫn |
   |---|---|---|
   | Lớp 6 | 3,8 | 3,8 |
   | Lớp 7 | 4,1 | 3,9 |
   | Lớp 8 | 4,2 | 3,9 |
   | Lớp 9 | 4,1 | 3,9 |

   Thấp nhất (3–3,5): k7-b2 (cả bài không có hình), k8-b2, k9-b6, k9-b10, k6-b1/b3/b4/b5/b11/b12/b13/b17/b20.
4. **Một số chỗ "THIẾU NẶNG" của đợt sư phạm 2 vẫn còn nguyên**, và Gemini nêu lại độc lập: k6-b20 T4, k7-b2 T3, k8-b7 T1, k8-b12 T2, k8-b15 T2, k9-b4 T4 (hình bỏ bước khử mẫu), k9-b6 T1. Nếu thầy đã duyệt đợt 2 thì nên sửa luôn.

## Bảng tổng
KT nặng/nhẹ là số lỗi kiến thức **đã xác minh Đúng**, không phải số Gemini báo. Điểm do Gemini chấm (1–5).

| Bài | Tên bài | KT nặng | KT nhẹ | Sư phạm | Hấp dẫn |
|---|---|---|---|---|---|
| k6-b1 | Tập hợp | 0 | 2 | 3.5 | 4 |
| k6-b2 | Cách ghi số tự nhiên | 1 | 2 | 4 | 3.5 |
| k6-b3 | Thứ tự trong tập hợp các số tự nhiên | 0 | 4 | 3.5 | 3.5 |
| k6-b4 | Phép cộng và phép trừ số tự nhiên | 0 | 2 | 3.5 | 3.5 |
| k6-b5 | Phép nhân và phép chia số tự nhiên | 0 | 2 | 3.5 | 3.5 |
| k6-b6 | Lũy thừa với số mũ tự nhiên | 0 | 2 | 4 | 4 |
| k6-b7 | Thứ tự thực hiện các phép tính | 0 | 1 | 4.5 | 4 |
| k6-b8 | Quan hệ chia hết và tính chất | 0 | 3 | 4 | 4 |
| k6-b9 | Dấu hiệu chia hết | 0 | 2 | 4 | 3.5 |
| k6-b10 | Số nguyên tố | 0 | 2 | 4 | 4 |
| k6-b11 | Ước chung. Ước chung lớn nhất | 0 | 2 | 3.5 | 4 |
| k6-b12 | Bội chung. Bội chung nhỏ nhất | 0 | 4 | 3.5 | 4 |
| k6-b13 | Tập hợp các số nguyên | 0 | 3 | 3.5 | 3.5 |
| k6-b14 | Phép cộng và phép trừ số nguyên | 0 | 2 | 4 | 4 |
| k6-b15 | Quy tắc dấu ngoặc | 0 | 3 | 4 | 4 |
| k6-b16 | Phép nhân số nguyên | 0 | 4 | 4 | 3.5 |
| k6-b17 | Phép chia hết. Ước và bội của một số nguyên | 0 | 2 | 3.5 | 3.5 |
| k6-b18 | Hình tam giác đều. Hình vuông. Hình lục giác đều | 0 | 1 | 4 | 4 |
| k6-b19 | Hình chữ nhật. Hình thoi. Hình bình hành. Hình thang cân | 0 | 3 | 4 | 3.5 |
| k6-b20 | Chu vi và diện tích của một số tứ giác đã học | 0 | 2 | 3.5 | 4 |
| k6-b21 | Hình có trục đối xứng | 0 | 3 | 4.5 | 4 |
| k6-b22 | Hình có tâm đối xứng | 0 | 2 | 4 | 4 |
| **Lớp 6** | 22 bài | **1** | **53** | **3,8** | **3,8** |
| k7-b1 | Tập hợp các số hữu tỉ | 0 | 3 | 4 | 4 |
| k7-b2 | Cộng, trừ, nhân, chia số hữu tỉ | 0 | 0 | 4 | 3 |
| k7-b3 | Lũy thừa với số mũ tự nhiên của một số hữu tỉ | 0 | 1 | 4 | 4 |
| k7-b4 | Thứ tự thực hiện các phép tính. Quy tắc chuyển vế | 0 | 1 | 4 | 4 |
| k7-b5 | Làm quen với số thập phân vô hạn tuần hoàn | 0 | 0 | 4.5 | 4 |
| k7-b6 | Số vô tỉ. Căn bậc hai số học | 0 | 0 | 4 | 4 |
| k7-b7 | Tập hợp các số thực | 0 | 0 | 4 | 4 |
| k7-b8 | Góc ở vị trí đặc biệt. Tia phân giác của một góc | 0 | 0 | 4 | 3.5 |
| k7-b9 | Hai đường thẳng song song và dấu hiệu nhận biết | 0 | 0 | 4 | 4 |
| k7-b10 | Tiên đề Euclid. Tính chất của hai đường thẳng song song | 0 | 2 | 4.5 | 4.5 |
| k7-b11 | Định lí và chứng minh định lí | 0 | 2 | 4 | 4 |
| k7-b12 | Tổng các góc trong một tam giác | 0 | 0 | 4.5 | 4 |
| k7-b13 | Hai tam giác bằng nhau. Trường hợp bằng nhau thứ nhất | 0 | 1 | 4.5 | 4 |
| k7-b14 | Trường hợp bằng nhau thứ hai và thứ ba của tam giác | 0 | 0 | 4 | 4 |
| k7-b15 | Các trường hợp bằng nhau của tam giác vuông | 0 | 0 | 4 | 4 |
| k7-b16 | Tam giác cân. Đường trung trực của đoạn thẳng | 0 | 1 | 4 | 4 |
| k7-b17 | Thu thập và phân loại dữ liệu | 0 | 0 | 3.5 | 3.5 |
| k7-b18 | Biểu đồ hình quạt tròn | 0 | 0 | 4.5 | 4 |
| k7-b19 | Biểu đồ đoạn thẳng | 0 | 0 | 4 | 4 |
| **Lớp 7** | 19 bài | **0** | **11** | **4,1** | **3,9** |
| k8-b1 | Đơn thức | 0 | 2 | 4.5 | 4.2 |
| k8-b2 | Đa thức | 0 | 0 | 3.5 | 3 |
| k8-b3 | Phép cộng và phép trừ đa thức | 0 | 0 | 4.5 | 4 |
| k8-b4 | Phép nhân đa thức | 0 | 0 | 4 | 3.5 |
| k8-b5 | Phép chia đa thức cho đơn thức | 0 | 2 | 3.5 | 3.5 |
| k8-b6 | Hiệu hai bình phương. Bình phương của một tổng hay một hiệu | 0 | 0 | 4 | 4 |
| k8-b7 | Lập phương của một tổng hay một hiệu | 0 | 1 | 4 | 3.5 |
| k8-b8 | Tổng và hiệu hai lập phương | 0 | 1 | 4 | 4 |
| k8-b9 | Phân tích đa thức thành nhân tử | 0 | 1 | 4 | 4 |
| k8-b10 | Tứ giác | 0 | 0 | 4.5 | 4 |
| k8-b11 | Hình thang cân | 0 | 1 | 4.5 | 4 |
| k8-b12 | Hình bình hành | 0 | 0 | 4 | 4 |
| k8-b13 | Hình chữ nhật | 0 | 0 | 4.5 | 4.2 |
| k8-b14 | Hình thoi và hình vuông | 0 | 1 | 4.5 | 4 |
| k8-b15 | Định lí Thalès trong tam giác | 0 | 0 | 4 | 4 |
| k8-b16 | Đường trung bình của tam giác | 0 | 0 | 4.5 | 4 |
| k8-b17 | Tính chất đường phân giác của tam giác | 0 | 1 | 4.5 | 4.5 |
| k8-b18 | Thu thập và phân loại dữ liệu | 0 | 0 | 4 | 4 |
| k8-b19 | Biểu diễn dữ liệu bằng bảng, biểu đồ | 0 | 0 | 4 | 3.5 |
| k8-b20 | Phân tích số liệu thống kê dựa vào biểu đồ | 0 | 1 | 4.5 | 4 |
| **Lớp 8** | 20 bài | **0** | **11** | **4,2** | **3,9** |
| k9-b1 | Khái niệm phương trình và hệ hai phương trình bậc nhất hai ẩn | 0 | 0 | 4 | 4 |
| k9-b2 | Giải hệ hai phương trình bậc nhất hai ẩn | 0 | 0 | 4 | 4 |
| k9-b3 | Giải bài toán bằng cách lập hệ phương trình | 0 | 1 | 4 | 3.5 |
| k9-b4 | Phương trình quy về phương trình bậc nhất một ẩn | 0 | 1 | 4 | 4 |
| k9-b5 | Bất đẳng thức và tính chất | 0 | 0 | 4.5 | 4 |
| k9-b6 | Bất phương trình bậc nhất một ẩn | 0 | 0 | 3.5 | 3.5 |
| k9-b7 | Căn bậc hai và căn thức bậc hai | 0 | 1 | 4 | 4 |
| k9-b8 | Khai căn bậc hai với phép nhân và phép chia | 0 | 0 | 4 | 4 |
| k9-b9 | Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai | 0 | 0 | 4 | 3.5 |
| k9-b10 | Căn bậc ba và căn thức bậc ba | 0 | 0 | 3.5 | 3.5 |
| k9-b11 | Tỉ số lượng giác của góc nhọn | 0 | 0 | 4.5 | 4 |
| k9-b12 | Một số hệ thức giữa cạnh, góc trong tam giác vuông và ứng dụng | 0 | 0 | 4.5 | 4 |
| k9-b13 | Mở đầu về đường tròn | 0 | 1 | 4.2 | 3.8 |
| k9-b14 | Cung và dây của một đường tròn | 0 | 0 | 4 | 4 |
| k9-b15 | Độ dài của cung tròn. Diện tích hình quạt tròn và hình vành khuyên | 0 | 1 | 4.5 | 4 |
| k9-b16 | Vị trí tương đối của đường thẳng và đường tròn | 0 | 0 | 4 | 4 |
| k9-b17 | Vị trí tương đối của hai đường tròn | 0 | 0 | 4 | 4 |
| **Lớp 9** | 17 bài | **0** | **5** | **4,1** | **3,9** |

## Góp ý sư phạm lặp lại ở nhiều bài

**SP1. Dùng khái niệm hoặc kí hiệu trước khi dạy** (nhiều nhất, và nặng nhất):
- k6-b1: ℕ dùng suốt T3, đến T4 mới định nghĩa.
- k6-b3: kí hiệu ≤ xuất hiện ở T2 và ở hình T4 trước thẻ.
- k6-b11: lời nhắc dùng "bội chung", khái niệm của Bài 12.
- k6-b12: câu BC(4,6) = B(12) đặt ở T1, trước khi học BCNN.
- k6-b13: hình bắt "chạm số đối" trước khi định nghĩa số đối.
- k6-b16: (−5)² chưa dạy.
- k6-b17: 0:b, "±1 là ước của mọi số" chỉ có trong `\tomtat`.
- k6-b2: quy tắc hệ thập phân chỉ có trong khối `lythuyet`.
- k6-b8: "tổng nhiều số hạng" chỉ có trong `\tomtat`.
- k7-b1: chỉ dạy phân số nhưng câu hỏi có số thập phân.
- k8-b3: biểu thức A, B chỉ có trong `lythuyet`.

Cách sửa: đưa thẻ lên trước hình, hoặc đổi câu hỏi. Đây đúng là luật đợt 2 đã đề nghị: "mọi thứ câu lấy sao cần phải có trong chat".

**SP2. Thẻ không ghi đẳng thức hoặc thiếu chủ ngữ, điều kiện chỉ ở tiêu đề:**
- Thẻ chỉ gọi tên tính chất, không ghi đẳng thức: k6-b4, k6-b5, k6-b16 (giao hoán, kết hợp, phân phối).
- Điều kiện chỉ nằm ở tiêu đề thẻ, thân thẻ là câu cụt: k6-b14, k6-b15, k6-b16.
- Hằng đẳng thức thiếu "với hai biểu thức tùy ý A, B": k8-b6, k8-b7, k8-b8.

Câu hỏi lại kiểm tra đúng những chỗ đó. Sửa hàng loạt được, vì mỗi thẻ chỉ thêm khoảng 5–8 chữ.

**SP3. Thiếu Thử ngay cho biến thể hoặc chiều ngược mà câu lấy sao có:**
- k6-b4: x − a = b, ngoặc chứa x.
- k6-b5: a : x = b, a·x + b = c.
- k6-b14: (−3) − 5; dương + âm.
- k6-b6: 1ⁿ, a^m·a.
- k6-b9: tìm hai chữ số, chia hết cho 5 nhưng không cho 2.
- k8-b13: hỏi ngược trung tuyến → cạnh huyền.
- k9-b2: nhân hệ số trước khi cộng đại số.
- k9-b17: cho R, r, d rồi kết luận vị trí.
- k7-b13, k7-b14: có ví dụ mẫu chứng minh nhưng không có Thử ngay "điền bước hoặc lí do".

**SP4. Lời giải mẫu hình học bỏ bước hoặc ghi căn cứ sai chỗ:**
- k7-b11: "(kề bù)" gắn sai chỗ, thiếu "(tia phân giác)". Đây là bài dạy chứng minh nên ảnh hưởng nhiều nhất.
- k8-b11: từ AC = BD nhảy thẳng sang OA = OB.
- k8-b12: thiếu bước EB = AB − AE.
- k9-b9: thiếu bước 2(√3+1)/2.
- k9-b12: ví dụ "giải tam giác" thiếu cạnh còn lại.
- k9-b16: dừng ở 64, chưa lấy căn.
- k9-b6: nhảy từ x ≤ 12,5 sang "12 quyển".
- k9-b11: góc 30° nhảy từ "tam giác đều" sang AC = ½CC'.

**SP5. Hình lộ đáp án hoặc tô sẵn trước khi chạm:**
- k7-b8: ghi sẵn cả hai số đo 40°.
- k7-b15: đánh dấu sẵn góc B.
- k8-b7: tô sẵn màu hai hạng tử.
- k8-b11: tô sẵn vùng.
- k8-b12: gợi ý "cùng nằm trên AC".
- k7-b6: chỉ có 1/5 thẻ đúng nên dễ đoán.

**SP6. Thiếu `\nhac` cho lựa chọn sai dễ gặp trên hình:** k6-b9 (0, 9), k6-b17 (±4, ±5), k6-b18, k6-b19 (BC), k6-b20, k7-b9, k8-b15, k8-b20 (năm 2020). Có thể cho `kiem-tram` cảnh báo khi hình `thao=chon` có ít `\nhac` hơn số phương án sai.

**SP7. Mục tiêu trạm và Thử ngay lệch nhau:**
- k6-b18 T3, k6-b19 T5: mục tiêu là thứ tự bước vẽ, nhưng Thử ngay hỏi độ dài.
- k6-b20 T4: mục tiêu là trừ cổng, lát gạch, nhưng Thử ngay lặp lại kĩ năng T1.
- k8-b17 T3: mục tiêu có "hiệu chu vi" nhưng không câu nào luyện.
- k8-b20 T3: mục tiêu có "% sai trên biểu đồ quạt" nhưng không câu nào luyện.
- k9-b14 T3: có "cung bị chắn" trong mục tiêu nhưng không câu nào luyện.

## Góp ý về độ hấp dẫn lặp lại ở nhiều bài

**HD1. Cherry "biến mất" ở trạm giữa.** Rất nhiều bài có trạm 2 hoặc 3 không có câu Cherry nào, vào thẳng thẻ hoặc hình:
- Lớp 6: b3, b4, b5, b6, b8, b10, b11, b12, b13, b17, b19, b21, b22.
- Lớp 7: b2, b4, b5, b8.
- Lớp 8: b3, b5, b11, b19.
- Lớp 9: b2, b3, b8, b13.

Gemini cho đây là lý do chính khiến điểm hấp dẫn dừng ở mức khoảng 3,8. Điều này trùng với A4 của đợt sư phạm 1, và đến nay vẫn chưa sửa.

**HD2. Trạm không có hình hoặc có hình mà không có thao tác:**
- k7-b2: cả bài không có hình.
- Các trạm không có hình: k6-b2 T4, k6-b3 T2, k6-b5 T3, k6-b20 T1, k7-b5 T2, k7-b17 T2, k8-b5 T2.
- Có hình nhưng không có `\lamhinh`: k8-b1 T4, k8-b14 T2–T3, k8-b2 T2–T3.

**HD3. Khuôn lặp, đoán trước được:**
- Mỗi trạm đều "chạm → thẻ → Thử ngay → 5 câu".
- Hai, ba câu Thử ngay cùng dạng đứng liền nhau (k7-b10, k7-b11, k8-b3, k8-b4, k8-b8, k8-b13, k8-b17, k9-b14, k9-b4).
- Trạm sau lặp nguyên hình của trạm trước (k6-b2 T3, k6-b15 T1–T2, k7-b14 c.g.c → g.c.g).
- Lời khen `\lamhinh` gần như luôn là "Chuẩn!".

**HD4. Dồn chữ.** Có 2–4 thẻ đứng liền nhau trước lượt chạm đầu tiên: k6-b8 T2, k6-b11 T2 (6 khối), k6-b16 T4, k6-b17 T1, k6-b21 T2, k7-b6 T2, k8-b18 T2, k9-b10 T1.

**HD5. Câu treo mở bài bị bỏ lửng quá lâu.** Gemini nêu ở khoảng 15 bài. Luật "treo ở T1, giải ở trạm cuối" vẫn giữ. Vấn đề là ở T1 không có câu nào "hẹn" lại, và các trạm giữa không nhắc tình huống, nên học sinh quên mất. Ví dụ: k6-b9 (245 bạn), k6-b12 (đèn nháy), k7-b2 (thùng gạo), k7-b4 (bút + tẩy), k9-b6 (mua vở), k9-b13 (tâm tấm bìa).

**HD6. Kết bài hụt.** Sau câu lấy sao cuối, bài dừng luôn, không có câu khép tình huống hay lời khen hoàn thành (k6-b3, k6-b4, k6-b14, k7-b7, k9-b10…).

## 8 đề xuất lớn để giữ chân học sinh (cho cả app)

1. **Chuẩn nhịp một trạm, và cho `kiem-tram` cảnh báo tự động.** Mỗi trạm có:
   - một câu Cherry mở trạm,
   - ít nhất một thao tác chạm hoặc kéo trước thẻ đầu tiên,
   - không quá 2 khối chữ liền nhau,
   - không quá 2 câu Thử ngay cùng dạng liền nhau.

   Bốn điều này máy kiểm được, và sửa được cả HD1, HD2, HD4 mà không cần đọc tay 288 trạm.
2. **Câu đố của Cherry thành nhiệm vụ nhìn thấy được.**
   - Câu treo ở T1 được ghim thành một thẻ nhỏ "Câu đố: … (giải ở trạm cuối)" ở đầu màn chat của mọi trạm.
   - Trạm cuối có màn "Giải xong câu đố!", hiện lại câu hỏi và đáp án.

   Cách này chữa HD5 và HD6 ở tầng app, không phải sửa từng bài.
3. **Lời khen và phản hồi đa dạng ở tầng app.**
   - App chọn ngẫu nhiên một câu trong bộ 8–10 lời khen ngắn thay cho "Chuẩn!" cố định. Khi bài soạn ghi lời khen riêng thì app giữ lời đó.
   - Đếm chuỗi đúng liên tiếp ("3 câu liền rồi!").
   - Sau câu lấy sao cuối của mỗi trạm, Cherry nói một câu chốt trạm.
4. **Thêm dạng tương tác "Bắt lỗi sai".** Mỗi bài có ít nhất một màn trong đó "bạn Nam làm thế này" và học sinh chạm vào bước sai. Dạng này phá khuôn lặp (HD3), luyện đúng các bẫy Gemini chỉ ra nhiều lần (số 0, đổi dấu, quên mũ 1, nhầm cạnh tương ứng, căn cứ chứng minh) và rất hợp lớp 7–9 hình học (SP4).
5. **Gọi lại bài trước ở đầu bài mới.** Câu Cherry đầu tiên, hoặc một Thử ngay "Nhớ không?", lấy đúng một ý của bài trước mà bài này cần. Ví dụ k6-b14 gọi lại số đối, k8-b6 gọi lại nhân đa thức, k9-b7 gọi lại lũy thừa. Có thể dùng sẵn cơ chế ôn ngắt quãng (`lib/srs.js`) để chọn ý học sinh từng làm sai.
6. **Kiểm máy "dùng trước khi dạy".** Script quét các kí hiệu và thuật ngữ trong câu hỏi, lời nhắc, lời giải (ℕ, ≤, ±, Ư, BC, BCNN, số đối, bội chung, cung bị chắn, "phân tích triệt để"…), rồi đối chiếu với thẻ và lời Cherry ở cùng trạm và các trạm trước. Danh sách lọc ra để người đọc lại. Đây là cách duy nhất để chặn SP1 cho học kỳ II.
7. **Quy ước hình không lộ đáp án.**
   - Trong hình `thao=chon`, kí hiệu bằng nhau, màu và số đo của đối tượng cần tìm chỉ hiện sau khi học sinh chạm đúng.
   - `kiem-tram` cảnh báo khi đối tượng thuộc `dung=` đã mang kí hiệu (`:1`, `do`) từ đầu.
8. **Chia chặng 5 câu lấy sao.** Sau câu 3, Cherry chen một câu động viên hoặc một mẹo ngắn. Ở câu cuối mỗi bài, hiện sao vừa đạt kèm một câu gắn tình huống ("Đã đủ sao để giúp Bình tính tiền rồi!").

## Lỗi kiến thức đã xác minh ĐÚNG, kèm đề xuất sửa
Tiền tố `T…` là số trạm, `d…` là số dòng trong file `.tex` (bài chuẩn k6-b1, k6-b3 nằm ở `docs/ban-do-tram/`, các bài khác ở `hoc-cung-cherry/ngan-hang/tram/lopN/`).

#### k6-b1 Tập hợp
- **nhẹ** · T4 d198 `\dinhnghia{ℕ và ℕ*}` chỉ có hai đẳng thức, thiếu lời → "Tập hợp các số tự nhiên kí hiệu là $\mathbb N$: … \ Tập hợp các số tự nhiên khác $0$ kí hiệu là $\mathbb N^*$: …"
- **nhẹ** · T3 d139 `\luuy` "bỏ/lấy số đầu mút": "đầu mút" lạ với HS lớp 6, chưa đọc nghĩa $\le$, $\ge$ → "$x<a$, $x>a$: không lấy $a$. \ $x\le a$ (nhỏ hơn hoặc bằng), $x\ge a$ (lớn hơn hoặc bằng): lấy cả $a$."

#### k6-b2 Cách ghi số tự nhiên
- **NẶNG** · T1 d37 phương án $30\,520$: `\sai{Mỗi lớp phải đủ ba chữ số.}` mâu thuẫn thẻ "Tách lớp" (lớp ngoài cùng trái có thể ít hơn ba chữ số) → `\sai{Lớp nghìn là "ba trăm linh năm": $305$.}`
- **nhẹ** · T4 d212 `\dinhnghia{Chữ số La Mã}` gọi cả IV, IX là "chữ số" → đổi tiêu đề "Số La Mã từ $1$ đến $30$": "Dùng ba chữ số $\mathrm I=1$, $\mathrm V=5$, $\mathrm X=10$ và hai thành phần đặc biệt $\mathrm{IV}=4$, $\mathrm{IX}=9$. …"
- **nhẹ** · T4 d213 `\luuy` thiếu "V không viết lặp, không đứng trước X" trong khi Đ/S d260 hỏi $\mathrm{VX}$ → thêm "$\mathrm V$ chỉ viết một lần, không đứng trước $\mathrm X$."

#### k6-b3 Thứ tự trong tập hợp các số tự nhiên
- **nhẹ** · T2 d83 `\quytac{So sánh}` thiếu đối tượng → "Trong hai số tự nhiên khác nhau, số nào có nhiều chữ số hơn thì lớn hơn. \\ Hai số tự nhiên có cùng số chữ số: so từng cặp chữ số cùng hàng, từ trái sang phải; ở cặp khác nhau đầu tiên, số có chữ số lớn hơn thì lớn hơn."
- **nhẹ** · T3 d139 `\quytac{Liền trước, liền sau}` → "Với số tự nhiên $a$: số liền sau của $a$ là $a+1$. \\ Số liền trước của $a$ ($a\ne 0$) là $a-1$. …"
- **nhẹ** · T4 d239 lời giải "$x\le 3$ nghĩa là $x<4$" chỉ đúng trong ℕ → "Vì $x\in\mathbb N$ nên $x\le 3$ nghĩa là $x<4$. …"
- **nhẹ** · T1 d27 ví dụ "$3$ ở bên trái $6$" → "điểm $3$ ở bên trái điểm $6$".

#### k6-b4 Phép cộng và phép trừ số tự nhiên
- **nhẹ** · T1 d23 `\quytac{Nhóm cho tròn trăm}` chỉ gọi tên "giao hoán, kết hợp", không ghi đẳng thức, trong khi câu d66 bắt nhận ra $a+b=b+a$; "cộng với 0" ($a+0=a$, phương án d66) cũng chưa có trong chat → "Với mọi số tự nhiên $a,b,c$: $a+b=b+a$ (giao hoán); $(a+b)+c=a+(b+c)$ (kết hợp); $a+0=0+a=a$. Nhờ đó ta đổi chỗ, nhóm các số hạng cho tròn chục, tròn trăm."
- **nhẹ** · T3 d154 `\quytac{Tìm $x$}` thiếu đối tượng → "Với các số tự nhiên: $x+a=b$ thì $x=b-a$; …". (Gemini đòi thêm "$b\ge a$", "$a\ge b$": [S] không cần — có $x$ tự nhiên thì điều kiện tự thỏa.)

#### k6-b5 Phép nhân và phép chia số tự nhiên
- **nhẹ** · T1 d24 `\quytac{Nhân nhẩm}` không ghi đẳng thức tổng quát, mà câu lấy sao kiểm tra $a\cdot(b+c)=a\cdot b+a\cdot c$ (và chiều xuôi $25\cdot(4+8)$); ví dụ $17\cdot 100$ chưa ra kết quả → "Với các số tự nhiên $a,b,c$: $a\cdot b=b\cdot a$; $(a\cdot b)\cdot c=a\cdot(b\cdot c)$; $a\cdot(b+c)=a\cdot b+a\cdot c$. …$=17\cdot 100=1\,700$."
- **nhẹ** · T2 d82 `\luuy` thiếu "luôn tìm được đúng hai số tự nhiên $q$ (thương), $r$ (số dư)" → "Chia số tự nhiên $a$ cho số tự nhiên $b\ne 0$, luôn tìm được đúng hai số tự nhiên $q$ (thương) và $r$ (số dư) sao cho $a=b\cdot q+r$, $0\le r<b$. …"

#### k6-b6 Lũy thừa với số mũ tự nhiên
- **nhẹ** · T3 `\quytac{Nhân}` "$a^m\cdot a^n=a^{m+n}$ ($m$, $n$ là số tự nhiên)": ở T3 chưa định nghĩa $a^0$ (T4 mới có) → ghi "($m$, $n\in\mathbb N^*$)" hoặc dời sau T4. (Gemini xếp NẶNG vì $0^0$; hạ nhẹ.)
- **nhẹ** · T1 `\dinhnghia{Lũy thừa}` thiếu "của số tự nhiên $a$" và câu tổng quát "$a$ là cơ số, $n$ là số mũ" (chỉ có qua ví dụ $2^3$) → bổ sung.

#### k6-b7 Thứ tự thực hiện các phép tính
- **nhẹ** · T2 `\quytac{Dấu ngoặc}` chưa gọi tên ngoặc tròn/vuông/nhọn, mà câu exfb T2 dùng chữ "ngoặc tròn" → "Biểu thức có ngoặc tròn $(\ )$, ngoặc vuông $[\ ]$, ngoặc nhọn $\{\ \}$: làm trong ngoặc trước, theo thứ tự $(\ )\to[\ ]\to\{\ \}$."

#### k6-b8 Quan hệ chia hết và tính chất
- **nhẹ** · T1 d22 `\dinhnghia{Chia hết}` chưa nói kí hiệu đọc thế nào, mà câu d65 hỏi cách đọc $a\,\vdots\,b$ → "…dư $0$ thì $a$ chia hết cho $b$, kí hiệu $a\,\vdots\,b$; dư khác $0$ thì $a$ không chia hết cho $b$, kí hiệu $a\,\not\vdots\,b$."
- **nhẹ** · T2 d75 `\dinhnghia{Ước và bội}` thiếu đối tượng → "Với hai số tự nhiên $a$, $b$ ($b\ne0$): nếu $a\,\vdots\,b$ thì …"
- **nhẹ** · T3 d152 `\luuy` chưa nói tính chất đúng cho tổng nhiều số hạng (chỉ có trong `\tomtat`), mà câu d201 $18+36+x$ cần → "Tính chất cũng đúng với hiệu ($a\ge b$) và với tổng nhiều số hạng."

#### k6-b9 Dấu hiệu chia hết
- **nhẹ** · T3 `\quytac{Cách tìm}` thực chất là ví dụ, và thiếu điều kiện "chữ số đứng đầu phải khác $0$" → "Thử lần lượt các chữ số từ $0$ đến $9$ (chữ số đứng đầu phải khác $0$) sao cho số tạo thành thỏa mãn dấu hiệu chia hết. \ Ví dụ $\overline{2{*}5}\,\vdots\,3$: …"

#### k6-b10 Số nguyên tố
- **nhẹ** · T1 lời giải Đ/S "Tích $p\cdot q$ có ít nhất các ước $1;p;q;p\cdot q$": khi $p=q$ chỉ có 3 ước khác nhau → "$p\cdot q$ có ít nhất ba ước $1$, $p$, $p\cdot q$ nên là hợp số."
- **nhẹ** · T2 `\luuy` "Ước là số nguyên tố gọi là ước nguyên tố" thiếu đối tượng → "Ước của một số tự nhiên mà là số nguyên tố gọi là ước nguyên tố của số đó."

#### k6-b11 Ước chung. Ước chung lớn nhất
- **nhẹ** · T2 d101 `\quytac{Ba bước}` thiếu "của hai hay nhiều số lớn hơn $1$" và thiếu trường hợp "không có thừa số nguyên tố chung thì ƯCLN $=1$" (SGK có) → "Muốn tìm ƯCLN của hai hay nhiều số lớn hơn $1$: … \ Nếu không có thừa số nguyên tố chung thì ƯCLN bằng $1$." (Gemini xếp NẶNG.)
- **nhẹ** · T2 d91 `\dinhnghia{Ước chung lớn nhất}` "Kí hiệu: ƯCLN." → "Kí hiệu $\text{ƯCLN}(a,\,b)$."

#### k6-b12 Bội chung. Bội chung nhỏ nhất
- **nhẹ** · T1 d31 `\dinhnghia{Bội chung}` chưa giới thiệu kí hiệu BC, mà Thử ngay ngay sau dùng $\text{BC}(4,\,6)$ → thêm "Kí hiệu $\text{BC}(a,\,b)$ là tập hợp các bội chung của $a$ và $b$."
- **nhẹ** · T2 d104 `\quytac{Ba bước}` thiếu "của hai hay nhiều số lớn hơn $1$" (như SGK). (Gemini xếp NẶNG.)
- **nhẹ** · T2 d134 câu "Nếu $a\,\vdots\,b$ ($a$, $b$ khác $0$) thì BCNN$(a,b)$ bằng": khi $a=b$ phương án $b$ cũng đúng, khi $b=1$ phương án $a\cdot b$ cũng đúng → đổi điều kiện thành "($a>b>1$)". (Gemini xếp NẶNG.)
- **nhẹ** · T3 d161 `\vidu` "Mẫu chung là bội chung của $6$ và $4$" + `\lamhinh` d163 "mẫu chung của 6 và 4" → "Mẫu chung là một bội chung khác $0$ của hai mẫu $6$ và $4$"; "Chọn mẫu chung của $\frac16$ và $\frac14$!".

#### k6-b13 Tập hợp các số nguyên
- **nhẹ** · T1 d20 `\dinhnghia{Số nguyên}` dùng "số nguyên dương", "số nguyên âm" mà chat chưa nói là số nào (chỉ `\tomtat` d21) → "Các số $-1;-2;-3;\ldots$ là số nguyên âm; các số $1;2;3;\ldots$ là số nguyên dương. Tập hợp gồm các số nguyên âm, số $0$ và các số nguyên dương là tập hợp các số nguyên, kí hiệu $\mathbb Z$: … \ Số $0$ không là số nguyên âm, cũng không là số nguyên dương." (Đ/S d57 hỏi "0 là số nguyên dương".)
- **nhẹ** · T2 d79 `\dinhnghia{Trục số}` chưa có quy ước "điểm biểu diễn số $a$ gọi là điểm $a$" mà các câu dùng "điểm $-2$" → bổ sung.

#### k6-b14 Phép cộng và phép trừ số nguyên
- **nhẹ** · T4 `\quytac{Lập phép tính}` "Tăng, lên cao, thu vào: cộng. Giảm…: trừ." mâu thuẫn ví dụ ngay sau ("tăng bao nhiêu độ?" giải bằng phép trừ) → "Tìm giá trị mới: tăng, lên cao, thu vào → cộng; giảm, xuống sâu, chi ra → trừ. \ Tìm mức tăng (giảm): lấy giá trị sau trừ giá trị trước." (SP: NẶNG — HS bám từ khoá.)
- **nhẹ** · T1 `\quytac{Cộng hai số nguyên âm}` câu không có chủ ngữ → "Muốn cộng hai số nguyên âm, ta cộng hai phần số tự nhiên của chúng rồi đặt dấu $-$ trước kết quả."

#### k6-b15 Quy tắc dấu ngoặc
- **nhẹ** · T1, T2 `\quytac` điều kiện "dấu $+$ / dấu $-$ đằng trước" chỉ nằm ở tiêu đề thẻ, thân thẻ là "Bỏ ngoặc, giữ nguyên dấu…" → "Khi bỏ dấu ngoặc có dấu $+$ đằng trước, ta giữ nguyên dấu các số hạng trong ngoặc." / "Khi bỏ dấu ngoặc có dấu $-$ đằng trước, ta đổi dấu tất cả các số hạng trong ngoặc: $+$ thành $-$, $-$ thành $+$."
- **nhẹ** · T1 câu cuối "Đặt $-b$ và $c$ vào ngoặc…: $a-b+c=a+(\ldots)$" mà phương án là cả biểu thức → "…, ta viết $a-b+c$ thành". Kèm SP: trạm chỉ dạy chiều bỏ ngoặc, câu lại hỏi chiều đặt ngoặc.

#### k6-b16 Phép nhân số nguyên
- **nhẹ** · T1, T2 `\quytac{Nhân hai số khác dấu}`, `{Nhân hai số cùng dấu}` thiếu "nguyên" và câu không chủ ngữ → "Muốn nhân hai số nguyên khác dấu, ta nhân hai phần số tự nhiên của chúng rồi đặt dấu $-$ trước kết quả." / "Muốn nhân hai số nguyên cùng dấu, ta nhân hai phần số tự nhiên của chúng; tích là số nguyên dương."
- **nhẹ** · T3 `\quytac{Dấu của tích}` dòng "Tích có một thừa số bằng $0$ thì bằng $0$" nằm dưới tiền đề "Tích các số nguyên khác $0$" (mâu thuẫn) → tách: "Nếu tích có ít nhất một thừa số bằng $0$ thì tích bằng $0$."
- **nhẹ** · T4 `\tinhchat{Giao hoán, kết hợp}` không ghi đẳng thức, mà Đ/S T4 hỏi $a\cdot b=b\cdot a$ → "Với mọi $a,b,c\in\mathbb Z$: $a\cdot b=b\cdot a$; $(a\cdot b)\cdot c=a\cdot(b\cdot c)$. …"

#### k6-b17 Phép chia hết. Ước và bội của một số nguyên
- **nhẹ** · T2 thẻ "Ước của số nguyên" và lời giải Đ/S viết $\text{Ư}(6)=\{\pm1;\pm2;\pm3;\pm6\}$, "$\pm1;\pm7$": kí hiệu $\pm$ chưa dạy ở lớp 6, dễ tưởng tập có 4 phần tử → liệt kê đủ $\{-6;-3;-2;-1;1;2;3;6\}$.
- **nhẹ** · T1 `\tomtat` thiếu "khác $0$" (thẻ quy tắc đã có) — sửa cho khớp.

#### k6-b18 Hình tam giác đều. Hình vuông. Hình lục giác đều
- **nhẹ** · T3 Thử ngay dùng "cung tâm $A$, $B$", còn thẻ và Đ/S cùng trạm dùng "một phần đường tròn" (như SGK) → thống nhất "phần đường tròn".
- **nhẹ** · T4 `\tinhchat{Ghép lục giác đều}` nêu $AD=2\cdot AB$ mà chưa gọi tên lục giác $ABCDEF$ → "…ta được lục giác đều $ABCDEF$ … $AD=BE=CF=2\cdot AB$."

#### k6-b19 Hình chữ nhật. Hình thoi. Hình bình hành. Hình thang cân
- **nhẹ** · T1 lời Cherry "Đo được $AC=144$ cm" và T5 Thử ngay khung cửa $AB=80$, $AD=120$ với lời nhắc "$144$ cm: Đó là đường chéo!": đường chéo thật $=\sqrt{20\,800}\approx144{,}2$ cm → đổi bộ số $90\times120$ (đường chéo $150$ cm) ở cả hai chỗ.
- **nhẹ** · T4 lời giải câu 1 "Hai đáy … không bằng nhau; hai cạnh bên không song song" khẳng định tuyệt đối (hình chữ nhật cũng là hình thang cân) → "nói chung không bằng nhau", "nói chung không song song" như T1, T2.
- **nhẹ** · T2, T3, T4 `\tinhchat` "góc $A$ bằng góc $C$…" trong khi hình có vẽ đường chéo; SGK và `\tomtat` của bài viết "góc ở đỉnh $A$" → thống nhất.

#### k6-b20 Chu vi và diện tích của một số tứ giác đã học
- **nhẹ** · T4 Thử ngay 2: phương án "$26\ \mathrm{m}^2$" kèm lời nhắc "Đó là chu vi." — chu vi không có đơn vị m² → "Đó là số đo chu vi (m), không phải diện tích."
- **nhẹ** · T1 `\luuy` "Chu vi của một hình là tổng độ dài các cạnh" — hình tròn không có cạnh → "Chu vi của một hình có các cạnh (tam giác, tứ giác) là tổng độ dài các cạnh."

#### k6-b21 Hình có trục đối xứng
- **nhẹ** · T2 d97 `\luuy`, lời giải d125, lời nhắc d117: "hai đường chéo (là trục)", "Ba đường chéo chính là trục" — trục là đường thẳng, đường chéo là đoạn thẳng → "hai đường thẳng chứa hai đường chéo", "ba đường thẳng chứa ba đường chéo chính".
- **nhẹ** · T2 d99 `\tinhchat{Số trục đối xứng}` "Hình tròn: mọi đường thẳng đi qua tâm" thiếu kết luận số lượng → "Hình tròn: vô số trục đối xứng (mọi đường thẳng đi qua tâm)."
- **nhẹ** · T3 d163 `\luuy` "Chữ cái in hoa có trục đối xứng: A, H, M, O, T, U, V, X, Y" đọc như danh sách đủ, bỏ sót C, D, E, I, W, B, K → "Một số chữ cái in hoa có trục đối xứng: …" (chú thích d12 đã chủ ý chỉ dùng chữ rõ ràng; chỉ cần thêm "Một số").

#### k6-b22 Hình có tâm đối xứng
- **nhẹ** · T1 Thử ngay "Quay hình chữ nhật $ABCD$ nửa vòng quanh giao điểm hai đường chéo…" nhưng lời giải dùng $O$ chưa đặt tên → "…quanh giao điểm $O$ của hai đường chéo…".
- **nhẹ** · T2 lời giải câu 2 "Các chữ A, T, E quay nửa vòng thì bị lộn ngược": E quay nửa vòng thành chữ E ngoảnh sang trái (Ǝ), không "lộn ngược" như A, T → "A, T quay nửa vòng thì lộn ngược; E thì quay mặt sang trái."

#### k7-b1 Tập hợp các số hữu tỉ
- **nhẹ** · khối lythuyet d13 "lấy $a$ phần về bên trái điểm $0$ nếu $a<0$" (sai: phải là $-a$ phần; thẻ chat d90 đã viết đúng). Khối lythuyet không hiện trong chat nhưng nên sửa cho khớp. (Gemini xếp NẶNG.)
- **nhẹ** · T3 d157 `\dinhnghia{Số đối}` "hai điểm $x$ và $-x$ nằm về hai phía của điểm $0$" sai khi $x=0$ → "Số đối của số hữu tỉ $x$ là $-x$. Với $x\ne0$, hai điểm $x$ và $-x$ nằm về hai phía điểm $0$ và cách đều điểm $0$. …" (d14 lythuyet tương tự).
- **nhẹ** · T2 d90 thẻ "Đặt $\frac ab$ lên trục ($b>0$)" thiếu "$a,b\in\mathbb Z$" và trường hợp $a=0$.

#### k7-b3 Lũy thừa với số mũ tự nhiên của một số hữu tỉ
- **nhẹ** · T2 `\quytac{Cùng cơ số}` "Với $m,n\in\mathbb N$, giữ nguyên cơ số…" chưa nói $x$ là số hữu tỉ → "Với số hữu tỉ $x$ và $m,n\in\mathbb N$: …".

#### k7-b4 Thứ tự thực hiện các phép tính. Quy tắc chuyển vế
- **nhẹ** · T4 `\quytac{Chuyển vế}` chưa nói rõ "dấu $+$ đổi thành $-$, dấu $-$ đổi thành $+$" (chỉ có ví dụ) → bổ sung. Gemini còn đòi "với các số hữu tỉ" cho thẻ T3, T4 ([?] vụn).

#### k7-b10 Tiên đề Euclid. Tính chất của hai đường thẳng song song
- **nhẹ** · T4 `\tinhchat{Bắc cầu}` điều kiện "($a$, $b$ phân biệt)" để cuối, không gắn vào hai mệnh đề cần nó → viết lời: "Hai đường thẳng phân biệt cùng song song với một đường thẳng thứ ba thì song song với nhau. \ Hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thứ ba thì song song với nhau. \ Một đường thẳng vuông góc với một trong hai đường thẳng song song thì vuông góc với đường thẳng kia."
- **nhẹ** · T3 `\vidu` "một góc ở $A$ bằng $70^\circ$" — đỉnh $A$ có 4 góc → "cho $\widehat{MAB}=70^\circ$".

#### k7-b11 Định lí và chứng minh định lí
- **nhẹ** · T3 `\vidu` chuỗi "$\widehat{mOn}=\ldots=\frac12\cdot180^\circ=90^\circ$ (kề bù)": căn cứ "kề bù" gắn sai chỗ, thiếu căn cứ "tia phân giác" → tách 3 dòng: (1) $\widehat{mOy}=\frac12\widehat{xOy}$, $\widehat{yOn}=\frac12\widehat{yOz}$ (tia phân giác); (2) $\widehat{xOy}+\widehat{yOz}=180^\circ$ (hai góc kề bù); (3) $\widehat{mOn}=90^\circ$. (SP: Gemini xếp NẶNG — đây là bài dạy chứng minh, mẫu phải chuẩn từng căn cứ.)
- **nhẹ** · T2 `\vidu` "…thì vuông góc với đường kia" → "đường thẳng kia" (như `\tomtat`).

#### k7-b13 Hai tam giác bằng nhau. Trường hợp bằng nhau thứ nhất
- **nhẹ** · T4 `\luuy` "Cạnh thuộc cả hai tam giác là cạnh chung; nó là một cặp cạnh bằng nhau" — một cạnh không phải "một cặp cạnh" → "Cạnh chung thuộc cả hai tam giác; khi xét hai tam giác, nó cho ta một cặp cạnh bằng nhau."

#### k7-b16 Tam giác cân. Đường trung trực của đoạn thẳng
- **nhẹ** · T3 `\dinhnghia{Tam giác đều}` gộp tính chất "mỗi góc bằng $60^\circ$" vào định nghĩa → tách: định nghĩa "ba cạnh bằng nhau" + `\tinhchat` "mỗi góc bằng $60^\circ$".

#### k8-b1 Đơn thức
- **nhẹ** · T1 `\dinhnghia{Đơn thức}` thiếu "biểu thức đại số chỉ gồm" (SGK) → "Đơn thức là biểu thức đại số chỉ gồm một số, hoặc một biến, hoặc một tích giữa các số và các biến."
- **nhẹ** · T4 `\quytac{Đồng dạng}` câu cụt → "Hai đơn thức đồng dạng là hai đơn thức có hệ số khác $0$ và có cùng phần biến."

#### k8-b5 Phép chia đa thức cho đơn thức
- **nhẹ** · T2 `\quytac{Chia từng hạng tử}` thiếu "($B\ne0$)" (thẻ T1 có) → "Đa thức $A$ chia hết cho đơn thức $B$ ($B\ne0$) khi mọi hạng tử của $A$ chia hết cho $B$. …" (Gemini xếp NẶNG.)
- **nhẹ** · T1 lời giải Thử ngay "Số mũ của $y$: $2>1$" chưa nói của đơn thức nào → "Số mũ của $y$ trong $xy^2$ là $2$, lớn hơn trong $x^2y$ là $1$."

#### k8-b7 Lập phương của một tổng hay một hiệu
- **nhẹ** · T3 lời giải Đ/S "$(1-x)^3=1-3x+3x^2-x^3$, đối với $(x-1)^3$" — "đối với" tối nghĩa → "khác với $(x-1)^3$" (hoặc "$=-(x-1)^3$").

#### k8-b8 Tổng và hiệu hai lập phương
- **nhẹ** · Mọi thẻ `\congthuc` hằng đẳng thức thiếu "Với hai biểu thức tùy ý $A$, $B$" (SGK có): k8-b6 d81, d144; k8-b7 d19, d89; k8-b8 T1, T2, T3 ("Bảy hằng đẳng thức") → thêm một dòng đầu thẻ. (Không file nào có cụm "tùy ý".)

#### k8-b9 Phân tích đa thức thành nhân tử
- **nhẹ** · T1 thẻ định nghĩa d20 lấy ví dụ $3x^2+6x=3x(x+2)$, nhưng hình ngay sau d22 lại vẽ $6x^2+9x$ (doc=3x; ngang=2x,3) → đổi hình thành "doc=3x; ngang=x,2" cho khớp, hoặc đổi ví dụ thẻ.

#### k8-b11 Hình thang cân
- **nhẹ** · T2 lời giải Đ/S ý 4 "Từ $AC=BD$ suy ra $OA=OB$" nhảy bước (thiếu $\triangle ABD=\triangle BAC$ (c.g.c) ⇒ $\widehat{ABD}=\widehat{BAC}$ ⇒ $\triangle OAB$ cân tại $O$) → viết đủ 2 dòng.

#### k8-b14 Hình thoi và hình vuông
- **nhẹ** · T1 Thử ngay, lời giải "$AC$ là phân giác góc $BAD$" → "Tia $AC$ là tia phân giác của góc $BAD$."

#### k8-b17 Tính chất đường phân giác của tam giác
- **nhẹ** · T1 Thử ngay "$AD$ là phân giác của tam giác $ABC$, $AB=4$, $AC=6$. $\frac{DB}{DC}=?$" thiếu "$D$ thuộc cạnh $BC$" → "$AD$ là đường phân giác của $\triangle ABC$ ($D\in BC$)…".

#### k8-b20 Phân tích số liệu thống kê dựa vào biểu đồ
- **nhẹ** · T3 d157 `\luuy` nói "Trong biểu đồ cột, khi gốc trục đứng khác $0$ thì tỉ lệ chiều cao các cột…", nhưng hai hình kèm theo (d156, d158) là biểu đồ đoạn thẳng → đổi hình sang `loai=cot` (minh hoạ đúng "chiều cao cột") hoặc viết lại lưu ý cho đoạn thẳng ("độ cao các điểm").

#### k9-b3 Giải bài toán bằng cách lập hệ phương trình
- **nhẹ** · T4 `\quytac{Năng suất, chuyển động}` "xong việc trong $x$ ngày thì mỗi ngày làm $\frac1x$ công việc" thiếu "($x>0$)".

#### k9-b4 Phương trình quy về phương trình bậc nhất một ẩn
- **nhẹ** · T1 d25 `\quytac{Phương trình tích}` thiếu đối tượng → "Với hai biểu thức $A$, $B$: $A\cdot B=0$ khi và chỉ khi $A=0$ hoặc $B=0$."

#### k9-b7 Căn bậc hai và căn thức bậc hai
- **nhẹ** · T4 Thử ngay $\sqrt{(-7)^2}=?$, lời nhắc phương án $-7$: "Kí hiệu $\sqrt{\;}$ cho số âm được không?" — dễ hiểu là đang lấy căn số âm (số dưới căn là $49$) → "$\sqrt{\;}$ (căn bậc hai số học) có cho kết quả âm không?" hoặc "Tính $(-7)^2$ trước."

#### k9-b13 Mở đầu về đường tròn
- **nhẹ** · T1 lời Cherry "Đường kính gồm hai bán kính: dài $2R$." — dễ hiểu mọi cặp bán kính ghép lại là đường kính → "Đường kính đi qua tâm, dài $2R$."

#### k9-b15 Độ dài của cung tròn. Diện tích hình quạt tròn và hình vành khuyên
- **nhẹ** · T2 lời Cherry "Hình quạt: phần hình tròn giữa hai bán kính." thiếu cung — SGK: "phần hình tròn giới hạn bởi một cung và hai bán kính đi qua hai mút của cung" (nếu thẻ định nghĩa đã đủ thì chỉ cần sửa lời Cherry: "giữa hai bán kính và cung").

## Cần thầy quyết
- **k6-b1** · T2 Thử ngay d82 đáp án "Bằng nhau" ($\{1;3;5\}$ và $\{5;1;3\}$): SGK KNTT 6 Bài 1 không định nghĩa "hai tập hợp bằng nhau" → có thể đổi "Là cùng một tập hợp". Thầy quyết.
- **k6-b9** · T2 lời giải Đ/S "$12$ là phản ví dụ": SGK 6 không dùng "phản ví dụ" → "Vì $12\,\vdots\,3$ nhưng $12\,\not\vdots\,9$ nên…". T2 `\luuy` "Ngược lại chưa chắc" hơi khẩu ngữ (giữ được).
- **k6-b10** · Gemini đòi đổi "Cột dọc" → "sơ đồ cột". Theo trí nhớ của tôi, SGK KNTT 6 viết "phân tích … theo cột dọc" và "sơ đồ cây" (còn "sơ đồ cột" là cách gọi của sách khác) → thầy xác nhận; tôi nghiêng về GIỮ.
- **k6-b13** · T1 d22 `\vidu` "Nợ $50$ nghìn đồng viết là $-50$ nghìn đồng": SGK nói "có $-50$ nghìn đồng" (nợ 50 nghìn = có −50 nghìn) → "Nợ $50$ nghìn đồng: ta nói có $-50$ nghìn đồng."
- **k6-b18** · T3 thẻ cách vẽ 2 "Dùng thước đo góc vẽ tia $Ax$ sao cho góc $BAx$ bằng $60^\circ$": Gemini nói SGK KNTT Bài 18 chỉ vẽ tam giác đều bằng thước và compa, số đo góc học ở Tập 2 (Bài 37). Chú thích đầu file (d7) lại ghi SGK có cả hai cách. Dù giữ hay bỏ, nên nêu "mỗi góc của tam giác đều bằng $60^\circ$" trước khi dùng (thẻ d154, câu d174). Thầy quyết.
- **k6-b19** · T5 thẻ vẽ hình thoi/hình bình hành bằng ê ke + song song; SGK KNTT vẽ hình thoi bằng thước và compa → bám SGK hoặc ghi rõ dụng cụ ở tiêu đề thẻ.
- **k6-b20** · Thẻ công thức chu vi/diện tích T1, T3 không ghi "(cùng đơn vị đo)" (chỉ có trong `\tomtat`). Lời Cherry T3 "Chiều cao ứng với $DC$: đoạn từ $A$…" (đoạn là đường cao, độ dài là chiều cao) — SGK 6 dùng lỏng; thầy quyết.
- **k6-b21** · "Hình thang cân: 1 trục" chưa loại trường hợp hình chữ nhật — ở lớp 6 chấp nhận được.
- **k7-b16** · T5 dùng lẫn "hai mút" và "hai đầu mút" — thống nhất một cách.
- **k8-b4** · Tiêu đề thẻ T2 "Nhân hai đa thức" — SGK: "Nhân đa thức với đa thức".
- **k8-b9** · "Phân tích triệt để" (T4 d213, d219, d230, d237, Đ/S d260) — không phải thuật ngữ SGK; có thể thay "phân tích thành nhân tử (đến khi không phân tích được nữa)". Thầy quyết. (Gemini cũng đòi thêm "(hay thừa số)" vào định nghĩa — vụn.)
- **k8-b15** · T1 d22 `\lamhinh{Chạm điểm $X$ để $\frac{AX}{AB}=\frac35$!}`: $X$ là điểm cần chọn (hình có A, P, Q, R, S, B) — hiểu được; Gemini (NẶNG) đề nghị "Chạm điểm chia ứng với $\frac35$ độ dài $AB$ tính từ $A$". Tuỳ thầy.
- **k8-b18** · T1 thẻ "Dữ liệu không là số (dữ liệu định tính)…": SGK 8 dùng "số liệu / dữ liệu không là số", nhãn "định tính" là của lớp 7 — giữ ngoặc để nối lớp 7 hay bỏ, thầy quyết. `\luuy` T3 "dữ liệu không hợp lí" câu dài, gộp — nên tách 2 ý (giá trị vô lí / mâu thuẫn tổng thể).
- **k9-b4** · nhãn hình d221 "khử mẫu (x khác 0 và -10)" viết chữ "khác" — có thể đổi "$x\ne0$, $x\ne-10$" nếu hình mẫu render được công thức.
- **k9-b6** · lời Cherry T2 "Chuyển vế là cộng cùng một số vào hai vế." — nói cơ sở, không phải quy tắc; có thể "Chuyển vế thực chất là cộng cùng một số vào hai vế." Tuỳ.
- **k9-b9** · T3 `\quytac{Trục căn thức ở mẫu}` viết bằng $a,b,c$ (đã có $a\ge0$, $a\ne b^2$) trong khi SGK dùng biểu thức $A,B,C$ — đúng toán; tuỳ thầy có muốn đổi chữ in hoa cho khớp SGK.

## Góp ý của Gemini đã bác (Sai), để thầy đối chiếu
- **k6-b1** · T1 d29 thiếu "chữ cái in hoa đặt tên tập hợp": không phải mệnh đề toán, bỏ.
- **k6-b2** · T2 d90 "bỏ chữ số hàng đơn vị thì được số chục" thiếu điều kiện số có ≥ 2 chữ số: quá khắt khe, bỏ.
- **k6-b4** · T2 d94 `\luuy` đòi thêm "$a\ge b$, $k\in\mathbb N$": thẻ d89 ngay trên đã nêu, bỏ.
- **k6-b5** · T3 d138 "$a:x=b$ ($b\ne0$) thì $x=a:b$" bị cho là sai khi $a=0$: mệnh đề "nếu… thì" vẫn đúng (khi $a=0$, $b\ne0$ không có $x$), bỏ. Khối lythuyet thiếu "số tự nhiên": không hiện trong chat, bỏ qua.
- **k6-b6** · T2 "$10^n$ là số $1$ theo sau $n$ chữ số $0$": diễn đạt bình thường, bỏ.
- **k6-b11** · T2 `\luuy` "Nếu $a\,\vdots\,b$ ($b\ne0$) thì ƯCLN$(a,b)=b$" — đúng cả khi $a=0$; bỏ. T3 d177 `\quytac{Rút gọn}` thêm "của một phân số": vụn, bỏ.
- **k6-b12** · T4 d238 "$\text{BCNN}(3,4)=12$ ngày": vụn, bỏ.
- **k6-b14** · T3 `\tomtat` "$a-(-b)=a+b$" thiếu "$b$ dương": tóm tắt không hiện, vụn — bỏ.
- **k6-b20** · "hai cạnh $8$ m và $5$ m" thiếu "kề": hai cạnh khác độ dài của hình bình hành luôn kề nhau, bỏ.
- **k7-b2** · Gemini đòi thêm "$b,d\ne0$", "$n\ne0$" vào thẻ nhân chia và "$\frac mn$ của $a$": thầy đã duyệt độ dài các thẻ này (mẫu), phân số mặc định mẫu khác 0 — chỉ ghi chú. Khối lythuyet "đưa về số thập phân rồi tính" nên thêm "(nếu viết được dưới dạng số thập phân hữu hạn)" — nhẹ, không hiện trong chat.
- **k7-b3** · T1 gộp lũy thừa của thương vào thẻ định nghĩa; lời Cherry T3 dùng $k$ không nói $k\in\mathbb N$: vụn, bỏ.
- **k7-b9** · `\nhac{goc:ABR}` mà hình khai báo RBA: app chấp nhận tên viết ngược (lib/hinhhoc.js `hhKhoa`) — không lỗi. Gợi ý của Gemini đổi lời nhắc thành "Cả hai góc đều nằm trong, chưa có góc ngoài" (rõ hơn) — tuỳ.
- **k7-b11** · Gemini đòi sửa định nghĩa định lí bỏ "được coi là": SGK KNTT 7 viết đúng "…suy ra từ những khẳng định được coi là đúng" (theo trí nhớ) — giữ.
- **k7-b14** · Gemini đề nghị viết lại `\dinhnghia{Góc xen giữa hai cạnh}`, `{Hai góc kề một cạnh}` cho "đủ" — câu hiện tại đã đúng và đủ, chỉ khác diễn đạt; bỏ.
- **k7-b17** · Gemini báo NẶNG: hình `chon-chu` d19 "dung=2,4,6" sai (đáng lẽ 1,3,5). Sai: theo cú pháp (cu-phap.md d449, `dung=2` là cụm thứ hai) các cụm đánh số từ 1 kể cả cụm "Phiếu của Bình:", nên 2,4,6 = cân nặng, số anh chị em, cỡ giày — ĐÚNG.
- **k7-b17** · câu bóng rổ d157 "Không, vì các bạn bóng rổ thường cao hơn" bị cho là "định kiến": lí do đúng bản chất (mẫu lệch), lời giải d158 đã nói "nhóm đặc biệt". Giữ.
- **k7-b19** · Gemini chỉ nêu lỗi văn ("nhiệt độ lúc 15 giờ?" thiếu "là bao nhiêu"; "Đặt điểm" → "xác định điểm biểu diễn") — không phải lỗi kiến thức; tuỳ thầy.
- **k8-b1** · T2 "Đơn thức thu gọn" (đã có "số mũ nguyên dương"), T3 "bậc… các biến" thêm "có trong đơn thức đó": vụn, bỏ.
- **k8-b4** · Gemini cho câu mở T1 "Vườn $(x+3)(x+2)$" lệch mục tiêu T1 và đề nghị đổi; cũng chê T4 lặp lại đúng đề vườn. Cả hai là chủ ý theo luật thầy chốt (câu hỏi treo ở T1, giải lại ở trạm cuối) — chỉ ghi chú.
- **k8-b5** · lời nhắc phương án "$3x+3xy$: Chia cả hạng tử thứ hai nữa!" khớp lỗi (giữ nguyên $3xy$) — giữ. Câu mở T1 dùng $4x^2+6x$ chia $2x$ là câu treo theo luật — ghi chú.
- **k8-b15** · Gemini xếp NẶNG hai thẻ Thalès thuận/đảo T2, T4 "thiếu điều kiện nằm giữa": thẻ đã ghi "$M$ thuộc cạnh $AB$, $N$ thuộc cạnh $AC$ ($M$, $N$ khác $A$, $B$, $C$)" — tương đương "nằm giữa". Giữ.
- **k9-b4** · Gemini báo NẶNG Đ/S T4 d267 ($\frac{x+2}{x-3}=2$): ý "Khử mẫu được $x+2=2x-3$" đã đánh SAI đúng, "nghiệm duy nhất $x=8$" đánh ĐÚNG đúng, lời giải d268 đúng. Gemini đọc nhầm — giữ nguyên.
- **k9-b6** · `\nhac{11}{Mua thêm được nữa đấy!}` (T4) — gợi đúng ý "chưa nhiều nhất". Ví dụ T4 đã ghi "$x$ tự nhiên".
- **k9-b7** · `\tinhchat{So sánh căn bậc hai}` kèm ví dụ $3=\sqrt9>\sqrt7$ — chấp nhận được.
- **k9-b8** · Gemini đòi viết lại 4 thẻ quy tắc căn tích/thương theo kiểu "Với hai số không âm $a$, $b$, ta có…": thẻ hiện đã đủ điều kiện ("với $a\ge0$, $b\ge0$", "$b>0$") — chỉ khác thứ tự câu; bỏ. ([?] T2 `\quytac{Nhân các căn}` có câu mẹo "Gộp lại để được số chính phương" lẫn trong quy tắc — có thể tách thành lời Cherry.)
- **k9-b10** · Gemini xếp NẶNG thẻ `\quytac{Bấm máy}` T2 "thiếu đọc kết quả, dấu âm": không phải lỗi toán; theo chốt "câu dùng máy tính cho sẵn giá trị" — chỉ ghi chú. `\tinhchat` căn thức bậc ba T3 và lời khen `\lamhinh` T1: chỉ đổi câu chữ — bỏ.
