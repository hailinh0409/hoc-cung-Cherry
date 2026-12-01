# Soát trình tự sư phạm · Toán 8 (trạm, KNTT)

Phạm vi: `ngan-hang/tram/lop8/k8-b1.tex` … `k8-b20.tex`, chỉ phần chat của trạm (lời Cherry, `\anh`, thẻ, `\vidu`, `\begin{thu}`, hình), bỏ qua `lythuyet` và câu lấy sao. Soát ngày 01/12/2026, chỉ đọc, chưa sửa file nào.

Quy ước loại
- **A** thẻ quy tắc/định nghĩa/tính chất hiện trước mọi bước học sinh tự làm (Thử ngay, chạm hình, thao tác). Ghi "(nhẹ)" khi trước thẻ chỉ có hình xem thụ động ("Bấm Tiếp", hình tĩnh) hoặc thẻ là kiến thức cũ ôn lại.
- **B** dùng ý chưa học (trạm sau, bài sau, lớp trên).
- **C** câu mở bài (trạm 1) hỏi bằng thuật ngữ học sinh chưa học.

## Bảng đếm

| Bài | Số trạm | A | trong đó A (nhẹ) | B | C | Tổng |
|---|---|---|---|---|---|---|
| k8-b1 Đơn thức | 4 | 4 | 0 | 0 | 0 | 4 |
| k8-b2 Đa thức | 4 | 4 | 0 | 0 | 0 | 4 |
| k8-b3 Cộng, trừ đa thức | 3 | 2 | 0 | 0 | 0 | 2 |
| k8-b4 Nhân đa thức | 4 | 2 | 1 | 1 | 0 | 3 |
| k8-b5 Chia đa thức cho đơn thức | 3 | 1 | 1 | 1 | 0 | 2 |
| k8-b6 HĐT bình phương | 5 | 0 | 0 | 0 | 0 | 0 |
| k8-b7 Lập phương tổng, hiệu | 3 | 1 | 0 | 0 | 0 | 1 |
| k8-b8 Tổng, hiệu hai lập phương | 3 | 2 | 1 | 0 | 0 | 2 |
| k8-b9 Phân tích thành nhân tử | 5 | 1 | 0 | 0 | 0 | 1 |
| k8-b10 Tứ giác | 3 | 1 | 0 | 1 | 0 | 2 |
| k8-b11 Hình thang cân | 3 | 2 | 0 | 2 | 1 | 5 |
| k8-b12 Hình bình hành | 4 | 2 | 0 | 0 | 1 | 3 |
| k8-b13 Hình chữ nhật | 3 | 1 | 0 | 1 | 0 | 2 |
| k8-b14 Hình thoi, hình vuông | 4 | 3 | 2 | 0 | 1 | 4 |
| k8-b15 Định lí Thalès | 5 | 2 | 1 | 0 | 0 | 2 |
| k8-b16 Đường trung bình | 3 | 1 | 0 | 0 | 0 | 1 |
| k8-b17 Đường phân giác | 3 | 1 | 0 | 0 | 0 | 1 |
| k8-b18 Thu thập, phân loại dữ liệu | 3 | 3 | 1 | 0 | 0 | 3 |
| k8-b19 Bảng, biểu đồ | 3 | 3 | 0 | 0 | 0 | 3 |
| k8-b20 Phân tích số liệu | 3 | 3 | 1 | 0 | 0 | 3 |
| **Cộng** | **72** | **39** | **8** | **6** | **3** | **48** |

Nhận xét nhanh
- Lỗi A có ở 39/72 trạm (31 nặng, 8 nhẹ). Đây là lỗi khuôn mẫu ở **trạm 1**: 16/20 trạm 1 theo đúng khuôn "Chào \ten! + câu hỏi → thẻ ngay dòng kế". Chỉ trạm 1 của B3, B4, B5, B6 có bước khám phá trước thẻ.
- Theo chương: Ch I (B1–B5) và Ch V (B18–B20) gần như mọi trạm mắc A; Ch V mắc toàn bộ (thẻ quy tắc hiện trước, hình chạm/Thử ngay đặt sau làm luyện tập). Ch II (B6–B9) làm tốt nhất, chỉ trạm 1 của B7, B8, B9 mắc. Ch III–IV mắc chủ yếu ở trạm 1, các trạm sau thường có `\lamhinh` trước thẻ.
- Cách sửa chung cho A thường chỉ là **đổi thứ tự dòng**: đưa `\lamhinh`/`\thaotac`/`\begin{thu}` đã có lên trước thẻ, giấu kết quả trên hình (chỉ hiện `dong1`, dùng `\saukhitra`) cho tới khi học sinh làm xong, chuyển lời Cherry gợi ý (phép tương tự, nhân thử) thành câu hỏi trước thẻ.

