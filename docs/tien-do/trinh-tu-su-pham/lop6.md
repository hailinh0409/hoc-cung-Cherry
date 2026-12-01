# Soát trình tự sư phạm, trạm Toán 6 (KNTT)

Soát ngày 01/12/2026. Chỉ đọc phần chat trong trạm (bỏ `lythuyet`, bỏ câu lấy sao). Nguồn: `hoc-cung-cherry/ngan-hang/tram/lop6/k6-b2…b22.tex`, `docs/ban-do-tram/k6-b1-tram.tex`, `k6-b3-tram.tex`.

Cách tính:
- **A** = thẻ (`\dinhnghia`, `\quytac`, `\tinhchat`, `\congthuc`, `\luuy` nêu kiến thức mới) hiện trước mọi bước học sinh tự làm (`\lamhinh`, Thử ngay). `\hinhrieng` chỉ để xem, `\vidu` giải sẵn, lời Cherry nói sẵn quy tắc đều **không** tính là khám phá.
- **A nhẹ** = có hoạt động trước thẻ, nhưng hoạt động đó không dẫn tới kiến thức của thẻ (thẻ nói điều khác, hoặc quy tắc đã được nói sẵn trong lời dẫn).
- **B** = dùng khái niệm/kí hiệu dạy ở trạm sau, bài sau hoặc lớp trên.
- **C** = lời Cherry mở bài (trạm 1) hỏi bằng thuật ngữ chưa học.

## Bảng đếm

| Bài | Số trạm | A | A nhẹ | B | C |
|---|---|---|---|---|---|
| B1 Tập hợp | 4 | 0 | 0 | 2 | 0 |
| B2 Cách ghi số tự nhiên | 4 | 1 | 0 | 1 | 0 |
| B3 Thứ tự trong ℕ | 4 | 0 | 0 | 1 | 1 |
| B4 Cộng, trừ số tự nhiên | 4 | 2 | 0 | 0 | 0 |
| B5 Nhân, chia số tự nhiên | 4 | 2 | 0 | 0 | 0 |
| B6 Lũy thừa | 4 | 0 | 1 | 0 | 0 |
| B7 Thứ tự thực hiện phép tính | 4 | 2 | 0 | 0 | 0 |
| B8 Quan hệ chia hết | 3 | 1 | 0 | 0 | 0 |
| B9 Dấu hiệu chia hết | 4 | 0 | 1 | 0 | 0 |
| B10 Số nguyên tố | 3 | 2 | 0 | 0 | 0 |
| B11 ƯC, ƯCLN | 4 | 2 | 0 | 1 | 0 |
| B12 BC, BCNN | 4 | 1 | 0 | 0 | 0 |
| B13 Tập hợp số nguyên | 4 | 0 | 1 | 0 | 0 |
| B14 Cộng, trừ số nguyên | 4 | 0 | 1 | 0 | 0 |
| B15 Quy tắc dấu ngoặc | 3 | 1 | 2 | 0 | 0 |
| B16 Nhân số nguyên | 4 | 1 | 0 | 0 | 0 |
| B17 Chia hết, ước, bội số nguyên | 3 | 1 | 0 | 0 | 0 |
| B18 Hình tam giác đều, hình vuông, lục giác đều | 4 | 2 | 1 | 1 | 1 |
| B19 Hình chữ nhật, thoi, bình hành, thang cân | 5 | 1 | 0 | 0 | 0 |
| B20 Chu vi, diện tích | 4 | 1 | 1 | 0 | 0 |
| B21 Hình có trục đối xứng | 3 | 0 | 1 | 0 | 0 |
| B22 Hình có tâm đối xứng | 3 | 0 | 0 | 0 | 0 |
| **Tổng** | **83** | **20** | **9** | **6** | **2** |

A rõ ở 20/83 trạm (24%); tính cả A nhẹ là 29/83 (35%). 54 trạm còn lại đã có `\lamhinh` hoặc Thử ngay trước thẻ.

## Nhận xét khuôn mẫu

Lỗi A **không** phải gần như mọi trạm đều mắc: khuôn mẫu chung của lớp 6 là `\hinhrieng` + `\lamhinh` → thẻ, và phần lớn trạm theo đúng khuôn này. Lỗi A dồn vào 5 kiểu trạm, nên sửa theo kiểu sẽ nhanh hơn sửa từng chỗ:

