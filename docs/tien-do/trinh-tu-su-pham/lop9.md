# Soát trình tự sư phạm · Toán 9 (KNTT, tập 1) · trạm B1–B17

Soát ngày 01/12/2026, chỉ đọc phần chat của trạm (từ `\begin{tram}` tới câu lấy sao đầu tiên). Không soát `lythuyet`, câu lấy sao.

Quy ước mức lỗi:
- **A** = thẻ (`\dinhnghia`, `\quytac`, `\tinhchat`, `\dinhly`, `\congthuc`, `\luuy`) hiện trước mọi bước học sinh tự làm. Hình `dang-thuc` tĩnh (chỉ xem các dòng biến đổi, không chạm, không trả lời) **không** tính là khám phá.
- **A nhẹ** = có một bước chạm/xem trước thẻ nhưng Cherry đã nói luôn kết luận, hoặc bước đó không phải câu học sinh tự trả lời.
- **B** = dùng khái niệm, kí hiệu, tính chất mà trạm sau/bài sau mới dạy (hoặc không trạm nào dạy).
- **C** = tình huống mở bài (trạm 1) dùng thuật ngữ học sinh chưa học.

## Bảng đếm

| Bài | Số trạm | A | A nhẹ | B | C | Khác |
|---|---|---|---|---|---|---|
| k9-b1 | 4 | 3 | 2 | 1 | 0 | 0 |
| k9-b2 | 4 | 4 | 0 | 0 | 0 | 0 |
| k9-b3 | 4 | 3 | 0 | 0 | 0 | 2 |
| k9-b4 | 4 | 1 | 1 | 0 | 0 | 0 |
| k9-b5 | 4 | 0 | 0 | 1 | 1 | 0 |
| k9-b6 | 4 | 3 | 0 | 0 | 0 | 0 |
| k9-b7 | 4 | 2 | 2 | 0 | 0 | 0 |
| k9-b8 | 4 | 3 | 1 | 0 | 0 | 0 |
| k9-b9 | 4 | 4 | 0 | 0 | 0 | 0 |
| k9-b10 | 3 | 2 | 1 | 2 | 0 | 0 |
| k9-b11 | 5 | 3 | 1 | 0 | 0 | 0 |
| k9-b12 | 4 | 1 | 0 | 0 | 1 | 0 |
| k9-b13 | 3 | 2 | 0 | 0 | 0 | 0 |
| k9-b14 | 4 | 1 | 0 | 0 | 1 | 0 |
| k9-b15 | 4 | 2 | 1 | 0 | 0 | 0 |
| k9-b16 | 4 | 0 | 0 | 0 | 0 | 0 |
| k9-b17 | 3 | 0 | 1 | 1 | 0 | 0 |
| **Cộng** | **66** | **34** | **10** | **5** | **3** | **2** |

(Cột A, A nhẹ, B, C đếm theo số dòng lỗi. Riêng k9-b1 T2 có cả A lẫn A nhẹ.)

- Lỗi A (kể cả A nhẹ) ở **43/66 trạm (65%)**; A rõ ràng ở 34/66 (52%). Chương III (B7–B10) và Chương I (B1–B3) nặng nhất: 22/30 trạm.
- Bài làm đúng mạch nhất: **k9-b16** (cả 4 trạm), **k9-b12** trạm 1–3, **k9-b5** trạm 2–4, **k9-b17** trạm 2–3, **k9-b14** trạm 2, 4 (đều là: tình huống → chạm/thử → thẻ → Thử ngay). Nên lấy làm mẫu sửa.

## Nguyên nhân khuôn mẫu