## Danh sách theo bài

Định dạng: `mã bài · trạm số (tên) · loại · dòng ~số · trích ngắn · đề xuất sửa`.

### k8-b1 Đơn thức
- k8-b1 · T1 (Nhận ra đơn thức) · A · dòng 22–23 · `\cherry{… Thể tích viết gọn?}` rồi `\dinhnghia{Đơn thức}` ngay · Chèn trước thẻ `\hinhrieng{\hinhmau{phan-loai}{o=Chỉ có nhân số và biến: 3x\cdot x\cdot y, 5, x; o=Có cộng, trừ hoặc chia cho biến: x+y, \dfrac{1}{x}}}` + `\lamhinh{Xếp mỗi biểu thức vào đúng ô!}{Chuẩn!}{Có dấu cộng, trừ, chia cho biến không?}`; rồi `\cherry{Các biểu thức ở ô đầu gọi là đơn thức.}` rồi thẻ.
- k8-b1 · T2 (Thu gọn đơn thức) · A · dòng 75 · `\dinhnghia{Đơn thức thu gọn}` là dòng đầu trạm, `\quytac{Thu gọn}` dòng 80 chỉ sau một câu gợi ý · Mở trạm bằng Thử ngay dùng kiến thức lớp 7 về lũy thừa `\begin{thu}{$2x\cdot 3xy$ viết gọn thành?}` (đúng $6x^2y$; sai $5x^2y$ "Hai số nhân hay cộng?"; sai $6xy$ "$x\cdot x$ bằng mấy?"). Sau đó `\cherry{Đổi chỗ, nhóm lại, số với số, biến với biến.}` rồi hai thẻ; hình phân loại (76–78) để sau thẻ làm luyện tập.
- k8-b1 · T3 (Tìm hệ số, phần biến, bậc) · A · dòng 136 · `\dinhnghia{Hệ số, phần biến, bậc}` là dòng đầu trạm · Mở bằng `\cherry{Nhìn $-5x^3y^2$. Số đứng trước là gì? Các số mũ cộng lại bằng mấy?}` + `\begin{thu}{Tổng các số mũ của biến trong $-5x^3y^2$?}` (đúng $5$; sai $3$; sai $0$) rồi mới thẻ (giữ đủ "đơn thức thu gọn có hệ số khác $0$").
- k8-b1 · T4 (Cộng, trừ đơn thức đồng dạng) · A · dòng 198–200 · hình hiện sẵn `3x^2y + 5x^2y = 8x^2y` rồi `\quytac{Đồng dạng}`; phép tương tự `3a+5a` (dòng 201) lại đặt sau thẻ · Hình chỉ hiện vế trái; đưa phép tương tự thành Thử trước thẻ `\begin{thu}{$3a+5a=\ldots$ và $3x^2y+5x^2y=\ldots$?}` (đúng $8a$ và $8x^2y$; sai $8a$ và $8x^4y^2$ "Phần biến có đổi không?"), `\saukhitra` hiện vế phải, rồi thẻ.