1. **Trạm 1 có tình huống đời sống** (7/22 bài: B4, B5, B7, B10, B17, B18, B20): Cherry nêu tình huống rồi thẻ hiện ngay. Cả hai bài có `\anh` (B4, B5) đều mắc, tức là khuôn `\anh` + `\cherry` + thẻ trong cu-phap.md đang dẫn tới lỗi này.
2. **Trạm định nghĩa thuật ngữ nối tiếp câu hỏi của Cherry** (B8 T2, B11 T2, B11 T3, B12 T2, B10 T1): Cherry hỏi "nhiều nhất?", "ít nhất?" rồi thẻ định nghĩa trả lời luôn.
3. **Trạm tính chất phép toán** (B4 T1, B5 T1, B15 T3, B16 T4): thẻ "giao hoán, kết hợp, phân phối" đứng đầu, Thử ngay đặt sau. Nhiều chỗ Thử ngay đã có sẵn, chỉ cần **đảo lên trước thẻ**.
4. **Trạm tìm x** (B4 T3, B5 T3): `\hinhmau{dang-thuc}` chỉ để xem, coi như chưa có khám phá.
5. **Trạm quy trình vẽ** (B18 T3, B19 T5): thẻ các bước vẽ đứng đầu, học sinh chưa được nghĩ "cần gì để vẽ".

Ngoài ra, nhiều `\lamhinh` có lời nhắc nói sẵn quy tắc (vd B7 `{Lũy thừa → nhân chia → cộng trừ.}`, B14 T3 Cherry nói "Trừ 5 là cộng −5" trước khi cho làm). Không tính là A, nhưng làm khám phá thành "làm theo".

## Danh sách theo bài

### B1 Tập hợp (`docs/ban-do-tram/k6-b1-tram.tex`)
- k6-b1 · trạm 3 (Viết tập hợp bằng tính chất đặc trưng) · B · dòng ~137–140 · `x thuộc ℕ sao cho 1<x<5`, `\{x\in\mathbb{N}\mid …\}` · Kí hiệu ℕ tới trạm 4 mới dạy. Đổi chỗ trạm 3 và trạm 4 (dạy ℕ, ℕ* trước), hoặc ở trạm 3 viết `B=\{x\mid x\text{ là số tự nhiên},\ 1<x<5\}` rồi sang trạm 4 mới viết gọn bằng ℕ.
- k6-b1 · trạm 3 · B · dòng ~139–143 · `\luuy{… Dấu $\le$, $\ge$ thì lấy số đầu mút.}` và Thử ngay `2\le x<5` · Dấu ≤, ≥ thuộc Bài 3 (trạm 4 "Dùng kí hiệu ≤, ≥"). Bỏ dòng ≤, ≥ trong `\luuy`; đổi Thử ngay thành `$\{x\in\mathbb{N}\mid x<5\}$ có số $5$ không?` (đúng "Không", nhắc "Dấu $<$ thì bỏ số $5$."). Câu lấy sao có ≤ chuyển sang B3.

### B2 Cách ghi số tự nhiên
- k6-b2 · trạm 3 (Viết số thành tổng theo hàng) · B (nhẹ) · dòng ~158–162 · `4\cdot 1\,000+2\cdot 100+6` · Dấu nhân "·" thay cho "×" tới Bài 5 SGK mới nêu. Hoặc viết `\times` ở B2, hoặc thêm một dòng `\cherry{Dấu $\cdot$ là dấu nhân, như dấu $\times$.}` trước thẻ.
- k6-b2 · trạm 4 (Đọc, viết số La Mã) · A · dòng ~212 · `\dinhnghia{Chữ số La Mã}` là dòng đầu trạm · Chèn trước thẻ `\cherry{Đồng hồ cổ ghi số La Mã. $\mathrm{I}=1$, $\mathrm{V}=5$.}` rồi Thử ngay `$\mathrm{VI}$ là số nào?` (đúng $6$ "I đứng sau V thì cộng thêm $1$"; sai $4$ "I đứng sau V hay trước V?"), rồi Thử ngay `$\mathrm{IV}$ là số nào?` (đúng $4$; sai $6$ "I đứng trước V thì bớt $1$"). Sau đó mới đến thẻ; dòng `\cherry` l.214 bỏ vì đã có trong Thử ngay.