- Đầu file k9-b1 tới k9-b10 đều ghi chú "Mỗi trạm: chat ngắn (thẻ kiến thức → Thử ngay)". Khuôn "Khung một bài" trong `docs/ban-do-tram/cu-phap.md` cũng đặt `\cherry` rồi `\dinhnghia` ngay sau, Thử ngay chỉ đến sau thẻ. Bản soạn theo đúng khuôn này nên thẻ luôn đứng đầu.
- Trạm 2 trở đi thường mở thẳng bằng thẻ, không có lời Cherry, không có tình huống nhỏ (b1 T2, T4; b2 T2–T4; b6 T2, T3; b7 T2, T3; b8 T2–T4; b9 T2–T4; b10 T2, T3; b13 T3; b14 T3).
- Hình `dang-thuc` hay được đặt ngay trước thẻ, nhưng chỉ là hình xem các dòng biến đổi (b6, b8, b9). Học sinh đọc lời giải mẫu rồi đọc luật, không tự tính bước nào.
- Đề xuất sửa khuôn: trong `cu-phap.md` đổi khung thành `\cherry` (tình huống) → một `\begin{thu}` hoặc `\lamhinh` khám phá có số cụ thể → thẻ → `\vidu`/Thử ngay áp dụng. Thêm vào bộ kiểm: cảnh báo khi thẻ đầu tiên của trạm đứng trước mọi `thu`/`lamhinh`/`chamhinh`/`thaotac`.

## Danh sách theo bài

### k9-b1 · Phương trình và hệ hai phương trình bậc nhất hai ẩn

- k9-b1 · T1 (Nhận ra phương trình bậc nhất hai ẩn) · A · dòng ~24–26 · `\luuy{Lớp 8 giải…}` rồi `\cherry{…Viết hai điều đó thế nào?}` rồi `\dinhnghia` ngay · Cherry hỏi nhưng không cho trả lời. Thêm Thử ngay trước thẻ, «Gà $2$ chân, chó $4$ chân. Tổng số chân viết thế nào?» với đáp án $2x+4y=56$ (sai $4x+2y=56$, $x+y=56$). Sau đó mới đến `\dinhnghia`. Bỏ `\luuy` hoặc đưa xuống sau thẻ.
- k9-b1 · T2 (Kiểm tra cặp số là nghiệm) · A · dòng ~93 · `\quytac{Kiểm tra nghiệm}{Thay $x=x_0$…}` là dòng đầu trạm · Mở bằng `\cherry{Sân có $12$ gà, $8$ chó thì đủ $56$ chân không?}` và Thử ngay «$2\cdot 12+4\cdot 8$ bằng mấy?». Sau đó mới đến quy tắc.
- k9-b1 · T2 · A nhẹ · dòng ~106–107 · `\cherry{Phương trình bậc nhất hai ẩn có vô số nghiệm!}` rồi mới hỏi «$x-y=1$ có mấy nghiệm?» · Đổi chỗ: Thử ngay trước, câu của Cherry đưa vào lời giải thích sau.
- k9-b1 · T2 · B · dòng ~94–95 · `\lamhinh{Chạm điểm $(1;3)$ trên đường!}{…Nghiệm $(1;3)$ nằm trên đường.}` · Tập nghiệm là đường thẳng mới học ở T3. Ở T2 bỏ `duong=` khỏi hình, chỉ chấm điểm $(1;3)$. Hoặc chuyển `\hinhrieng`+`\lamhinh` này sang đầu T3.
- k9-b1 · T3 (Biểu diễn nghiệm trên mặt phẳng tọa độ) · A nhẹ · dòng ~173 · `\cherry{Mỗi nghiệm là một điểm. Các điểm ấy nằm trên một đường thẳng!}` · Cherry nói kết luận trước. Đổi thành `\cherry{Mỗi nghiệm là một điểm.}` + `\lamhinh` cho chạm 3–4 nghiệm của $x+y=2$, rồi Thử ngay «Các điểm vừa chạm xếp thế nào?» (đúng «Thẳng hàng»). Sau đó mới đến `\dinhnghia`.
- k9-b1 · T4 (Nhận ra hệ và nghiệm của hệ) · A · dòng ~245 · `\dinhnghia{Nghiệm của hệ}` là dòng đầu trạm · Đưa khối gà–chó (dòng 255–264) lên đầu. Cherry nhắc sân gà chó, Thử ngay chọn hệ, rồi «$(12;8)$ thỏa cả hai phương trình?». Sau đó mới đến `\dinhnghia` và hình giao điểm.