### k8-b2 Đa thức
- k8-b2 · T1 (Nhận ra đa thức và các hạng tử) · A · dòng 22–23 · `\cherry{… tổng $3x+2y$ gọi là gì?}` rồi `\dinhnghia{Đa thức}` ngay; câu hỏi "gọi là gì" học sinh không tự trả lời được · Đổi câu hỏi thành việc quan sát được `\cherry{Chào \ten! $3$ vở giá $x$, $2$ bút giá $y$. Tổng tiền $3x+2y$ là tổng của mấy đơn thức?}` + `\begin{thu}{…}` (đúng $2$, $3x$ và $2y$) rồi `\cherry{Tổng của những đơn thức gọi là đa thức.}` rồi thẻ.
- k8-b2 · T2 (Thu gọn đa thức) · A · dòng 91–93 · hình hiện sẵn cả `dong2` kết quả rồi `\quytac{Thu gọn}` · Hình chỉ hiện `dong1`; thêm `\chamhinh{Chạm hạng tử đồng dạng với $3x^2y$!}{1p3}{…}{Cùng phần biến $x^2y$ nhé!}` + `\saukhitra{dong=2;…}` (giống mẫu k8-b3 T1) trước thẻ.
- k8-b2 · T3 (Tìm bậc của đa thức) · A · dòng 149 · `\quytac{Bậc của đa thức}` là dòng đầu · Mở bằng `\begin{thu}{Hạng tử nào của $x^3y-2xy+5$ có bậc cao nhất?}` (đúng $x^3y$, bậc $4$) rồi thẻ, rồi hình $Q$ + `\luuy` "thu gọn trước".
- k8-b2 · T4 (Tính giá trị của đa thức) · A · dòng 212 · `\quytac{Tính giá trị}` là dòng đầu · Mở bằng tình huống vở bút của T1 `\begin{thu}{Vở $8$ nghìn, bút $5$ nghìn ($x=8$, $y=5$). $3x+2y$ là bao nhiêu nghìn?}` (đúng $34$) rồi thẻ.

### k8-b3 Phép cộng và phép trừ đa thức
- k8-b3 · T2 (Trừ hai đa thức) · A · dòng 91–93 · hình hiện sẵn ba dòng biến đổi rồi `\quytac{Bỏ ngoặc có dấu trừ}` · Hình chỉ hiện `dong1`; Thử trước thẻ, dùng quy tắc dấu ngoặc lớp 7 `\begin{thu}{Bỏ ngoặc $-(3x^2-xy)$ được?}` (đúng $-3x^2+xy$; sai $-3x^2-xy$ "Đổi dấu cả $-xy$!"), `\saukhitra` hiện dòng 2, 3, rồi thẻ.
- k8-b3 · T3 (Tìm đa thức chưa biết) · A · dòng 153–156 · hình `M = B - A` rồi `\quytac{Tìm $M$}`; phép tương tự `x+5=8` đặt sau thẻ · Đưa phép tương tự lên trước thành Thử `\begin{thu}{$x+5=8$ thì $x=8-5$. Vậy $M+A=B$ thì $M=?$}` (đúng $B-A$; sai $B+A$) rồi hình, rồi thẻ.

### k8-b4 Phép nhân đa thức
- k8-b4 · T1 (Nhân đơn thức với đa thức) · B · dòng 23–25 · `\cherry{Vườn dài $x+3$, rộng $x+2$ … Diện tích là đa thức nào?}` + hình bốn mảnh; đây là nhân đa thức với đa thức (trạm 2), không khớp nội dung trạm 1 · Đổi tình huống thành `\cherry{Chào \ten! Vườn dài $x+3$, rộng $2x$ (m). Diện tích là đa thức nào?}`, hình `doc=2x; ngang=x,3; thao=chon` cho chạm ô $2x\cdot 3$; Thử `$2x(x+3)=\ldots$` trước thẻ. Giữ vườn $(x+3)(x+2)$ cho trạm 2 và trạm 4.
- k8-b4 · T2 (Nhân đa thức với đa thức) · A · dòng 86–89 · hình hiện sẵn kết quả, `\cherry{$(x+2)(x+3)=x(x+3)+2(x+3)$.}` rồi `\quytac` · Hình chỉ hiện vế trái; Thử dùng kĩ năng trạm 1 `\begin{thu}{$x(x+3)+2(x+3)=\ldots$}` (đúng $x^2+5x+6$; sai $x^2+5x+5$) rồi `\saukhitra` + thẻ.
- k8-b4 · T4 (Viết biểu thức diện tích, thể tích) · A (nhẹ) · dòng 210 · `\quytac{Diện tích hình chữ nhật}` dòng đầu, kiến thức tiểu học · Bỏ thẻ hoặc đặt sau `\lamhinh` (211–212); mở bằng `\cherry{Dài $x+3$, rộng $x$. Diện tích bằng gì nhân gì?}`.

