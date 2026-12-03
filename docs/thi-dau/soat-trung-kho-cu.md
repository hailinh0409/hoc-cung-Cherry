# Soát trùng Kho Thi đấu đã duyệt (01/12/2026)

Phạm vi: 4 chương đã có Kho (đã duyệt, đang dùng cho học sinh): lớp 6 chương 3, lớp 9 chương 2, 3, 4. Chưa sửa gì trên Supabase, **chờ thầy duyệt danh sách bỏ**.

Cách làm, từng chương một: máy đo độ giống nhau của đề (thay số bằng #) → Gemini nhóm câu trùng trên danh sách đề → Claude tự xét từng nhóm, không nhận nguyên đề nghị của Gemini.

Luật áp dụng (thầy, 01/12): **trùng câu** (cùng khuôn, chỉ đổi số, tên, ngữ cảnh) thì giữ 1; **trùng ý tưởng** (cùng kĩ năng, cách hỏi khác hẳn) tối đa 2 câu mỗi chương. Ưu tiên giữ câu có tham số, câu đúng phạm vi SGK, câu ở mức đang thiếu.

Mã câu: "đợt.câu" theo thứ tự trong đợt.

## Tổng hợp

| Chương | Tổng | Bỏ | Giữ | Ghi chú |
|---|---|---|---|---|
| Lớp 6 · Chương 3. Số nguyên | 127 | 68 | 59 | nhiều nhóm 5–9 câu cùng khuôn (tìm $x$, trục số, phân phối) |
| Lớp 9 · Chương 2. PT và BPT bậc nhất một ẩn | 100 | 49 | 51 | 2 câu ngoài chương (phương trình bậc hai) |
| Lớp 9 · Chương 3. Căn bậc hai, căn bậc ba | 100 | 32 | 68 | giữ đủ Mức 1–2 (chỉ đợt 2 có) |
| Lớp 9 · Chương 4. Hệ thức lượng trong tam giác vuông | 100 | 46 | 54 | mỗi mức còn 13–15 câu |
| **Cộng** | **427** | **195** | **232** | |

**ĐÃ ÁP DỤNG 01/12/2026** (thầy duyệt): bỏ 195 câu trên Supabase, 9 đợt còn 232 câu; bản cũ lưu ở cột `ban_truoc` của từng đợt (khôi phục được). Đã kiểm: số `\begin{ex` bằng số `\end{ex`, không còn mức rỗng, không sót chữ thừa giữa các câu.

Cách đã làm: lưu bản cũ vào cột `ban_truoc`, xóa các câu bị bỏ khỏi `source` của từng đợt (giữ nguyên câu còn lại, không đổi chữ), chạy máy kiểm lại từng đợt. Câu bị bỏ không mất lịch sử điểm của học sinh ở các câu còn lại (mã câu tính theo nội dung từng câu).

## Lớp 6 · Chương 3. Số nguyên (5 đợt, 127 câu)

| Nhóm (khuôn / ý tưởng) | Các câu | Giữ | Bỏ |
|---|---|---|---|
| Bỏ ngoặc rút gọn biểu thức tham số | 1.1, 2.1, 3.1, 4.2, 5.2 | 1.1 | 2.1, 3.1, 4.2, 5.2 |
| Cộng trừ ba số nguyên tham số | 4.1, 4.16, 5.1, 5.16 | 4.16 | 4.1, 5.1, 5.16 |
| Tính chất phân phối (đặt thừa số chung) | 1.3, 2.3, 3.3, 4.8, 4.18, 5.4, 5.18 | 2.3, 1.3 | 3.3, 4.8, 4.18, 5.4, 5.18 |
| Tìm $x$ (phương trình bậc nhất số nguyên) | 1.2, 2.6, 3.6, 4.7, 4.17, 5.7, 5.17 | 1.2, 2.6 | 3.6, 4.7, 4.17, 5.7, 5.17 |
| Nối đẳng thức với $x$ | 2.25, 4.24, 5.24 | 5.24, 2.25 | 4.24 |
| Nối phép tính với kết quả | 3.8, 4.23, 5.23 | 5.23 | 3.8, 4.23 |
| Nối lũy thừa có dấu với giá trị | 1.7, 2.8, 5.25 | 5.25 | 1.7, 2.8 |
| Tính biểu thức số (thứ tự phép tính) | 4.9, 5.5, 5.6, 4.13, 5.12 | 5.6, 5.12 | 4.9, 5.5, 4.13 |
| Tìm bước sai | 1.11, 2.9, 3.9 | 1.11, 3.9 | 2.9 |
| Tổng các số nguyên trong khoảng | 2.20, 4.21, 5.21, 3.22, 1.24 | 2.20, 1.24 | 4.21, 5.21, 3.22 |
| Đếm ước nguyên / ước, bội | 1.8, 5.20, 2.5, 2.18, 4.6, 4.15, 5.14 | 1.8, 2.18 | 5.20, 2.5, 4.6, 4.15, 5.14 |
| Bội chung, ước chung | 1.20, 5.8 | cả hai | |
| $ax+b$ chia hết cho $cx+d$ | 1.10, 1.12, 1.23, 2.12, 2.22, 3.12, 3.21 | 1.12, 1.23 | 1.10, 2.12, 2.22, 3.12, 3.21 |
| Cặp $(x;y)$ từ phương trình tích | 1.15, 2.13, 3.13, 1.27 | 3.13, 1.27 | 1.15, 2.13 |
| Xét dấu $a, b, c$ | 1.9, 1.14, 2.10, 1.26, 2.16, 3.10, 3.19 | 1.14, 3.10 | 1.9, 2.10, 1.26, 2.16, 3.19 |
| Điểm đúng $+$, sai $-$ | 1.18, 2.14, 3.14, 5.15 | 1.18 | 2.14, 3.14, 5.15 |
| Nhiệt độ giảm đều | 1.5, 3.7, 5.10 | 1.5 | 3.7, 5.10 |
| Thực tế cộng trừ (độ sâu, nhiệt độ, tầng, tiền) | 2.7, 5.22, 2.23, 3.23, 4.10, 4.19, 4.22, 5.19 | 2.7, 4.19 | 5.22, 2.23, 3.23, 4.10, 4.22, 5.19 |
| Trục số | 2.2, 2.4, 2.11, 3.2, 3.11, 4.3, 4.11, 5.3, 5.11 | 2.4, 3.11 | 2.2, 2.11, 3.2, 4.3, 4.11, 5.3, 5.11 |
| Phương trình tích, bình phương | 1.6, 1.16, 2.24, 3.17, 3.25 | 1.16, 3.17 | 1.6, 2.24, 3.25 |
| Giá trị nhỏ nhất, lớn nhất với bình phương | 2.21, 3.20 | 3.20 | 2.21 |

Không trùng, giữ: 4.4, 1.4, 1.13, 1.17, 1.19, 1.21, 1.22, 1.25, 2.15, 2.17, 2.19, 3.4, 3.5, 3.15, 3.16, 3.18, 3.24, 4.5, 4.12, 4.14, 4.20, 4.25, 5.9, 5.13.

**Kết quả: bỏ 68, giữ 59** (đã đếm bằng máy, đủ 127 mã). Khác với Gemini: Gemini gộp mọi bài toán thực tế "so sánh số nguyên" (sắp xếp, năm trước Công nguyên, tầng hầm…) thành một ý và đề nghị bỏ cả 4.5, 4.25 — em giữ vì là câu Mức 1 khái niệm khác nhau; Gemini coi 1.20 và 5.8 là trùng câu — em xếp là trùng ý tưởng (được giữ cả hai).

Lưu ý thêm: nhiều câu chương này vượt SGK lớp 6 (chia hết $ax+b$ cho $cx+d$, cặp $(x;y)$, bất phương trình tích $(x-3)(x+4)<0$) — đang để ở Mức 4 nên chấp nhận được, nhưng chỉ giữ 2 câu mỗi ý.

## Lớp 9 · Chương 2. Phương trình và bất phương trình bậc nhất một ẩn (1 đợt, 100 câu)

| Nhóm (khuôn / ý tưởng) | Các câu | Giữ | Bỏ |
|---|---|---|---|
| Điều kiện xác định | 1.3, 1.4, 1.19, 1.23 | 1.3, 1.23 | 1.4, 1.19 |
| Đọc nghiệm phương trình tích có sẵn | 1.1, 1.13, 1.17, 1.18, 1.40, 1.41 | 1.1, 1.40 | 1.13, 1.17, 1.18, 1.41 |
| Đặt nhân tử chung đưa về phương trình tích | 1.26, 1.28, 1.49, 1.62, 1.70, 1.95 | 1.28, 1.49 | 1.26, 1.62, 1.70, 1.95 |
| Hiệu hai bình phương đưa về phương trình tích | 1.27, 1.44, 1.47, 1.67 | 1.27, 1.67 | 1.44, 1.47 |
| Phương trình chứa ẩn ở mẫu, mẫu bậc nhất | 1.16, 1.22, 1.30, 1.42 | 1.16, 1.42 | 1.22, 1.30 |
| Nghiệm bị loại do điều kiện xác định | 1.29, 1.37, 1.51, 1.71 | 1.37, 1.51 | 1.29, 1.71 |
| Phương trình chứa ẩn ở mẫu, mẫu chung $x^2-a^2$ | 1.53, 1.61, 1.65, 1.66, 1.73, 1.89 | 1.66, 1.73 | 1.53, 1.61, 1.65, 1.89 |
| Tìm $m$ để phương trình chứa ẩn ở mẫu vô nghiệm/có nghiệm | 1.76, 1.77, 1.90, 1.99 | 1.90, 1.99 | 1.76, 1.77 |
| Tính chất bất đẳng thức "nếu $a<b$ thì…" | 1.6, 1.7, 1.14, 1.59 | 1.14, 1.59 | 1.6, 1.7 |
| So sánh $ka+c$ và $kb+c$ | 1.31, 1.32, 1.38, 1.48 | 1.32, 1.48 | 1.31, 1.38 |
| Diễn đạt bằng bất đẳng thức | 1.5, 1.24 | cả hai | |
| Nghiệm của bất phương trình $ax>b$ | 1.10, 1.11, 1.20, 1.21, 1.25 | 1.10, 1.25 | 1.11, 1.20, 1.21 |
| Bất phương trình $ax+b$ so với $cx+d$ | 1.33, 1.34, 1.35, 1.39, 1.45, 1.50, 1.63 | 1.33, 1.50 | 1.34, 1.35, 1.39, 1.45, 1.63 |
| Bất phương trình có mẫu là hằng số | 1.54, 1.55, 1.68, 1.75 | 1.68, 1.75 | 1.54, 1.55 |
| Số nguyên lớn/nhỏ nhất, đếm số nguyên thỏa mãn | 1.36, 1.43, 1.46, 1.72, 1.82 | 1.43, 1.82 | 1.36, 1.46, 1.72 |
| Bài toán thực tế lập bất phương trình | 1.56, 1.57, 1.58, 1.60, 1.64, 1.69 | 1.57, 1.64 | 1.56, 1.58, 1.60, 1.69 |
| Bất phương trình tích/thương (xét hai trường hợp) | 1.79, 1.81, 1.91, 1.96, 1.100 | 1.91, 1.100 | 1.79, 1.81, 1.96 |
| Giá trị nhỏ nhất của $x^2+bx+c$ | 1.92, 1.97, 1.98 | 1.92, 1.98 | 1.97 |
| Hai số có tổng không đổi | 1.88, 1.93 | cả hai | |
| **Ngoài chương** (phương trình bậc hai, chương 6) | 1.52, 1.74 | | 1.52, 1.74 |

Không trùng, giữ: 1.2, 1.8, 1.9, 1.12, 1.15, 1.78, 1.80, 1.83, 1.84, 1.85, 1.86, 1.87, 1.94.

**Kết quả: bỏ 49, giữ 51** (đã đếm bằng máy, đủ 100 mã).

Khác với Gemini: Gemini coi 1.83 (hệ phương trình, chương 1) là ngoài chương — sai, kiến thức chương trước được dùng. Gemini bỏ sót 1.52, 1.74 ($x^2-5x+6=0$ cần tách hạng tử, giải phương trình bậc hai ở chương 6). Gemini đề nghị bỏ hết bất phương trình tích và cực trị vì "lớp 10" — em giữ mỗi ý 2 câu ở Mức 4, vì giải được bằng kiến thức lớp 8–9 (xét hai trường hợp; hằng đẳng thức).

## Lớp 9 · Chương 3. Căn bậc hai và căn bậc ba (2 đợt × 50 câu, 100 câu)

| Nhóm (khuôn / ý tưởng) | Các câu | Giữ | Bỏ |
|---|---|---|---|
| Điều kiện xác định của căn bậc hai ($\sqrt{ax+b}$, có/không ở mẫu) | 2.3, 2.13, 1.1, 2.8, 1.21 | 2.3, 2.8 | 2.13, 1.1, 1.21 |
| Rút gọn $\sqrt{A^2}$ khi biết dấu của $A$ | 2.18, 1.2, 1.15 | 2.18, 1.15 | 1.2 |
| Căn bậc ba của số âm | 2.4, 2.11 | 2.4 | 2.11 |
| Tổng các căn bậc ba của lập phương | 1.17, 1.8 | 1.17 | 1.8 |
| Rút gọn tổng căn đồng dạng (đưa thừa số ra ngoài) | 1.3, 2.17, 2.25, 2.27 | 1.3, 2.27 | 2.17, 2.25 |
| Đưa thừa số âm vào trong dấu căn | 2.15, 1.6 | 2.15 | 1.6 |
| Biểu thức số có trục căn thức ở mẫu (liên hợp) | 1.18, 2.38, 1.5, 2.32 | 1.18, 2.32 | 2.38, 1.5 |
| Căn lồng $\sqrt{a \pm b\sqrt{c}}$ (biểu thức số) | 2.26, 1.4, 1.25, 1.22, 2.35 | 2.26, 2.35 | 1.4, 1.25, 1.22 |
| Phương trình tổng các căn đồng dạng $\sqrt{k^2(x-a)}$ | 1.9, 2.29, 1.23 | 1.9 | 2.29, 1.23 |
| Phương trình $\sqrt{ax+b}=c$ | 1.16, 2.23, 2.37 | 1.16, 2.23 | 2.37 |
| Phương trình $\sqrt{(x-a)^2}=bx+c$ | 1.39, 1.31, 1.49 | 1.39 | 1.31, 1.49 |
| Phương trình $\sqrt{A} \pm \sqrt{B} = c$ (bình phương hai vế) | 1.45, 2.47 | 1.45 | 2.47 |
| Rút gọn tổng phân thức chứa $\sqrt{x}$ (mẫu $\sqrt{x}\pm a$, $x-a^2$) | 1.12, 1.24, 1.37, 2.30, 2.44 | 1.12, 2.30 | 1.24, 1.37, 2.44 |
| Giá trị nguyên của biểu thức, $x$ nguyên | 1.44, 1.26, 2.40 | 1.44, 2.40 | 1.26 |
| Giá trị nguyên của biểu thức, $x$ thực (chặn miền giá trị) | 2.50, 1.27, 2.39 | 2.50, 2.39 | 1.27 |
| Giá trị nhỏ nhất dạng $\dfrac{x+k}{\sqrt{x}}$, $\dfrac{x+k}{\sqrt{x}+1}$ (Cô-si) | 1.42, 1.30, 1.50, 1.41, 2.41 | 1.42, 1.50 | 1.30, 1.41, 2.41 |
| Cực trị bằng bình phương đủ theo $\sqrt{x}$ | 1.47, 2.46 | 1.47 | 2.46 |
| Nối biểu thức với GTNN/GTLN | 1.48, 2.49 | 1.48 | 2.49 |
| Hình lập phương: thể tích, cạnh, diện tích | 2.36, 1.20, 1.14 | 2.36, 1.14 | 1.20 |
| Tổng hai căn bậc ba liên hợp $\sqrt[3]{a+b\sqrt{c}}+\sqrt[3]{a-b\sqrt{c}}$ | 2.48, 1.33 | 2.48 | 1.33 |
| Rút gọn bằng phân tích nhân tử | 1.7, 2.28 | cả hai | |
| Bất phương trình với biểu thức chứa $\sqrt{x}$ | 1.28, 1.43 | cả hai | |
| Căn lồng chứa biến $\sqrt{x \pm 2\sqrt{x-1}}$ | 1.36, 2.45 | cả hai | |
| Tính giá trị biểu thức tại $x$ là số vô tỉ | 1.40, 1.46 | cả hai | |
| Cho biểu thức đã gọn, tính giá trị / tìm $x$ | 1.19, 2.33 | cả hai | |
| Tổng hai $\sqrt{(x-a)^2}$ (giá trị tuyệt đối) | 1.29, 2.43 | cả hai | |
| Thực tế: thay số vào công thức có căn | 1.10, 2.31 | cả hai | |

Không trùng, giữ: 2.1, 2.2, 2.5, 2.6, 2.7, 2.9, 2.10, 2.12, 2.14, 2.16, 2.19, 2.20, 2.21, 2.22, 2.24, 2.34, 2.42, 1.11, 1.13, 1.32, 1.34, 1.35, 1.38.

**Kết quả: bỏ 32, giữ 68** (đã đếm bằng máy, đủ 100 mã). Còn lại theo mức: Mức 1: 11/12, Mức 2: 10/13, Mức 3: 23/38, Mức 4: 24/37.

Khác với Gemini: Gemini đề nghị bỏ các câu Mức 1–2 cơ bản (2.3, 2.8 điều kiện xác định; 2.5, 2.9, 2.20 về $\sqrt{A^2}=|A|$) vì "câu Mức 3 đã phủ" — em giữ, vì đợt 2 là nơi duy nhất có Mức 1–2. Ở các nhóm trùng câu, Gemini thường giữ câu Mức 3–4 (1.1, 1.2, 1.6) — em giữ câu mức thấp hơn cùng khuôn (2.3, 2.18, 2.15) để cân bằng mức, trừ khi có câu tham số. Gemini giữ 2 câu trong một nhóm trùng câu (1.3 và 2.25; 1.27 và 2.50; 1.31 và 1.49; 1.41 và 1.50) — trái luật, em giữ 1. Gemini không thấy 1.24 trùng khuôn với 1.12, 1.23 trùng với 1.9, 1.25 trùng với 1.4/2.26 (câu sắp xếp cùng khuôn với câu trắc nghiệm). Gemini gộp mọi bài cực trị thành một ý (đề nghị bỏ 1.38, 1.47, 2.46) — em tách theo kĩ thuật (Cô-si; bình phương đủ; nối GTNN/GTLN), mỗi kĩ thuật tối đa 2. Em nhận 3 nhóm Gemini chỉ ra mà em bỏ sót: 1.45/2.47, 1.33/2.48 và 1.6/2.15.

Câu ngoài chương: không có. Gemini liệt kê 24 câu "ngoài chương" (Cô-si 1.41, 1.42, 1.50, 2.41; bất phương trình 1.28, 1.43; giá trị nguyên 1.26, 1.27, 1.44, 2.39, 2.40, 2.50; tham số 1.32, 2.42; phương trình 1.45, 2.47; 2.48…) — đều sai: các câu này giải bằng kiến thức chương 2 (bất phương trình, bất đẳng thức), hằng đẳng thức lớp 8 và chính chương 3 (Cô-si cho hai số không âm suy từ $(\sqrt{a}-\sqrt{b})^2 \ge 0$; 1.45, 2.47 bình phương xong còn phương trình bậc nhất; 2.48 dùng $(a+b)^3$, không phải công thức Cardano). Không câu nào dùng hệ thức lượng (chương 4). Các câu này đều đang ở Mức 4.

## Lớp 9 · Chương 4. Hệ thức lượng trong tam giác vuông (1 đợt, 100 câu)

| Nhóm (khuôn / ý tưởng) | Các câu | Giữ | Bỏ |
|---|---|---|---|
| Định nghĩa tỉ số lượng giác theo cạnh (sin, cos, tan, cot bằng tỉ số nào) | 1.1, 1.2, 1.3, 1.4, 1.13, 1.25 | 1.1, 1.25 | 1.2, 1.3, 1.4, 1.13 |
| Tính tỉ số lượng giác từ độ dài cạnh (có/không dùng Pythagore) | 1.18, 1.48, 1.26, 1.27, 1.46, 1.37 | 1.18, 1.37 | 1.48, 1.26, 1.27, 1.46 |
| Giá trị tỉ số lượng giác góc đặc biệt | 1.5, 1.6, 1.14, 1.23 | 1.5, 1.23 | 1.6, 1.14 |
| Tính biểu thức gồm tỉ số lượng giác góc đặc biệt | 1.19, 1.28, 1.43, 1.47 | 1.19, 1.47 | 1.28, 1.43 |
| Tỉ số lượng giác của hai góc phụ nhau (nhận biết, tìm góc) | 1.17, 1.22, 1.8, 1.7, 1.15, 1.24 | 1.17, 1.7 | 1.22, 1.8, 1.15, 1.24 |
| Biểu thức ghép cặp góc phụ nhau ($\sin^2+\sin^2$, $\tan \cdot \tan$) | 1.42, 1.51, 1.65, 1.29, 1.52 | 1.51, 1.29 | 1.42, 1.65, 1.52 |
| Hệ thức $\sin^2\alpha+\cos^2\alpha=1$, $1+\tan^2\alpha=\dfrac{1}{\cos^2\alpha}$ (nhận biết) | 1.71, 1.78, 1.88 | 1.71, 1.88 | 1.78 |
| Biểu thức không phụ thuộc $\alpha$ (rút gọn bằng hệ thức cơ bản) | 1.60, 1.76, 1.90, 1.96 | 1.60, 1.96 | 1.76, 1.90 |
| Biết một tỉ số lượng giác, tính các tỉ số còn lại | 1.39, 1.32, 1.49, 1.63, 1.97, 1.81 | 1.39, 1.81 | 1.32, 1.49, 1.63, 1.97 |
| Biết $\tan\alpha$, tính phân thức theo $\sin\alpha$, $\cos\alpha$ | 1.70, 1.55, 1.66, 1.73, 1.91, 1.82 | 1.70, 1.82 | 1.55, 1.66, 1.73, 1.91 |
| Biết $\sin\alpha \pm \cos\alpha$ hoặc tích, bình phương | 1.95, 1.77, 1.86 | 1.95, 1.86 | 1.77 |
| Biết $\tan\alpha+\cot\alpha$, tính $\tan^2\alpha+\cot^2\alpha$ | 1.92, 1.99 | 1.92 | 1.99 |
| Giá trị nhỏ nhất $a\tan\alpha+b\cot\alpha$ | 1.94, 1.84, 1.100 | 1.94 | 1.84, 1.100 |
| Nhận biết hệ thức cạnh và góc | 1.9, 1.10, 1.16 | 1.9, 1.16 | 1.10 |
| Biết cạnh huyền và góc, tính cạnh góc vuông | 1.41, 1.20, 1.30, 1.38 | 1.41, 1.38 | 1.20, 1.30 |
| Biết cạnh góc vuông và $\tan$, tính cạnh góc vuông kia | 1.21, 1.44 | 1.21 | 1.44 |
| Thực tế giải một tam giác vuông (thang, máy bay, cầu, bóng nắng, góc hạ) | 1.36, 1.57, 1.45, 1.50, 1.59 | 1.36, 1.50 | 1.57, 1.45, 1.59 |
| Tam giác vuông có đường cao, biết cạnh và góc, tính các đoạn | 1.67, 1.53, 1.74, 1.72, 1.61 | 1.67, 1.72 | 1.53, 1.74, 1.61 |
| $AH^2 = BH \cdot CH$ | 1.93, 1.98, 1.89 | 1.93, 1.98 | 1.89 |
| Diện tích tam giác $\tfrac12 ab\sin C$ | 1.58, 1.75, 1.87 | 1.58, 1.87 | 1.75 |
| $\tan\alpha \cdot \cot\alpha = 1$ | 1.12, 1.33 | cả hai | |
| So sánh tỉ số lượng giác | 1.35, 1.40 | cả hai | |
| Thực tế hai bước (cây gãy, tầm mắt) | 1.68, 1.69 | cả hai | |
| Tam giác nhọn có đường cao, hai góc đặc biệt | 1.79, 1.83 | cả hai | |
| Kẻ đường cao trong tam giác cân, hình thang cân | 1.54, 1.85 | cả hai | |
| Tìm góc khi biết hai cạnh | 1.34, 1.56 | cả hai | |

Không trùng, giữ: 1.11, 1.31, 1.62, 1.64, 1.80.

**Kết quả: bỏ 46, giữ 54** (đã đếm bằng máy, đủ 100 mã). Còn lại theo mức: Mức 1: 13/25, Mức 2: 13/25, Mức 3: 13/25, Mức 4: 15/25.

Khác với Gemini: Gemini tách 1.1 khỏi nhóm 1.2–1.4 và giữ 1.13 (Đ/S), bỏ 1.25 — em giữ 1.1 và 1.25 (nối). Ở nhiều nhóm Gemini giữ câu Mức 2–3 và bỏ câu Mức 1 (giữ 1.14 thay 1.5; 1.43 thay 1.19; bỏ 1.18, 1.7, 1.21) — em giữ câu Mức 1 cùng khuôn để không bỏ quá tay ở Mức 1. Gemini giữ 1.63, 1.65, 1.52, 1.74, 1.90, 1.89; em giữ câu cùng khuôn ở mức thấp hơn hoặc gọn hơn (1.39, 1.51, 1.29, 1.72, 1.60, 1.93). Gemini bỏ sót các nhóm trùng câu 1.92/1.99, 1.84/1.94/1.100 (câu sắp xếp cùng khuôn), 1.58/1.75 (diện tích), 1.18/1.48, 1.74 trùng 1.53/1.67, 1.32/1.49/1.97 trùng 1.39/1.63, 1.73 trùng 1.55/1.66. Gemini xếp 1.33 vào ý "biết một tỉ số tính các tỉ số còn lại" và đề nghị bỏ — em xếp 1.33 cùng 1.12 (chỉ dùng $\tan\alpha \cdot \cot\alpha = 1$) và giữ. Em nhận ý của Gemini gộp các bài thực tế một bước (1.36, 1.45, 1.50, 1.59, 1.57) thành một ý, giữ 2.

Câu ngoài chương: không có (Gemini cũng kết luận như vậy). Không câu nào dùng đường tròn (chương 5); 1.93 dùng tam giác đồng dạng lớp 8 hoặc tỉ số lượng giác như 1.98; 1.84, 1.94, 1.100 dùng bất đẳng thức Cô-si (chương 2, 3), đúng phạm vi ở Mức 4.