### k9-b2 · Giải hệ hai phương trình bậc nhất hai ẩn

- k9-b2 · T1 (Giải hệ bằng phương pháp thế) · A · dòng ~24–27 · `\luuy` cho sẵn $2x+y=32$, hình rồi `\quytac{Phương pháp thế}` ngay sau câu hỏi «Giá mỗi thứ?» · Thay `\luuy` bằng Thử ngay «Gọi $x$, $y$ là giá bánh mì, hộp sữa. $2$ bánh mì, $1$ hộp sữa giá $32$ nghìn viết thế nào?». Thêm Thử ngay «Từ $x+y=22$, $y$ bằng gì?» (đúng $22-x$), rồi «Thay vào $2x+y=32$, $x$ bằng mấy?» (đúng $10$). Sau đó mới đến quy tắc. Hệ này giải bằng thế rất gọn.
- k9-b2 · T2 (Giải hệ bằng phương pháp cộng đại số) · A · dòng ~102 · `\quytac{Cộng đại số}` là dòng đầu trạm · Đưa Thử ngay «Cộng từng vế được?» (dòng 103) lên trước, kèm `\cherry{Cộng hai phương trình, $y$ còn không?}`. Sau đó mới đến quy tắc.
- k9-b2 · T3 (Chọn phương pháp nhanh hơn) · A · dòng ~186 · `\quytac{Chọn cách giải}` là dòng đầu trạm · Đưa hai Thử ngay «Nên giải cách nào?» (dòng 187, 194) lên trước. Quy tắc để cuối, làm thẻ chốt.
- k9-b2 · T4 (Tìm nghiệm bằng máy tính cầm tay) · A · dòng ~272 · `\quytac{Bấm máy}` là dòng đầu trạm · Mở bằng `\cherry{Máy chỉ cần các hệ số.}` + Thử ngay «$2x-y=3$, hệ số $a$, $b$, $c$ là?». Sau đó mới đến thẻ.

### k9-b3 · Giải bài toán bằng cách lập hệ phương trình

- k9-b3 · T1 (Chọn hai ẩn và điều kiện) · A · dòng ~23 · `\quytac{Đặt ẩn}` ngay sau câu tình huống · Đưa `\cherry{Mấy nam, mấy nữ? Cần hai ẩn!}` và Thử ngay «Điều kiện của $x$?» (dòng 24–28) lên trước, quy tắc để sau.
- k9-b3 · T3 (Giải và trả lời) · A · dòng ~146 · `\quytac{Giải và trả lời}` là dòng đầu trạm · Đặt 3 Thử ngay (dòng 147–158) trước, quy tắc 3 bước để cuối, làm thẻ chốt.
- k9-b3 · T3 · Khác (số liệu) · dòng ~151 · «Giải ra $x=20$, $y=25$ ($x$ nam, $y$ nữ)» ngay sau hệ $x+y=40$, $x-y=4$ · Cặp này không thỏa hệ vừa hiện, lại trái «nam nhiều hơn nữ». Đổi thành «Giải ra $x=22$, $y=18$. Đề hỏi số bạn nữ?» (đúng $18$ bạn).
- k9-b3 · T4 (Giải bài toán năng suất, chuyển động) · A · dòng ~218–219 · `\cherry{Coi cả công việc là $1$.}` rồi `\quytac` ngay · Đưa Thử ngay «Đội làm một mình xong việc trong $12$ ngày. Mỗi ngày làm được?» (dòng 220) lên trước quy tắc.
- k9-b3 · T4 · Khác (lạc chủ đề) · dòng ~228–233 · «Nhớ lớp $40$ bạn không? Giải trọn nhé!» trong trạm năng suất, chuyển động · Bài lớp $40$ bạn nên khép lại ở T3. T4 nên khép bằng một bài làm chung việc hoặc bài hai xe.

### k9-b4 · Phương trình quy về phương trình bậc nhất một ẩn