### B3 Thứ tự trong tập hợp số tự nhiên (`docs/ban-do-tram/k6-b3-tram.tex`)
- k6-b3 · trạm 1 (Biểu diễn số trên tia số) · C · dòng ~23 · `Vé khu vui chơi: miễn phí khi tuổi $x\le 6$.` · Dấu ≤ trạm 4 mới dạy. Đổi thành `\cherry{Chào \ten! Vé khu vui chơi miễn phí cho bé từ $6$ tuổi trở xuống.}`; ở trạm 4 (l.199) đổi thành `\cherry{"Từ $6$ tuổi trở xuống" viết gọn là $x\le 6$, lấy cả $6$. Bé $6$ tuổi được miễn!}`.
- k6-b3 · trạm 4 (Dùng kí hiệu ≤, ≥) · B (trong trạm) · dòng ~195 · `\lamhinh{Chạm số $x$ mà $3\le x\le 5$!}` trước khi thẻ giải nghĩa ≤ · Đổi lời thành `\lamhinh{Chạm các số từ $3$ đến $5$, lấy cả $3$ và $5$!}{Chuẩn! Viết gọn là $3\le x\le 5$.}{Lấy cả $3$ và $5$ nhé!}`; giữ thẻ sau đó; `\lamhinh` thứ hai (≥) giữ nguyên vì đã sau thẻ.

### B4 Phép cộng và phép trừ số tự nhiên
- k6-b4 · trạm 1 (Cộng nhẩm nhờ giao hoán, kết hợp) · A · dòng ~24 · `\anh` + `\cherry` rồi `\quytac{Nhóm cho tròn trăm}` ngay · Đưa Thử ngay l.26–29 (`Với $46+17+54$, nhóm hai số nào trước?`) và `\lamhinh` l.34–36 lên ngay sau lời Cherry; sau đó `\cherry{Đổi chỗ, nhóm lại, tổng vẫn thế mà tính nhanh hơn.}` rồi mới đến `\quytac` và dòng giao hoán, kết hợp l.25.
- k6-b4 · trạm 3 (Tìm số chưa biết trong phép cộng, trừ) · A · dòng ~157–159 · Cherry nói sẵn `$x+3=10$ thì $x=10-3$`, hình chỉ để xem, rồi `\quytac` · Bỏ lời Cherry l.157; chèn Thử ngay `$\square+3=10$. Số trong ô là?` (đúng $7$ "$7+3=10$"; sai $13$ "$13+3$ bằng mấy?"), rồi `\cherry{$7$ chính là $10-3$. Số hạng chưa biết bằng tổng trừ số hạng kia.}`, rồi hình `dang-thuc` và thẻ.

### B5 Phép nhân và phép chia số tự nhiên
- k6-b5 · trạm 1 (Nhân nhẩm nhờ tính chất) · A · dòng ~25 · `\anh` + `\cherry` rồi `\quytac{Nhân nhẩm}` ngay · Chèn trước thẻ Thử ngay `Tính $4\cdot 37\cdot 25$, nhân cặp nào trước cho nhanh?` (đúng $4\cdot 25$ "Được $100$, tròn trăm"; sai $4\cdot 37$ "$4\cdot 37=148$, không tròn!"), đưa `\lamhinh` l.30–32 lên theo; thẻ đặt sau. Phần phân phối nên có Thử ngay riêng trước dòng phân phối, vd `$17\cdot 23+17\cdot 77$ bằng $17\cdot$ mấy?` (đúng $100$).
- k6-b5 · trạm 3 (Tìm số chưa biết trong phép nhân, chia) · A · dòng ~142–143 · hình `dang-thuc` chỉ để xem rồi `\quytac{Tìm $x$}` · Chèn Thử ngay `$6\cdot\square=42$. Số trong ô là?` (đúng $7$ "$6\cdot 7=42$"; sai $36$ "$6\cdot 36$ bằng mấy?") trước hình; sau đó `\cherry{$7$ chính là $42:6$. Thừa số chưa biết bằng tích chia cho thừa số kia.}` rồi thẻ.