### k8-b5 Phép chia đa thức cho đơn thức
- k8-b5 · T1 (Chia đơn thức cho đơn thức) · B · dòng 26 và 29 · `\quytac{Chia đơn thức}{Khi $A$ chia hết cho $B$ …}` dùng "chia hết" trước khi dòng 29 nói khi nào đơn thức $A$ chia hết cho đơn thức $B$ · Đưa `\luuy` dòng 29 (giữ đủ "$B\ne 0$", "mỗi biến của $B$ đều là biến của $A$, số mũ không lớn hơn") và Thử dòng 35–38 lên trước `\quytac` dòng 26.
- k8-b5 · T2 (Chia đa thức cho đơn thức) · A (nhẹ) · dòng 90–92 · hình `thao=xem` "Bấm Tiếp." rồi `\quytac{Chia từng hạng tử}` · Đổi thành Thử `\begin{thu}{Thảm rộng $2x$. Ô $4x^2$ dài $2x$, ô $6x$ dài bao nhiêu?}` (đúng $3$) rồi `\cherry{Cả thảm dài $2x+3$.}` rồi thẻ.

### k8-b7 Lập phương của một tổng, một hiệu
- k8-b7 · T1 (Khai triển lập phương của một tổng) · A · dòng 17–19 · tình huống khối gỗ, hình biến đổi hiện sẵn ba dòng, `\congthuc` ngay; câu hỏi "Thể tích mới là đa thức nào?" (dòng 20) lại đặt sau thẻ · Đưa câu hỏi dòng 20 lên ngay sau dòng 17; hình chỉ hiện `dong1`, dùng `\thaotac` cho học sinh bấm từng bước (bình phương của một tổng, rồi nhân đa thức); Thử trước thẻ `\begin{thu}{$(A+B)^2(A+B)$ thu gọn có mấy hạng tử?}` (đúng $4$) rồi `\congthuc`.

### k8-b8 Tổng và hiệu hai lập phương
- k8-b8 · T1 (Khai triển tổng hai lập phương) · A · dòng 17–24 · hình hiện sẵn `x^3+8=(x+2)(x^2-2x+4)` rồi `\congthuc`; lời "Nhân thử … triệt tiêu" (dòng 24) đặt sau thẻ · Trước hình, Thử kiểm câu của Bình `\begin{thu}{Thử $x=1$. $x^3+8$ và $(x+2)^3$ bằng?}` (đúng $9$ và $27$); sau đó hình nhân $(x+2)(x^2-2x+4)$ với `\chamhinh` hạng tử triệt tiêu (như mẫu T2 dòng 82–87), rồi `\congthuc`.
- k8-b8 · T3 (Phân biệt bảy hằng đẳng thức) · A (nhẹ) · dòng 144–145 · hai thẻ tổng hợp đặt trước bài phân loại · Đưa `\lamhinh` phân loại (146–149) lên đầu trạm, hai thẻ để sau làm bảng tổng kết.

### k8-b9 Phân tích đa thức thành nhân tử
- k8-b9 · T1 (Đặt nhân tử chung) · A · dòng 19–20 · câu đố "bình phương bằng ba lần nó" rồi `\dinhnghia{Phân tích đa thức thành nhân tử}` ngay · Đưa hình diện tích (22–23) lên trước thẻ, đổi `thao=xem` thành chọn: `\lamhinh{Hai ô chung cạnh nào? Chạm cạnh đó!}`; Thử `\begin{thu}{$3x^2+6x=3x(\ldots)$?}` (đúng $x+2$) rồi `\cherry{Viết tổng thành tích như thế gọi là phân tích thành nhân tử.}` rồi hai thẻ.

### k8-b10 Tứ giác
- k8-b10 · T1 (Nhận ra tứ giác lồi) · A · dòng 16–18 và 31–33 · `\dinhnghia{Tứ giác $ABCD$}` ngay sau câu hỏi về góc; `\dinhnghia{Tứ giác lồi}` (31) hiện trước hình tứ giác không lồi · Trước thẻ đầu, Thử quan sát hình vườn `\begin{thu}{Hình vườn gồm mấy đoạn thẳng? Có hai đoạn nào cùng nằm trên một đường thẳng không?}`. Với tứ giác lồi, đưa hình dòng 32 lên trước, Thử `\begin{thu}{Tứ giác này có nằm về một phía của đường thẳng $BC$ không?}` (đúng Không), rồi thẻ.
- k8-b10 · T1 · B (nhẹ) · dòng 19 · `\luuy{… nối hai đỉnh đối nhau ($AC$, $BD$)}` dùng "đỉnh đối nhau" chưa nói nghĩa (gợi ý dòng 21 lại nói "đỉnh không kề nhau") · Viết đủ trong thẻ: "Hai đỉnh không cùng thuộc một cạnh là hai đỉnh đối nhau. Đường chéo là đoạn thẳng nối hai đỉnh đối nhau."