- k9-b4 · T2 (Đưa về phương trình tích) · A nhẹ · dòng ~86–90 · hình `dang-thuc` + `\thaotac` tự làm sẵn $x^2-3x=x(x-3)$ rồi `\quytac` · Thêm Thử ngay trước quy tắc, «$x^2-3x=0$. Đặt nhân tử chung được?» (đúng $x(x-3)=0$). Sau đó «Nghiệm?» (đúng $x=0$; $x=3$).
- k9-b4 · T4 (Giải phương trình chứa ẩn ở mẫu) · A · dòng ~204–205 · `\cherry{Giải $\dfrac{x+2}{x-1}=2$ với $x\ne 1$ nhé!}` rồi `\quytac{Bốn bước}` ngay · Đưa `\cherry` dòng 206 và hình biến đổi (dòng 207–210) lên trước. Thêm Thử ngay «Nhân hai vế với $x-1$ được?» (đúng $x+2=2(x-1)$). Quy tắc 4 bước để sau, làm thẻ chốt.

### k9-b5 · Bất đẳng thức và tính chất

- k9-b5 · T1 (Đọc và viết bất đẳng thức) · C · dòng ~16 · `\cherry{Chào \ten! Nhân cả hai vế với cùng một số, dấu $<$ có giữ?}` · "Hai vế" của bất đẳng thức chưa được định nghĩa (thẻ ở dòng 21 mới nói vế trái, vế phải). Câu hỏi lại trừu tượng, không có số. Đổi thành `\cherry{Chào \ten! Biết $2<3$. Đổi dấu cả hai số thì sao?}` (T4 dòng 180 đã nhắc lại đúng câu này).
- k9-b5 · T2 (Dùng tính chất bắc cầu) · B · dòng ~81–84 · Thử ngay «$x\ge 5$ và $5>2$. So sánh $x$ với $2$?» đáp án $x>2$ · Thẻ dòng 75 chỉ nói «Tương tự với $>$, $\le$, $\ge$», không nói trường hợp trộn $\ge$ với $>$. Đổi Thử ngay thành «$x\ge 5$ và $5\ge 2$…» (đáp án $x\ge 2$), hoặc thêm vào thẻ «Nếu $a\le b$ và $b<c$ thì $a<c$».

### k9-b6 · Bất phương trình bậc nhất một ẩn

- k9-b6 · T1 (Nhận ra bất phương trình bậc nhất một ẩn) · A · dòng ~18 · `\dinhnghia{Bất phương trình bậc nhất một ẩn}` ngay sau câu tình huống · Đưa câu hỏi «Mua được nhiều nhất mấy quyển?» lên trước. Thêm Thử ngay «Gọi $x$ là số vở. Tiền vở không quá $100$ nghìn viết thế nào?» (đúng $8x\le 100$). Sau đó mới đến định nghĩa.
- k9-b6 · T1 · A · dòng ~19–20 · `\cherry{Mua được nhiều nhất mấy quyển?}` rồi `\dinhnghia{Nghiệm của bất phương trình}` ngay · Chèn Thử ngay «$x=12$ có thỏa $8x\le 100$?» (đúng Có, $96\le 100$) và «$x=13$?» (đúng Không). Sau đó mới đến định nghĩa nghiệm.
- k9-b6 · T2 (Giải bất phương trình bằng chuyển vế) · A · dòng ~67–69 · hình tĩnh $x+3<5\to x<2$ rồi `\quytac{Chuyển vế}` · Thay hình tĩnh bằng `\lamhinh` trục số «Chạm các số là nghiệm của $x+3<5$» (đúng $-1, 0, 1$; nhắc $2$, $3$). Thêm Thử ngay «Các nghiệm đó đều nhỏ hơn mấy?». Sau đó mới đến quy tắc.
- k9-b6 · T3 (Chia hai vế cho số âm) · A · dòng ~141–144 · hình tĩnh đã chia sẵn và đổi chiều, rồi `\quytac`; câu «Thử $x=-3$…» để sau thẻ · Đưa phần thử số lên trước: Thử ngay «$-2x>4$. Số nào là nghiệm, $x=-3$ hay $x=3$?» (đúng $-3$). Tiếp theo «Vậy nghiệm là $x<-2$ hay $x>-2$?». Sau đó mới đến quy tắc.