### B6 Lũy thừa với số mũ tự nhiên
- k6-b6 · trạm 2 (Tính giá trị lũy thừa) · A nhẹ · dòng ~83 · `\lamhinh` tính $3^4$, rồi thẻ về $10^n$ mà chưa thử $10^n$ nào · Chèn trước thẻ Thử ngay `$10^3=10\cdot 10\cdot 10=?$` (đúng $1\,000$; sai $30$ "Nhân, không phải cộng!"), rồi `\cherry{$10^3$ có $3$ chữ số $0$. Còn $10^5$?}`, rồi thẻ.

### B7 Thứ tự thực hiện các phép tính
- k6-b7 · trạm 1 (Tính biểu thức không có ngoặc) · A · dòng ~23 · tình huống Bình tính sai rồi `\quytac{Thứ tự}` ngay · Chèn trước thẻ Thử ngay `Tiền $3$ bút giá $5$ nghìn và $2$ vở giá $8$ nghìn là bao nhiêu?` (đúng $31$ nghìn "Tiền bút $15$, tiền vở $16$"; sai $136$ nghìn "Đó là $(3\cdot 5+2)\cdot 8$, tức mua $8$ lần!"), rồi `\cherry{Vậy trong $3\cdot 5+2\cdot 8$ phải nhân trước, cộng sau.}`, rồi thẻ. Nhắc trong `\lamhinh` l.25 không nên chép lại quy tắc.
- k6-b7 · trạm 2 (Tính biểu thức có ngoặc) · A · dòng ~93 · `\quytac{Dấu ngoặc}` là dòng đầu trạm · Đưa Thử ngay l.97–100 `$(3+5)\cdot 2=?$` lên đầu trạm (sai $13$ nhắc "Ngoặc báo phải làm phép trong ngoặc trước"), rồi thẻ, rồi `\lamhinh` ngoặc vuông.

### B8 Quan hệ chia hết và tính chất
- k6-b8 · trạm 2 (Tìm ước và bội) · A · dòng ~75 · `\dinhnghia{Ước và bội}` là dòng đầu trạm · Đưa `\lamhinh` l.77–82 lên đầu, đổi lời thành `\lamhinh{Chọn các số mà $8$ chia hết cho nó!}{Chuẩn! Các số đó gọi là ước của $8$.}{Chia $8$ cho từng số xem!}`; sau đó mới `\dinhnghia` và `\luuy` cách tìm ước.

### B9 Dấu hiệu chia hết
- k6-b9 · trạm 2 (Dấu hiệu chia hết cho 9 và 3) · A nhẹ · dòng ~88–91 · `\lamhinh` chỉ cộng chữ số của $1\,728$, học sinh chưa thấy liên hệ với chia hết cho 9 · Chèn trước thẻ Thử ngay `$18$, $27$, $36$, $45$ đều chia hết cho $9$. Tổng các chữ số của mỗi số là?` (đúng $9$; sai "Mỗi số một khác" nhắc "Cộng thử $1+8$, $2+7$ xem!"), rồi `\lamhinh` $1\,728$, rồi thẻ.

### B10 Số nguyên tố
- k6-b10 · trạm 1 (Phân biệt số nguyên tố và hợp số) · A · dòng ~17 · tình huống 17 ghế rồi `\dinhnghia{Số nguyên tố}` ngay · Chèn trước thẻ hình `tap-hop` chọn ước: `\lamhinh{Chọn mọi ước của $17$!}` (dung=1,17), rồi `\lamhinh{Chọn mọi ước của $12$!}` (dung=1,2,3,4,6,12), rồi `\cherry{$17$ chỉ có $2$ ước. $12$ có nhiều hơn $2$ ước.}`, rồi thẻ. `\cherry` l.18 và `\lamhinh` l.19–24 giữ sau thẻ để luyện.
- k6-b10 · trạm 2 (Phân tích ra thừa số nguyên tố theo cột dọc) · A · dòng ~81–82 · hai thẻ `\dinhnghia` + `\quytac` đứng đầu trạm · Chèn Thử ngay đầu trạm `$12=2\cdot 6$. Tách tiếp $6$ thì được?` (đúng $2\cdot 2\cdot 3$ "Các thừa số đều là số nguyên tố"; sai $2\cdot 6$ "$6$ còn tách được"), rồi `\dinhnghia`; đưa `\lamhinh` cột dọc l.83–87 lên trước `\quytac{Cột dọc}`.