### k8-b11 Hình thang cân
- k8-b11 · T1 (Nhận ra hình thang, hình thang cân) · C · dòng 16 · `\cherry{Khung hình thang có hai đường chéo bằng nhau. Có cân không?}` dùng "hình thang", "cân" khi chưa học; đáp án lại là dấu hiệu ở trạm 3 · Đổi thành `\cherry{Chào \ten! Khung gỗ có hai thanh ngang song song, hai góc ở chân bằng nhau. Hai thanh xiên có dài bằng nhau không?}` (trả lời ở trạm 2 bằng tính chất).
- k8-b11 · T1 · A · dòng 17 và 24–25 · `\dinhnghia{Hình thang}` ngay sau câu mở; hình thang cân có góc đánh dấu sẵn rồi `\dinhnghia{Hình thang cân}` không có bước nào · Trước thẻ hình thang, `\lamhinh` trên hình có mũi tên song song `Chạm hai cạnh song song!`; trước thẻ hình thang cân, `\lamhinh` `Chạm góc bằng $\widehat{D}$!` (hình không đánh dấu sẵn).
- k8-b11 · T1 · B · dòng 28 · `\luuy{… hình bình hành cũng có hai cạnh bên bằng nhau.}` dùng hình bình hành (bài 12) · Thay bằng hình phản ví dụ `\hinhrieng` tứ giác $AB\parallel CD$, $AD\parallel BC$ và lời "Hình thang $ABCD$ ($AB\parallel CD$) có $AD=BC$ nhưng $\widehat{C}\ne\widehat{D}$ thì không cân", không gọi tên hình bình hành.
- k8-b11 · T3 (Chứng minh hình thang cân) · A · dòng 135–136 · `\cherry{Tính chất … Dấu hiệu: ngược lại!}` rồi `\quytac{Dấu hiệu nhận biết}` ngay · Đưa hình 138 lên trước (đánh dấu $AC=BD$, không đánh dấu góc), `\lamhinh{Hai đường chéo bằng nhau. Chạm góc bằng $\widehat{C}$!}` rồi `\cherry{Hai góc kề đáy bằng nhau, nên hình thang cân.}` rồi thẻ.
- k8-b11 · T3 · B · dòng 144 · lặp lại `\luuy` nhắc hình bình hành · Sửa như dòng 28 (hoặc bỏ, vì nhắc `\nhac` dòng 140–141 đã đủ).

### k8-b12 Hình bình hành
- k8-b12 · T1 (Dùng tính chất cạnh và góc) · C · dòng 16–17 · `\cherry{Cắt hai góc tấm gỗ hình bình hành, còn lại hình gì?}` dùng "hình bình hành" trước định nghĩa (dòng 18), đáp án cần dấu hiệu ở trạm 4 · Đổi thành `\cherry{Chào \ten! Tấm gỗ có hai cặp cạnh đối song song. Hai cạnh đối dài bằng nhau không?}`; chuyển hình tấm gỗ bị cắt (17) về trạm 4 (đã có ở dòng 197).
- k8-b12 · T1 · A · dòng 18–19 · `\dinhnghia` + `\tinhchat{Cạnh và góc}` liền nhau, `\lamhinh` đặt sau · Sau `\dinhnghia`, đưa hình 20 lên (bỏ đánh dấu `canh=` để không lộ kết quả), `\lamhinh{Chạm cạnh bằng $AB$!}` và `\lamhinh{Chạm góc bằng $\widehat{A}$!}` rồi mới `\tinhchat`.
- k8-b12 · T3 (Chọn dấu hiệu nhận biết) · A · dòng 139–140 · `\cherry` rồi `\quytac{Dấu hiệu nhận biết}` ngay · Trước thẻ, hình tứ giác đánh dấu $AB=CD$, $AD=BC$, `\lamhinh{Chạm cạnh song song với $AB$!}`, rồi `\cherry{Cạnh đối bằng nhau thì cạnh đối song song, nên là hình bình hành.}` rồi thẻ.