### k9-b7 · Căn bậc hai và căn thức bậc hai

- k9-b7 · T1 (Tìm căn bậc hai của một số) · A nhẹ · dòng ~19–21 · `\lamhinh` chỉ «Chạm để bung», rồi «Cạnh sân dài bao nhiêu mét?» và `\dinhnghia` ngay · Thêm Thử ngay trước định nghĩa, «Số nào bình phương bằng $36$?» (đúng «$6$ và $-6$», sai «Chỉ $6$»). Sau đó mới đến định nghĩa.
- k9-b7 · T2 (Tính căn bậc hai bằng máy tính) · A · dòng ~81 · `\quytac{Bấm máy}` là dòng đầu trạm · Mở bằng `\cherry{Cạnh sân là $\sqrt{50}$ m. Bấm máy xem!}`, rồi `\lamhinh` chạm vạch. Quy tắc để sau.
- k9-b7 · T3 (Tìm điều kiện xác định của căn thức) · A · dòng ~147 · `\dinhnghia{Căn thức bậc hai}` là dòng đầu trạm · Đưa `\lamhinh` «Chạm mọi $x$ để $\sqrt{x-2}$ có nghĩa» (dòng 149–152) lên trước, kèm `\cherry{Thay $x=1$ thì $\sqrt{x-2}=\sqrt{-1}$. Được không?}`. Sau đó mới đến định nghĩa.
- k9-b7 · T4 (Dùng hằng đẳng thức √(A²) = |A|) · A nhẹ · dòng ~232 · `\tinhchat{So sánh căn bậc hai}` chen sau Thử ngay, không có bước khám phá, khác chủ đề trạm · Thêm Thử ngay trước thẻ, «$\sqrt{9}$ và $\sqrt{16}$, số nào lớn hơn?». Hoặc chuyển thẻ này về T1 sau định nghĩa (B9 T2 dùng lại tính chất này).
- (T4, dòng 218–220 `\lamhinh` rồi `\tinhchat`: bước xem $(-5)^2=25$, $\sqrt{25}=5$ là đủ, không tính lỗi.)

### k9-b8 · Khai căn bậc hai với phép nhân và phép chia

- k9-b8 · T1 (Khai căn của một tích) · A nhẹ · dòng ~22–24 · hình tĩnh $\sqrt{16\cdot 25}=\sqrt{16}\cdot\sqrt{25}$ hiện sẵn rồi `\quytac` · Thay hình bằng hai Thử ngay, «$\sqrt{400}=\;?$» (đúng $20$) và «$\sqrt{16}\cdot\sqrt{25}=\;?$» (đúng $20$). Tiếp `\cherry{Hai kết quả bằng nhau!}`, rồi quy tắc.
- k9-b8 · T2 (Nhân các căn bậc hai) · A · dòng ~81–82 · hình tĩnh rồi `\quytac` · Mở bằng Thử ngay «$\sqrt{2}\cdot\sqrt{8}$. Gộp lại được căn của mấy?» (đúng $\sqrt{16}$). Sau đó mới đến quy tắc.
- k9-b8 · T3 (Khai căn của một thương) · A · dòng ~142 · `\quytac{Căn của một thương}` là dòng đầu trạm · Đưa `\lamhinh` chạm $\sqrt{\dfrac{9}{25}}$ lên trước. Thêm Thử ngay «$\left(\dfrac{3}{5}\right)^2=\;?$» để học sinh tự thấy $\dfrac{9}{25}$. Sau đó mới đến quy tắc.
- k9-b8 · T4 (Chia các căn bậc hai) · A · dòng ~200–201 · hình tĩnh rồi `\quytac` · Mở bằng Thử ngay «$\dfrac{\sqrt{50}}{\sqrt{2}}$. Gộp lại được căn của mấy?» (đúng $\sqrt{25}$). Sau đó mới đến quy tắc.