### B11 Ước chung, ƯCLN
- k6-b11 · trạm 1 (Tìm ước chung bằng liệt kê) · B (nhẹ, trong trạm) · dòng ~25–26 · hình ghi nhãn `ten=ƯC(12,18)` và lời "Phần chung là ƯC" trước thẻ `\dinhnghia{Ước chung}` · Bỏ tham số `ten=` ở hình (hoặc để `ten=?`), đổi lời đúng thành `{Chuẩn! Phần chung là các ước chung.}`.
- k6-b11 · trạm 2 (Tìm ƯCLN bằng phân tích) · A · dòng ~91 · Cherry hỏi "Nhiều nhất?" rồi `\dinhnghia{Ước chung lớn nhất}` trả lời ngay · Chèn Thử ngay `$\text{ƯC}(12,\,18)=\{1;\,2;\,3;\,6\}$. Chia nhiều tổ nhất là mấy tổ?` (đúng $6$; sai $3$ "Còn số lớn hơn trong tập không?"), rồi thẻ, rồi `\cherry` l.92.
- k6-b11 · trạm 3 (Rút gọn về phân số tối giản) · A · dòng ~171 · `\dinhnghia{Tối giản}` là dòng đầu trạm · Đưa `\lamhinh` l.172–176 lên đầu, đổi lời thành `\lamhinh{Chọn phân số mà tử và mẫu chỉ có ước chung là $1$!}{Chuẩn! Đó là các phân số tối giản.}{…}`, rồi thẻ. Trước `\quytac{Rút gọn}` nên có Thử ngay `$\dfrac{18}{24}$, chia cả tử và mẫu cho $\text{ƯCLN}(18,\,24)=6$ được?` (đúng $\dfrac{3}{4}$).

### B12 Bội chung, BCNN
- k6-b12 · trạm 2 (Tìm BCNN bằng phân tích) · A · dòng ~91 · Cherry hỏi "Ít nhất?" rồi `\dinhnghia{Bội chung nhỏ nhất}` ngay · Chèn Thử ngay `$\text{BC}(2,\,3)=\{0;\,6;\,12;\,\ldots\}$. Sau ít nhất mấy giây hai đèn lại cùng nháy?` (đúng $6$ giây; sai $0$ giây "$0$ là lúc vừa cùng nháy, chưa phải lần sau!"). Lựa chọn sai này dẫn tới đúng chữ "khác $0$" trong định nghĩa. Sau đó mới thẻ.

### B13 Tập hợp các số nguyên
- k6-b13 · trạm 1 (Đọc số nguyên âm trong thực tiễn) · A nhẹ · dòng ~18–20 · lời `\lamhinh` nhồi sẵn định nghĩa ("$-1;-2;\ldots$ là số nguyên âm; $\mathbb{Z}$ là…") rồi `\dinhnghia` · Đưa Thử ngay l.25–29 (`$3^\circ\mathrm{C}$ dưới $0^\circ\mathrm{C}$ viết là?`) lên ngay sau lời mở bài (nên kèm hình nhiệt kế); rút lời `\lamhinh` còn `\lamhinh{Thả số vào đúng vòng!}`, để chữ "số nguyên âm", "$\mathbb{Z}$" xuất hiện lần đầu ở thẻ.

### B14 Phép cộng và phép trừ số nguyên
- k6-b14 · trạm 3 (Trừ số nguyên bằng cộng số đối) · A nhẹ · dòng ~143 · Cherry nói sẵn "Trừ $5$ là cộng $-5$" rồi mới cho làm · Bỏ câu đó; chèn Thử ngay `So sánh $5-2$ và $5+(-2)$.` (đúng "Bằng nhau, cùng là $3$"; sai "$5-2$ lớn hơn" nhắc "Tính $5+(-2)$ trên trục số xem!"), rồi `\lamhinh` $2-5$, rồi thẻ.