### k8-b13 Hình chữ nhật
- k8-b13 · T1 (Dùng tính chất hình chữ nhật) · A · dòng 16–18 · `\dinhnghia` + `\tinhchat{Đường chéo}` ngay sau câu cột cờ, `\lamhinh` chạm đoạn bằng $OA$ để sau · Sau `\dinhnghia`, đưa hình + `\lamhinh{Chạm các đoạn bằng $OA$!}` (20–25) lên trước `\tinhchat`; câu cột cờ trả lời được ngay trong bước này.
- k8-b13 · T2 (Nhận biết hình chữ nhật) · B · dòng 91 · phương án sai "Hình thoi" và gợi ý "Hình thoi có hai đường chéo bằng nhau hay vuông góc?" dùng hình thoi (bài 14) · Đổi phương án sai thành "Hình thang cân" với gợi ý "Hình thang cân có cần hai cạnh đối song song không? Đây là hình bình hành có hai đường chéo bằng nhau."

### k8-b14 Hình thoi và hình vuông
- k8-b14 · T1 (Dùng tính chất hình thoi) · C · dòng 16 · `\cherry{Diều hình thoi, hai thanh chéo bằng nhau. Là hình gì?}` dùng "hình thoi" trước định nghĩa; đáp án là hình vuông (trạm 3–4) · Đổi thành `\cherry{Chào \ten! Khung diều có bốn cạnh dài bằng nhau. Hai thanh chéo đặt thế nào với nhau?}`; câu "hai thanh chéo bằng nhau" đã dùng đúng chỗ ở T4 dòng 189.
- k8-b14 · T1 · A · dòng 17–18 · `\dinhnghia` + `\tinhchat{Đường chéo hình thoi}` liền nhau · Sau `\dinhnghia`, đưa hình + `\lamhinh{Chạm góc bằng $\widehat{BAC}$!}` (20–24) lên trước, thêm `\begin{thu}{Góc $\widehat{AOB}$ bằng?}` (đúng $90^\circ$), rồi `\tinhchat`.
- k8-b14 · T2 (Nhận biết hình thoi) · A (nhẹ) · dòng 75–80 · hình 79 tĩnh, không có thao tác, rồi `\quytac` · Đổi hình 79 thành `thao=chon`, `\lamhinh{$AB=AD$. Chạm các cạnh bằng $AB$!}` rồi thẻ.
- k8-b14 · T3 (Dùng tính chất hình vuông) · A (nhẹ) · dòng 125–128 · lời Cherry nói sẵn "vừa là hình chữ nhật, vừa là hình thoi", hình tĩnh, rồi hai thẻ · Đổi lời thành Thử `\begin{thu}{Hình vuông có bốn góc vuông, bốn cạnh bằng nhau. Nó là hình chữ nhật? Là hình thoi?}` (đúng Cả hai) rồi thẻ.

### k8-b15 Định lí Thalès trong tam giác
- k8-b15 · T1 (Lập tỉ số đoạn thẳng) · A · dòng 16–20 · ảnh + câu hỏi con sông, hình con sông, rồi `\dinhnghia{Tỉ số của hai đoạn thẳng}` · Trước thẻ, `\begin{thu}{$AB=3$ cm, $CD=5$ cm. $AB$ bằng mấy phần $CD$?}` (đúng $\dfrac{3}{5}$); trước thẻ "Đoạn thẳng tỉ lệ" (26), Thử so $\dfrac{2}{3}$ với $\dfrac{4}{6}$.
- k8-b15 · T2 (Dùng định lí Thalès thuận) · A (nhẹ) · dòng 94–96 · hình đánh dấu sẵn ba đoạn bằng nhau trên $AC$, `\cherry` và `\luuy` nói luôn kết quả · Bỏ `canh=AR:2,RS:2,SC:2`, thêm `thao=chon`, `\lamhinh{Chạm đoạn bằng $AR$!}` rồi mới `\cherry`/`\luuy`.

### k8-b16 Đường trung bình của tam giác
- k8-b16 · T1 (Nhận ra đường trung bình) · A · dòng 16–17 · ảnh hồ nước + câu hỏi rồi `\dinhnghia` ngay · Đưa hình 19 lên trước, `\lamhinh{Chạm đoạn nối trung điểm của $AB$ và $AC$!}` rồi `\cherry{Đoạn nối trung điểm hai cạnh gọi là đường trung bình.}` rồi thẻ.