### k9-b9 · Biến đổi đơn giản và rút gọn biểu thức chứa căn

- k9-b9 · T1 (Đưa thừa số ra ngoài dấu căn) · A · dòng ~18–19 · hình tĩnh $\sqrt{12}=2\sqrt{3}$ rồi `\quytac` ngay · Thêm Thử ngay «$\sqrt{12}=\sqrt{4\cdot 3}=\sqrt{4}\cdot\sqrt{3}=\;?$» (đúng $2\sqrt{3}$, dùng căn của tích ở bài 8). Sau đó mới đến quy tắc.
- k9-b9 · T2 (Đưa thừa số vào trong dấu căn) · A · dòng ~76–77 · hình tĩnh rồi `\quytac` · Mở bằng Thử ngay «$3=\sqrt{\;?}$» (đúng $\sqrt{9}$), rồi «Vậy $3\sqrt{2}=\sqrt{9}\cdot\sqrt{2}=\;?$». Sau đó mới đến quy tắc.
- k9-b9 · T3 (Trục căn thức ở mẫu) · A · dòng ~144–148 · hình tĩnh rồi `\dinhnghia{Biểu thức liên hợp}`, lại hình tĩnh rồi `\quytac` · Mở bằng Thử ngay «$\sqrt{3}\cdot\sqrt{3}=\;?$» và «$(\sqrt{5}-2)(\sqrt{5}+2)=\;?$» (đúng $1$). Sau đó mới đến định nghĩa và quy tắc.
- k9-b9 · T4 (Rút gọn biểu thức chứa căn) · A · dòng ~214–216 · hình tĩnh $\sqrt{18}+\sqrt{8}=5\sqrt{2}$ rồi `\quytac` · Thêm Thử ngay «$\sqrt{18}=\;?$» (đúng $3\sqrt{2}$) và «$\sqrt{8}=\;?$» (đúng $2\sqrt{2}$) trước hình. Quy tắc để sau.

### k9-b10 · Căn bậc ba và căn thức bậc ba

- k9-b10 · T1 (Tìm căn bậc ba của một số) · B · dòng ~19 · `\lamhinh{Chạm để bung!}{$(-2)^3=-8$, nên $\sqrt[3]{-8}=-2$.}` · Kí hiệu $\sqrt[3]{\;}$ hiện trước `\dinhnghia` (dòng 21). Đổi lời đúng thành «$(-2)^3=-8$. Số âm lập phương vẫn âm!».
- k9-b10 · T1 · A nhẹ · dòng ~20–21 · «Cạnh bể dài bao nhiêu đề-xi-mét?» rồi `\dinhnghia` ngay · Thêm Thử ngay trước thẻ, «Số nào lập phương bằng $216$?» (đúng $6$, sai $72$). Sau đó mới đến định nghĩa.
- k9-b10 · T2 (Tính căn bậc ba bằng máy tính) · A · dòng ~79 · `\quytac{Bấm máy}` là dòng đầu trạm · Mở bằng `\cherry` dòng 80 và `\lamhinh`, quy tắc để sau.
- k9-b10 · T2 · B · dòng ~80 · `\cherry{Số lớn hơn thì căn bậc ba lớn hơn…}` · Tính chất này không có thẻ nào dạy. Thêm `\tinhchat` ngắn sau định nghĩa ở T1, «Với mọi số thực $a$, $b$, nếu $a<b$ thì $\sqrt[3]{a}<\sqrt[3]{b}$». Hoặc đổi lời Cherry thành lập luận bằng lập phương, «$2^3=8<10<27=3^3$ nên căn bậc ba của $10$ nằm giữa $2$ và $3$».
- k9-b10 · T3 (Tính với căn thức bậc ba) · A · dòng ~143 · `\tinhchat{Căn thức bậc ba}` là dòng đầu trạm · Mở bằng Thử ngay «$\sqrt[3]{(-6)^3}=\;?$» (dòng 147). Sau đó `\cherry{Không cần trị tuyệt đối như căn bậc hai!}`, rồi mới đến tính chất.