### B15 Quy tắc dấu ngoặc
- k6-b15 · trạm 1 (Bỏ ngoặc có dấu cộng đằng trước) · A nhẹ · dòng ~17–23 · `\lamhinh` tính $7+(5-9)$, thẻ, rồi mới `\lamhinh` $7+5-9$ để thấy cùng bằng 3 · Đưa `\lamhinh` thứ hai (l.22–24) lên trước thẻ, thêm `\cherry{Hai cách cùng bằng $3$. Bỏ ngoặc mà dấu giữ nguyên!}`, rồi thẻ.
- k6-b15 · trạm 2 (Bỏ ngoặc có dấu trừ đằng trước) · A nhẹ · dòng ~80–86 · giống trạm 1 · Đưa `\lamhinh` $10-6+2$ lên trước thẻ; thêm Thử ngay `$10-(6-2)$ bằng $10-6+2$ hay $10-6-2$?` (đúng $10-6+2$ "Cùng bằng $6$"; sai $10-6-2$ "$10-6-2=2$, khác $6$!"), rồi thẻ.
- k6-b15 · trạm 3 (Tính hợp lí nhờ đổi chỗ, nhóm số hạng) · A · dòng ~147 · `\quytac{Tính hợp lí}` ngay sau một câu Cherry · Đưa Thử ngay l.152–156 (`Tính nhanh $(-36)+59+36$ thì nên nhóm`) lên trước thẻ, rồi `\cherry{Đổi chỗ, nhóm hai số đối, tổng không đổi.}`, rồi thẻ.

### B16 Phép nhân số nguyên
- k6-b16 · trạm 4 (Tính nhanh nhờ tính chất phép nhân) · A · dòng ~197 · `\tinhchat{Phân phối}` là dòng đầu trạm · Chèn Thử ngay `$(-7)\cdot 37+(-7)\cdot 63$ và $(-7)\cdot(37+63)$?` (đúng "Bằng nhau, cùng là $-700$"; sai "Khác nhau" nhắc "Tính thử vế sau, $37+63=100$"), đưa `\cherry` l.199 + `\lamhinh` l.200–202 lên theo, rồi thẻ. Thẻ giao hoán, kết hợp (l.203) cũng nên có Thử ngay l.205 đặt trước.

### B17 Phép chia hết, ước và bội của số nguyên
- k6-b17 · trạm 1 (Chia hết hai số nguyên) · A · dòng ~18 · tình huống tủ đông rồi `\dinhnghia{Chia hết}` ngay · Chèn Thử ngay `$4\cdot\square=-28$. Số trong ô là?` (đúng $-7$ "Khác dấu thì tích âm"; sai $7$ "$4\cdot 7=28$, dương mà!"), rồi `\cherry{Vậy $(-28):4=-7$.}`, rồi thẻ định nghĩa, rồi thẻ quy tắc dấu. `\vidu` l.19 khi đó thành thừa, có thể bỏ.

### B18 Hình tam giác đều, hình vuông, lục giác đều
- k6-b18 · trạm 1 (Nhận dạng) · C (nhẹ) · dòng ~19 · `Biển báo, ô gạch, ô tổ ong: ba hình đều!` · Gọi tên khái niệm trước khi học. Đổi thành `\cherry{Chào \ten! Biển báo, ô gạch, ô tổ ong. Các cạnh của mỗi hình có gì giống nhau?}`.
- k6-b18 · trạm 1 · A · dòng ~20–26 · ba `\luuy` nêu sẵn tính chất ngay dưới mỗi hình, `\lamhinh` mãi l.28 mới có · Đưa `\lamhinh` lưới l.28–33 lên đầu; thay mỗi `\luuy` bằng một Thử ngay hỏi về hình vừa xem, vd `Tam giác này có mấy cạnh bằng nhau?` (đúng $3$; sai $2$ "Nhìn kí hiệu trên cả ba cạnh"); gom tính chất về một thẻ `\dinhnghia{Ba hình đều}` (l.34) ở cuối.
- k6-b18 · trạm 3 (Vẽ tam giác đều, hình vuông) · A · dòng ~151 · `\quytac{Vẽ tam giác đều…}` ngay sau "Compa giữ đúng độ dài!" · Chèn Thử ngay `Đã vẽ $AB=3$ cm. Đỉnh $C$ cách $A$ và cách $B$ bao nhiêu?` (đúng "Cùng $3$ cm"; sai "Tùy ý" nhắc "Ba cạnh tam giác đều thế nào?"), rồi `\cherry{Compa giữ đúng $3$ cm, quay hai cung là ra $C$.}`, rồi thẻ.
- k6-b18 · trạm 3 · B · dòng ~152–154 · `\quytac{Vẽ tam giác đều cạnh $a$ (thước, thước đo góc)}`: tia $Ax$, góc $BAx$ bằng $60^\circ$ · Tia, góc, số đo góc học ở Chương VIII (tập 2). Bỏ cách vẽ bằng thước đo góc (và hình l.153, đoạn tương ứng trong `\tomtat` l.157), giữ cách compa như SGK.
- k6-b18 · trạm 4 (Ghép lục giác đều từ tam giác đều) · A nhẹ · dòng ~216 · `\luuy` nói sẵn "ghép đủ $6$ thì được lục giác đều" · Thay `\luuy` bằng Thử ngay `Quanh $O$ đã có $3$ tam giác đều. Ghép thêm mấy cái thì kín?` (đúng $3$; sai $1$ "Đếm chỗ trống quanh $O$"), rồi `\lamhinh` đường chéo chính, rồi thẻ.