### k8-b17 Tính chất đường phân giác của tam giác
- k8-b17 · T1 (Lập tỉ số từ đường phân giác) · A · dòng 16–17 · câu hỏi rào vườn rồi `\tinhchat` ngay · Trước thẻ, Thử đo trên hình 20 (đã có $AB=3$, $AC=5$, $DB=2{,}25$, $DC=3{,}75$) `\begin{thu}{$AD$ là phân giác, $AB=3$, $AC=5$, đo được $DB=2{,}25$, $DC=3{,}75$. So $\dfrac{DB}{DC}$ với $\dfrac{AB}{AC}$?}` (đúng Bằng nhau) rồi thẻ.

### k8-b18 Thu thập và phân loại dữ liệu
- k8-b18 · T1 (Phân loại dữ liệu) · A · dòng 16–18 · câu hỏi phiếu rồi hai `\dinhnghia` liền nhau · Trước thẻ đầu, `\lamhinh` chọn chữ "Chạm các dữ liệu là số!" trên phiếu dòng 19; trước thẻ thứ hai, `\begin{thu}{Số anh chị em có thể là $2{,}5$ không? Chiều cao có thể là $152{,}5$ cm không?}`.
- k8-b18 · T2 (Chọn cách thu thập dữ liệu) · A · dòng 73–74 · `\cherry` rồi `\dinhnghia{Thu thập dữ liệu}` ngay · Đưa Thử "món ăn sáng" (76–80) và `\lamhinh` (81–84) lên trước thẻ.
- k8-b18 · T3 (Đánh giá tính hợp lí) · A (nhẹ) · dòng 134 · `\tinhchat{Tính đại diện}` không có bước khám phá riêng · Đưa Thử "đội bóng đá" (135–138) lên trước `\tinhchat`.

### k8-b19 Biểu diễn dữ liệu bằng bảng, biểu đồ
- k8-b19 · T1 (Chọn biểu đồ phù hợp) · A · dòng 16–17 · câu hỏi rồi `\quytac{Chọn biểu đồ}` ngay · Đưa hai `\lamhinh` (18–21) lên trước thẻ; thẻ thành phần tổng kết.
- k8-b19 · T2 (Chuyển bảng thành biểu đồ) · A · dòng 70–71 · `\cherry` rồi `\quytac` ngay · Đưa `\lamhinh` vẽ cột và quạt (72–75) lên trước thẻ.
- k8-b19 · T3 (Chuyển biểu đồ thành bảng) · A · dòng 134–135 · `\cherry` rồi `\quytac` ngay · Đưa `\lamhinh` (136–140) lên trước thẻ.

### k8-b20 Phân tích số liệu thống kê dựa vào biểu đồ
- k8-b20 · T1 (Đọc và so sánh số liệu) · A · dòng 16–18 · câu hỏi + hình rồi `\quytac` ngay · Đưa `\lamhinh` chạm cột cao nhất, thấp nhất (19–20) và Thử "gấp mấy lần" (21–25) lên trước thẻ.
- k8-b20 · T2 (Nhận ra xu hướng) · A · dòng 87–88 · `\cherry` rồi `\quytac` ngay · Đưa `\lamhinh` (89–91) lên trước thẻ.
- k8-b20 · T3 (Phát hiện biểu đồ gây hiểu lầm) · A (nhẹ) · dòng 156–158 · `\luuy` nói kết luận nằm giữa hai biểu đồ, trước khi học sinh so sánh · Hiện liền hai biểu đồ, Thử `\begin{thu}{Hai biểu đồ cùng số liệu. Biểu đồ nào trông như khách tăng vọt?}` (đúng Biểu đồ thứ hai), rồi `\luuy`.

## Trạm không mắc lỗi (để đối chiếu, làm mẫu)
k8-b3 T1, k8-b4 T3, k8-b5 T1 (trừ lỗi B), k8-b5 T3, toàn bộ k8-b6 (T1 thử $x=1$, $x=2$ trước thẻ hằng đẳng thức là mẫu tốt), k8-b7 T2–T3, k8-b8 T2, k8-b9 T2–T5, k8-b10 T2 (kẻ đường chéo, chạm ba góc tam giác rồi mới tính chất $360^\circ$, mẫu tốt), k8-b10 T3, k8-b11 T2, k8-b12 T2, T4, k8-b13 T2 (trừ lỗi B), T3, k8-b14 T4, k8-b15 T3–T5, k8-b16 T2–T3, k8-b17 T2–T3.