### k9-b11 · Tỉ số lượng giác của góc nhọn

- k9-b11 · T1 (Gọi tên cạnh đối, cạnh kề, cạnh huyền) · A · dòng ~19 · `\dinhnghia{Cạnh đối, cạnh kề, cạnh huyền}` ngay sau câu tình huống · Đưa `\cherry` dòng 20 lên. Thêm `\lamhinh` «Chạm cạnh nằm đối diện góc $B$» (học sinh đã biết cạnh huyền từ lớp 7–8). Sau đó mới đến định nghĩa.
- k9-b11 · T2 (Lập các tỉ số lượng giác) · A · dòng ~99–100 · `\cherry{Mỗi góc nhọn có bốn tỉ số!}` rồi `\dinhnghia` · Đưa khám phá "tam giác to, nhỏ cùng góc thì tỉ số bằng nhau" (dòng 109–114) lên đầu, đổi lời Cherry thành câu hỏi, không nói kết luận trước. Sau đó mới đến định nghĩa.
- k9-b11 · T3 (Dùng giá trị của 30°, 45°, 60°) · A nhẹ · dòng ~185 · `\cherry{Cạnh đối góc $30^\circ$ bằng nửa cạnh huyền!}` nói kết luận trước `\lamhinh` · Đưa hình lật tam giác (dòng 190–191) lên trước. Thêm Thử ngay «Tam giác $BCC'$ là tam giác gì?» (đúng Đều), rồi «$AC$ bằng mấy phần $BC$?». Với $45^\circ$, thêm Thử ngay «Vuông cân cạnh $1$, cạnh huyền?» (đúng $\sqrt{2}$). Sau đó mới đến thẻ giá trị đặc biệt.
- k9-b11 · T5 (Tính tỉ số lượng giác bằng máy tính) · A · dòng ~306–307 · `\quytac{Dùng máy tính cầm tay}` ngay sau lời nhắc chế độ máy · Mở bằng `\cherry{Con dốc có $\tan B=0{,}75$. Góc $B$ bao nhiêu độ?}` + Thử ngay bấm $\sin 35^\circ$. Quy tắc để sau.

### k9-b12 · Một số hệ thức giữa cạnh, góc trong tam giác vuông

- k9-b12 · T1 (Tính cạnh góc vuông theo cạnh huyền) · C · dòng ~19 · `\cherry{…nhìn ngọn dưới góc $35^\circ$.}` · "Góc nhìn" (góc nâng) mới định nghĩa ở T4. Ghi rõ góc trong hình bằng lời quen, «Tia nhìn lên ngọn cây tạo với mặt đất góc $35^\circ$».
- k9-b12 · T4 (Đo chiều cao, khoảng cách) · A · dòng ~221–222 · `\cherry{Đứng ở $M$, nhìn lên ngọn cây $T$!}` rồi `\dinhnghia{Góc nâng, góc hạ}` ngay · Đưa `\lamhinh` «Chạm góc giữa tia nhìn $MT$ và mặt đất» lên trước. Sau đó định nghĩa đặt tên «góc đó gọi là góc nâng».

### k9-b13 · Mở đầu về đường tròn

- k9-b13 · T1 (Nhận ra đường tròn, tâm, bán kính) · A · dòng ~17–18 · câu hỏi tìm tâm tấm bìa rồi `\dinhnghia{Đường tròn}` ngay · Thêm `\lamhinh` trước thẻ. Cho vài điểm, «Chạm mọi điểm cách $O$ đúng $3$ cm» (các điểm đúng nằm trên một vòng). Tiếp `\cherry{Các điểm ấy tạo thành hình gì?}`. Sau đó mới đến định nghĩa.
- k9-b13 · T3 (Chỉ ra tâm, trục đối xứng) · A · dòng ~134 · `\dinhnghia{Hai điểm đối xứng}` là dòng đầu trạm; phần gấp giấy để cuối (dòng 147–151) · Đưa Thử ngay gấp tấm bìa tròn (dòng 148) lên đầu, rồi đến `\lamhinh` chạm điểm đối xứng. Sau đó định nghĩa, rồi tính chất.