### B19 Hình chữ nhật, hình thoi, hình bình hành, hình thang cân
- k6-b19 · trạm 5 (Vẽ hình chữ nhật, hình thoi, hình bình hành) · A · dòng ~263 · `\quytac{Vẽ hình chữ nhật…}` ngay sau "Ê ke vẽ góc vuông, vẽ song song!" · Chèn Thử ngay `Vẽ xong $AB$. Cạnh $AD$ phải thế nào với $AB$?` (đúng "Vuông góc với $AB$ tại $A$"; sai "Song song với $AB$" nhắc "Hình chữ nhật có bốn góc thế nào?"), rồi thẻ. Trước thẻ hình bình hành, thêm Thử ngay `Qua $D$ vẽ đường thẳng thế nào với $AB$?` (đúng "Song song").

### B20 Chu vi và diện tích
- k6-b20 · trạm 1 (Tính chu vi tứ giác) · A · dòng ~20 · `\luuy` định nghĩa chu vi ngay sau tình huống, rồi `\congthuc` · Đưa câu hỏi l.21 lên, chèn Thử ngay `Rào kín vườn thì cộng những cạnh nào?` (đúng $8+5+8+5$; sai $8+5$ "Đã rào đủ bốn cạnh chưa?"), rồi `\cherry{$8+5+8+5=2\cdot(8+5)$.}`, rồi `\luuy` và `\congthuc`.
- k6-b20 · trạm 3 (Diện tích hình bình hành, hình thoi, hình thang) · A nhẹ · dòng ~165–167 · công thức hình thang không có bước nào dẫn tới; `\lamhinh` đường chéo hình thoi cho sẵn công thức trong lời khen · Trước `\congthuc{Hình thoi, hình thang}` chèn Thử ngay `Hai hình thang giống nhau ghép thành hình bình hành có cạnh $a+b$, cao $h$. Một hình thang có diện tích?` (đúng $\dfrac{(a+b)\cdot h}{2}$ "Bằng nửa hình bình hành"; sai $(a+b)\cdot h$ "Đó là cả hai hình thang!"); lời khen `\lamhinh` l.165 đổi thành `{Chuẩn! $AC$ và $BD$.}`.

### B21 Hình có trục đối xứng
- k6-b21 · trạm 2 (Chỉ ra trục đối xứng) · A nhẹ · dòng ~97–99 · hình vuông, tam giác đều, lục giác đều, hình thoi, hình tròn được báo số trục thẳng trong `\luuy`/`\tinhchat`, chỉ hình chữ nhật và thang cân có `\lamhinh` · Thay `\luuy` l.97 bằng `\lamhinh{Chạm mọi trục đối xứng của hình vuông!}` (hình l.96 thêm `thao=chon`), thêm `\lamhinh` tương tự cho tam giác đều (hình l.98), rồi thẻ `\tinhchat{Số trục đối xứng}`.

### B22 Hình có tâm đối xứng
Không phát hiện lỗi A/B/C.