### k9-b14 · Cung và dây của một đường tròn

- k9-b14 · T1 (Nhận ra cung, dây, đường kính) · C · dòng ~26 · `\cherry{Đầu kim vạch nên cung bao nhiêu độ?}` · "Cung", "số đo cung (độ)" chưa học (định nghĩa cung ở dòng 27, số đo cung ở T4). Đổi thành `\cherry{Kim phút quay được một góc bao nhiêu độ?}`. Ý "cung bao nhiêu độ" để T4 trả lời (T4 đã có Thử ngay kim phút).
- k9-b14 · T3 (Nhận ra góc ở tâm) · A · dòng ~135 · `\dinhnghia{Góc ở tâm}` là dòng đầu trạm · Đưa `\lamhinh` lên trước, đổi lời thành «Chạm góc có đỉnh trùng tâm $O$!». Sau đó định nghĩa đặt tên.

### k9-b15 · Độ dài của cung tròn. Diện tích hình quạt tròn và hình vành khuyên

- k9-b15 · T2 (Tính diện tích hình quạt tròn) · A · dòng ~84–86 · `\cherry{Hình quạt…}` rồi `\congthuc` ngay · Thêm hai Thử ngay trước công thức, «Hình quạt $60^\circ$ là mấy phần hình tròn?» (đúng $\dfrac16$) và «Hình tròn bán kính $6$ cm có diện tích?» (đúng $36\pi$ cm$^2$). Sau đó mới đến công thức.
- k9-b15 · T3 (Tính diện tích hình vành khuyên) · A nhẹ · dòng ~149–151 · `\lamhinh` chỉ chọn bán kính $r$, rồi `\dinhnghia` đưa luôn công thức diện tích · Thêm Thử ngay trước thẻ, «Diện tích vành khuyên bằng gì?» (đúng «Hình tròn lớn trừ hình tròn nhỏ»).
- k9-b15 · T4 (Giải bài toán thực tiễn) · A · dòng ~208–210 · câu hỏi bánh xe rồi `\luuy` trả lời ngay · Thêm Thử ngay trước thẻ, «Lăn một vòng, điểm trên vành bánh chạm đất vạch hết đường nào?» (đúng «Cả đường tròn, dài bằng chu vi»). Sau đó mới đến `\luuy`.

### k9-b16 · Vị trí tương đối của đường thẳng và đường tròn

- Không có lỗi A/B/C. Cả 4 trạm đi đúng mạch: tình huống → `\lamhinh` → thẻ → Thử ngay. Nên lấy làm mẫu.

### k9-b17 · Vị trí tương đối của hai đường tròn

- k9-b17 · T1 (Xét vị trí hai đường tròn) · A nhẹ · dòng ~31–49 · `\luuy` bất đẳng thức tam giác, rồi bốn lần `\cherry{Tiếp xúc ngoài thì $d=R+r$.}`… nói kết luận trước. Thử ngay chỉ áp dụng · Mỗi trường hợp, cho hình trước, rồi Thử ngay «Hai đĩa $5$ cm, $2$ cm chạm ngoài. $OO'$ bằng mấy?» (học sinh tự cộng). Lời Cherry chỉ nói kết luận sau khi học sinh trả lời.
- k9-b17 · T1 · B · dòng ~32, 39, 42, 49 · «Tiếp xúc ngoài», «Tiếp xúc trong», «Ở ngoài nhau», «Đựng nhau» dùng trước khi có thẻ gọi tên. Lí do $d=R+r$ (tiếp điểm nằm trên đường nối tâm) mãi T3 (dòng 185) mới dạy · Chuyển tính chất "tiếp điểm nằm trên đường nối tâm" và `\lamhinh` chạm tiếp điểm (T3, dòng 179–185) lên T1, trước các câu về $d=R+r$, $d=R-r$. Mỗi tên vị trí gắn với một hình trước khi Cherry dùng tên đó.
