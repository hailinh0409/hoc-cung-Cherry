# Góp ý sư phạm cho bài trạm (đợt 1)

Trợ lý sư phạm, 30/11/2026. Mỗi mục ghi theo thứ tự: **vấn đề → lý do sư phạm → đề xuất**. Số dòng lấy theo file hiện tại.
Đợt này chưa sửa file `.tex` nào. Thẻ kiến thức đã được trợ lý nội dung viết lại cho đủ ý (xem [gop-y-noi-dung.md](gop-y-noi-dung.md)), nên đợt này **không** bàn lại câu chữ của thẻ, chỉ bàn **mạch dẫn dắt**.

Đã rà: `docs/ban-do-tram/k6-b1-tram.tex`, `k6-b3-tram.tex`; `ngan-hang/tram/lop6/k6-b11.tex`, `lop7/k7-b6.tex`, `lop7/k7-b8.tex`, `lop8/k8-b6.tex`, `lop9/k9-b3.tex`.

---

## A. Năm lỗi lặp lại ở nhiều bài

**A1. Bắt chạm một khái niệm trước khi học sinh biết nó là gì.**
Ví dụ: k7-b8 bắt "Chạm góc kề bù" trước thẻ định nghĩa kề bù. k7-b6 bắt xếp $\sqrt2$ vào nhóm vô tỉ khi chưa học căn bậc hai. k6-b11 trạm 2 hỏi "lấy lũy thừa nào" khi chưa có quy tắc.
- *Lý do:* Học sinh tìm ra được quy luật khi dữ liệu trên hình đủ để suy ra. Ở đây dữ liệu không đủ, nên các em đoán. Khi đó dòng gợi ý (`\lamhinh` tham số 3) trở thành định nghĩa thật, mà học sinh làm đúng ngay từ đầu sẽ không bao giờ thấy dòng đó.
- *Đề xuất:* Thêm **một câu `\cherry` trước hình**, nêu dấu hiệu nhìn thấy được hoặc đặt câu hỏi, ví dụ: "Hai góc này chung cạnh $Oz$. Hai cạnh kia thì sao?". Cách khác là cho học sinh xem hình trước (không chấm), rồi mới chạm sau khi có thẻ.

**A2. Thiếu một câu "vì sao" dù lý do nằm trong tầm học sinh.**
Ví dụ: đối đỉnh thì bằng nhau (suy được từ kề bù ở trạm ngay trước). Lấy số mũ nhỏ nhất khi tìm ƯCLN. $(A-B)(A+B)=A^2-B^2$ (suy được bằng nhân đa thức đã học ở Bài 4). "Mỗi ngày làm được $\frac1x$ công việc".
- *Lý do:* Quy tắc không có lý do thì học sinh phải học thuộc, và sẽ nhầm với quy tắc gần giống (lấy mũ nhỏ hay lớn? ƯCLN hay BCNN?). Một dòng lý do có giá trị hơn ba câu luyện.
- *Đề xuất:* Thêm 1 lượt chat ngắn ngay trước thẻ quy tắc. Lượt đó có thể là `\cherry` (≤ 12 chữ) cộng hình `dang-thuc` hiện từng dòng (cách đã dùng ở k8-b6 trạm 5).

**A3. Không nối với bài trước hoặc lớp dưới.**
k7-b6 không nhắc gì đến Bài 5 (thập phân hữu hạn, vô hạn tuần hoàn). k7-b8 không nhắc góc bẹt $180^\circ$ (lớp 6). k8-b6 không nhắc phép nhân đa thức. k6-b11 trạm 2 không dùng lại danh sách ƯC ở trạm 1.
- *Lý do:* Kiến thức mới bám được vào kiến thức cũ thì dễ hiểu, lâu quên. Câu nối lại thường rất ngắn.
- *Đề xuất:* Câu `\cherry` đầu trạm dùng để **gọi lại cái cũ**, không chỉ để chào.

**A4. Lời Cherry gần như không có. Chat chỉ còn "thẻ → Thử ngay".**
Có 32/78 bài chỉ có đúng một `\cherry` cho cả bài, thường là `\cherry{Chào \ten!}`: k6-b2, b4–b8, b10, b13, b17; k7-b1–b3, b5–b7; k8-b1–b9; k9-b1–b3, b7–b10, b13.
- *Lý do:* "Ít chữ" đang bị hiểu thành "không có lời dẫn". Thứ mất đi không phải nội dung mà là **câu chuyển ý** ("Ngược lại thì sao?", "Vậy số nào lớn nhất?"). Chính những câu này làm nên mạch bài.
- *Đề xuất:* Mỗi trạm có **2–3 câu Cherry, mỗi câu ≤ 12 chữ**, đặt ở 3 chỗ:
  1. Mở trạm: câu hỏi gợi mở hoặc gọi lại bài cũ.
  2. Sau hình: "Vậy…" để rút ra điều vừa thấy, dẫn vào thẻ.
  3. (Tùy chọn) trước Thử ngay: nêu chỗ dễ sai.

  Như vậy vẫn đúng luật "chat ít chữ", vì mỗi trạm chỉ thêm khoảng 20–30 chữ. Có thể ghi thành một dòng trong `huong-dan-soan-chuong.md` mục "Viết".

**A5. Câu `\vuasuc` khác dạng với Thử ngay.**
Thấy rõ ở k9-b3 (xem mục dưới). Hướng dẫn soạn đã quy định vừa sức phải "cùng dạng Thử ngay, chỉ đổi số hoặc đối tượng". Nên rà lại riêng tiêu chí này cho cả 78 bài; việc này rà bằng máy được một phần.

---

## B. Nhận xét từng bài

### k6-b1 Tập hợp (bài chuẩn) · `docs/ban-do-tram/k6-b1-tram.tex`
Nhìn chung tốt: quả đỏ → giỏ, MAM để tự phát hiện "mỗi phần tử một lần", chọn số trước rồi mới viết gọn. Đi từ cụ thể đến trừu tượng rõ.
1. **Trạm 1: câu vừa sức dùng ngoặc nhọn khi ngoặc nhọn chưa được dạy** (dòng 37, 47: $P=\{0;2;4;6\}$). Ngoặc nhọn đến trạm 2 mới có (dòng 78).
   → *Lý do:* câu đầu tiên lấy sao lại có ký hiệu lạ, đồng thời nhảy từ quả sang số.
   → *Đề xuất:* trong thẻ "Thuộc, không thuộc" (dòng 28) thêm dòng $A=\{\bt{tao};\bt{dau};\bt{cherry}\}$. Đó là cầu nối từ giỏ sang cách viết. Thêm `\cherry{Giỏ A viết là $A=\{\ldots\}$.}`.
2. **Trạm 1 chưa nói "tập hợp", "phần tử" là gì trong chat** (từ ngữ chỉ có trong khối `lythuyet` dòng 12).
   → *Đề xuất:* sau `\lamhinh` thêm `\cherry{3 quả đỏ tạo thành tập hợp $A$. Mỗi quả là một phần tử.}`.
3. **Trạm 3: dấu "$\mid$" chưa được đọc thành lời** (dòng 136).
   → *Đề xuất:* thêm `\cherry{Đọc: $x$ thuộc $\mathbb N$ sao cho $1<x<5$.}`.

### k6-b3 Thứ tự trong ℕ (bài chuẩn) · `docs/ban-do-tram/k6-b3-tram.tex`
1. **Trạm 2 "So sánh" không có hình, không có lời dẫn: mở bằng một thẻ quy tắc dài** (dòng 77).
   → *Lý do:* đây là trạm duy nhất của bài mở bằng thẻ trừu tượng. Học sinh không biết vì sao cần quy tắc, khi trạm 1 vừa dạy "so sánh bằng tia số".
   → *Đề xuất:* đảo thành hỏi trước, quy tắc sau: `\cherry{$5\,382$ và $5\,328$: vẽ tia số tới đó không nổi!}` → Thử ngay $999$ … $1\,000$ → thẻ quy tắc → Thử ngay $5\,382$ … $5\,328$. Khi có hình "so sánh theo hàng" (đang chờ) thì thay vào.
2. **Câu vừa sức trạm 2 luôn ra "$>$"** (dòng 94 `dieukien: e < c`). Hướng dẫn soạn đã cấm việc đáp án lặp một kiểu.
   → *Đề xuất:* cho ngẫu nhiên đổi chỗ hai số (thêm tham số `s = chon(0,1)`), đáp án đổi theo.

### k6-b11 ƯC, ƯCLN · `lop6/k6-b11.tex`
Trạm 1 (hai vòng giao nhau) và trạm 4 (mở bằng tình huống 24 vở, 36 bút, chọn số phần quà) rất tốt.
1. **Cả bài không có định nghĩa ƯCLN.** Trạm 2 (dòng 83) nhảy ngay vào cách phân tích ra thừa số nguyên tố.
   → *Lý do:* học sinh học thuật toán tìm một thứ chưa được định nghĩa. Câu Đ/S dòng 126 còn hỏi "$\text{ƯC}=\text{Ư}(\text{ƯCLN})$", điều chưa hề dạy.
   → *Đề xuất:* đầu trạm 2 thêm `\cherry{$\text{ƯC}(12,18)=\{1;2;3;6\}$. Số lớn nhất?}`, thẻ `\dinhnghia{ƯCLN}{Số lớn nhất trong tập hợp các ước chung…}` và `\luuy{Các ước chung là ước của ƯCLN.}`.
2. **"Số mũ nhỏ nhất" không có lý do.** Hình `phan-loai` (dòng 84) bắt chọn trước khi có quy tắc.
   → *Đề xuất:* trước hình thêm `\cherry{$2^3$ có là ước của $36=2^2\cdot3^2$ không?}` với Thử ngay Có/Không ("$36$ chỉ có hai thừa số $2$"). Học sinh tự thấy vì sao phải lấy mũ nhỏ. Như vậy hình phân loại thành bước áp dụng, không còn là bước đoán.
3. **Dòng 224 `\luuy{"Nhiều nhất", "lớn nhất" và chia đều: dùng ƯCLN.}` dạy học sinh bắt từ khóa.**
   → *Lý do:* "bắt từ khóa" là quan niệm sai kinh điển, sẽ vỡ ở Bài 12 ("số học sinh ít nhất" → BCNN) và ở bài đố đảo chữ. Lý do đúng đã có ngay ở `\vidu` dòng 223.
   → *Đề xuất:* đổi thành chuỗi suy luận: `\luuy{Số phần phải là ước của cả hai số → ước chung. Nhiều nhất → ƯCLN.}`.

### k7-b6 Số vô tỉ, căn bậc hai số học · `lop7/k7-b6.tex`
Lời nhắc `\sai` bắt đúng lỗi thật: "căn không phải chia đôi", $0{,}05^2$, "$\sqrt{16+9}=\sqrt{16}+\sqrt9$". Tốt.
1. **Trạm 1 mở bằng định nghĩa, không nối với Bài 5** (dòng 18).
   → *Đề xuất:* thêm `\cherry{Bài trước: số hữu tỉ là thập phân hữu hạn hoặc vô hạn tuần hoàn.}` rồi `\cherry{Còn loại vô hạn không tuần hoàn?}` → $\pi=3{,}14159\ldots$ → thẻ định nghĩa.
2. **Trạm 1 dùng $\sqrt2$ khi chưa học căn** (dòng 19, thẻ `√2` trong hình). Gợi ý "Viết được dạng $\frac ab$ thì là số hữu tỉ" không giúp gì, vì học sinh không thể tự biết $\sqrt2$ không viết được thành phân số.
   → *Đề xuất:* trong hình thay `√2` bằng `1,0100…` (hoặc giữ $\pi$ là đủ). $\sqrt2$ để sang trạm 2, sau định nghĩa căn: thêm `\cherry{$\sqrt2=1{,}41421\ldots$ là số vô tỉ.}`.
3. **Trạm 2 thiếu bước "đảo chiều"** (dòng 87–89). Hình bung $7^2=49$ rồi nhảy thẳng vào định nghĩa $\sqrt a$.
   → *Lý do:* bản chất của căn là phép ngược của bình phương, và chữ "số học" là để loại $-7$. Cả hai ý có sẵn trong một câu hỏi.
   → *Đề xuất:* sau hình thêm `\cherry{Ngược lại: số nào bình phương bằng $49$?}` với Thử ngay chọn "$7$ và $-7$" là đúng ("$(-7)^2=49$ cũng được!"), rồi `\cherry{Số không âm, $7$, gọi là căn bậc hai số học.}` → thẻ.

### k7-b8 Góc ở vị trí đặc biệt, tia phân giác · `lop7/k7-b8.tex`
Trạm 3 (tia phân giác) là mẫu tốt: có phản ví dụ $30^\circ\ne40^\circ$, có $Ot$ nằm ngoài góc, có câu chỉ thỏa một trong hai điều kiện (dòng 176).
1. **Trạm 1, 2: chạm "góc kề bù", "góc đối đỉnh" trước khi định nghĩa** (dòng 19, 80). Lời khen "Cộng lại $180^\circ$", "Cũng $50^\circ$" nói ra tính chất trước khi được dạy (A1).
   → *Đề xuất:* trạm 1 đặt `\cherry{$\widehat{xOy}$ là góc bẹt: $180^\circ$.}` trước hình (nối lớp 6), giữ nguyên hình. Gợi ý "Chung một cạnh, hai cạnh kia đối nhau" chuyển lên thành lệnh `\lamhinh`: "Góc nào chung cạnh $Oz$ với $\widehat{xOz}$, cạnh kia là tia đối của $Ox$?".
2. **Trạm 2: "đối đỉnh thì bằng nhau" không có lý do** (dòng 84), dù lý do suy ra ngay từ trạm 1.
   → *Đề xuất:* trước thẻ tính chất thêm hình `dang-thuc` 3 dòng: $\widehat{xOy}+\widehat{yOx'}=180^\circ$; $\widehat{x'Oy'}+\widehat{yOx'}=180^\circ$; ⇒ $\widehat{xOy}=\widehat{x'Oy'}$ (mũi tên: "cùng kề bù với $\widehat{yOx'}$"). Đây là chứng minh đầu tiên học sinh gặp, mở đường cho Bài 11 (định lí và chứng minh).

### k8-b6 Hằng đẳng thức · `lop8/k8-b6.tex`
Trạm 1 (thử $x=1$, $x=2$ rồi mới định nghĩa) và trạm 3 (mô hình diện tích, chạm ô $2ab$) đúng tinh thần "hình nói thay chữ".
1. **Trạm 1: "Số nào cũng đúng!" rút ra sau khi thử 2 số** (dòng 21).
   → *Lý do:* dạy ngầm rằng thử vài số là đủ để kết luận hằng đẳng thức. Quan niệm sai này nguy hiểm.
   → *Đề xuất:* sửa thành "Đều bằng $8$. Bỏ ngoặc thì thấy luôn đúng!" và thêm **phản ví dụ** làm Thử ngay: "$(x+1)^2=x^2+1$ đúng khi $x=0$. Hằng đẳng thức?" → "Không: thử $x=1$: $4\ne2$". Câu này còn chuẩn bị cho lỗi $(A+B)^2=A^2+B^2$ ở trạm 3.
2. **Trạm 2: bắt chạm "$A^2$" trong $9x^2-4$ trước khi thẻ $A^2-B^2$ xuất hiện** (dòng 77 trước dòng 81). Cũng chưa có câu nào nói $A$, $B$ có thể là cả một biểu thức như $3x$.
   → *Đề xuất:* đưa thẻ `\congthuc` lên ngay sau hình cắt ghép. Thêm `\cherry{Đúng với mọi $A$, $B$: kể cả $A=3x$!}`, rồi mới đến hình $9x^2-4$.
3. **Hình cắt ghép chỉ đúng khi $a>b>0$, chưa có chứng minh.**
   → *Đề xuất:* thêm 1 hình `dang-thuc`: $(A-B)(A+B)=A^2+AB-AB-B^2=A^2-B^2$, mũi tên "nhân đa thức (Bài 4)". Vừa nối được bài cũ, vừa cho thấy công thức đúng với mọi $A$, $B$.
4. **Trạm 3: $(A-B)^2$ chỉ được đưa ra, không có cầu nối** (dòng 137).
   → *Đề xuất:* `\cherry{$(A-B)^2$: chỉ đổi dấu hạng tử $2AB$.}` kèm Thử ngay $(x-4)^2$ như đang có.

### k9-b3 Giải bài toán bằng cách lập hệ phương trình · `lop9/k9-b3.tex`
Đây là bài **cần dẫn dắt nhất** nhưng hiện là bài khô nhất: không có hình, chỉ một câu Cherry, trạm 1 bắt đặt ẩn khi chưa thấy bài toán nào.
1. **Trạm 1 "Chọn hai ẩn" học tách rời khỏi bài toán** (dòng 23).
   → *Lý do:* học sinh không hiểu vì sao cần hai ẩn, cũng không biết ẩn để biểu diễn cái gì.
   → *Đề xuất:* mở bằng một bài trọn vẹn đơn giản, giữ xuyên suốt 3 trạm đầu (ví dụ: lớp 9A có 40 bạn, nam hơn nữ 4 bạn). `\cherry{Hai số chưa biết: nam và nữ.}` → đặt ẩn → điều kiện.
2. **Không có hình. Đề xuất dùng `chon-chu` có sẵn** (đang dùng cho GT/KL lớp 7) để học sinh **tô hai câu trong đề sinh ra hai phương trình**: `cau=Lớp có|40 bạn|, số nam|hơn số nữ 4 bạn; nhom=PT1:2; nhom=PT2:4`. Đây đúng là kỹ năng khó nhất của bài: tìm hai quan hệ. Hiện kỹ năng này chỉ nằm trong chữ ở `\muctieu`.
3. **Câu vừa sức khác dạng Thử ngay** (A5): trạm 1 Thử ngay hỏi điều kiện "số người", còn câu vừa sức dòng 31 hỏi "chữ số hàng chục, hàng đơn vị" (dạng khác, khó hơn). Trạm 3 Thử ngay chỉ hỏi "đề hỏi $x$ hay $y$", "nhận hay loại", còn câu vừa sức dòng 154 bắt tự lập **và** giải cả hệ.
   → *Đề xuất:* câu vừa sức trạm 1 đổi thành "Gọi $x$ là số xe… điều kiện?". Trạm 3 thêm Thử ngay "Hệ $x+y=40$, $x-y=4$. Cộng từng vế được?", hoặc câu vừa sức cho sẵn hệ, chỉ hỏi đáp số.
4. **Trạm 4: "$\frac1x$ công việc" không có lý do** (dòng 205).
   → *Đề xuất:* `\cherry{Coi cả công việc là $1$.}` trước thẻ. Thử ngay hiện có ("$12$ ngày → mỗi ngày?") để ngay sau câu đó.
5. Thử ngay "Giải ra $x=-3$, nhận hay loại?" (dòng 142) không giống thật: bài đếm người hiếm khi ra số âm. Nên đổi thành "Giải ra số người $x=12{,}5$" để bắt đúng lỗi "quên điều kiện nguyên".
6. (Kỹ thuật, không phải sư phạm) File còn khối `\begin{lythuyet}` (dòng 11), trong khi `cu-phap.md` ghi bài có trạm không dùng khối này. Cần phiên chính xem có hiện ra không.

---

## C. Ưu tiên đề xuất
1. **Thêm câu dẫn (A4) theo mẫu 2–3 câu/trạm**: sửa ít chữ nhưng hiệu quả lớn nhất. Nên làm mẫu trên 1 bài để thầy duyệt độ dài rồi mới nhân rộng.
2. **Sửa các chỗ "chạm trước khi biết" và "thiếu vì sao"** ở các bài trên (A1, A2). Mỗi chỗ sửa 1–3 dòng.
3. **k9-b3 viết lại phần chat 4 trạm** (bài yếu nhất về dẫn dắt).
4. **Rà máy tiêu chí vừa sức ↔ Thử ngay** cho 78 bài (A5).

---

# ĐỢT 2 · Rà toàn bộ phần chat: lý thuyết đã đủ dẫn dắt chưa? (30/11/2026)

Câu hỏi của thầy: phần chat của từng trạm đã đủ để học sinh **hiểu** khái niệm chưa. Đã rà **cả 288 trạm của 78 bài** (8 nhóm đọc song song cùng một bộ tiêu chí; các trạm THIẾU NẶNG đã được kiểm tay lại trên file).

Tiêu chí, theo thứ tự ưu tiên:
1. **Khoảng trống:** câu hỏi (nhất là câu vừa sức, Thử ngay) dùng khái niệm, kí hiệu, quy tắc mà chat chưa dạy. Lưu ý `\tomtat` và khối `lythuyet` **không hiện trong chat**, nên không được tính là đã dạy.
2. Khái niệm cốt lõi chỉ nằm trong lời khen, gợi ý của hình, hoặc `\sai`/`\nhac` (học sinh làm đúng ngay sẽ không thấy).
3. Bắt chạm, nhận diện trước khi học.
4. Thiếu một dòng "vì sao".
5. Đứt mạch, không nối bài cũ.
6. Thiếu ví dụ cụ thể, thiếu phản ví dụ.

Mức đánh giá: **ĐỦ** · **THIẾU NHẸ** (mạch hơi đứt, học sinh khá vẫn theo được) · **THIẾU NẶNG** (câu hỏi dùng thứ chưa dạy, hoặc khái niệm chính không được dạy rõ).

## Kết luận chung

| | ĐỦ | THIẾU NHẸ | THIẾU NẶNG | Tổng |
|---|---|---|---|---|
| Lớp 6 (Bài 2–22) | 42 | 26 | 7 | 75 |
| Lớp 7 (Bài 1–19) | 45 | 27 | 4 | 76 |
| Lớp 8 (Bài 1–20) | 39 | 25 | 7 | 71 |
| Lớp 9 (Bài 1–17) | 27 | 34 | 5 | 66 |
| **Cộng** | **153 (53%)** | **112 (39%)** | **23 (8%)** | **288** |

(Số lớp 6 không tính 2 bài chuẩn k6-b1, k6-b3 trong `docs/`; k6-b11 chỉ tính một lần. Các bài k7-b6, k7-b8, k8-b6, k9-b3 lấy mức từ đợt 1.)

**Trả lời câu hỏi của thầy:** khoảng một nửa số trạm đã đủ. Phần lớn chỗ hụt **không phải do thiếu lý thuyết mà do lý thuyết nằm sai chỗ**: nằm trong `\tomtat`, khối `lythuyet`, lời gợi ý, lời nhắc khi sai, hoặc nằm ở trạm sau. Vì vậy phần lớn cách sửa là **chuyển lên chat hoặc chèn 1 dòng**, không phải viết thêm nhiều.

## Sáu nguyên nhân, xếp theo mức phổ biến

1. **Kiến thức câu hỏi cần chỉ có trong `\tomtat` hoặc `lythuyet`** (lỗi gặp nhiều nhất, ở mọi khối). Ví dụ: cách đọc lũy thừa (k6-b6), kí hiệu Ư(a), B(a) (k6-b8), cách lát nền (k6-b20), so sánh hai căn (k9-b9), "mỗi đơn thức cũng là đa thức" (k8-b2), tên bảy hằng đẳng thức (k8-b8).
2. **Hình bắt chạm theo thuật ngữ chưa định nghĩa; thẻ nằm ngay bên dưới.** Gặp ở khoảng 20 trạm: kề bù, đối đỉnh, cạnh huyền, hạng tử, $3AB^2$, cạnh đối của góc, đoạn tương ứng Thalès, nghiệm của bất phương trình… Đây là cách sửa rẻ nhất: **đưa thẻ lên trước hình**, hoặc thêm một câu `\cherry` nêu dấu hiệu.
3. **Thiếu định nghĩa khái niệm chính, chỉ dạy thuật toán.** ƯCLN (k6-b11), BCNN (k6-b12), "phân tích đa thức thành nhân tử" (k8-b9), "hai tam giác bằng nhau" bị đặt sau trạm đã dùng nó (k7-b13).
4. **Câu hỏi dùng biến thể hoặc chiều ngược mà chat chưa nêu.** Phân phối với phép trừ, thừa số chung âm (k7-b2), so sánh hai số âm (k7-b7), thẻ chỉ có dấu $<$ mà câu dùng $\le$ (lớp 9), tính chất ↔ dấu hiệu của tứ giác (lớp 8), dấu hiệu chỉ được dạy ở trạm sau (k8-b12).
5. **Thiếu một dòng "vì sao".** Ví dụ: đối đỉnh thì bằng nhau, lấy số mũ nhỏ nhất, tổng bốn góc của tứ giác $360^\circ$, $(A+B)^3=(A+B)^2(A+B)$, tỉ số lượng giác không phụ thuộc độ lớn tam giác, điều kiện $R-r<d<R+r$.
6. **Hình hoặc Thử ngay bỏ qua đúng thao tác mà câu hỏi kiểm tra.** Ví dụ: k9-b4 T4 bắt đầu từ phương trình đã khử mẫu; k9-b17 chỉ vẽ trường hợp cắt nhau; k9-b16 không kẻ đoạn $d$.

**Điểm mạnh nên giữ:** phần thống kê (k7-b17..b19, k8-b18..b20) gần như đủ hết. Thao tác cái cân (k7-b4), bung thừa số (k7-b3), hai vòng giao nhau (k6-b11) và tia phân giác có phản ví dụ (k7-b8) là những mẫu tốt.

## 23 trạm THIẾU NẶNG (ưu tiên sửa trước)

| Bài · trạm | Thiếu gì |
|---|---|
| k6-b2 T2 | Câu hỏi "số chục, số trăm", chat chỉ dạy "chữ số hàng"; không có phản ví dụ phân biệt hai khái niệm |
| k6-b4 T2 | 3/5 câu dùng tính chất của hiệu (tăng cả hai số cùng $k$, tính nhẩm) chưa dạy |
| k6-b6 T1 | Mục tiêu là "đọc đúng $a^n$", nhưng chat không dạy cách đọc; câu dòng 60 hỏi thẳng cách đọc |
| k6-b8 T2 | Kí hiệu Ư(a), B(a), cách tìm ước, bội chỉ có trong `\tomtat`, mà lời khen và Thử ngay đã dùng |
| k6-b11 T2 | Không định nghĩa ƯCLN; hình phân loại đặt trước quy tắc; câu hỏi dùng ƯC = Ư(ƯCLN) |
| k6-b12 T2 | Không định nghĩa BCNN, vào thẳng thuật toán |
| k6-b20 T4 | Cách lát nền, trừ cổng, trừ phần cắt bỏ chỉ có trong `\tomtat`, mà 4/6 câu cần đến |
| k7-b2 T3 | Thừa số chung âm, $ab-ac=a(b-c)$ chưa dạy, mà câu vừa sức cần |
| k7-b6 T1 | Dùng $\sqrt2$ trước khi học căn; không nối với Bài 5 |
| k7-b7 T2 | So sánh $m$ với $\sqrt a$ (viết $m=\sqrt{m^2}$), so sánh hai số âm: chưa dạy |
| k7-b13 T2 | Dùng "hai tam giác bằng nhau" trước định nghĩa (định nghĩa ở T3); cách tìm đỉnh tương ứng từ cạnh chưa dạy |
| k8-b1 T2 | "Đơn thức thu gọn", "hệ số" dùng trước khi dạy |
| k8-b2 T1 | Chạm "hạng tử" trước định nghĩa; "đơn thức cũng là đa thức" chỉ có trong `lythuyet` |
| k8-b6 T2 | Chạm $A^2$ trong $9x^2-4$ trước khi có công thức $A^2-B^2$ |
| k8-b7 T1 | Chạm $3AB^2$ trước công thức; không dẫn từ $(A+B)^2(A+B)$ |
| k8-b9 T1 | Không định nghĩa "phân tích đa thức thành nhân tử"; phép đổi dấu $a-x=-(x-a)$ chưa dạy |
| k8-b12 T2 | Câu kết luận "hình bình hành" dùng dấu hiệu ở trạm sau |
| k8-b15 T2 | "Đoạn thẳng tương ứng tỉ lệ" không được dạy rõ, không có ví dụ số trước định lí |
| k9-b4 T4 | Bước quy đồng, khử mẫu không được dạy (hình bắt đầu sau bước đó), mà 3 câu kiểm tra đúng bước này |
| k9-b6 T1 | Không định nghĩa "nghiệm của bất phương trình", mà hình và câu vừa sức dùng ngay |
| k9-b9 T2 | Cách so sánh hai số có căn chỉ có trong `\tomtat` |
| k9-b16 T1 | Hình không vẽ khoảng cách $d$ (đoạn vuông góc), nên điều kiện $d$ so với $R$ không dẫn được từ hình |
| k9-b17 T1 | Chỉ có hình cắt nhau; câu hỏi lại hỏi đựng nhau, tiếp xúc trong |

## Đề xuất cách sửa hàng loạt

1. **Sửa 23 trạm THIẾU NẶNG trước.** Mỗi trạm có đề xuất viết sẵn, kèm số dòng, ở phần chi tiết bên dưới.
2. **Luật soạn mới** (đề nghị thêm vào `huong-dan-soan-chuong.md`, mục "Viết"):
   - Mọi thứ câu lấy sao cần phải **có trong chat**. `\tomtat` chỉ để tóm tắt lại, không chứa kiến thức mới.
   - Hình `thao=chon` hỏi theo thuật ngữ thì **thẻ định nghĩa thuật ngữ đó đứng trước hình**. Ngoại lệ: dữ liệu trên hình đủ để tự suy ra.
   - Khái niệm có tên trong `\chude` hoặc `\muctieu` phải có thẻ định nghĩa.
   - Thẻ quy tắc nêu đủ các dạng mà câu hỏi dùng (cả phép trừ, cả $\le$, $\ge$, cả số âm).
3. **Có thể rà bằng máy một phần:** tìm thuật ngữ trong `\tomtat`, lời gợi ý, `\nhac` mà không xuất hiện trong thẻ hoặc lời Cherry của cùng trạm hay các trạm trước. Danh sách lọc ra rồi người đọc lại.

## Chi tiết từng trạm (8 nhóm)

Các đề xuất dưới đây **chưa áp dụng**. Số dòng theo file ngày 30/11/2026. Một số đề xuất `\cherry` dài hơn 12 chữ; khi sửa sẽ rút gọn lại.



### k6-b2 Cách ghi số tự nhiên
- T1 Đọc và viết số tự nhiên — ĐỦ.
- T2 Tìm giá trị chữ số theo hàng — THIẾU NẶNG. Câu exfb dòng 130 ("có bao nhiêu chục") và extf dòng 138 ("Số trăm là 73", "Số chục là 0") hỏi khái niệm **số chục / số trăm** mà chat không dạy; chat chỉ dạy chữ số hàng và giá trị (dòng 80–92). Đây đúng là chỗ học sinh hay nhầm nhất, cần phản ví dụ. → Đề xuất: `\luuy{Số chục khác chữ số hàng chục: $7\,305$ có chữ số hàng chục là $0$, số chục là $730$.}` chèn sau dòng 87; thêm Thử ngay sau dòng 92: `\begin{thu}{$2\,481$ có bao nhiêu chục?} \dung{$248$}{Bỏ chữ số hàng đơn vị.} \sai{$8$}{$8$ là chữ số hàng chục thôi!} \end{thu}`.
- T3 Viết số thành tổng theo hàng — ĐỦ.
- T4 Đọc, viết số La Mã — THIẾU NHẸ. Chat chỉ luyện chiều **đọc** (XIV → 14), còn câu [VS] dòng 218–223 hỏi chiều **viết** (19 → XIX) chưa có mẫu; quy tắc "I đứng trước V, X thì trừ" chỉ có trong lời sai của Thử ngay (dòng 208). → Đề xuất: `\cherry{$\mathrm{I}$ đứng trước $\mathrm{V}$ hay $\mathrm{X}$ thì bớt đi $1$.}` chèn sau dòng 205; thêm Thử ngay sau dòng 209: `\begin{thu}{Số $19$ viết bằng số La Mã?} \dung{$\mathrm{XIX}$}{$19=10+9$: $\mathrm{X}$ rồi $\mathrm{IX}$.} \sai{$\mathrm{IXX}$}{Viết phần chục trước!} \end{thu}`.

### k6-b4 Phép cộng và phép trừ số tự nhiên
- T1 Cộng nhẩm nhờ giao hoán, kết hợp — THIẾU NHẸ. Thẻ dòng 23 chỉ gọi tên "giao hoán, kết hợp", không ghi đẳng thức tương ứng; câu dòng 64 và extf dòng 75 lại bắt nhận diện đúng từng tính chất. → Đề xuất: `\cherry{Giao hoán: $a+b=b+a$. Kết hợp: $(a+b)+c=a+(b+c)$.}` chèn sau dòng 23.
- T2 Thực hiện phép trừ — THIẾU NẶNG. Chat chỉ dạy "a − b làm được khi a ≥ b"; nhưng 3/5 câu lấy sao dùng điều chưa dạy: hiệu thay đổi khi tăng số bị trừ (dòng 115), tăng cả hai số cùng k thì hiệu không đổi (dòng 127), tính nhẩm 1 000 − 498 (dòng 133). → Đề xuất: `\luuy{Tăng số bị trừ $k$ đơn vị thì hiệu tăng $k$. \\ Tăng cả số bị trừ và số trừ cùng $k$ đơn vị thì hiệu không đổi: $1\,000-498=1\,002-500$.}` chèn sau dòng 92; Thử ngay sau đó: `\begin{thu}{$73-28=75-\ldots$?} \dung{$30$}{Số bị trừ thêm $2$, số trừ cũng thêm $2$.} \sai{$26$}{Thêm $2$ vào cả hai số thì hiệu không đổi.} \end{thu}`.
- T3 Tìm số chưa biết trong phép cộng, trừ — THIẾU NHẸ. Ba quy tắc (dòng 143) rơi xuống không lý do; exfb dòng 186 `a − (x + b) = c` cần coi cả ngoặc là một số chưa biết, chat chưa nói. → Đề xuất: `\cherry{$x+15=40$: $15$ thêm bao nhiêu thì được $40$?}` chèn sau dòng 143; `\cherry{Có ngoặc: coi cả ngoặc là số chưa biết, tìm trước.}` chèn sau dòng 151.
- T4 Giải bài toán thực tiễn với cộng, trừ — ĐỦ (câu tuổi dòng 248 dùng ý "hiệu không đổi", sẽ có sau khi sửa T2).

### k6-b5 Phép nhân và phép chia số tự nhiên
- T1 Nhân nhẩm nhờ tính chất — ĐỦ.
- T2 Thực hiện phép chia hết và chia có dư — THIẾU NHẸ. Hình (dòng 75–78) không nối sang công thức $a=b\cdot q+r$; điều kiện $r<b$ (dòng 80) không có lý do, trong khi câu dòng 119 và câu [VS] dòng 93 xoáy đúng vào chỗ này. → Đề xuất: `\cherry{$11=3\cdot 3+2$: thương $3$, dư $2$.}` chèn sau dòng 78; `\cherry{Dư bằng số chia thì còn nhảy được một bước nữa!}` chèn sau dòng 80.
- T3 Tìm số chưa biết trong phép nhân, chia — THIẾU NHẸ. Exfb dòng 177 ($a\cdot x+b=c$, hai bước) chưa có mẫu trong chat. → Đề xuất: `\cherry{Có thêm số hạng: tìm $a\cdot x$ trước, rồi tìm $x$.}` chèn sau dòng 143.
- T4 Giải bài toán thực tiễn với nhân, chia — THIẾU NHẸ. Exfb dòng 227 ("cần ít nhất bao nhiêu xe" → thương + 1) là bẫy kinh điển, chat chưa có ví dụ chia có dư trong thực tế. → Đề xuất Thử ngay sau dòng 198: `\begin{thu}{$50$ bạn, mỗi xe chở nhiều nhất $45$ bạn. Cần ít nhất mấy xe?} \dung{$2$}{$5$ bạn còn lại cần thêm $1$ xe.} \sai{$1$}{Còn $5$ bạn chưa có chỗ!} \end{thu}`.

### k6-b6 Lũy thừa với số mũ tự nhiên
- T1 Viết tích thành lũy thừa — THIẾU NẶNG. Mục tiêu là "đọc đúng $a^n$" nhưng chat không dạy cách đọc nào ("mũ", "lũy thừa", "bình phương", "lập phương" chỉ có trong lythuyet dòng 15); câu dòng 62 hỏi thẳng cách đọc. → Đề xuất: `\luuy{$a^n$ đọc là "$a$ mũ $n$" hoặc "$a$ lũy thừa $n$". \\ $a^2$ còn đọc là "$a$ bình phương", $a^3$ là "$a$ lập phương".}` chèn sau dòng 25.
- T2 Tính giá trị lũy thừa — ĐỦ.
- T3 Nhân hai lũy thừa cùng cơ số — THIẾU NHẸ. Câu dòng 163 ($a^m\cdot a$) cần $a=a^1$, chat chưa có; extf dòng 192 ($2^3\cdot 3^2$) cần phản ví dụ khác cơ số, chat chưa có. → Đề xuất: `\luuy{$a=a^1$, nên $a^m\cdot a=a^{m+1}$.}` chèn sau dòng 142; `\cherry{Khác cơ số thì không cộng số mũ: $2^3\cdot 3^2=8\cdot 9$.}` chèn sau dòng 147.
- T4 Chia hai lũy thừa cùng cơ số — THIẾU NHẸ. Quy ước $a^0=1$ (dòng 207) rơi xuống không lý do, dù một dòng là đủ. → Đề xuất: `\cherry{$5^3:5^3=1$, mà theo quy tắc lại bằng $5^0$.}` chèn sau dòng 206.

### k6-b7 Thứ tự thực hiện các phép tính
- T1 Tính biểu thức không có ngoặc — ĐỦ.
- T2 Tính biểu thức có ngoặc — ĐỦ.
- T3 Tìm lỗi sai về thứ tự — ĐỦ.
- T4 Lập biểu thức từ bài toán — THIẾU NHẸ. Ví dụ và Thử ngay chỉ có biểu thức không cần ngoặc; extf dòng 247 cần $200-(3\cdot 40+2\cdot 25)$, còn ý "phần tính trước đặt trong ngoặc" chỉ có trong lythuyet (dòng 15). → Đề xuất: `\cherry{Trừ cả tổng tiền thì đặt tổng đó trong ngoặc.}` chèn sau dòng 220.

### k6-b8 Quan hệ chia hết và tính chất
- T1 Nhận ra quan hệ chia hết — THIẾU NHẸ. Chat định nghĩa chia hết bằng số dư; dạng $a=b\cdot k$ (SGK) chỉ có trong tomtat, còn lời giải các câu (dòng 45, 54, 60) lại lập luận "$b\cdot k$ nên chia hết", kể cả $0\,\vdots\,7$. → Đề xuất: `\cherry{Số có dạng $b\cdot k$ thì chia hết cho $b$: $0=7\cdot 0$.}` chèn sau dòng 22.
- T2 Tìm ước và bội — THIẾU NẶNG. Kí hiệu $\text{Ư}(a)$, $\text{B}(b)$ chỉ có trong tomtat (dòng 87), nhưng lời khen của hình (dòng 76) và Thử ngay (dòng 88) dùng ngay "Ư(8)", "Ư(6)"; cách tìm ước/bội cũng chỉ nằm trong gợi ý của hình. → Đề xuất: `\luuy{$\text{Ư}(a)$: tập hợp các ước của $a$. $\text{B}(b)$: tập hợp các bội của $b$. \\ Tìm ước của $a$: chia $a$ cho $1;\,2;\,\ldots;\,a$. \\ Tìm bội của $b$: nhân $b$ với $0;\,1;\,2;\,\ldots$}` chèn sau dòng 74 (trước hình).
- T3 Xét tổng có chia hết không — ĐỦ.

### k6-b9 Dấu hiệu chia hết
- T1 Dùng dấu hiệu chia hết cho 2 và 5 — ĐỦ.
- T2 Dùng dấu hiệu chia hết cho 9 và 3 — ĐỦ.
- T3 Điền chữ số để chia hết — THIẾU NHẸ. Câu [VS] dòng 179 và hai exfb dòng 195, 203 cần ghép nhiều dấu hiệu ("cả 2 và 5 thì tận cùng là 0", xét tận cùng trước rồi mới xét tổng chữ số); chat chỉ mẫu một dấu hiệu. → Đề xuất: `\cherry{Chia hết cho cả $2$ và $5$: tận cùng phải là $0$.}` chèn sau dòng 155; `\cherry{Nhiều dấu hiệu: chọn chữ số tận cùng trước, rồi xét tổng.}` ngay sau đó.
- T4 Giải bài toán chia đều — ĐỦ.

### k6-b10 Số nguyên tố
- T1 Phân biệt số nguyên tố và hợp số — THIẾU NHẸ. Cách kiểm tra (thử chia cho 2, 3, 5, 7…) chỉ có trong gợi ý của hình (dòng 19); học sinh chọn đúng ngay sẽ không thấy, mà câu [VS] dòng 46 có 91 = 7·13. → Đề xuất: `\cherry{Kiểm tra: thử chia cho $2;\,3;\,5;\,7;\,\ldots$}` chèn sau dòng 17.
- T2 Phân tích ra thừa số nguyên tố theo cột dọc — THIẾU NHẸ. Chat có quy trình nhưng không nói "phân tích ra thừa số nguyên tố" là gì; thuật ngữ "ước nguyên tố" (extf dòng 123, rồi câu dòng 174 ở T3) chưa được giới thiệu. → Đề xuất: `\dinhnghia{Phân tích ra thừa số nguyên tố}{Phân tích một số tự nhiên lớn hơn $1$ ra thừa số nguyên tố là viết số đó dưới dạng tích của các thừa số nguyên tố.}` chèn sau dòng 78; `\cherry{$30=2\cdot 3\cdot 5$: các ước nguyên tố của $30$ là $2;\,3;\,5$.}` chèn sau dòng 89.
- T3 Viết kết quả phân tích bằng lũy thừa — ĐỦ (thuật ngữ "ước nguyên tố" ở dòng 174 sẽ có sau khi sửa T2).

### k6-b11 Ước chung. Ước chung lớn nhất
- T1 Tìm ước chung bằng liệt kê — THIẾU NHẸ. Kí hiệu $\text{ƯC}(a,\,b)$ chỉ có ở nhãn hình và tomtat, Thử ngay (dòng 28) dùng ngay; cách "liệt kê rồi lấy phần chung" không được nói bằng lời trong chat. → Đề xuất: `\cherry{Phần chung: $\text{ƯC}(12,\,18)=\{1;\,2;\,3;\,6\}$.}` chèn sau dòng 26.
- T2 Tìm ƯCLN bằng phân tích ra thừa số nguyên tố — THIẾU NẶNG. (a) Khái niệm **ƯCLN** không được định nghĩa ở đâu trong chat, trạm mở bằng ví dụ $\text{ƯCLN}(24,\,36)$ (dòng 83). (b) Hình "lấy lũy thừa nào" (dòng 84) đặt TRƯỚC thẻ quy tắc (dòng 93), dữ liệu trên hình không đủ để tự suy ra "chung, số mũ nhỏ nhất". (c) Extf dòng 126 ($\text{ƯC}=\text{Ư}(\text{ƯCLN})$) và câu dòng 143 ($a\,\vdots\,b\Rightarrow\text{ƯCLN}=b$) dùng nhận xét chưa dạy. → Đề xuất: chèn sau dòng 82: `\dinhnghia{Ước chung lớn nhất}{Ước chung lớn nhất của hai hay nhiều số là số lớn nhất trong tập hợp các ước chung của các số đó. Kí hiệu: ƯCLN.}` + `\cherry{$\text{ƯC}(12,\,18)=\{1;\,2;\,3;\,6\}$, nên $\text{ƯCLN}(12,\,18)=6$.}`; dời thẻ quy tắc dòng 93 lên ngay sau dòng 83 (trước hình); thêm `\cherry{$2^3$ không là ước của $36$, nên chỉ lấy $2^2$.}` sau thẻ quy tắc; thêm `\luuy{Mọi ước chung của hai số đều là ước của ƯCLN của chúng. \\ Nếu $a\,\vdots\,b$ thì $\text{ƯCLN}(a,\,b)=b$.}` sau dòng 98.
- T3 Rút gọn về phân số tối giản — ĐỦ.
- T4 Giải bài toán chia nhóm nhiều nhất — ĐỦ.

### Mẫu lỗi chung
1. Câu lấy sao không phải [VS] hay hỏi một **hệ quả/biến thể** mà chat không nhắc tới (số chục, hiệu khi thay đổi số hạng, $a=a^1$, làm tròn lên số xe, ƯC = Ư(ƯCLN)). Một dòng `\luuy` + một Thử ngay là đủ để lấp.
2. **Kí hiệu và thuật ngữ chỉ có trong `\tomtat`/`lythuyet`** (Ư(a), B(b), ƯC, ƯCLN, cách đọc lũy thừa, $a=b\cdot k$) nhưng chat và Thử ngay lại dùng ngay. Cần rà: mọi kí hiệu xuất hiện trong chat/câu hỏi phải có trong một thẻ hoặc lời `\cherry`.
3. **Phương pháp chỉ nằm trong lời gợi ý/khen của hình** (thử chia cho 2, 3, 5, 7; nhân $b$ với 0, 1, 2…; lấy số mũ nhỏ nhất). Học sinh làm đúng ngay sẽ không thấy, nên cần nói lại bằng thẻ hoặc `\cherry`.
4. **Quy ước/quy tắc không có lý do dù chỉ cần một dòng** ($a^0=1$, $r<b$, quy tắc tìm $x$), và có lúc hình đặt trước thẻ khi dữ liệu trên hình không đủ để tự suy ra (ƯCLN).
5. Thử ngay thường chỉ luyện **một chiều hoặc một dạng đơn** (đọc La Mã chứ không viết; một dấu hiệu chứ không ghép nhiều dấu hiệu; biểu thức không ngoặc), trong khi câu [VS] lại hỏi chiều hoặc dạng còn lại.



Số dòng là số dòng trong file `.tex` của từng bài.

### k6-b12 Bội chung. Bội chung nhỏ nhất
- T1 Tìm bội chung bằng liệt kê — ĐỦ.
- T2 Tìm BCNN bằng phân tích ra thừa số nguyên tố — THIẾU NẶNG. Chat không có chỗ nào định nghĩa BCNN (dòng 86–99): trạm vào thẳng ví dụ `BCNN(12, 30)` rồi bắt chọn lũy thừa (dòng 90–91), trước khi học sinh biết BCNN là gì. Định nghĩa "bội chung khác 0 nhỏ nhất" chỉ xuất hiện muộn, trong `\vidu` ở T4 (dòng 231). Câu [VS] dòng 113 và câu dòng 129 (`a ⋮ b` thì BCNN bằng `a`) cần hiểu nghĩa của BCNN. Ngoài ra không có lý do vì sao lấy cả thừa số chung lẫn riêng, với số mũ lớn nhất. → Đề xuất: chèn sau dòng 87 `\dinhnghia{Bội chung nhỏ nhất}{Bội chung nhỏ nhất của hai hay nhiều số là số nhỏ nhất khác $0$ trong tập hợp các bội chung của các số đó. \\ \[\text{BC}(4,\,6)=\{0;\,12;\,24;\,\ldots\}\ \Rightarrow\ \text{BCNN}(4,\,6)=12\]}` rồi thêm `\cherry{Liệt kê lâu quá? Có cách nhanh hơn!}`; chèn sau dòng 89 `\cherry{BCNN phải chia hết cho cả $2^2\cdot 3$ lẫn $2\cdot 3\cdot 5$.}`
- T3 Cộng, trừ phân số nhờ BCNN — THIẾU NHẸ. Hình dòng 163 nhảy thẳng tới `2/12 + 3/12`, không cho thấy bước quy đồng (nhân cả tử và mẫu). Thuật ngữ "thừa số phụ" được dùng ở dòng 207–209 nhưng chưa dạy. → Đề xuất: chèn sau dòng 162 `\cherry{$12:6=2$, $12:4=3$: đó là thừa số phụ.}` và `\cherry{$\dfrac{1}{6}=\dfrac{1\cdot 2}{6\cdot 2}=\dfrac{2}{12}$, $\dfrac{1}{4}=\dfrac{3}{12}$.}`
- T4 Giải bài toán gặp lại cùng lúc — THIẾU NHẸ. Câu dòng 262 và 285 (số học sinh từ … đến …) cần biết "bội chung là bội của BCNN", nhưng chat chưa nói. → Đề xuất: chèn sau dòng 232 `\luuy{Các bội chung đều là bội của BCNN. \[\text{BC}(8,\,10,\,12)=\{0;\,120;\,240;\,\ldots\}\]}`

### k6-b13 Tập hợp các số nguyên
- T1 Đọc số nguyên âm trong thực tiễn — THIẾU NHẸ. Hình dòng 17 bắt thả số vào vòng $\mathbb{Z}$ khi chưa có kí hiệu $\mathbb{Z}$, cũng chưa có tên gọi "số nguyên âm"; thẻ đến sau (dòng 20). Chat chỉ có ví dụ nợ tiền (dòng 22), không có ví dụ độ cao dưới mực nước biển, nhưng câu dòng 61 lại hỏi độ cao (cách viết này chỉ có trong `\tomtat`). → Đề xuất: chèn sau dòng 16 `\cherry{$-1;\,-2;\,-3;\,\ldots$ là các số nguyên âm.}`; chèn sau dòng 22 `\cherry{Sâu $20$ m dưới mực nước biển: độ cao $-20$ m.}`
- T2 Biểu diễn số nguyên trên trục số — ĐỦ.
- T3 So sánh hai số nguyên — ĐỦ.
- T4 Sắp xếp các số nguyên — ĐỦ.

### k6-b14 Phép cộng và phép trừ số nguyên
- T1 Cộng hai số nguyên cùng dấu — ĐỦ.
- T2 Cộng hai số nguyên khác dấu — ĐỦ.
- T3 Trừ số nguyên bằng cộng số đối — ĐỦ.
- T4 Giải bài toán nhiệt độ, độ cao — THIẾU NHẸ. Thẻ dòng 212 chỉ dạy "tăng thì cộng, giảm thì trừ". Câu dòng 250 (Pythagore sinh trước Archimedes bao nhiêu năm) và dòng 261 (nhiệt độ tăng bao nhiêu) lại cần tìm độ chênh bằng "sau trừ trước", việc chat chưa có. → Đề xuất: chèn sau dòng 213 `\vidu{Từ $-3^\circ\mathrm{C}$ lên $5^\circ\mathrm{C}$: tăng bao nhiêu độ?}{$5-(-3)=8$ ($^\circ\mathrm{C}$).}`

### k6-b15 Quy tắc dấu ngoặc
- T1 Bỏ ngoặc có dấu cộng đằng trước — ĐỦ.
- T2 Bỏ ngoặc có dấu trừ đằng trước — ĐỦ.
- T3 Tính hợp lí nhờ đổi chỗ, nhóm số hạng — ĐỦ.

### k6-b16 Phép nhân số nguyên
- T1 Nhân hai số nguyên khác dấu — ĐỦ.
- T2 Nhân hai số nguyên cùng dấu — ĐỦ.
- T3 Xác định dấu của một tích — THIẾU NHẸ. Quy tắc chẵn/lẻ ở dòng 143 không có lý do; hình dòng 140 chỉ chấm thứ tự tính. → Đề xuất: chèn sau dòng 142 `\cherry{Hai thừa số âm ghép cặp thì cho tích dương.}`
- T4 Tính nhanh nhờ tính chất phép nhân — THIẾU NHẸ. Chat chỉ dạy phân phối với phép cộng (dòng 197). Câu dòng 251 (khai triển `(-a)(b-c)`) và dòng 259 (`a(b-c)=ab-ac`) lại dùng phân phối với phép trừ. Tính chất `a·1=a` (dòng 259) cũng chỉ có trong `\tomtat`. → Đề xuất: chèn sau dòng 197 `\cherry{Với phép trừ cũng vậy: $a\cdot(b-c)=a\cdot b-a\cdot c$.}`

### k6-b17 Phép chia hết. Ước và bội của một số nguyên
- T1 Chia hết hai số nguyên — THIẾU NHẸ. Trạm mở bằng thẻ quy tắc (dòng 18), không có ví dụ, cũng không có cầu nối "chia là ngược của nhân". Định nghĩa `a = b·q` chỉ có trong `\tomtat`. Câu dòng 51 (tìm `x` biết `a·x = -ab`) và dòng 67 (`0:(-7)=0`) dựa vào chính ý này. → Đề xuất: chèn sau dòng 17 `\cherry{$5\cdot(-9)=-45$ nên $(-45):5=-9$.}`
- T2 Tìm ước của một số nguyên — ĐỦ.
- T3 Tìm bội của một số nguyên — ĐỦ.

### k6-b18 Hình tam giác đều. Hình vuông. Hình lục giác đều
- T1 Nhận dạng tam giác đều, hình vuông, lục giác đều — ĐỦ.
- T2 Mô tả cạnh, góc, đường chéo — THIẾU NHẸ. "Đường chéo" và "đường chéo chính" chỉ được giải thích trong gợi ý của hình (dòng 85, 91): học sinh chạm đúng ngay sẽ không đọc thấy. Câu dòng 127 và 134 lại hỏi về đường chéo chính. → Đề xuất: chèn sau dòng 83 `\cherry{Đường chéo nối hai đỉnh không kề nhau.}`; chèn sau dòng 89 `\cherry{Đường chéo chính nối hai đỉnh đối diện.}`
- T3 Vẽ tam giác đều, hình vuông — ĐỦ.
- T4 Ghép lục giác đều từ tam giác đều — ĐỦ.

### k6-b19 Hình chữ nhật. Hình thoi. Hình bình hành. Hình thang cân
- T1 Mô tả hình chữ nhật — ĐỦ.
- T2 Mô tả hình thoi — ĐỦ.
- T3 Mô tả hình bình hành — ĐỦ.
- T4 Mô tả hình thang cân — ĐỦ.
- T5 Vẽ hình chữ nhật, hình thoi, hình bình hành — ĐỦ.

### k6-b20 Chu vi và diện tích của một số tứ giác đã học
- T1 Tính chu vi tứ giác — ĐỦ.
- T2 Tính diện tích hình chữ nhật, hình vuông — ĐỦ.
- T3 Tính diện tích hình bình hành, hình thoi, hình thang — THIẾU NHẸ. Chat không định nghĩa "chiều cao ứng với cạnh"; học sinh bị bắt chạm chiều cao ngay (dòng 157), và chỉ gợi ý mới nói "vuông góc". Công thức `S=a·h` (dòng 160) không có lý do; hình thang không có hình minh họa đáy và chiều cao. → Đề xuất: chèn sau dòng 155 `\cherry{Chiều cao: đoạn vuông góc từ đỉnh xuống cạnh đáy.}`; chèn sau dòng 159 `\cherry{Cắt tam giác ghép sang: thành hình chữ nhật đáy $a$, cao $h$.}`
- T4 Giải bài toán lát nền, làm hàng rào — THIẾU NẶNG. Chat chỉ dạy "rào là chu vi" và cách chia hình rồi cộng diện tích (dòng 227–233). Ba cách làm mà 4/6 câu hỏi cần đều chỉ có trong `\tomtat`, không hiện trong chat: trừ bề rộng cổng (câu dòng 257), đếm gạch bằng "diện tích nền chia diện tích một viên" (dòng 265), lấy hình lớn trừ phần cắt bỏ (dòng 276, 287). "Lát nền" là một nửa mục tiêu của trạm (dòng 225) mà chat không dạy. → Đề xuất: chèn sau dòng 233 `\luuy{Có cổng: rào dài bằng chu vi trừ bề rộng cổng. \\ Lát nền: số viên gạch bằng diện tích nền chia cho diện tích một viên (cùng đơn vị). \\ Hình bị cắt bỏ một phần: lấy diện tích hình lớn trừ phần bỏ đi.}` rồi `\vidu{Gạch vuông cạnh $50$ cm: mấy viên lát kín $1\ \mathrm{m}^2$?}{$1\ \mathrm{m}^2=10000\ \mathrm{cm}^2$; một viên $2500\ \mathrm{cm}^2$. \\ $10000:2500=4$ viên.}`

### k6-b21 Hình có trục đối xứng
- T1 Nhận ra hình có trục đối xứng — ĐỦ.
- T2 Chỉ ra trục đối xứng — THIẾU NHẸ. Phản ví dụ quan trọng nhất, đường chéo hình chữ nhật không phải trục, chỉ nằm trong `\nhac` (dòng 89–90). Chat không có hình lục giác đều, mà thẻ dòng 97 chỉ ghi "6 trục"; câu [VS] dòng 114 lại hỏi đúng số này. → Đề xuất: chèn sau dòng 90 `\cherry{Đường chéo hình chữ nhật không phải trục đối xứng!}`; chèn sau dòng 96 `\cherry{Lục giác đều: $3$ trục qua đỉnh, $3$ trục qua trung điểm cạnh.}`
- T3 Tìm trục đối xứng trong tự nhiên, kiến trúc — ĐỦ.

### k6-b22 Hình có tâm đối xứng
- T1 Nhận ra hình có tâm đối xứng — THIẾU NHẸ. Ý cốt lõi của phép quay nửa vòng ("đi từ A qua O, thêm một đoạn bằng OA") chỉ nằm trong gợi ý (dòng 24): học sinh chạm đúng C nhờ đoán thì không biết vì sao. → Đề xuất: chèn sau dòng 27 `\cherry{$A$, $O$, $C$ thẳng hàng, $OA=OC$: quay nửa vòng, $A$ tới $C$.}`
- T2 Chỉ ra tâm đối xứng — ĐỦ.
- T3 Phân loại trục và tâm đối xứng — ĐỦ.

### Mẫu lỗi chung
1. Nội dung chỉ có trong `\tomtat` nhưng câu hỏi lại dùng tới: các cách làm của bài toán lát nền, cổng, cắt bỏ (b20-T4), độ cao âm (b13-T1), định nghĩa chia hết trong $\mathbb{Z}$ (b17-T1), `a·1=a` (b16-T4). Người soạn tưởng đã dạy, nhưng học sinh không hề thấy.
2. Trạm "cách tìm" đi thẳng vào thuật toán mà bỏ qua định nghĩa đối tượng cần tìm (BCNN ở b12-T2).
3. Thuật ngữ chỉ có trong gợi ý hoặc `\nhac` của hình (đường chéo, đường chéo chính, chiều cao, phép quay nửa vòng): học sinh làm đúng ngay sẽ không thấy.
4. Thiếu một dòng "vì sao" cho quy tắc (dấu của tích nhiều thừa số, `S=a·h`, chọn số mũ lớn nhất) trong khi dòng đó vừa sức học sinh.
5. Câu không vừa sức thường dùng dạng mở rộng chưa nêu: phân phối với phép trừ, độ chênh bằng "sau trừ trước", bội chung là bội của BCNN. Mỗi chỗ chỉ cần một câu `\cherry` hoặc `\luuy`.



### k7-b1 Tập hợp các số hữu tỉ
- T1 Nhận ra số hữu tỉ — THIẾU NHẸ. Câu dòng 72–76 dùng "số hữu tỉ dương/âm" (chưa trạm nào dạy). Chat chỉ có ví dụ −0,5, chưa nói chung rằng số nguyên, hỗn số, số thập phân đều là số hữu tỉ (extf dòng 66 và câu hỗn số dòng 54 cần ý này). → Đề xuất: `\cherry{Số nguyên, hỗn số, số thập phân đã biết đều là số hữu tỉ!}` chèn sau dòng 24; và `\luuy{Số hữu tỉ lớn hơn $0$ là số hữu tỉ dương, nhỏ hơn $0$ là số hữu tỉ âm. Số $0$ không là số hữu tỉ dương, cũng không là số hữu tỉ âm.}` chèn sau dòng 32.
- T2 Biểu diễn số hữu tỉ trên trục số — THIẾU NHẸ. Học sinh phải kéo thẻ (dòng 83) trước khi gặp quy tắc (dòng 87). Ở lớp 6 các em mới quen đặt số nguyên lên trục số, nên chưa biết vì sao phải chia đơn vị. → Đề xuất: `\cherry{Mẫu $2$: chia mỗi đoạn đơn vị thành $2$ phần bằng nhau.}` chèn sau dòng 82 (hoặc đưa thẻ dòng 87 lên trước dòng 83).
- T3 Tìm số đối của số hữu tỉ — ĐỦ. (Lớp 6 đã có số đối của số nguyên, nên cho chạm hình trước thẻ vẫn ổn.)
- T4 So sánh hai số hữu tỉ — THIẾU NHẸ. Ở Thử ngay dòng 220, phản hồi "Số âm nhỏ hơn số dương" chưa có trong thẻ. Thẻ dòng 215 chỉ nói "rồi so sánh", chưa nói cùng mẫu dương thì so hai tử. Extf dòng 260 (so hai số đối) và câu dòng 240 (so các số âm) cũng cần thứ tự giữa số âm, 0 và số dương. → Đề xuất: `\luuy{Số hữu tỉ âm $<0<$ số hữu tỉ dương. \\ Cùng mẫu dương: tử lớn hơn thì phân số lớn hơn.}` chèn sau dòng 215.

### k7-b2 Cộng, trừ, nhân, chia số hữu tỉ
- T1 Cộng, trừ số hữu tỉ — ĐỦ.
- T2 Nhân, chia số hữu tỉ — THIẾU NHẸ. Thẻ dòng 89 dùng "số nghịch đảo" mà chưa nhắc nghĩa. Thử ngay dòng 91 và câu [VS] dòng 107 hỏi thẳng số nghịch đảo. Ý "nhân lại được 1" chỉ nằm trong phản hồi. Extf dòng 149 hỏi số 0 có số nghịch đảo không. Lớp 6 đã học khái niệm này, nhưng cần nhắc lại. → Đề xuất: `\luuy{Hai số gọi là nghịch đảo của nhau nếu tích của chúng bằng $1$. Số $0$ không có số nghịch đảo.}` chèn sau dòng 90.
- T3 Tính hợp lí với số hữu tỉ — THIẾU NẶNG. Thẻ dòng 158 và ví dụ dòng 159 chỉ có dạng a·b + a·c với thừa số chung dương. Câu [VS] dòng 184 lại cần −A·x − A·y = −A·(x + y), tức nhận thừa số chung âm và xử lí dấu trừ. Câu dòng 207 cần a·b − a·c = a·(b − c). Chat chưa dạy chỗ này, và học sinh hay ra (x − y). → Đề xuất: thêm vào thẻ dòng 158 dòng `\[a\cdot b-a\cdot c=a\cdot(b-c)\]`. Thêm Thử ngay sau dòng 163: `\begin{thu}{$-\dfrac{2}{3}\cdot\dfrac{1}{5}-\dfrac{2}{3}\cdot\dfrac{4}{5}=\;?$} \dung{$-\dfrac{2}{3}$}{$-\dfrac{2}{3}\cdot\left(\dfrac{1}{5}+\dfrac{4}{5}\right)=-\dfrac{2}{3}$.} \sai{$\dfrac{2}{3}$}{Thừa số chung là $-\dfrac{2}{3}$, mang dấu trừ!} \end{thu}`.
- T4 Giải bài toán thực tiễn với số hữu tỉ — ĐỦ. (Câu dòng 245 dùng bài toán ngược "biết $\frac{m}{n}$ của một số". Đây là kiến thức lớp 6, câu không phải [VS].)

### k7-b3 Lũy thừa với số mũ tự nhiên của một số hữu tỉ
- T1 Tính lũy thừa của số hữu tỉ — ĐỦ.
- T2 Nhân, chia hai lũy thừa cùng cơ số — ĐỦ. (Hình bung thừa số giúp tự suy ra quy tắc trước khi gặp thẻ; đúng tinh thần khám phá.)
- T3 Tính lũy thừa của lũy thừa — THIẾU NHẸ. Câu dòng 180 và dòng 188 đòi đổi $\frac14=(\frac12)^2$, $\frac18=(\frac12)^3$, tức "đưa về cùng cơ số". Kĩ thuật này đến T4 (dòng 206) mới dạy. Extf dòng 196 so sánh $8^{10}$ với $9^{10}$ dùng ý "cùng số mũ, cơ số lớn hơn thì lũy thừa lớn hơn", chat chưa có. → Đề xuất: `\cherry{$\dfrac14=\left(\dfrac12\right)^2$ nên $\left(\dfrac14\right)^k=\left(\dfrac12\right)^{2k}$.}` chèn sau dòng 153; hoặc chuyển câu dòng 178 và dòng 185 sang T4. Bỏ ý $A<B$ khỏi extf hoặc thêm một dòng gợi ý trong đề.
- T4 Rút gọn biểu thức có lũy thừa — ĐỦ.

### k7-b4 Thứ tự thực hiện các phép tính. Quy tắc chuyển vế
- T1 Tính đúng thứ tự trong ℚ — THIẾU NHẸ. Extf dòng 80 có $-b^2$, chỗ rất hay nhầm với $(-b)^2$. Chat không có phản ví dụ nào. → Đề xuất: `\luuy{$-3^2=-9$ nhưng $(-3)^2=9$: lũy thừa làm trước dấu trừ đứng đầu.}` chèn sau dòng 28.
- T2 Bỏ dấu ngoặc với số hữu tỉ — ĐỦ.
- T3 Hiểu tính chất của đẳng thức — ĐỦ. (Thao tác cái cân rất tốt.)
- T4 Chuyển vế, đổi dấu — THIẾU NHẸ. Học sinh phải chạm "số hạng cần chuyển" (dòng 215) khi chưa biết chuyển vế là gì. Chat cũng thiếu câu nối giải thích vì sao chuyển vế phải đổi dấu: chính là thêm hoặc bớt cùng một số ở hai vế (T3). → Đề xuất: `\cherry{Chuyển vế chính là thêm, bớt cùng một số ở hai vế.}` chèn sau dòng 211.
- T5 Tìm x bằng quy tắc chuyển vế — THIẾU NHẸ. Thử ngay dòng 285 ($2x+1=-3$) cần thêm bước $x=-4:2$. Bước này chưa có trong chat, phản hồi chỉ dừng ở $2x=-4$. Câu dòng 319 ($ax+b=c$) cũng cần bước đó. → Đề xuất: `\cherry{Còn $2x=-4$ thì $x=-4:2=-2$.}` chèn sau dòng 280 (trước Thử ngay thứ hai); hoặc sửa phản hồi dòng 286 thành "$2x=-4$, nên $x=-4:2=-2$."

### k7-b5 Làm quen với số thập phân vô hạn tuần hoàn
- T1 Viết phân số thành số thập phân — THIẾU NHẸ. Ý "mọi số hữu tỉ đều viết được dưới dạng hữu hạn hoặc vô hạn tuần hoàn" chỉ có trong `\tomtat` (dòng 22), nhưng extf dòng 62 hỏi đúng ý này. → Đề xuất: `\cherry{Mọi số hữu tỉ đều viết được thành một trong hai dạng này.}` chèn sau dòng 21.
- T2 Nhận ra chu kì — ĐỦ.
- T3 Làm tròn số thập phân vô hạn — THIẾU NHẸ. Mấu chốt "viết thêm vài chữ số của chu kì rồi mới làm tròn" chỉ có trong `\tomtat` (dòng 144). Câu [VS] dòng 166 ($a,(bc)$ làm tròn đến hàng phần trăm) cần đúng bước này. Câu dòng 183 (làm tròn số âm) cũng chưa được dạy. → Đề xuất: `\cherry{Viết thêm vài chữ số của chu kì, rồi mới làm tròn.}` chèn sau dòng 142; `\cherry{Số âm: làm tròn phần số dương, giữ dấu trừ.}` chèn sau dòng 149.

### k7-b7 Tập hợp các số thực
- T1 Phân loại số thực — ĐỦ. (Số vô tỉ, căn bậc hai đã học ở b6.)
- T2 So sánh và sắp xếp số thực — THIẾU NẶNG. Câu [VS] dòng 115 so sánh $m$ với $\sqrt a$, phải viết $m=\sqrt{m^2}$ rồi so. Chat chưa dạy cách này: thẻ dòng 90 chỉ có so hai căn và cách đổi ra số thập phân, còn ý "viết thành căn" chỉ có trong gợi ý khi sai. Ngoài ra extf dòng 127 và câu dòng 121 cần so hai số âm. → Đề xuất: Thử ngay chèn sau dòng 99: `\begin{thu}{$3$ … $\sqrt{8}$} \dung{$>$}{$3=\sqrt{9}$ mà $9>8$.} \sai{$<$}{Viết $3$ thành căn: $3=\sqrt{9}$.} \end{thu}`; và `\cherry{Hai số âm: số nào xa $0$ hơn thì nhỏ hơn.}` chèn sau dòng 90.
- T3 Tìm giá trị tuyệt đối — ĐỦ.
- T4 Làm tròn theo độ chính xác — THIẾU NHẸ. Thẻ dòng 220 chỉ cho cách tra từ $d$ ra hàng, chưa nói "độ chính xác" nghĩa là gì: sai lệch không quá $d$, bằng nửa đơn vị của hàng (ý này chỉ có trong `\tomtat` dòng 225). Câu dòng 272 ($4{,}55\le x<4{,}65$) cần hiểu nghĩa đó. → Đề xuất: `\cherry{Làm tròn đến hàng phần mười thì sai lệch không quá $0{,}05$.}` chèn sau dòng 218.

### k7-b9 Hai đường thẳng song song và dấu hiệu nhận biết
- T1 Gọi tên các cặp góc — THIẾU NHẸ. Tính chất "một cặp so le trong bằng nhau thì cặp còn lại bằng nhau và các cặp đồng vị bằng nhau" chỉ có trong `\tomtat` (dòng 30). Câu dòng 53, câu dòng 60, extf dòng 69 và câu dòng 114 ở T2 đều cần tính chất này hoặc cách suy ra nó qua góc kề bù, góc đối đỉnh. Ngoài ra hai thẻ định nghĩa (dòng 22–23) đứng trước mà chưa có hình, học sinh phải hình dung "A, B, trong, phía" bằng chữ. → Đề xuất: `\tinhchat{Cặp góc bằng nhau}{Nếu có một cặp góc so le trong bằng nhau thì cặp góc so le trong còn lại bằng nhau và các cặp góc đồng vị bằng nhau.}` chèn sau dòng 35; đưa hình dòng 25 lên trước dòng 21 (để tĩnh) hoặc thêm `\cherry{Nhìn hình: tám góc, bốn ở $A$, bốn ở $B$.}` sau dòng 21.
- T2 Dùng dấu hiệu so le trong, đồng vị — THIẾU NHẸ. Học sinh phải "chạm hai đường thẳng song song" (dòng 81–82) trước khi học dấu hiệu (dòng 85), nên dễ đoán theo mắt. Chưa có phản ví dụ "hai góc so le trong bù nhau thì chưa song song" (extf dòng 133 hỏi đúng chỗ này). → Đề xuất: chuyển thẻ dòng 85 lên trước dòng 81; `\cherry{Phải \textbf{bằng nhau}, không phải cộng lại bằng $180^\circ$.}` chèn sau dòng 85.
- T3 Vẽ đường thẳng song song — ĐỦ.

### Mẫu lỗi chung
- Nhiều trạm đặt ý then chốt (dạng tổng quát, bước quyết định) chỉ trong `\tomtat` hoặc chỉ trong phản hồi khi sai. Học sinh làm đúng ngay hoặc chỉ học qua chat sẽ không bao giờ thấy (b5-T1, b5-T3, b7-T4, b9-T1, b1-T4, b2-T2).
- Thẻ chỉ dạy dạng "đẹp" (thừa số chung dương, so hai căn, nhân cộng), nhưng câu [VS] lại ra dạng biến thể (thừa số chung âm, so số với căn). Khoảng cách này là nguồn của cả hai trạm THIẾU NẶNG.
- Hình tương tác đặt trước thẻ ở các trạm có khái niệm mới (trục số phân số, chuyển vế, dấu hiệu song song), trong khi dữ liệu trên hình chưa đủ để tự suy ra. Nên đặt thẻ trước, hoặc thêm một câu `\cherry` dẫn.
- Thiếu câu nối "vì sao" chỉ cần một dòng: chuyển vế = thêm, bớt hai vế; độ chính xác = sai lệch tối đa; mũ chẵn ra dương vì mỗi cặp hai thừa số âm cho tích dương.
- Câu không phải [VS] đôi khi dùng kĩ thuật của trạm sau (b3-T3 dùng "đưa về cùng cơ số" của T4). Nên chuyển câu đó sang trạm sau hoặc dạy trước một dòng.



### k7-b10 Tiên đề Euclid. Tính chất của hai đường thẳng song song
- T1 Hiểu tiên đề Euclid — ĐỦ.
- T2 Dùng tính chất góc khi có song song — ĐỦ. (Câu cherry dòng 77 đã nói tính chất trước hình, nối được Bài 9.)
- T3 Tính góc khi có hai đường song song — ĐỦ. (Có ví dụ dòng 147 và lưu ý "trong cùng phía" dòng 148 trước Thử ngay.)
- T4 Nhận ra song song, vuông góc bắc cầu — THIẾU NHẸ. Thẻ bắc cầu (dòng 217) đưa ba mệnh đề mà không có "vì sao". Hình chỉ minh họa mệnh đề thứ ba ($c\perp b$). Hai mệnh đề đầu học sinh phải học thuộc, trong khi lời giải một dòng là đủ và nối lại T1 với Bài 9 → Đề xuất: `\luuy{Vì sao? Nếu $a$ cắt $b$ tại $M$ thì qua $M$ có hai đường thẳng song song với $c$, trái tiên đề Euclid. \\ $a\perp c$, $b\perp c$: hai góc đồng vị cùng bằng $90^\circ$ nên $a\parallel b$.}` chèn sau dòng 217.

### k7-b11 Định lí và chứng minh định lí
- T1 Tách giả thiết và kết luận — ĐỦ.
- T2 Viết giả thiết, kết luận bằng kí hiệu — ĐỦ.
- T3 Sắp xếp các bước chứng minh — THIẾU NHẸ. Khái niệm "chứng minh định lí" và quy tắc "bước dùng kết quả bước khác thì đứng sau" chỉ có ở `\tomtat` (dòng 139). Thế nhưng 3/5 câu lấy sao (dòng 156, 163, 171) hỏi đúng thứ tự bước. Ví dụ dòng 138 cho thấy thứ tự nhưng không nói ra quy tắc → Đề xuất: `\dinhnghia{Chứng minh định lí}{Chứng minh định lí là dùng lập luận để từ giả thiết suy ra kết luận.}` chèn sau dòng 137, và `\cherry{Bước dùng kết quả bước khác thì phải đứng sau.}` chèn sau dòng 138.

### k7-b12 Tổng các góc trong một tam giác
- T1 Tính góc thứ ba khi biết hai góc — THIẾU NHẸ. Yêu cầu cần đạt ghi "Giải thích được định lí…", nhưng chat chỉ nêu định lí (dòng 21), không có cầu nối "vì sao". Cầu nối này dùng ngay Bài 10 vừa học → Đề xuất: `\luuy{Vì sao? Qua $A$ kẻ $xy\parallel BC$: $\widehat{xAB}=\widehat{B}$, $\widehat{yAC}=\widehat{C}$ (so le trong). Ba góc ở $A$ ghép thành góc bẹt nên tổng bằng $180^\circ$.}` chèn sau dòng 21.
- T2 Tính góc nhọn trong tam giác vuông — ĐỦ. (Câu cherry dòng 86 là cầu nối vì sao.)
- T3 Phân loại tam giác theo góc — ĐỦ.

### k7-b13 Hai tam giác bằng nhau. Trường hợp c.c.c
- T1 Tìm phần tương ứng — ĐỦ.
- T2 Viết kí hiệu đúng thứ tự — THIẾU NẶNG.
  - (a) Câu hỏi dùng khái niệm "hai tam giác bằng nhau" (dòng 93, 104, 114, 124) trước khi có định nghĩa: định nghĩa nằm ở T3, dòng 146.
  - (b) Câu [VS] dòng 104 và các câu dòng 114, 124 bắt học sinh tìm đỉnh tương ứng từ các cặp cạnh bằng nhau ("đỉnh chung của hai cạnh"). Cách này chưa được dạy: chỉ có trong gợi ý hình (dòng 81) và lời giải. Ở T1, tương ứng chỉ được dạy qua chồng khít. Hình dòng 80–81 cũng hỏi đỉnh tương ứng theo số gạch trước khi có quy tắc nào.
  - (c) Câu extf dòng 129–132 (đổi thứ tự hai vế) chưa có ví dụ.
  - → Đề xuất:
    - (1) Chuyển thẻ `\dinhnghia{Hai tam giác bằng nhau}` (dòng 146) lên sau dòng 78.
    - (2) `\cherry{Đỉnh tương ứng là đỉnh chung của hai cạnh tương ứng.}` chèn sau dòng 78 (trước hình).
    - (3) `\begin{thu}{$\triangle ABC=\triangle MNP$. Cách viết nào đúng?}\dung{$\triangle BCA=\triangle NPM$}{Đổi thứ tự hai vế y như nhau.}\sai{$\triangle BCA=\triangle MNP$}{$B$ ứng với $N$ mà!}\end{thu}` chèn sau dòng 89.
- T3 Suy ra cạnh, góc từ kí hiệu — ĐỦ.
- T4 Nhận đủ 3 cặp cạnh bằng nhau — ĐỦ. (Câu cherry dòng 209 "mới có 2 cặp" dẫn được vào hình trước thẻ c.c.c.)
- T5 Trình bày chứng minh c.c.c — ĐỦ.
- T6 Suy ra hai góc bằng nhau — ĐỦ.

### k7-b14 Trường hợp bằng nhau thứ hai và thứ ba của tam giác
- T1 Nhận ra góc xen giữa hai cạnh — ĐỦ.
- T2 Dùng trường hợp c.g.c — THIẾU NHẸ.
  - Hình dòng 80–81 ("Chạm cặp góc cần bằng nhau để dùng c.g.c") đứng trước thẻ c.g.c (dòng 86). Câu cherry dòng 78 chỉ hỏi "Còn góc nào?", nên ý "phải là góc xen giữa" chỉ có trong gợi ý.
  - Câu dòng 118 (Phong dùng góc không xen giữa) hỏi đúng chỗ hay nhầm, nhưng chat không có phản ví dụ.
  - → Đề xuất: `\cherry{c.g.c cần góc \textbf{xen giữa} hai cặp cạnh ấy.}` chèn sau dòng 78, và `\luuy{Góc không xen giữa hai cạnh thì chưa dùng được c.g.c.}` chèn sau dòng 86.
- T3 Nhận ra cạnh và hai góc kề — ĐỦ.
- T4 Dùng trường hợp g.c.g — ĐỦ. (Câu cherry dòng 206 đã nói rõ "góc kề nữa". Gợi ý thêm, không bắt buộc: `\cherry{Biết hai góc thì tính được góc thứ ba!}` sau dòng 212, để đỡ cho câu dòng 242.)
- T5 Chọn đúng trường hợp bằng nhau — THIẾU NHẸ. Câu extf dòng 317 (ý 4) hỏi "ba cặp góc bằng nhau thì hai tam giác bằng nhau?". Đây là chỗ học sinh hay nhầm, nhưng chat không có phản ví dụ → Đề xuất: `\luuy{Ba cặp góc bằng nhau chưa đủ: hai tam giác có thể to nhỏ khác nhau.}` chèn sau dòng 278.

### k7-b15 Các trường hợp bằng nhau của tam giác vuông
- T1 Gọi tên cạnh huyền, cạnh góc vuông — THIẾU NHẸ. Hình dòng 19–20 yêu cầu "Chạm cạnh huyền!" trong khi thuật ngữ này hoàn toàn mới: định nghĩa nằm ở dòng 23. Học sinh chạm đúng ngẫu nhiên thì không thấy gợi ý → Đề xuất: `\cherry{Cạnh đối diện góc vuông gọi là cạnh huyền.}` chèn sau dòng 17 (hoặc chuyển thẻ dòng 23 lên trước dòng 19).
- T2 Dùng hai cạnh góc vuông — ĐỦ. (Lưu ý dòng 81 nối được với c.g.c.)
- T3 Dùng cạnh góc vuông và góc nhọn kề — ĐỦ.
- T4 Dùng cạnh huyền – góc nhọn — THIẾU NHẸ. T2 và T3 đều có dòng nối với c.g.c, g.c.g, riêng trạm này thiếu "vì sao", nên học sinh khó thấy đây không phải trường hợp mới phải học thuộc → Đề xuất: `\luuy{Góc nhọn còn lại cũng bằng nhau ($90^\circ$ trừ góc kia), nên đây là trường hợp g.c.g.}` chèn sau dòng 202.
- T5 Dùng cạnh huyền – cạnh góc vuông — ĐỦ.

### k7-b16 Tam giác cân. Đường trung trực của đoạn thẳng
- T1 Nhận biết tam giác cân — THIẾU NHẸ. Hình dòng 18–19 yêu cầu "Chạm hai góc ở đáy!" trước khi có định nghĩa tam giác cân và góc ở đáy (dòng 21) → Đề xuất: `\cherry{Tam giác có hai cạnh bằng nhau là tam giác cân.}` chèn sau dòng 16 (hoặc chuyển thẻ dòng 21 lên trước dòng 18).
- T2 Tính góc trong tam giác cân — THIẾU NHẸ.
  - Yêu cầu cần đạt có "giải thích được tính chất", nhưng thẻ dòng 80 chỉ phát biểu, không có cầu nối với trường hợp bằng nhau vừa học.
  - Câu dòng 113 ("một góc $x^\circ$, góc ở đỉnh có thể bằng…") cần xét hai trường hợp, chưa được báo trước.
  - → Đề xuất: `\luuy{Vì sao? Kẻ tia phân giác $AD$ của $\widehat{A}$: $\triangle ABD=\triangle ACD$ (c.g.c) nên $\widehat{B}=\widehat{C}$.}` chèn sau dòng 80, và `\cherry{Chưa rõ góc ở đỉnh hay ở đáy thì xét cả hai.}` chèn sau dòng 81.
- T3 Chứng minh tam giác cân — THIẾU NHẸ.
  - Thẻ dấu hiệu (dòng 146) chỉ nói "là tam giác cân", không nói cân tại đâu. Thế nhưng Thử ngay (dòng 149), câu [VS] dòng 159 và câu dòng 183 đều hỏi "cân tại đỉnh nào" hoặc "cạnh nào bằng cạnh nào". Ý này chỉ có trong `\tomtat` và lời khen.
  - Hình dòng 143–144 hỏi trước khi có thẻ.
  - "Mỗi góc của tam giác đều bằng $60^\circ$" (dòng 147) thiếu "vì sao".
  - → Đề xuất: `\cherry{$\widehat{B}=\widehat{C}$ thì cân tại $A$, tức là $AB=AC$.}` chèn sau dòng 146, và `\cherry{Ba góc bằng nhau nên mỗi góc $180^\circ:3=60^\circ$.}` chèn sau dòng 147.
- T4 Nhận ra đường trung trực — ĐỦ. (Có phản ví dụ ngay trên hình, dòng 207–208.)
- T5 Dùng tính chất đường trung trực — THIẾU NHẸ. Tính chất (dòng 264) không có "vì sao", trong khi nó suy ra ngay từ Bài 15 bằng một dòng → Đề xuất: `\luuy{Vì sao? $\triangle MIA=\triangle MIB$ (hai cạnh góc vuông: $IA=IB$, $MI$ chung) nên $MA=MB$.}` chèn sau dòng 264.

### k7-b17 Thu thập và phân loại dữ liệu
- T1 Phân loại dữ liệu — ĐỦ.
- T2 Chọn cách thu thập dữ liệu — ĐỦ.
- T3 Đánh giá tính đại diện — ĐỦ. (Gợi ý thêm, không bắt buộc: câu extf dòng 170 hỏi về cỡ mẫu "quá ít người" mà thẻ chỉ nói "đủ các bộ phận". Có thể thêm `\cherry{Hỏi quá ít người cũng chưa đại diện.}` sau dòng 135.)

### k7-b18 Biểu đồ hình quạt tròn
- T1 Đọc biểu đồ hình quạt tròn — ĐỦ.
- T2 Tính số lượng từ tỉ lệ phần trăm — ĐỦ.
- T3 Hoàn thiện biểu đồ hình quạt — ĐỦ.
- T4 Rút ra nhận xét từ biểu đồ — ĐỦ.

### k7-b19 Biểu đồ đoạn thẳng
- T1 Đọc biểu đồ đoạn thẳng — ĐỦ.
- T2 Vẽ biểu đồ đoạn thẳng — ĐỦ.
- T3 Nhận ra xu hướng tăng, giảm — ĐỦ.

### Mẫu lỗi chung
- **Hình đặt trước thẻ và hỏi bằng thuật ngữ chưa định nghĩa** (cạnh huyền, góc ở đáy, "cặp góc cho c.g.c", đỉnh tương ứng theo số gạch). Chìa khóa chỉ nằm trong gợi ý, nên học sinh chạm đúng ngẫu nhiên sẽ bỏ qua. Cách sửa: thêm một câu `\cherry` nêu thuật ngữ trước hình, hoặc đưa thẻ lên trước.
- **Thiếu "vì sao" ở các định lí** dù yêu cầu cần đạt ghi "giải thích được": tổng ba góc, góc đáy tam giác cân, tính chất trung trực, bắc cầu, cạnh huyền – góc nhọn. Mỗi chỗ chỉ cần một `\luuy` một dòng, dùng lại bài vừa học (so le trong, c.g.c, hai cạnh góc vuông). Cầu nối này cũng giúp nối mạch giữa các bài.
- **Quy tắc then chốt chỉ có ở `\tomtat`, lời khen hoặc lời giải** mà câu hỏi lại dùng ngay: thứ tự các bước chứng minh, "cân tại đỉnh nào", tìm đỉnh tương ứng từ các cạnh bằng nhau.
- **Câu hỏi đánh vào chỗ hay nhầm nhưng chat không có phản ví dụ**: g.g.g, góc không xen giữa, góc đã cho là góc ở đỉnh hay góc ở đáy.
- **Phần thống kê (Bài 17–19) làm tốt**: thẻ đứng trước hình, câu hỏi bám đúng nội dung thẻ, không có khoảng trống.



### k8-b1 Đơn thức
- T1 Nhận ra đơn thức — ĐỦ. Thẻ có ví dụ và phản ví dụ ($x+y$, $\frac1x$), có 2 câu Thử ngay trước câu hỏi.
- T2 Thu gọn đơn thức — THIẾU NẶNG. (a) Dòng 113 (extf) hỏi "đã là đơn thức thu gọn chưa?" nhưng trong chat chưa nói đơn thức thu gọn là gì (chỉ có trong `lythuyet` dòng 13). (b) Dòng 80 (Thử ngay: "Hệ số nhân, không cộng!") và dòng 99 (exfb: "Hệ số của đơn thức thu được") đã dùng chữ "hệ số", đến T3 (dòng 131) mới dạy. (c) Thiếu câu "vì sao": thu gọn chỉ là đổi chỗ rồi nhóm các thừa số. → Đề xuất: chèn sau dòng 74 thẻ `\dinhnghia{Đơn thức thu gọn}{Đơn thức thu gọn chỉ gồm một số, hoặc tích của một số với các biến, mỗi biến chỉ xuất hiện một lần với số mũ nguyên dương. Số đó là hệ số. \\ Đã thu gọn: $6x^2y$. Chưa thu gọn: $2x\cdot 3xy$; $5xyx$.}`; chèn sau dòng 75 `\cherry{Đổi chỗ, nhóm lại: số với số, biến với biến.}`
- T3 Tìm hệ số, phần biến, bậc — THIẾU NHẸ. Thẻ dòng 131 chỉ dạy qua một ví dụ có hệ số rõ ràng ($-5$). Không có ví dụ hệ số ẩn $1$, $-1$, trong khi câu T4 dòng 229 (saithuong "Hạng tử $xy^2$ có hệ số bao nhiêu?") cần đúng điều này. → Đề xuất: `\cherry{$x^2y$ có hệ số $1$; $-x^2y$ có hệ số $-1$.}` chèn sau dòng 132.
- T4 Cộng, trừ đơn thức đồng dạng — THIẾU NHẸ. Hình dòng 189 chỉ cho kết quả $3x^2y+5x^2y=8x^2y$ mà không có cầu nối "vì sao cộng hệ số, giữ phần biến" (tính chất phân phối). → Đề xuất: `\cherry{$3x^2y+5x^2y=(3+5)x^2y$, như $3a+5a=8a$.}` chèn sau dòng 191.

### k8-b2 Đa thức
- T1 Nhận ra đa thức và các hạng tử — THIẾU NẶNG. (a) Dòng 24 bắt "Chạm hạng tử thứ hai!" trước khi thẻ Đa thức/hạng tử xuất hiện (dòng 26). (b) Câu dòng 77 (saithuong "Một đơn thức có phải là đa thức không?") và extf dòng 73 cần biết "mỗi đơn thức cũng là một đa thức", điều này chỉ có trong `lythuyet` dòng 12. (c) Không có câu nào giải thích vì sao hạng tử phải "lấy cả dấu". → Đề xuất: đưa thẻ dòng 26 lên trước dòng 23 (học xong thẻ mới chạm hình); chèn sau thẻ `\cherry{$x^2y-3xy+5=x^2y+(-3xy)+5$.}` và `\cherry{Mỗi đơn thức cũng là một đa thức.}`
- T2 Thu gọn đa thức — ĐỦ.
- T3 Tìm bậc của đa thức — ĐỦ. Có ví dụ và phản ví dụ "thu gọn trước", dòng 149–151. Câu extf dòng 184 về số $0$ và số $a$ cần câu "đơn thức cũng là đa thức" ở T1.
- T4 Tính giá trị của đa thức — ĐỦ.

### k8-b3 Phép cộng và phép trừ đa thức
- T1 Cộng hai đa thức — ĐỦ.
- T2 Trừ hai đa thức — ĐỦ.
- T3 Tìm đa thức chưa biết — THIẾU NHẸ. Thẻ dòng 155 đưa ra $M=B-A$, $M=B+A$ mà không nối với cách tìm số hạng, số bị trừ chưa biết đã học ở lớp 6. Ngoài ra trường hợp $M-A=B$ không có Thử ngay, nhưng exfb dòng 172 và dòng 196 đều dùng nó. → Đề xuất: `\cherry{Như tìm $x$: $x+5=8$ thì $x=8-5$.}` chèn sau dòng 155; thêm Thử ngay sau dòng 160: `\begin{thu}{$M-x^2=2x^2+1$. Tìm $M$.}\dung{$3x^2+1$}{$M=B+A$.}\sai{$x^2+1$}{$M-A=B$ thì $M=B+A$ hay $B-A$?}\end{thu}`

### k8-b4 Phép nhân đa thức
- T1 Nhân đơn thức với đa thức — THIẾU NHẸ. Thẻ dòng 24 cho ngay quy tắc, không có cầu nối với tính chất phân phối của phép nhân đối với phép cộng. → Đề xuất: `\cherry{Như với số: $a(b+c)=ab+ac$.}` chèn sau dòng 23.
- T2 Nhân đa thức với đa thức — THIẾU NHẸ. Hình dòng 83 cho kết quả 4 tích nhưng không cho thấy vì sao lại có 4 tích (quy về T1). → Đề xuất: `\cherry{$(x+2)(x+3)=x(x+3)+2(x+3)$.}` chèn sau dòng 84.
- T3 Rút gọn biểu thức có phép nhân — ĐỦ.
- T4 Viết biểu thức diện tích, thể tích — ĐỦ.

### k8-b5 Phép chia đa thức cho đơn thức
- T1 Chia đơn thức cho đơn thức — THIẾU NHẸ. (a) Không có câu nối phép chia là phép ngược của phép nhân (thử lại bằng phép nhân). (b) Trường hợp $x^n:x^n=1$ chỉ có trong `lythuyet` dòng 15, trong khi ex dòng 74 ($z:z$) và extf dòng 70 (${2a}x^4:{a}x^4$) cần đến nó. → Đề xuất: chèn sau dòng 23 `\cherry{Thử lại: $2xy\cdot 3x^2y=6x^3y^2$. Đúng!}` và `\cherry{$x^2:x^2=1$, nên biến $x$ không còn.}`
- T2 Chia đa thức cho đơn thức — ĐỦ.
- T3 Rút gọn biểu thức có phép chia — ĐỦ.

### k8-b7 Lập phương của một tổng. Lập phương của một hiệu
- T1 Khai triển lập phương của một tổng — THIẾU NẶNG. (a) Dòng 20 bắt "Chạm hạng tử $3AB^2$!" trước khi có công thức (dòng 24), cùng lỗi đã gặp ở k8-b6. (b) Thiếu cầu nối vì sao có công thức: $(A+B)^3=(A+B)^2(A+B)$, dùng bình phương của một tổng ở bài 6 rồi nhân đa thức. Hiện tại học sinh chỉ thuộc công thức "1, 3, 3, 1". → Đề xuất: đưa `\congthuc` dòng 24 lên trước dòng 18; chèn trước thẻ `\cherry{$(A+B)^3=(A+B)^2(A+B)$. Nhân ra nhé!}`, có thể thêm hình `dang-thuc` với dòng `(A+B)^2(A+B) = (A^2+2AB+B^2)(A+B)`.
- T2 Khai triển lập phương của một hiệu — THIẾU NHẸ. (a) Không nói vì sao dấu xen kẽ. (b) Câu extf dòng 124 cần biết $(x-y)^3=-(y-x)^3$, điều này chỉ có trong lời giải. → Đề xuất: `\cherry{$(A-B)^3$: thay $B$ bởi $-B$ trong $(A+B)^3$.}` chèn sau dòng 87; `\cherry{$y-x=-(x-y)$ nên $(y-x)^3=-(x-y)^3$.}` chèn sau dòng 88.
- T3 Viết biểu thức thành lập phương — ĐỦ.

### k8-b8 Tổng và hiệu hai lập phương
- T1 Khai triển tổng hai lập phương — THIẾU NHẸ. (a) Công thức dòng 23 không có cầu nối "vì sao" (T2 có hình nhân ra rồi triệt tiêu, T1 không có). (b) Chưa có phản ví dụ cho chỗ học sinh hay nhầm nhất, $A^3+B^3\ne(A+B)^3$; điều này chỉ có trong saithuong dòng 55. → Đề xuất: chèn sau dòng 24 `\cherry{Nhân thử $(x+2)(x^2-2x+4)$: các hạng tử giữa triệt tiêu.}` và `\cherry{Chú ý: $A^3+B^3$ khác $(A+B)^3$!}`
- T2 Khai triển hiệu hai lập phương — ĐỦ.
- T3 Phân biệt bảy hằng đẳng thức — THIẾU NHẸ. Câu Thử ngay và [VS] (dòng 145, 158, 166) hỏi bằng tên hằng đẳng thức. Thẻ dòng 142 chỉ liệt kê công thức, không ghi tên; bảng ghép tên với công thức chỉ có ở `\tomtat` dòng 144, mà phần này không hiện trong chat. → Đề xuất: sửa thẻ dòng 142 thành dạng có tên, mỗi dòng một hằng đẳng thức: "Bình phương của một tổng: $(A+B)^2=\dots$; Bình phương của một hiệu: …; Hiệu hai bình phương: …; Lập phương của một tổng/hiệu: …; Tổng/hiệu hai lập phương: …".

### k8-b9 Phân tích đa thức thành nhân tử
- T1 Đặt nhân tử chung — THIẾU NẶNG. (a) Khái niệm cốt lõi của bài, "phân tích đa thức thành nhân tử", không có thẻ nào phát biểu, chỉ hiện trong lời khen dòng 21 ("Tổng thành tích rồi!"). Thế mà câu [VS] dòng 36 hỏi "để phân tích … thành nhân tử". (b) Ex dòng 61 và extf dòng 69 dùng phép đổi dấu $a-x=-(x-a)$ mà chat chưa dạy. (c) Thiếu nối với bài 4: đây là chiều ngược của nhân đơn thức với đa thức. → Đề xuất: chèn sau dòng 19 `\dinhnghia{Phân tích đa thức thành nhân tử}{Phân tích đa thức thành nhân tử là biến đổi đa thức đó thành một tích của những đa thức. \\ $3x^2+6x=3x(x+2)$.}` và `\cherry{Ngược với nhân đơn thức với đa thức đấy!}`; chèn sau dòng 23 `\cherry{Đổi dấu để có nhân tử chung: $a-x=-(x-a)$.}`
- T2 Dùng hằng đẳng thức — ĐỦ. Phần phân loại ở dòng 78 dùng các hằng đẳng thức đã học ở bài 6–8.
- T3 Nhóm hạng tử — ĐỦ.
- T4 Phối hợp nhiều cách — ĐỦ.
- T5 Tìm x nhờ phân tích nhân tử — ĐỦ.

### Mẫu lỗi chung
- Bắt chạm hoặc nhận diện trước khi học: hình `\chamhinh` đặt trước thẻ định nghĩa/công thức (b2-T1 "hạng tử", b7-T1 "$3AB^2$"; trước đó là b6). Nên quy ước: thẻ trước, chạm hình sau.
- Thuật ngữ được dùng trước khi dạy: "hệ số", "đơn thức thu gọn" dùng ở b1-T2 nhưng dạy ở b1-T3 hoặc chỉ nằm trong `lythuyet`. "Đơn thức cũng là đa thức" và "$x^n:x^n=1$" chỉ có trong `lythuyet` hoặc `tomtat`, chat không có.
- Khái niệm chính chỉ nằm trong lời khen của hình, không có thẻ (b9-T1 "phân tích thành nhân tử").
- Thiếu một dòng "vì sao": quy tắc nhân/cộng đơn thức đồng dạng, nhân đa thức, lập phương được đưa ra như công thức để thuộc, không nối với tính chất phân phối, $(A+B)^2(A+B)$ hay phép nhân ngược.
- Chỗ hay nhầm (dấu đổi $a-x=-(x-a)$; $A^3+B^3\ne(A+B)^3$; hệ số ẩn $\pm1$) chỉ có trong saithuong hoặc lời giải, trong chat không có phản ví dụ.



Số dòng là số dòng trong file `.tex` gốc (`ngan-hang/tram/lop8/k8-bNN.tex`).

### k8-b10 Tứ giác
- T1 Nhận ra tứ giác lồi — THIẾU NHẸ. Dòng 18 và 24 bắt chạm "đường chéo", "cạnh đối" nhưng tới dòng 28–30 mới định nghĩa → học sinh phải chạm trước khi biết thuật ngữ. "Tứ giác lồi" (dòng 29) chỉ có thẻ, không có hình phản ví dụ, trong khi câu extf (dòng 81) hỏi về tứ giác không lồi. → Đề xuất: chuyển `\dinhnghia{Tứ giác $ABCD$}` (dòng 28) và `\luuy` (dòng 30) lên trước dòng 17. Chèn sau dòng 29: `\hinhrieng{\hinhmau{hinh-hoc}{diem=A(0,3),B(4,3),C(1.5,1.8),D(0,0); doan=AB,BC,CD,DA}}` + `\cherry{Tứ giác này không lồi: $A$, $D$ khác phía với $BC$!}`
- T2 Dùng tổng các góc bằng 360° — THIẾU NHẸ. Lời giải thích "vì sao" (hai tam giác, 2·180°) chỉ nằm trong `\tomtat` (dòng 97) và trong lời khen (dòng 92), không có trong chat. → Đề xuất: `\cherry{Hai tam giác, mỗi tam giác $180^\circ$: tổng $360^\circ$!}` chèn sau dòng 95.
- T3 Tính góc theo tỉ lệ — ĐỦ.

### k8-b11 Hình thang cân
- T1 Nhận ra hình thang, hình thang cân — THIẾU NHẸ. Dòng 18 bắt chạm "cạnh bên", gợi ý nói tới "đáy", nhưng tới dòng 23 mới định nghĩa. Dòng 26 nêu Â + D̂ = 180° mà không nói vì sao. Câu extf (dòng 66, ý 2: "hai cạnh bên bằng nhau luôn là hình thang cân") cần phản ví dụ hình bình hành, mà phản ví dụ này tới T3 (dòng 141) mới dạy. → Đề xuất: chuyển `\dinhnghia{Hình thang}` (dòng 23) lên trước dòng 17. Chèn sau dòng 26: `\cherry{$AB\parallel CD$: $\widehat A$, $\widehat D$ là hai góc trong cùng phía!}`. Chép `\luuy` ở dòng 141 vào sau dòng 26, hoặc chuyển ý 2 của extf sang T3.
- T2 Dùng tính chất hình thang cân — ĐỦ.
- T3 Chứng minh hình thang cân — THIẾU NHẸ. Thẻ "Dấu hiệu nhận biết" (dòng 134) ngay sau thẻ "Tính chất" của T2, nhưng chat không nói hai thẻ đi theo hai chiều ngược nhau. Học sinh dễ dùng tính chất "hai cạnh bên bằng nhau" làm dấu hiệu, và dễ bỏ giả thiết "là hình thang" (extf dòng 180, ý 2). Dòng 142 khẳng định $DE\parallel BC$ mà không có lí do. → Đề xuất: chèn sau dòng 133: `\cherry{Tính chất: biết là hình, suy ra điều. Dấu hiệu: ngược lại!}`. Chèn sau dòng 141: `\cherry{Dấu hiệu chỉ dùng được khi đã là hình thang!}`
### k8-b12 Hình bình hành
- T1 Dùng tính chất cạnh và góc — THIẾU NHẸ. Dòng 18 bắt chạm "góc bằng Â", gợi ý dùng chữ "góc đối", nhưng định nghĩa hình bình hành và tính chất tới dòng 22–23 mới có. Dòng 24 nói hai góc kề bù nhau mà không có lí do. → Đề xuất: chuyển `\dinhnghia{Hình bình hành}` (dòng 22) lên trước dòng 17. Chèn sau dòng 24: `\cherry{$AD\parallel BC$: $\widehat A$, $\widehat B$ là hai góc trong cùng phía!}`
- T2 Dùng tính chất đường chéo — THIẾU NẶNG. Câu extf (dòng 122–126) yêu cầu kết luận "$AMCN$ là hình bình hành" và "$M$, $O$, $N$ thẳng hàng", tức là phải dùng dấu hiệu "một cặp cạnh đối song song và bằng nhau". Dấu hiệu này tới T3 (dòng 148) mới dạy. → Đề xuất: chuyển nguyên câu extf dòng 122–126 sang T4 "Chứng minh tứ giác là hình bình hành" (chèn trước dòng 252), rồi thay vào T2 một câu chỉ dùng tính chất đường chéo.
- T3 Chọn dấu hiệu nhận biết hình bình hành — THIẾU NHẸ. Bài phân loại (dòng 144–147) bắt học sinh chọn dữ kiện "chắc chắn ra hình bình hành" trước khi có thẻ dấu hiệu (dòng 148). Gợi ý "So với từng dấu hiệu" nhắc tới danh sách chưa được đưa ra, nên học sinh dễ đảo ngược tính chất thành dấu hiệu, đúng lỗi cần tránh. → Đề xuất: chuyển `\quytac` (dòng 148) và `\luuy` (dòng 149) lên trước dòng 144. Chèn sau dòng 143: `\cherry{Tính chất: biết là hình, suy ra điều. Dấu hiệu: ngược lại!}`
- T4 Chứng minh tứ giác là hình bình hành — ĐỦ.

### k8-b13 Hình chữ nhật
- T1 Dùng tính chất hình chữ nhật — THIẾU NHẸ. Dòng 18 bắt chạm "các đoạn bằng $OA$" (tức là đã phải biết hai đường chéo bằng nhau) trước định nghĩa và tính chất (dòng 23–24). Chat không có câu nối nào giải thích vì sao hai đường chéo vừa bằng nhau vừa cắt nhau tại trung điểm. → Đề xuất: chuyển dòng 23–24 lên trước dòng 17. Chèn sau dòng 23: `\cherry{Vừa là hình bình hành, vừa là hình thang cân!}`
- T2 Nhận biết hình chữ nhật — THIẾU NHẸ. Chat không nhấn rằng điều kiện đầu tiên là "hình bình hành", trong khi extf (dòng 121) và ex (dòng 107, 114) đều xoáy vào chỗ này (tứ giác có hai đường chéo bằng nhau thì chưa chắc). → Đề xuất: chèn sau dòng 84: `\cherry{Phải là hình bình hành trước, rồi mới xét đường chéo!}`
- T3 Dùng trung tuyến của tam giác vuông — ĐỦ.

### k8-b14 Hình thoi và hình vuông
- T1 Dùng tính chất hình thoi — THIẾU NHẸ. Dòng 18 bắt chạm "góc bằng $\widehat{BAC}$" (tính chất phân giác) trước định nghĩa và tính chất (dòng 22–23). Chat không có lí do vì sao đường chéo vuông góc và là phân giác, dù chỉ cần một dòng là đủ. → Đề xuất: chuyển dòng 22 lên trước dòng 17. Chèn sau dòng 23: `\cherry{Tam giác $ABD$ cân tại $A$: trung tuyến $AO$ cũng là phân giác!}`
- T2 Nhận biết hình thoi — ĐỦ.
- T3 Dùng tính chất hình vuông — ĐỦ.
- T4 Nhận biết hình vuông — ĐỦ (bài phân loại đứng trước thẻ nhưng suy ra được từ T3: hình vuông = hình chữ nhật + hình thoi; lời nhắc giải thích rõ).

### k8-b15 Định lí Thalès trong tam giác
- T1 Lập tỉ số đoạn thẳng — THIẾU NHẸ. Thẻ "Đoạn thẳng tỉ lệ" (dòng 23) chỉ có công thức, không có ví dụ số, mà câu exfb (dòng 68) và extf (dòng 77) hỏi đúng khái niệm này. → Đề xuất: chèn Thử ngay sau dòng 24: `\begin{thu}{$AB=2$, $CD=3$, $EF=4$, $GH=6$ (cm). $AB$, $CD$ có tỉ lệ với $EF$, $GH$ không?}` `\dung{Có}{$\dfrac{2}{3}=\dfrac{4}{6}$.}` `\sai{Không}{Rút gọn $\dfrac{4}{6}$ rồi so với $\dfrac{2}{3}$.}` `\end{thu}`
- T2 Dùng định lí Thalès thuận — THIẾU NẶNG. Khái niệm cốt lõi "đoạn thẳng tương ứng tỉ lệ" không được dạy rõ:
  - (a) Dòng 89 bắt chạm đoạn tương ứng trước khi có định lí.
  - (b) Quy tắc ghép cặp ($AM$–$AN$, $MB$–$NC$, $AB$–$AC$) chỉ có trong lời khen (dòng 89); thẻ `\luuy` (dòng 94) chỉ nói chung chung "cùng vị trí".
  - (c) Không có ví dụ số hay hình trực quan cho thấy vì sao có tỉ lệ, trước khi đưa phát biểu trừu tượng.
  - (d) Thử ngay (dòng 95) và câu [VS] (dòng 103) đều thuần kí hiệu.

  Học sinh có thể khớp mẫu đúng mà không hiểu mình đang ghép cặp nào.

  → Đề xuất:
  - (1) Chèn trước dòng 88 một hình có $AB$ chia 3 phần bằng nhau, kẻ các đường song song với $BC$ cắt $AC$, kèm `\cherry{Kẻ song song: $AB$ ba phần đều thì $AC$ cũng vậy!}`.
  - (2) Chèn sau dòng 94: `\luuy{Cặp đoạn tương ứng: $AM$ với $AN$, $MB$ với $NC$, $AB$ với $AC$.}`.
  - (3) Thêm Thử ngay số sau dòng 99: `\begin{thu}{$MN\parallel BC$, $AM=2$, $MB=4$, $AN=3$. $\dfrac{AN}{NC}=?$}` `\dung{$\dfrac12$}{Bằng $\dfrac{AM}{MB}=\dfrac24$.}` `\sai{$\dfrac32$}{$AN$ ứng với $AM$ hay $MB$?}` `\end{thu}`.
- T3 Tính độ dài bằng định lí Thalès — ĐỦ.
- T4 Dùng định lí Thalès đảo — ĐỦ (hình có cả $MN$ song song lẫn $MP$ không song song làm phản ví dụ; thẻ lưu ý dạy cách so sánh hai tỉ số).
- T5 Đo khoảng cách không tới được — ĐỦ.

### k8-b16 Đường trung bình của tam giác
- T1 Nhận ra đường trung bình — THIẾU NHẸ. Dòng 18 yêu cầu "Chạm cả ba đường trung bình!" trước khi có định nghĩa (dòng 22). → Đề xuất: chuyển `\dinhnghia` (dòng 22) lên trước dòng 17.
- T2 Dùng tính chất đường trung bình — THIẾU NHẸ. Chat không nối với bài Thalès đảo vừa học (dòng 74–80), nên tính chất song song hiện ra như một điều phải thừa nhận. → Đề xuất: `\cherry{$\dfrac{AM}{AB}=\dfrac{AN}{AC}=\dfrac12$: Thalès đảo cho $MN\parallel BC$!}` chèn sau dòng 79.
- T3 Tính độ dài nhờ đường trung bình — ĐỦ.

### k8-b17 Tính chất đường phân giác của tam giác
- T1 Lập tỉ số từ đường phân giác — THIẾU NHẸ. Dòng 18 bắt điền $\frac{DB}{DC}=\frac{AB}{?}$ trước khi có tính chất (dòng 22). Chat thiếu phản ví dụ cho lỗi hay gặp "phân giác chia đôi cạnh đối diện", trong khi các câu ex dòng 112 và extf dòng 146 bẫy đúng chỗ này. → Đề xuất: chuyển `\tinhchat` (dòng 22) lên trước dòng 17. Chèn sau dòng 23: `\cherry{Phân giác không chia đôi $BC$, trừ khi $AB=AC$!}`
- T2 Tính độ dài đoạn thẳng — ĐỦ.
- T3 Tính tỉ số diện tích, chu vi — ĐỦ.

### k8-b18 Thu thập và phân loại dữ liệu
- T1 Phân loại dữ liệu — ĐỦ.
- T2 Chọn cách thu thập dữ liệu — ĐỦ.
- T3 Đánh giá tính hợp lí của dữ liệu — ĐỦ.

### k8-b19 Biểu diễn dữ liệu bằng bảng, biểu đồ
- T1 Chọn biểu đồ phù hợp — ĐỦ.
- T2 Chuyển bảng thành biểu đồ — ĐỦ.
- T3 Chuyển biểu đồ thành bảng — ĐỦ.

### k8-b20 Phân tích số liệu thống kê dựa vào biểu đồ
- T1 Đọc và so sánh số liệu trên biểu đồ — ĐỦ.
- T2 Nhận ra xu hướng — ĐỦ.
- T3 Phát hiện biểu đồ gây hiểu lầm — THIẾU NHẸ. Hai hình minh họa (dòng 156, 158) là biểu đồ đoạn thẳng, nhưng Thử ngay (dòng 160) và câu [VS] (dòng 171) hỏi chiều cao cột trên hình khi trục đứng không bắt đầu từ 0. Phép tính "số liệu trừ giá trị gốc" chỉ xuất hiện trong phản hồi của Thử ngay. → Đề xuất: đổi hình ở dòng 158 sang `loai=cot` (giữ `tu=100`). Chèn sau dòng 157: `\cherry{Trên hình, cột chỉ cao bằng số liệu trừ giá trị gốc!}`

### Mẫu lỗi chung
- Bắt chạm trước khi dạy: rất nhiều trạm mở đầu bằng `\lamhinh` yêu cầu chạm theo một thuật ngữ hoặc tính chất (đường chéo, cạnh bên, góc đối, đường trung bình, phân giác, đoạn tương ứng) rồi mới đưa thẻ định nghĩa. Cách sửa rẻ nhất: đưa thẻ `\dinhnghia` lên trước hình, để hình làm phần luyện ngay.
- Tứ giác: các thẻ "Tính chất" và "Dấu hiệu" đứng cạnh nhau nhưng không có câu nào nói hai thẻ đi theo hai chiều ngược nhau. Cũng không nhắc rằng dấu hiệu chỉ dùng được khi đã đúng loại hình nền (hình thang, hình bình hành). Câu hỏi lại hay bẫy đúng chỗ này. Nên có một câu `\cherry` chuẩn dùng chung ở đầu mỗi trạm "Nhận biết".
- Lí do "vì sao" chỉ cần một dòng thường bị bỏ hoặc chỉ nằm trong `\tomtat` hay lời khen: tổng 360°, góc trong cùng phía bù nhau, hình chữ nhật là hình bình hành và hình thang cân, tam giác cân trong hình thoi, Thalès đảo suy ra đường trung bình.
- Câu hỏi đặt sai trạm: có câu extf dùng kiến thức của trạm sau (b12-T2 dùng dấu hiệu hình bình hành; b11-T1 dùng phản ví dụ của T3).
- Phần Thalès thiếu ví dụ số trước phát biểu trừu tượng: khái niệm "tương ứng" chỉ được truyền qua lời khen. Phần Thống kê (b18–b20) thì ổn: thẻ đến trước, hình có số cụ thể.



### k9-b1 Khái niệm phương trình và hệ hai phương trình bậc nhất hai ẩn
- T1 Nhận ra phương trình bậc nhất hai ẩn — THIẾU NHẸ. Câu dòng 46–47 lấy `0x+3y=-5` làm đáp án đúng, trong khi chat chỉ có điều kiện "a≠0 hoặc b≠0" mà không có ví dụ nào với a=0 → học sinh hay nghĩ "có 0x thì không phải bậc nhất". Mở đầu cũng chưa nối với phương trình một ẩn lớp 8. → Đề xuất: `\cherry{Lớp 8 có $ax+b=0$, một ẩn. Nay thêm ẩn $y$!}` chèn sau dòng 22; Thử `\begin{thu}{$0x+3y=5$ có phải phương trình bậc nhất hai ẩn?}\dung{Có}{$b=3\ne 0$ là đủ.}\sai{Không}{Chỉ cần $a$, $b$ không cùng bằng $0$!}\end{thu}` chèn sau dòng 23.
- T2 Kiểm tra cặp số là nghiệm — THIẾU NHẸ. Ý "Phương trình chỉ có một nghiệm" ở câu đúng/sai (dòng 148) cần biết "vô số nghiệm", nhưng điều này chỉ có trong khối lythuyet, chat chưa nói. → Đề xuất: `\cherry{Phương trình bậc nhất hai ẩn có vô số nghiệm!}` kèm Thử `\begin{thu}{$x-y=1$ có mấy nghiệm?}\dung{Vô số}{$(1;0)$, $(2;1)$, $(3;2)$, …}\sai{Một}{Thử thêm $(3;2)$ xem!}\end{thu}`, chèn sau dòng 94.
- T3 Biểu diễn nghiệm trên mặt phẳng tọa độ — THIẾU NHẸ. (a) Hình ở dòng 157–158 bắt chạm điểm trên đường trước khi thẻ (dòng 161) nói tập nghiệm là đường thẳng; ý "mỗi điểm trên đường là một nghiệm" chỉ nằm trong lời khen. (b) Câu dòng 207 hỏi đường thẳng dạng $y=\frac{a}{b}x-a$, nhưng chat chỉ dạy hai trường hợp a=0 và b=0, chưa dạy trường hợp b≠0. → Đề xuất: chuyển thẻ dòng 161 lên trước dòng 157, hoặc chèn `\cherry{Mỗi nghiệm là một điểm. Các điểm ấy nằm trên một đường thẳng!}` trước dòng 157; chèn `\cherry{$b\ne 0$: đưa về $y=-\dfrac{a}{b}x+\dfrac{c}{b}$, như lớp 8.}` sau dòng 165.
- T4 Nhận ra hệ và nghiệm của hệ — ĐỦ.

### k9-b2 Giải hệ hai phương trình bậc nhất hai ẩn
- T1 Giải hệ bằng phương pháp thế — THIẾU NHẸ. Hai câu Thử dừng ở y=1; học sinh chưa lần nào đi hết đến cặp nghiệm (x;y), nhưng câu dòng 66 hỏi cả nghiệm của hệ. Lưu ý dòng 33 nêu "0x=0 thì vô số nghiệm" mà không có một dòng "vì sao". → Đề xuất: Thử `\begin{thu}{Có $y=1$ và $x=2y+1$. Nghiệm của hệ?}\dung{$(3;1)$}{$x=2\cdot 1+1=3$.}\sai{$(1;3)$}{$x$ viết trước!}\end{thu}` chèn sau dòng 32; `\cherry{$0x=0$ đúng với mọi $x$; $0x=2$ không có $x$ nào.}` chèn sau dòng 33.
- T2 Giải hệ bằng phương pháp cộng đại số — ĐỦ.
- T3 Chọn phương pháp nhanh hơn — ĐỦ.
- T4 Tìm nghiệm bằng máy tính cầm tay — ĐỦ.

### k9-b4 Phương trình quy về phương trình bậc nhất một ẩn
- T1 Giải phương trình tích — ĐỦ.
- T2 Đưa về phương trình tích — THIẾU NHẸ. Chat chỉ minh họa cách đặt nhân tử chung x. Câu dòng 101 ($x^2-a^2=0$) và câu đúng/sai dòng 126 ($(2x-3)^2-(x+1)^2$) cần hằng đẳng thức hiệu hai bình phương; câu dòng 110 cần đặt nhân tử chung là một biểu thức $(x-a)$. Cả ba đều chưa được nhắc. → Đề xuất: `\cherry{Nhớ: $A^2-B^2=(A-B)(A+B)$ cũng ra tích!}` chèn sau dòng 85.
- T3 Tìm điều kiện xác định — THIẾU NHẸ. Không có câu dẫn sang "phương trình chứa ẩn ở mẫu", cũng không có lí do phải loại giá trị làm mẫu bằng 0. Hình dòng 137 khen "x=−2 bị loại" trước khi học sinh biết vì sao. → Đề xuất: `\cherry{Ẩn nằm ở mẫu. Mẫu bằng $0$ thì phân thức không xác định!}` chèn trước dòng 136.
- T4 Giải phương trình chứa ẩn ở mẫu — THIẾU NẶNG. Bước mới và quan trọng nhất là "quy đồng, khử mẫu", nhưng hình dòng 198 bắt đầu luôn từ `x+2=2(x-1)`, tức đã khử mẫu xong; chat không có chỗ nào làm bước này. Trong khi đó câu dòng 230 (có số hạng +1 phải quy đồng), câu dòng 238 (mẫu chung 3(x+2)) và câu đúng/sai dòng 247 ("Khử mẫu được…") đều kiểm tra chính bước này. → Đề xuất: chèn `\cherry{Quy đồng: $2=\dfrac{2(x-1)}{x-1}$. Khử mẫu: $x+2=2(x-1)$.}` sau dòng 197, hoặc thêm `dong1=\frac{x+2}{x-1} = \frac{2(x-1)}{x-1}` với mui "quy đồng, khử mẫu" vào đầu hình; Thử `\begin{thu}{$\dfrac{3}{x+1}=\dfrac{1}{x-1}$. Khử mẫu được?}\dung{$3(x-1)=x+1$}{Mẫu chung $(x+1)(x-1)$.}\sai{$3(x+1)=x-1$}{Tử $3$ nhân với mẫu nào?}\end{thu}` chèn sau dòng 201.

### k9-b5 Bất đẳng thức và tính chất
- T1 Đọc và viết bất đẳng thức — ĐỦ.
- T2 Dùng tính chất bắc cầu — THIẾU NHẸ. Câu dòng 93 trộn hai dấu ≥ và > ("x≥a, a>a−k ⇒ x>a−k"); thẻ chỉ ghi "tương tự với >, ≤, ≥" và chưa có ví dụ trộn dấu. → Đề xuất: Thử `\begin{thu}{$x\ge 5$ và $5>2$. So sánh $x$ với $2$?}\dung{$x>2$}{Có một dấu $>$ thì được $>$.}\sai{$x\ge 2$}{$x$ có bằng $2$ được không?}\end{thu}` chèn sau dòng 80.
- T3 Cộng cùng một số vào hai vế — ĐỦ.
- T4 Nhân hai vế với cùng một số — THIẾU NHẸ. (a) Thẻ dòng 181 chỉ phát biểu cho dấu <, nhưng câu [VS] dòng 191 dùng m≥n ⇒ −km≤−kn. (b) Câu dòng 223 và câu đúng/sai dòng 205 cần chia hai vế (nhân với 1/k, với −1/4), chat chưa nói. (c) Cầu nối "vì sao đổi chiều" chỉ ngầm trong lời khen của hình. → Đề xuất: `\cherry{Nhân hai vế $2<3$ với $-1$: được $-2>-3$, đổi chiều!}` chèn sau dòng 180; thêm "Tương tự với $\le$, $\ge$." vào cuối thẻ dòng 181; `\luuy{Chia hai vế cho $c\ne 0$ là nhân với $\dfrac{1}{c}$: cùng quy tắc.}` chèn sau dòng 181.

### k9-b6 Bất phương trình bậc nhất một ẩn
- T1 Nhận ra bất phương trình bậc nhất một ẩn — THIẾU NẶNG. Khái niệm "nghiệm của bất phương trình" (có trong yêu cầu cần đạt) không có thẻ nào. Hình dòng 20 bắt chạm "mọi số là nghiệm" trước khi học, cách hiểu chỉ có trong gợi ý và lời khen. Câu [VS] dòng 33 và Thử dòng 23 đều dùng khái niệm này. Thêm nữa, câu dòng 56 cần chuyển vế trong bất phương trình, mà phải sang T2 mới dạy. → Đề xuất: chèn sau dòng 18 `\dinhnghia{Nghiệm của bất phương trình}{Số $x_0$ là một nghiệm nếu thay $x=x_0$ vào thì được khẳng định đúng. \\ $x=1$ là nghiệm của $2x-6<0$ vì $2\cdot 1-6=-4<0$.}`; chuyển câu dòng 56 sang T2.
- T2 Giải bất phương trình bằng chuyển vế — THIẾU NHẸ. Thiếu cầu nối với bài 5: chuyển vế thực chất là cộng cùng một số vào hai vế. Cách viết "nghiệm là x<2" (nghĩa là mọi số nhỏ hơn 2) chưa được giải thích, trong khi câu dòng 117 đếm nghiệm tự nhiên. → Đề xuất: `\cherry{Chuyển vế là cộng cùng một số vào hai vế.}` chèn sau dòng 74; `\cherry{Nghiệm $x<2$: mọi số nhỏ hơn $2$ đều là nghiệm.}` chèn sau dòng 76.
- T3 Chia hai vế cho số âm — THIẾU NHẸ. Thẻ chỉ ra lệnh "phải đổi chiều", không nối với tính chất của bài 5 và không có phép thử lại cho thấy đổi chiều là đúng. → Đề xuất: `\cherry{Như bài 5: nhân hai vế với số âm thì đổi chiều.}` chèn sau dòng 137; `\cherry{Thử $x=-3$: $-2\cdot(-3)=6>4$. Đúng!}` chèn sau dòng 138.
- T4 Giải bài toán thực tiễn bằng bất phương trình — ĐỦ.

### k9-b7 Căn bậc hai và căn thức bậc hai
- T1 Tìm căn bậc hai của một số — ĐỦ.
- T2 Tính căn bậc hai bằng máy tính — THIẾU NHẸ. Câu dòng 134 bẫy lỗi "làm tròn sớm", nhưng quy tắc "tính xong mới làm tròn" chỉ có trong \saithuong. → Đề xuất: `\luuy{Còn tính tiếp thì để nguyên, làm tròn ở bước cuối.}` chèn sau dòng 85.
- T3 Tìm điều kiện xác định của căn thức — THIẾU NHẸ. Không có dòng "vì sao" A≥0 nối với T1 (số âm không có căn bậc hai). Câu dòng 196 ($\frac{1}{\sqrt{x-a}}$) cần thêm điều kiện mẫu khác 0, chat chưa nói. → Đề xuất: `\cherry{Số âm không có căn bậc hai, nên cần $A\ge 0$.}` chèn sau dòng 145; `\cherry{Căn nằm ở mẫu thì cần $A>0$, vì mẫu khác $0$.}` chèn sau dòng 160.
- T4 Dùng hằng đẳng thức √(A²) = |A| — THIẾU NHẸ. Câu dòng 253 ($\sqrt{(a-\sqrt b)^2}$) và ý $\sqrt{(3-\sqrt7)^2}$ ở câu đúng/sai dòng 271 cần so sánh một số với một căn, mà chat chưa dạy so sánh hai căn bậc hai. → Đề xuất: `\tinhchat{So sánh căn bậc hai}{Với $a$, $b$ không âm: nếu $a<b$ thì $\sqrt{a}<\sqrt{b}$. \\ $3=\sqrt{9}>\sqrt{7}$ nên $3-\sqrt{7}>0$.}` chèn sau dòng 227.

### k9-b8 Khai căn bậc hai với phép nhân và phép chia
- T1 Khai căn của một tích — THIẾU NHẸ. Phản ví dụ "không tách căn của một tổng" chỉ có trong \tomtat (dòng 19), không hiện trong chat, nhưng câu đúng/sai dòng 65 lại hỏi đúng ý này. → Đề xuất: `\luuy{Không tách căn của một tổng: $\sqrt{16+9}=5$, còn $\sqrt{16}+\sqrt{9}=7$.}` chèn sau dòng 18.
- T2 Nhân các căn bậc hai — ĐỦ.
- T3 Khai căn của một thương — ĐỦ.
- T4 Chia các căn bậc hai — ĐỦ.

### k9-b9 Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai
- T1 Đưa thừa số ra ngoài dấu căn — THIẾU NHẸ. Câu dòng 51 yêu cầu "số dưới căn nhỏ nhất", nhưng ý "chọn số chính phương lớn nhất" chỉ có trong \tomtat. Câu đúng/sai dòng 65 có ý "√8+√2=√10" (không cộng các số dưới căn), mà phải đến T4 mới học. → Đề xuất: `\cherry{Chọn số chính phương lớn nhất: $\sqrt{72}=\sqrt{36\cdot 2}=6\sqrt{2}$.}` chèn sau dòng 25.
- T2 Đưa thừa số vào trong dấu căn — THIẾU NẶNG. Ứng dụng chính của trạm là so sánh hai số có căn. Ứng dụng này chỉ nằm trong \tomtat; chat chưa từng dạy "số dưới căn lớn hơn thì căn lớn hơn", cũng chưa dạy trường hợp có dấu trừ (đổi chiều). Vậy mà câu dòng 120 ("Số nào lớn nhất?") và câu đúng/sai dòng 127 (gồm cả $-2\sqrt5$ so với $-3\sqrt2$) đều dựa hoàn toàn vào đó. → Đề xuất: chèn sau dòng 86 `\cherry{Đưa vào trong căn rồi so sánh: số dưới căn lớn hơn thì lớn hơn.}` + Thử `\begin{thu}{So sánh $2\sqrt{3}$ và $3\sqrt{2}$?}\dung{$2\sqrt{3}<3\sqrt{2}$}{$\sqrt{12}<\sqrt{18}$.}\sai{$2\sqrt{3}>3\sqrt{2}$}{Đưa thừa số vào trong căn rồi so sánh!}\end{thu}` + `\cherry{Có dấu trừ thì ngược lại: $-\sqrt{20}<-\sqrt{18}$.}` (nếu đã thêm thẻ so sánh căn ở k9-b7 T4 thì chỉ cần nhắc lại).
- T3 Trục căn thức ở mẫu — THIẾU NHẸ. (a) Thứ tự bị ngược: công thức dùng biểu thức liên hợp (dòng 137) đứng trước hình "vì sao tích hết căn" (dòng 138) và trước thẻ định nghĩa liên hợp (dòng 139). (b) Chat không có ví dụ hay Thử nào trục căn với mẫu dạng $\sqrt a\pm b$, trong khi câu dòng 174, dòng 183 và câu đúng/sai dòng 191 đều cần. (c) Chưa nói mục đích "làm mẫu hết căn". → Đề xuất: đưa dòng 138–139 lên trước dòng 137; `\cherry{Trục căn: làm mẫu hết căn, vì $\sqrt{3}\cdot\sqrt{3}=3$.}` chèn sau dòng 136; Thử `\begin{thu}{$\dfrac{2}{\sqrt{3}-1}=\;?$}\dung{$\sqrt{3}+1$}{Nhân tử và mẫu với $\sqrt{3}+1$; mẫu bằng $3-1=2$.}\sai{$\sqrt{3}-1$}{Nhân với biểu thức liên hợp nào?}\end{thu}` chèn sau dòng 150.
- T4 Rút gọn biểu thức chứa căn — ĐỦ.

### k9-b10 Căn bậc ba và căn thức bậc ba
- T1 Tìm căn bậc ba của một số — ĐỦ.
- T2 Tính căn bậc ba bằng máy tính — THIẾU NHẸ. Câu dòng 130 hỏi "căn bậc ba nằm giữa hai số nguyên liên tiếp nào, không dùng máy tính", cần ý "số lớn hơn thì căn bậc ba lớn hơn", mà chat chưa có. → Đề xuất: `\cherry{$8<10<27$ nên $2<\sqrt[3]{10}<3$.}` chèn sau dòng 88.
- T3 Tính với căn thức bậc ba — ĐỦ.

### Mẫu lỗi chung
- Nội dung câu hỏi cần lại chỉ nằm trong \tomtat hoặc lythuyet (không hiện trong chat): phản ví dụ √(a+b), so sánh căn, chọn số chính phương lớn nhất, "vô số nghiệm", làm tròn ở bước cuối. Nên rà từng câu hỏi đối chiếu với tomtat.
- Bước "làm" mới của trạm bị bỏ qua trong hình mẫu hoặc Thử: khử mẫu (b4 T4), trục căn với biểu thức liên hợp (b9 T3), đi đến cặp nghiệm (b2 T1). Học sinh thấy kết quả nhưng chưa thấy thao tác mà câu hỏi kiểm tra.
- Khái niệm "nghiệm" hoặc "tập nghiệm" bị đưa vào bằng hình bắt chạm trước khi có thẻ (b6 T1, b1 T3); nội dung chỉ nằm trong gợi ý và lời khen.
- Thiếu câu nối một dòng với bài trước: chuyển vế là cộng hai vế; chia số âm là tính chất bài 5; ĐKXĐ căn vì số âm không có căn bậc hai; ĐKXĐ phương trình vì phân thức có mẫu 0 không xác định.
- Thẻ chỉ phát biểu một trường hợp (dấu <, phép nhân), nhưng câu [VS] hoặc câu sau dùng trường hợp khác (≤, ≥, phép chia, bắc cầu trộn dấu).



Số dòng theo file gốc trong `ngan-hang/tram/lop9/`.

### k9-b11 Tỉ số lượng giác của góc nhọn
- T1 Gọi tên cạnh đối, cạnh kề, cạnh huyền — THIẾU NHẸ. Dòng 19 bắt chạm "cạnh đối của góc $B$" trước thẻ định nghĩa (dòng 22). Học sinh chỉ có gợi ý khi chạm sai, còn chưa biết "đối/kề so với góc nào" là gì. Hình thứ hai (góc $C$, dòng 23–26) đã có phản ví dụ tốt: $AC$ đối với góc $B$ nhưng kề với góc $C$. → Đề xuất: đưa thẻ `\dinhnghia` dòng 22 lên trước dòng 18; hoặc chèn sau dòng 17: `\cherry{Cạnh đối: cạnh góc vuông nằm đối diện góc đang xét.}`
- T2 Lập các tỉ số lượng giác — THIẾU NHẸ. Không có chỗ nào cho thấy tỉ số không phụ thuộc độ lớn tam giác (thầy hỏi riêng ý này). Học sinh dễ hiểu $\sin B$ là "con số của tam giác này" chứ không phải "của góc $B$". Trạm cũng vào thẳng thẻ (dòng 97), không có câu dẫn. → Đề xuất: chèn sau dòng 96 `\cherry{Cùng góc $B$, tam giác to hay nhỏ, tỉ số không đổi!}`; chèn sau dòng 105 một câu Thử ngay: `\begin{thu}{Hai tam giác vuông $3$–$4$–$5$ và $6$–$8$–$10$ có chung góc $B$. $\sin B$ hai tam giác?} \dung{Bằng nhau}{$\dfrac35=\dfrac{6}{10}$: hai tam giác đồng dạng.} \sai{Khác nhau}{Rút gọn $\dfrac{6}{10}$ xem!} \end{thu}`
- T3 Dùng giá trị của 30°, 45°, 60° — THIẾU NHẸ. Dòng 176 nêu "cạnh đối bằng nửa cạnh huyền" mà không nói vì sao. Bảng giá trị (dòng 181) cũng không dẫn được góc 45°, 60° từ đâu. Lý do 45° chỉ có ở lời khen của Thử ngay (dòng 183). → Đề xuất: chèn sau dòng 176 `\cherry{Ghép hai tam giác như thế sẽ được tam giác đều!}`; chèn sau dòng 180 `\cherry{Góc $45^\circ$: tam giác vuông cân, hai cạnh góc vuông bằng nhau.}`
- T4 Dùng tỉ số của hai góc phụ nhau — ĐỦ. Hình (dòng 233–236) cho thấy rõ một cạnh vừa đối góc $B$, vừa kề góc $C$, rồi mới đến định lí.
- T5 Tính tỉ số lượng giác bằng máy tính — THIẾU NHẸ. Ý 3 của câu extf (dòng 353) dùng $\tan g^\circ=\dfrac{\sin g^\circ}{\cos g^\circ}$, hệ thức này chưa dạy trong chat. Học sinh vẫn kiểm được bằng cách bấm máy tính $\tan$, nhưng sẽ lúng túng trước đẳng thức lạ. → Đề xuất: chèn sau dòng 294 `\cherry{Mẹo: $\tan\alpha=\dfrac{\sin\alpha}{\cos\alpha}$ (đối/huyền chia kề/huyền).}`; hoặc sửa ý đó thành "$\tan g^\circ\approx\ldots$ (bấm máy)".

### k9-b12 Một số hệ thức giữa cạnh, góc trong tam giác vuông và ứng dụng
- T1 Tính cạnh góc vuông theo cạnh huyền — ĐỦ. Lời khen ở dòng 20 dẫn hệ thức từ định nghĩa sin; hình đi trước định lí hợp lý.
- T2 Tính cạnh góc vuông theo cạnh kia — ĐỦ. Lời khen ở dòng 78 nối với định nghĩa tang. Câu exfb dòng 119 cần $\cot C=\dfrac{1}{\tan C}$, đã dạy ở b11-T5.
- T3 Giải tam giác vuông — ĐỦ. Có thẻ quy tắc và ví dụ có lời giải (dòng 149–150). Hai góc nhọn phụ nhau là kiến thức lớp 7.
- T4 Đo chiều cao, khoảng cách — THIẾU NHẸ. Dòng 214 bắt chạm "góc nâng" trước thẻ định nghĩa (dòng 217). Câu exfb hải đăng (dòng 252) cần biết "góc hạ bằng góc ở thuyền", nhưng ý này chỉ nằm trong `\nhac` (dòng 220), tức là chỉ học sinh nào chạm sai mới thấy. → Đề xuất: đưa `\dinhnghia` dòng 217 lên ngay sau dòng 212; chèn sau dòng 221 `\cherry{Góc hạ bằng góc ở thuyền (hai góc so le trong)!}`

### k9-b13 Mở đầu về đường tròn
- T1 Nhận ra đường tròn, tâm, bán kính — THIẾU NHẸ. Thử ngay (dòng 25) và câu exfb dòng 37 dùng "đường kính", nhưng chat chưa nhắc lại khái niệm này. Câu ex dòng 52 bắt phân biệt đường tròn với hình tròn mà chat không có phản ví dụ nào. → Đề xuất: chèn sau dòng 22 `\cherry{Đường kính gồm hai bán kính: dài $2R$.}`; chèn sau dòng 18 `\cherry{Đường tròn chỉ là đường viền, không gồm phần bên trong!}`
- T2 Xét vị trí điểm và đường tròn — ĐỦ. Hình vẽ sẵn $OA$, $OM$, $ON$ để so sánh với $R$; lời khen và `\nhac` đều nói bằng so sánh $OM$ với $R$.
- T3 Chỉ ra tâm, trục đối xứng — THIẾU NHẸ. Chat chưa dạy "hai điểm đối xứng qua $O$" và "đối xứng qua đường thẳng $d$" (lớp 6 chỉ học hình có trục, có tâm đối xứng). Câu ex dòng 166 cần $d$ là đường trung trực của $AB$, từ đó $OB=OA$. Cũng thiếu câu giải thích vì sao đường thẳng qua tâm là trục đối xứng. → Đề xuất: chèn sau dòng 131 `\luuy{Điểm đối xứng}{$A$ và $A'$ đối xứng qua $O$ nếu $O$ là trung điểm của $AA'$. \\ $A$ và $B$ đối xứng qua đường thẳng $d$ nếu $d$ là đường trung trực của $AB$.}`; chèn sau dòng 136 `\cherry{$O$ nằm trên $d$ nên $OB=OA=R$: $B$ vẫn trên đường tròn!}`

### k9-b14 Cung và dây của một đường tròn
- T1 Nhận ra cung, dây, đường kính — ĐỦ. Thẻ đi trước, có phản ví dụ (dây $CD$ không qua tâm, bán kính $OC$).
- T2 So sánh đường kính và dây — THIẾU NHẸ. Câu ex dòng 103 hỏi "Vì sao $AB<2R$?" nhưng chat không có cầu nối bất đẳng thức tam giác; định lí (dòng 80) chỉ phát biểu. → Đề xuất: chèn sau dòng 80 `\cherry{Vì sao? Tam giác $OAB$: $AB<OA+OB=2R$.}`
- T3 Nhận ra góc ở tâm — THIẾU NHẸ. Dòng 128 bắt chạm "góc ở tâm" trước thẻ định nghĩa (dòng 131). Thẻ đưa thêm "cung nhỏ, cung lớn, chắn" nhưng hình không minh họa các ý này, trong khi câu ex dòng 144 hỏi ngay. → Đề xuất: đưa `\dinhnghia` dòng 131 lên trước dòng 127; chèn sau dòng 130 `\cherry{Cung nằm bên trong góc ở tâm là cung bị chắn.}`
- T4 Tính số đo cung — ĐỦ. Phần chạm cung lớn ôn lại T3, cherry dòng 184 dẫn vào định nghĩa, có hai câu Thử ngay (cung nhỏ, cung lớn).

### k9-b15 Độ dài của cung tròn. Diện tích hình quạt tròn và hình vành khuyên
- T1 Tính độ dài cung tròn — THIẾU NHẸ. Dòng 20 mới gợi ý "$\dfrac{60}{360}$ đường tròn" nhưng không nối sang công thức. Học sinh không thấy $\dfrac{\pi Rn}{180}$ đến từ đâu, nên dễ nhầm giữa 180 và 360 (chính lỗi mà các câu hỏi bẫy). → Đề xuất: chèn sau dòng 21 `\cherry{Nên $l=2\pi R\cdot\dfrac{n}{360}=\dfrac{\pi Rn}{180}$.}`
- T2 Tính diện tích hình quạt tròn — THIẾU NHẸ. Công thức (dòng 81) không có cầu nối "hình quạt chiếm bao nhiêu phần hình tròn", nên lại dễ lẫn 180 với 360. → Đề xuất: chèn sau dòng 80 `\cherry{Quạt $n^\circ$ chiếm $\dfrac{n}{360}$ hình tròn: $\pi R^2\cdot\dfrac{n}{360}$.}`
- T3 Tính diện tích hình vành khuyên — ĐỦ. Thẻ giải thích "tròn lớn trừ tròn nhỏ", hình phân biệt rõ $r$ và $R$.
- T4 Giải bài toán thực tiễn — ĐỦ. Thẻ lưu ý về bánh xe dẫn đúng câu [VS]; các câu còn lại dùng công thức đã học ở T1–T3.

### k9-b16 Vị trí tương đối của đường thẳng và đường tròn
- T1 Xét vị trí đường thẳng và đường tròn — THIẾU NẶNG. Mục tiêu của trạm là so sánh $d$ với $R$, nhưng hình (dòng 21) không vẽ $d$. Chat cũng không nhắc "khoảng cách từ $O$ đến đường thẳng là độ dài đoạn vuông góc". Mối liên hệ giữa số điểm chung và $d$ so với $R$ chỉ có trong thẻ (dòng 25), học sinh phải học thuộc chứ không thấy được từ hình. → Đề xuất: chèn sau dòng 24 `\cherry{Kẻ $OH\perp a$: $d=OH$ là khoảng cách từ $O$ đến $a$.}` và thêm hình `\hinhrieng{\hinhmau{hinh-hoc}{diem=O(0,0),P(-3.5,1),Q(3.5,1),E(-3.5,-2),F(3.5,-2),G(3,-3),K(3,3),H(0,1),T(0,-2),I(3,0); an=P,Q,E,F,G,K; tron=O,2; duong=PQ:a,EF:b,GK:c; doan=OH,OT,OI; thao=chon; dung=duong:EF; chon=duong}}` + `\lamhinh{Đường nào cách $O$ đúng bằng $R$?}{Chuẩn! $OT=R$: $b$ tiếp xúc.}{Đoạn vuông góc dài bằng bán kính.}` + `\nhac{duong:PQ}{$OH<R$: $a$ cắt $(O)$!}` + `\nhac{duong:GK}{$OI>R$: $c$ không giao $(O)$!}`
- T2 Nhận biết tiếp tuyến — THIẾU NHẸ. Thiếu lý do vì sao vuông góc với bán kính thì là tiếp tuyến; lý do này chỉ nằm trong `\sai` của Thử ngay (dòng 86). → Đề xuất: chèn sau dòng 81 `\cherry{$d\perp OA$ nên khoảng cách từ $O$ đến $d$ bằng $R$.}`
- T3 Dùng tính chất hai tiếp tuyến cắt nhau — THIẾU NHẸ. Dòng 146 bắt chạm "góc bằng $\widehat{AMO}$" trước định lí (dòng 150). Định lí cũng không có cầu nối vì sao. → Đề xuất: chèn sau dòng 149 `\cherry{Vì $\triangle OAM=\triangle OBM$ (cạnh huyền – cạnh góc vuông).}`
- T4 Tính độ dài đoạn tiếp tuyến — ĐỦ. Hình chạm cạnh huyền rồi đến công thức, có ví dụ số $5$–$3$–$4$.

### k9-b17 Vị trí tương đối của hai đường tròn
- T1 Xét vị trí hai đường tròn — THIẾU NẶNG. Hình chỉ có trường hợp cắt nhau (dòng 21). Bốn vị trí còn lại (tiếp xúc ngoài, tiếp xúc trong, ở ngoài nhau, đựng nhau) chỉ được định nghĩa bằng bất đẳng thức trong hai thẻ (dòng 27–28), không có hình nào. Câu ex dòng 65 hỏi "$(O)$ đựng $(O')$" khi học sinh chưa thấy hình đựng nhau. Điều kiện $R-r<d<R+r$ không được dẫn từ hình (tam giác $OAO'$), và chat cũng chưa nối với $d$ so với $R$ ở Bài 16. Hình tiếp xúc ngoài và tiếp xúc trong đến T3 mới có. → Đề xuất: chèn sau dòng 26 `\cherry{Tam giác $OAO'$ có $OA=R$, $O'A=r$, $OO'=d$: $R-r<d<R+r$.}`; chèn trước dòng 27 bốn hình minh họa, có thể chuyển hình dòng 156 và 161 lên đây cho hai trường hợp tiếp xúc, thêm `\hinhrieng{\hinhmau{hinh-hoc}{diem=O(0,0),O'(5,0); tron=O,2; tron=O',1.5; doan=OO'}}` cho trường hợp ở ngoài nhau và `\hinhrieng{\hinhmau{hinh-hoc}{diem=O(0,0),O'(0.8,0); tron=O,3; tron=O',1; doan=OO'}}` cho trường hợp đựng nhau, mỗi hình kèm một `\cherry` ngắn: `\cherry{Ở ngoài nhau: $d>R+r$.}`, `\cherry{Đựng nhau: $d<R-r$.}`
- T2 Đếm điểm chung — ĐỦ. Phần kéo thả ôn lại hệ thức của T1; thẻ nêu số điểm chung.
- T3 Tìm đoạn nối tâm — ĐỦ. Hình dẫn ra "tiếp điểm nằm trên đường nối tâm", và Thử ngay giải thích $OO'=OT+TO'$.

### Mẫu lỗi chung
- Nhiều trạm bắt chạm hoặc nhận diện khái niệm trước khi có thẻ: b11-T1, b12-T4, b14-T3, b16-T3. Học sinh phải đoán, và chỉ học được qua gợi ý khi chạm sai.
- Công thức và định lí được nêu trơn, thiếu một dòng "vì sao" trong tầm học sinh: nửa tam giác đều (30°), $\dfrac{n}{360}$ cho cung và quạt, bất đẳng thức tam giác ($AB<2R$; $R-r<d<R+r$), hai tam giác bằng nhau (hai tiếp tuyến).
- Có kiến thức chỉ nằm trong `\nhac` hoặc `\sai` mà câu hỏi lấy sao lại cần: góc hạ bằng góc ở thuyền, đối xứng qua $d$ nên $OB=OA$, $\tan=\dfrac{\sin}{\cos}$.
- Bài vị trí tương đối (16, 17): đại lượng $d$ chưa bao giờ được vẽ hay chạm trên hình. Điều kiện so sánh $d$ với $R$, $R\pm r$ chỉ có trong thẻ nên học sinh học thuộc chứ không hiểu.
- Tỉ số lượng giác: thiếu ý "chỉ phụ thuộc góc, không phụ thuộc độ lớn tam giác". Đây là ý nền để học sinh hiểu $\sin 30^\circ$ là một con số cố định.


## Nhật ký
- 30/11/2026 · đợt 1 · rà 7 bài (2 bài chuẩn + 1–2 bài mỗi khối). Chưa sửa `.tex`.
- 30/11/2026 · đợt 2 · rà phần chat cả 288 trạm / 78 bài theo câu hỏi "lý thuyết đã đủ dẫn dắt chưa". Chưa sửa `.tex`; chờ thầy chọn hướng sửa.

---

# ĐỢT 3 · Đã sửa (30/11/2026, thầy đồng ý sửa mọi trạm THIẾU NHẸ và THIẾU NẶNG)

## Kết quả
- **Đã sửa khoảng 146 trạm** (tất cả trạm THIẾU NHẸ/THIẾU NẶNG của đợt 2, cộng k7-b6, k7-b8, k8-b6, k9-b3 và hai bài chuẩn `docs/ban-do-tram/k6-b1-tram.tex`, `k6-b3-tram.tex`). Không bỏ qua trạm nào. Trạm ĐỦ không đụng.
- **Kiểm:** `node scripts/kiem-tram.mjs` cả 78 file: **0 lỗi**; cảnh báo còn lại là loại đã chấp nhận ("màn … chỉ có chữ", "dòng riêng").
- **Câu lấy sao:** không đổi đáp án, tham số. Chỉ **chuyển chỗ 2 câu** sang trạm đã dạy kiến thức nó cần:
  - k8-b12: câu Đúng/Sai "$AMCN$ là hình bình hành; $M$, $O$, $N$ thẳng hàng" từ T2 → T4 (cần dấu hiệu nhận biết ở T4).
  - k9-b6: câu "Viết $ax\ge c$ về dạng $ax+b\ge 0$" từ T1 → T2 (cần chuyển vế ở T2).
  Mỗi trạm vẫn có ≥ 4 câu và ≥ 1 câu vừa sức.
- Không viết lại câu chữ thẻ "mệnh đề đủ ý" đã duyệt; chỉ dời thẻ, thêm dòng cuối thẻ, hoặc thêm thẻ mới.

## Các kiểu sửa
1. **Đưa thẻ định nghĩa lên trước hình** hỏi theo thuật ngữ đó (khoảng 20 trạm: kề bù, đối đỉnh, cạnh huyền, tam giác cân, hạng tử, tứ giác, hình thang, cạnh đối/kề, góc ở tâm, góc nâng/hạ…).
2. **Thêm định nghĩa còn thiếu:** ƯCLN (k6-b11), BCNN (k6-b12), đơn thức thu gọn (k8-b1), phân tích đa thức thành nhân tử (k8-b9), chứng minh định lí (k7-b11), nghiệm của bất phương trình (k9-b6), hai điểm đối xứng (k9-b13), tên bảy hằng đẳng thức (k8-b8)…; dời định nghĩa "hai tam giác bằng nhau" từ T3 lên T2 (k7-b13).
3. **Chuyển kiến thức từ `\tomtat`, `lythuyet`, lời gợi ý vào chat** (cách đọc lũy thừa, Ư(a)/B(a), lát nền, so sánh hai căn, so sánh số âm…).
4. **Thêm một dòng "vì sao"**: đối đỉnh bằng nhau (từ kề bù), số mũ nhỏ nhất/lớn nhất, $(A-B)(A+B)$ và $(A+B)^3$ bằng nhân đa thức, tổng ba góc tam giác, tổng bốn góc tứ giác, góc $60^\circ$ của tam giác đều, tỉ số lượng giác không phụ thuộc độ lớn tam giác, $\frac{n}{360}$ cho độ dài cung, $R-r<d<R+r$, "coi cả công việc là 1"…
5. **Thêm câu dẫn, nối bài cũ, phản ví dụ, Thử ngay** cho dạng câu hỏi chưa luyện (vd. $(x+1)^2=x^2+1$ đúng khi $x=0$ nhưng không là hằng đẳng thức; ba cặp góc bằng nhau chưa chắc hai tam giác bằng nhau).
6. **Hình mới** (tọa độ đã kiểm tay): k8-b15 chia cạnh 3 phần bằng nhau; k9-b16 ba chân đường vuông góc ($d<R$, $d=R$, $d>R$); k9-b17 bốn vị trí hai đường tròn; k9-b11 tam giác đều cho góc $30^\circ$; k8-b10 tứ giác không lồi; k8-b6, k8-b7 hình đẳng thức chứng minh; k9-b3 hình chọn cụm chữ để tô hai quan hệ trong đề.

## Lỗi kĩ thuật phát hiện và đã sửa (quan trọng cho người soạn)
**Mỗi màn chat chỉ có MỘT lời Cherry và MỘT hình**, gắn vào lệnh màn (thẻ, Thử ngay, `\lamhinh`, `\thaotac`…) đứng ngay sau. Vì vậy:
- Hai `\cherry` liền nhau (không có thẻ hay Thử ngay ở giữa): câu trước **bị đè mất**. Hai `\hinhrieng` liền nhau: hình trước mất.
- `\cherry` hoặc `\hinhrieng` đứng ngay trước `\tomtat` sẽ dính vào màn tóm tắt, **không hiện trong chat**.
- `kiem-tram` hiện **không báo** các lỗi này.

Quét cả 78 file thấy khoảng 65 chỗ, gồm cả lỗi có từ trước đợt này: "Chào \ten!" bị đè ở khoảng 15 bài, 4 hình xem ở k6-b18, 1 hình ở k6-b21. Đã sửa hết (61 chỗ): gộp câu, dời `\tomtat` xuống cuối phần chat, hoặc đổi câu kiến thức thành `\luuy` đủ ý. Bộ kiểm dùng: `side-session-notes/…/kiem-mat.mjs` (chạy `node <đường dẫn>/kiem-mat.mjs <file.tex …>` trong `hoc-cung-cherry`), hiện báo `Tổng: 0`.
Cũng sửa 6 chỗ dấu xuống dòng `\\` trong thẻ bị công cụ dòng lệnh nuốt thành `\ ` và 1 kí tự lạ do `sed`.

## Đề nghị thêm vào `huong-dan-soan-chuong.md` (chờ thầy duyệt)
- Mọi thứ câu lấy sao cần phải có trong chat; `\tomtat` không chứa kiến thức mới.
- Hình hỏi theo thuật ngữ thì thẻ định nghĩa thuật ngữ đó đứng trước hình (trừ khi dữ liệu trên hình đủ để tự suy ra).
- Khái niệm có tên trong `\chude`/`\muctieu` phải có thẻ định nghĩa.
- Thẻ quy tắc nêu đủ các dạng câu hỏi dùng (phép trừ, $\le$/$\ge$, số âm…).
- Mỗi màn một `\cherry` + một hình: không đặt hai `\cherry` (hay hai hình) liền nhau, không đặt `\cherry` ngay trước `\tomtat`.

## Nhật ký chi tiết
Từng trạm đã sửa: mục "## Đã sửa (30/11/2026)" cuối các file `su-pham-nhom1..8.md`; từng chỗ sửa lời/hình bị mất: `sua-mat-lop6.md`, `sua-mat-lop7.md`, `sua-mat-lop8-9.md` (thư mục ghi chú chung của nhóm phiên).
- 30/11/2026 · đợt 3 · sửa các file `.tex` như trên; kiem-tram 0 lỗi, kiem-mat Tổng 0. Chưa commit (phiên chính commit).

## Phụ lục: nhật ký sửa từng trạm
### Nhóm 1
- k6-b2 T2 · thêm \luuy "Số chục khác chữ số hàng chục…" (ví dụ $3\,527$: chữ số hàng chục $2$, số chục $352$, số trăm $35$; không dùng $7\,305$ để khỏi lộ câu Đ/S); thêm Thử ngay "$2\,481$ có bao nhiêu chục?" (sai $8$, $24$).
- k6-b2 T4 · thêm \cherry "I đứng trước V hay X thì bớt đi 1."; thêm Thử ngay chiều viết "Số $14$ viết bằng số La Mã?" (dùng $14$ thay $19$ để khỏi trùng câu [VS]).
- k6-b4 T1 · thêm 2 \cherry: "Giao hoán: $a+b=b+a$." / "Kết hợp: $(a+b)+c=a+(b+c)$."
- k6-b4 T2 · thêm \luuy hiệu khi tăng số bị trừ / tăng cả hai số (ví dụ $73-28=75-30$, không dùng $1\,000-498$ để khỏi lộ câu Đ/S); thêm 2 Thử ngay "$100-37=103-\ldots$?" và "Tính nhẩm $500-198$".
- k6-b4 T3 · thêm \cherry "$x+3=10$ thì $x=10-3$, vì $7+3=10$." trước thẻ quy tắc; \cherry "Có ngoặc: coi cả ngoặc là số chưa biết, tìm trước." sau Thử ngay.
- k6-b5 T2 · thêm \cherry "$11=3\cdot 3+2$: thương $3$, dư $2$." sau hình; \cherry "Dư bằng số chia thì còn nhảy được một bước nữa!" sau \luuy.
- k6-b5 T3 · thêm \cherry "Có thêm số hạng: tìm $a\cdot x$ trước, rồi tìm $x$."
- k6-b5 T4 · thêm Thử ngay "$50$ bạn, mỗi xe chở nhiều nhất $45$ bạn…" (đáp án $2$).
- k6-b6 T1 · thêm \luuy cách đọc $a^n$ ("$a$ mũ $n$", "$a$ lũy thừa $n$", bình phương, lập phương) ngay sau thẻ định nghĩa.
- k6-b6 T3 · thêm \luuy "Quy ước $a^1=a$, nên $a^m\cdot a=a^{m+1}$."; \cherry "Khác cơ số thì không cộng số mũ: $2^3\cdot 5^2=8\cdot 25$." (đổi ví dụ để khỏi lộ câu Đ/S $2^3\cdot 3^2$).
- k6-b6 T4 · thêm \cherry "$5^3:5^3=1$, mà theo quy tắc lại bằng $5^0$." trước \luuy $a^0=1$.
- k6-b7 T4 · thêm 2 \cherry: "Trừ cả một tổng tiền thì đặt tổng đó trong ngoặc." / "$50-(4\cdot 6+2\cdot 8)$: trừ cả tiền bút lẫn tiền vở."
- k6-b8 T1 · thêm dòng cuối thẻ "Chia hết": "Nói cách khác: $a\,\vdots\,b$ khi có số tự nhiên $k$ sao cho $a=b\cdot k$."; \cherry "$0=5\cdot 0$ nên $0\,\vdots\,5$." (dùng $5$ thay $7$ để khỏi lộ câu).
- k6-b8 T2 · thêm \luuy kí hiệu $\text{Ư}(a)$ + cách tìm ước, đặt TRƯỚC hình chọn ước; \luuy kí hiệu $\text{B}(b)$ + cách tìm bội, đặt TRƯỚC hình tia số (tách làm hai cho đúng chỗ dùng).
- k6-b9 T3 · thêm 2 \cherry: "Chia hết cho cả $2$ và $5$: tận cùng phải là $0$." / "Nhiều dấu hiệu: chọn chữ số tận cùng trước, rồi xét tổng."
- k6-b10 T1 · thêm \cherry "Kiểm tra: thử chia cho $2;\,3;\,5;\,7;\,\ldots$" trước hình.
- k6-b10 T2 · thêm thẻ \dinhnghia "Phân tích ra thừa số nguyên tố" trước thẻ quy tắc cột dọc; 2 \cherry "Ước là số nguyên tố gọi là ước nguyên tố." / "Các ước nguyên tố của $30$ là $2;\,3;\,5$."
- k6-b11 T1 · thêm dòng cuối thẻ "Ước chung": kí hiệu $\text{ƯC}(a,\,b)$; 2 \cherry "Liệt kê ước của từng số, rồi lấy phần chung." / "$\text{ƯC}(12,\,18)=\{1;\,2;\,3;\,6\}$."
- k6-b11 T2 · mở trạm bằng \cherry "ƯC(12,18)=… Số nào lớn nhất?" → thẻ \dinhnghia "Ước chung lớn nhất" → \cherry "ƯCLN(12,18)=6" → \luuy "Tất cả các ước chung … đều là ước của ƯCLN" (ví dụ $\text{ƯC}(12,18)=\text{Ư}(6)$) → \cherry nối sang phân tích; sau \vidu thêm Thử ngay "$2^3$ có là ước của $36=2^2\cdot 3^2$?" + \cherry "Vậy chỉ lấy $2^2$: số mũ nhỏ nhất."; dời thẻ quy tắc "Ba bước" lên TRƯỚC hình phân loại; thêm \luuy "Nếu $a\,\vdots\,b$ ($b\ne 0$) thì $\text{ƯCLN}(a,\,b)=b$" sau Thử ngay cuối.
- k6-b11 T4 · đổi \luuy bắt từ khóa thành chuỗi suy luận: "Chia đều hai loại đồ vật thành các phần: số phần phải là ước của cả hai số lượng, tức là ước chung. Cần nhiều phần nhất thì lấy ƯCLN." (theo gop-y-su-pham.md đợt 1).
- Không bỏ qua trạm nào. Không sửa câu lấy sao nào.

Kết quả kiem-tram (0 lỗi tất cả; cảnh báo chỉ còn loại "màn … chỉ có chữ", "dòng riêng \[…\]", riêng k6-b2 có thêm cảnh báo cũ "Trạm 4: 0/5 câu có tham số"):
- k6-b2: 0 lỗi · 11 cảnh báo
- k6-b4: 0 lỗi · 21 cảnh báo
- k6-b5: 0 lỗi · 17 cảnh báo
- k6-b6: 0 lỗi · 21 cảnh báo
- k6-b7: 0 lỗi · 10 cảnh báo
- k6-b8: 0 lỗi · 14 cảnh báo
- k6-b9: 0 lỗi · 15 cảnh báo
- k6-b10: 0 lỗi · 9 cảnh báo
- k6-b11: 0 lỗi · 19 cảnh báo
### Nhóm 2
- k6-b12 T2 · thêm \dinhnghia "Bội chung nhỏ nhất" (đủ ý SGK, nối từ BC(2, 3) ở trạm 1 ⇒ BCNN(2, 3) = 6) đặt trước \vidu và hình phan-loai; thêm \cherry "Liệt kê lâu quá? Có cách nhanh hơn!"; thêm \cherry "BCNN phải chia hết cho cả $2^2\cdot 3$ lẫn $2\cdot 3\cdot 5$." sau \vidu (lý do lấy chung và riêng, số mũ lớn nhất).
- k6-b12 T3 · thêm 2 \cherry trước hình tinh-buoc: "$12:6=2$, $12:4=3$: đó là thừa số phụ." và quy đồng $\frac16=\frac{1\cdot2}{6\cdot2}=\frac2{12}$, $\frac14=\frac{1\cdot3}{4\cdot3}=\frac3{12}$.
- k6-b12 T4 · thêm \luuy "Các bội chung của hai hay nhiều số đều là bội của BCNN của các số đó, và ngược lại" kèm BC(8, 10, 12) = B(120).
- k6-b13 T1 · thêm 2 \cherry trước hình: "$-1;\,-2;\,-3;\,\ldots$ là các số nguyên âm." và "$\mathbb{Z}$ là tập hợp các số nguyên."; thêm \cherry "Sâu $20$ m dưới mực nước biển: độ cao $-20$ m." sau \vidu nợ tiền.
- k6-b14 T4 · thêm \vidu "Từ $-3^\circ$C lên $5^\circ$C: tăng bao nhiêu độ?" → "Lấy sau trừ trước: $5-(-3)=8$". Kèm sửa thuật ngữ lời nhắc \sai câu số dư: "Phần số" → "Phần số tự nhiên" (không đổi đáp án).
- k6-b16 T3 · thêm \cherry "Hai thừa số âm ghép cặp thì cho tích dương." trước thẻ quy tắc dấu.
- k6-b16 T4 · thêm \cherry "Với phép trừ cũng vậy: $a\cdot(b-c)=a\cdot b-a\cdot c$." và \cherry "Nhân với $1$: $a\cdot 1=a$." sau thẻ phân phối.
- k6-b17 T1 · thêm \cherry "$4\cdot(-7)=-28$ nên $(-28):4=-7$." (đổi số so với đề xuất để không lộ đáp án Thử ngay $(-45):5$) và \dinhnghia "Chia hết" ($a=b\cdot q$, $b\ne 0$; lấy từ \tomtat) trước thẻ quy tắc.
- k6-b18 T2 · thêm \cherry "Đường chéo nối hai đỉnh không kề nhau." trước hình vuông; \cherry "Đường chéo chính nối hai đỉnh đối diện." trước hình lục giác.
- k6-b20 T3 · thêm \cherry "Chiều cao ứng với $DC$: đoạn từ $A$ vuông góc với $DC$." trước hình; \cherry "Cắt tam giác ghép sang: thành hình chữ nhật đáy $a$, cao $h$." trước \congthuc. Chưa thêm hình hình thang (đề xuất không yêu cầu).
- k6-b20 T4 · thêm \luuy (có cổng: chu vi trừ bề rộng cổng; lát nền: diện tích nền chia diện tích một viên, cùng đơn vị; hình bị cắt: hình lớn trừ phần bỏ đi) và \vidu gạch $50$ cm lát $1\ \mathrm{m}^2$ ($10\,000:2\,500=4$ viên).
- k6-b21 T2 · thêm \cherry "Đường chéo hình chữ nhật này không phải trục đối xứng!" sau hình chữ nhật; thêm dòng cuối thẻ "Số trục đối xứng": "Lục giác đều: 3 trục qua hai đỉnh đối diện, 3 trục qua trung điểm hai cạnh đối diện." (thay cho \cherry vì dài quá 12 chữ).
- k6-b22 T1 · thêm \cherry "Vì $A$, $O$, $C$ thẳng hàng và $OA=OC$." sau hình quay nửa vòng.
- Không sửa câu lấy sao nào (trừ đổi chữ lời nhắc \sai ở k6-b14 T4). Không bỏ qua trạm nào.

Kết quả kiem-tram (0 lỗi tất cả; cảnh báo chỉ loại "chỉ có chữ"/"dòng riêng \[…\]"): b12 0/13 · b13 0/11 · b14 0/22 · b16 0/21 · b17 0/14 · b18 0/24 · b20 0/26 · b21 0/4 · b22 0/8 (b15, b19 không sửa: 0/9, 0/29).
### Nhóm 3
- k7-b1 T1 · thêm \cherry "Số nguyên, hỗn số cũng đều là số hữu tỉ!" sau \vidu; thêm \luuy số hữu tỉ dương/âm, số 0 không dương không âm (sau Thử ngay thứ hai).
- k7-b1 T2 · thêm \cherry "Mẫu $2$: chia mỗi đoạn đơn vị thành $2$ phần bằng nhau." trước hình trục số.
- k7-b1 T4 · thêm \luuy "số hữu tỉ âm < 0 < số hữu tỉ dương; cùng mẫu dương: tử lớn hơn thì lớn hơn" sau thẻ So sánh.
- k7-b2 T2 · thêm \luuy định nghĩa hai số nghịch đảo (tích bằng 1), số 0 không có số nghịch đảo, trước Thử ngay.
- k7-b2 T3 · thêm dòng $a\cdot b-a\cdot c=a\cdot(b-c)$ vào cuối thẻ Tính nhanh; thêm Thử ngay $-\frac23\cdot\frac15-\frac23\cdot\frac45$ (thừa số chung âm).
- k7-b3 T3 · thêm \cherry "$\frac14=(\frac12)^2$ nên $(\frac14)^k=(\frac12)^{2k}$"; thêm \luuy "Với $0<a<b$, $n\ge1$ thì $a^n<b^n$" (cho extf $8^{10}$ và $9^{10}$). Không chuyển câu.
- k7-b4 T1 · thêm \luuy $-3^2=-9$, $(-3)^2=9$ sau thẻ Thứ tự.
- k7-b4 T4 · thêm \cherry "Chuyển vế chính là thêm, bớt cùng một số ở hai vế." trước hình.
- k7-b4 T5 · thêm \cherry "Có hệ số trước $x$: chuyển vế xong thì chia." trước Thử ngay $2x+1=-3$; phản hồi đúng thêm bước $x=-4:2=-2$; thêm phương án sai $-4$.
- k7-b5 T1 · thêm \luuy "Mọi số hữu tỉ đều viết được dưới dạng số thập phân hữu hạn hoặc vô hạn tuần hoàn." (dạng thẻ thay vì \cherry để phát biểu đủ ý).
- k7-b5 T3 · thêm \cherry "Viết thêm vài chữ số của chu kì, rồi mới làm tròn." sau thẻ Làm tròn; \cherry "Số âm: làm tròn số đối của nó, rồi thêm dấu trừ." sau Thử ngay.
- k7-b6 T1 (từ gop-y-su-pham.md) · thêm 2 \cherry nối Bài 5 ("Số hữu tỉ: số thập phân hữu hạn hoặc vô hạn tuần hoàn." / "Còn số thập phân vô hạn không tuần hoàn?") trước thẻ định nghĩa; bỏ thẻ √2 khỏi hình xếp vòng I (chỉ giữ π), sửa lời khen \lamhinh. Không câu lấy sao nào của trạm 1 dùng √2. \tomtat giữ nguyên.
- k7-b6 T2 · sau hình $7^2$ thêm \cherry "Ngược lại thì sao?" + Thử ngay "Số nào bình phương bằng 49?" (đúng: 7 và −7) + \cherry "Số không âm 7 là căn bậc hai số học của 49." trước thẻ định nghĩa; thêm \cherry "$\sqrt2=1{,}41421\ldots$ là số vô tỉ." sau thẻ Lưu ý.
- k7-b7 T2 · thêm \cherry "Hai số âm: số nào xa $0$ hơn thì nhỏ hơn." sau thẻ; thêm Thử ngay $3$ … $\sqrt8$ (viết $3=\sqrt9$).
- k7-b7 T4 · thêm \cherry "Làm tròn đến hàng phần mười thì sai lệch không quá $0{,}05$." trước thẻ Độ chính xác.
- k7-b8 T1 (từ gop-y-su-pham.md) · thêm \cherry "$\widehat{xOy}$ là góc bẹt: $180^\circ$." trước hình; lệnh \lamhinh nêu dấu hiệu ("góc có cạnh $Oz$, cạnh kia là tia đối của $Ox$"), lời khen không nói trước tổng $180^\circ$.
- k7-b8 T2 · lệnh \lamhinh nêu dấu hiệu (hai cạnh là tia đối của $Ox$, $Oy$), lời khen bỏ "Cũng $50^\circ$"; thêm 2 \cherry "vì sao" trước thẻ tính chất: cùng kề bù với $\widehat{yOx'}$ nên $\widehat{xOy}=180^\circ-\widehat{yOx'}=\widehat{x'Oy'}$ (dùng \cherry vì hình dang-thuc không hỗ trợ $\widehat{}$).
- k7-b9 T1 · thêm \tinhchat "Cặp góc bằng nhau" (đủ ý như SGK) sau Thử ngay; thêm \cherry "Tám góc: bốn góc ở $A$, bốn góc ở $B$."; tách \cherry 16 chữ có sẵn thành hai câu.
- k7-b9 T2 · đưa thẻ Dấu hiệu nhận biết lên trước hình; thêm \cherry "Phải bằng nhau, không phải cộng lại bằng $180^\circ$."
- Câu lấy sao: không sửa câu nào.

Kết quả kiem-tram: k7-b1 0 lỗi/15 cảnh báo; k7-b2 0/16; k7-b3 0/15; k7-b4 0/16; k7-b5 0/16 (1 cảnh báo cũ "571428" là chu kì sau dấu phẩy); k7-b6 0/32; k7-b7 0/23; k7-b8 0/19; k7-b9 0/8. Mọi cảnh báo còn lại thuộc loại "màn … chỉ có chữ" / "dòng riêng \[…\]".
### Nhóm 4
- k7-b10 T4 · thêm \luuy "Vì sao?" (bắc cầu song song qua tiên đề Euclid; cùng vuông góc → đồng vị $90^\circ$) ngay sau thẻ \tinhchat Bắc cầu.
- k7-b11 T3 · thêm thẻ \dinhnghia{Chứng minh định lí} trước \vidu; thêm \cherry "Bước dùng kết quả bước khác thì phải đứng sau." sau \vidu.
- k7-b12 T1 · thêm \luuy "Vì sao?" (kẻ $xy\parallel BC$ qua $A$, so le trong, góc bẹt) sau thẻ tổng ba góc.
- k7-b13 T2 · DỜI thẻ \dinhnghia{Hai tam giác bằng nhau} từ T3 lên đầu T2 (giữ nguyên chữ, T3 không còn bản trùng); thêm \cherry "Đỉnh tương ứng là đỉnh chung của hai cạnh tương ứng." trước hình; thêm \cherry "Đổi thứ tự đỉnh vế trái thì đổi y hệt vế phải." + Thử ngay $\triangle ABC=\triangle MNP$ → $\triangle BCA=?$ (3 phương án) sau Thử ngay cũ.
- k7-b14 T2 · thêm \cherry "c.g.c cần góc xen giữa hai cặp cạnh ấy." trước hình; thêm \luuy "Góc bằng nhau không xen giữa hai cặp cạnh bằng nhau thì chưa dùng được c.g.c." sau thẻ c.g.c.
- k7-b14 T5 · thêm \luuy "Hai tam giác có ba cặp góc bằng nhau thì chưa chắc bằng nhau: chúng có thể to nhỏ khác nhau." sau thẻ \quytac chọn trường hợp.
- k7-b14 T4 (ĐỦ, gợi ý không bắt buộc) · bỏ qua, trạm ĐỦ.
- k7-b15 T1 · đưa thẻ \dinhnghia{Cạnh huyền, cạnh góc vuông} lên trước hình "Chạm cạnh huyền!".
- k7-b15 T4 · thêm \luuy "Vì sao?" (góc nhọn còn lại bằng nhau → g.c.g với cạnh huyền và hai góc kề) sau thẻ cạnh huyền – góc nhọn.
- k7-b16 T1 · đưa thẻ \dinhnghia{Tam giác cân} lên trước hình "Chạm hai góc ở đáy!".
- k7-b16 T2 · thêm \luuy "Vì sao?" (tia phân giác $AD$, c.g.c) sau thẻ tính chất; thêm \cherry "Chưa rõ góc ở đỉnh hay ở đáy thì xét cả hai." sau \vidu.
- k7-b16 T3 · đưa thẻ \tinhchat dấu hiệu nhận biết lên trước hình, kèm \cherry "$\widehat{B}=\widehat{C}$ thì cân tại $A$, tức là $AB=AC$."; thêm hai \cherry sau thẻ tam giác đều: "Tam giác đều cân tại mọi đỉnh: ba góc bằng nhau." / "Vậy mỗi góc bằng $180^\circ:3=60^\circ$."
- k7-b16 T5 · thêm \luuy "Vì sao?" ($\triangle MIA=\triangle MIB$ hai cạnh góc vuông) sau thẻ tính chất đường trung trực.
- k7-b17 T3 (ĐỦ, gợi ý không bắt buộc), k7-b18, k7-b19 · không sửa (ĐỦ).
- Không sửa câu lấy sao nào.

Kết quả kiem-tram (0 lỗi tất cả; cảnh báo còn lại là "màn … chỉ có chữ", "dòng riêng \[…\]", trừ 1 cảnh báo cũ ở k7-b10 T2 — trạm ĐỦ nên không đụng):
- k7-b10: 0 lỗi · 13 cảnh báo (1 cảnh báo "lời Cherry dài 16 chữ" ở T2, có sẵn)
- k7-b11: 0 lỗi · 8 · k7-b12: 0 lỗi · 18 · k7-b13: 0 lỗi · 26 · k7-b14: 0 lỗi · 14
- k7-b15: 0 lỗi · 18 · k7-b16: 0 lỗi · 23 · k7-b17: 0 lỗi · 5 · k7-b18: 0 lỗi · 15 · k7-b19: 0 lỗi · 3
### Nhóm 5
- k8-b1 T2 · thêm thẻ \dinhnghia "Đơn thức thu gọn" (có hệ số, ví dụ đã/chưa thu gọn) trước thẻ Thu gọn; thêm \cherry "Đổi chỗ, nhóm lại: số với số, biến với biến."
- k8-b1 T3 · thêm \cherry "$x^2y$ có hệ số $1$; $-x^2y$ có hệ số $-1$." sau thẻ \luuy.
- k8-b1 T4 · thêm \cherry "$3x^2y+5x^2y=(3+5)x^2y$, như $3a+5a=8a$." sau thẻ Đồng dạng.
- k8-b2 T1 · đưa thẻ Đa thức lên trước hình chạm hạng tử; thêm dòng cuối thẻ "Mỗi đơn thức cũng được coi là một đa thức."; thêm \cherry "$x^2y-3xy+5=x^2y+(-3xy)+5$." (giải thích "lấy cả dấu").
- k8-b3 T3 · thêm \cherry "Như tìm $x$: $x+5=8$ thì $x=8-5$."; thêm Thử ngay $M-x^2=2x^2+1$ (luyện $M-A=B$).
- k8-b4 T1 · thêm \cherry "Như với số: $a(b+c)=ab+ac$." trước quy tắc.
- k8-b4 T2 · thêm \cherry "$(x+2)(x+3)=x(x+3)+2(x+3)$." trước quy tắc.
- k8-b5 T1 · thêm \cherry "Thử lại: $2xy\cdot 3x^2y=6x^3y^2$. Đúng!" và \cherry "$x^2:x^2=1$, nên biến $x$ không còn."
- k8-b6 T1 · sửa lời \thaotac "Số nào cũng đúng!" thành "Bỏ ngoặc thì thấy luôn đúng!"; thêm Thử ngay phản ví dụ $(x+1)^2=x^2+1$ (đúng khi $x=0$, không là hằng đẳng thức).
- k8-b6 T2 · đưa \congthuc Hiệu hai bình phương lên ngay sau hình cắt ghép (trước hình chạm $A^2$ trong $9x^2-4$); thêm hình dang-thuc $(A-B)(A+B)=A^2+AB-AB-B^2$ → $A^2-B^2$; thêm \cherry "Nhân đa thức: đúng với mọi $A$, $B$." và "$A$, $B$ có thể là biểu thức, như $3x$."
- k8-b6 T3 · thêm \cherry "$(A-B)^2$: chỉ đổi dấu hạng tử $2AB$." sau công thức.
- k8-b7 T1 · thêm \cherry "$(A+B)^3=(A+B)^2(A+B)$. Nhân ra nhé!" + hình dang-thuc 3 dòng $(A+B)^3=(A+B)^2(A+B)=(A^2+2AB+B^2)(A+B)=A^3+3A^2B+3AB^2+B^3$; đưa \congthuc lên trước hình chạm $3AB^2$.
- k8-b7 T2 · thêm \cherry "$(A-B)^3$: thay $B$ bởi $-B$ trong $(A+B)^3$." và "$y-x=-(x-y)$ nên $(y-x)^3=-(x-y)^3$."
- k8-b8 T1 · thêm \cherry "Nhân thử $(x+2)(x^2-2x+4)$: các hạng tử giữa triệt tiêu." và "Chú ý: $A^3+B^3$ khác $(A+B)^3$!"
- k8-b8 T3 · không viết lại thẻ "Bảy hằng đẳng thức" (luật không sửa chữ thẻ đã duyệt); thay vào đó thêm thẻ mới \dinhnghia "Tên bảy hằng đẳng thức" ghép tên với từng dạng ($(A+B)^2$: bình phương của một tổng; …; $A^3-B^3$: hiệu hai lập phương).
- k8-b9 T1 · thêm thẻ \dinhnghia "Phân tích đa thức thành nhân tử" (theo SGK, ví dụ $3x^2+6x=3x(x+2)$) trước hình; \cherry "Ngược với nhân đơn thức với đa thức đấy!"; \cherry "Đổi dấu để có nhân tử chung: $a-x=-(x-a)$."; thêm Thử ngay $x(x-2)+(2-x)$.
- Trạm ĐỦ: không đụng. Không sửa câu lấy sao nào.

Kết quả kiem-tram (0 lỗi tất cả; cảnh báo chỉ loại "màn … chỉ có chữ" / "dòng riêng \[…\]"): k8-b1 0 lỗi/14 cảnh báo; k8-b2 0/10; k8-b3 0/13; k8-b4 0/11; k8-b5 0/11; k8-b6 0/17; k8-b7 0/10; k8-b8 0/10; k8-b9 0/17.
### Nhóm 6
- k8-b10 T1 · đưa thẻ `\dinhnghia{Tứ giác ABCD}` và `\luuy` (cạnh kề/đối, đường chéo) lên trước hình đầu; sau thẻ "Tứ giác lồi" thêm hình tứ giác không lồi A(0,3),B(4,3),C(1.5,1.8),D(0,0) (đã kiểm A, D khác phía BC) + \cherry "Tứ giác này không lồi: $A$, $D$ khác phía với $BC$!"
- k8-b10 T2 · thêm \cherry "Hai tam giác, mỗi tam giác $180^\circ$: tổng $360^\circ$!" trước thẻ tính chất.
- k8-b11 T1 · đưa `\dinhnghia{Hình thang}` lên trước hình; thêm \cherry "$AB\parallel CD$: $\widehat A$, $\widehat D$ là hai góc trong cùng phía!"; chép thẻ `\luuy` "hai cạnh bên bằng nhau chưa chắc là hình thang cân" (từ T3) vào sau đó.
- k8-b11 T3 · thêm \cherry "Tính chất: biết là hình, suy ra điều. Dấu hiệu: ngược lại!" trước thẻ dấu hiệu; thêm \cherry "Dấu hiệu chỉ dùng được khi đã là hình thang!" sau `\luuy`; tách \cherry dài về hình $BDEC$ thành hai câu, thêm lí do: "$AD=AE$ nên $\widehat{ADE}=\widehat{B}$: đồng vị, $DE\parallel BC$!" + "Hai góc kề đáy $BC$ bằng nhau: $BDEC$ là hình thang cân!"
- k8-b12 T1 · đưa `\dinhnghia{Hình bình hành}` và `\tinhchat{Cạnh và góc}` lên trước hình; thêm \cherry "$AD\parallel BC$: $\widehat A$, $\widehat B$ là hai góc trong cùng phía!" sau `\luuy`.
- k8-b12 T2 · chuyển câu extf ($AMCN$, $M$, $O$, $N$ thẳng hàng) sang cuối T4 "Chứng minh tứ giác là hình bình hành". T2 còn 4 câu (có 1 \vuasuc), T4 thành 6 câu. Không thêm câu mới.
- k8-b12 T3 · đưa `\quytac` (dấu hiệu) và `\luuy` lên trước bài phân loại; thêm \cherry "Tính chất: biết là hình, suy ra điều. Dấu hiệu: ngược lại!"
- k8-b13 T1 · đưa `\dinhnghia` + `\tinhchat` lên trước hình; thêm \cherry "Hình bình hành: cắt tại trung điểm. Hình thang cân: bằng nhau!"
- k8-b13 T2 · thêm \cherry "Đường chéo bằng nhau: phải là hình bình hành trước đã!" sau thẻ dấu hiệu.
- k8-b14 T1 · đưa `\dinhnghia{Hình thoi}` + `\tinhchat` lên trước hình; thêm \cherry "Tam giác $ABD$ cân tại $A$: trung tuyến $AO$ cũng là phân giác!"
- k8-b15 T1 · thêm Thử ngay $AB=2$, $CD=3$, $EF=4$, $GH=6$: có tỉ lệ không (sau Thử ngay đổi đơn vị).
- k8-b15 T2 · thêm hình tĩnh $AB$ chia 3 phần bằng nhau, $PR\parallel QS\parallel BC$ cắt $AC$ thành 3 phần bằng nhau (A(1.5,4.5), B(0,0), C(6,0), P(1,3), Q(0.5,1.5), R(3,3), S(4.5,1.5)) + \cherry "Kẻ song song: $AB$ ba phần đều thì $AC$ cũng vậy!" ở đầu trạm; thêm `\luuy{Cặp đoạn tương ứng: …}` sau thẻ lưu ý cũ; thêm Thử ngay số $AM=2$, $MB=4$, $AN=3$, $\frac{AN}{NC}=?$ (đáp án $\frac12$).
- k8-b16 T1 · đưa `\dinhnghia` lên trước hình.
- k8-b16 T2 · thêm \cherry "$\dfrac{AM}{AB}=\dfrac{AN}{AC}=\dfrac12$: Thalès đảo cho $MN\parallel BC$!" trước thẻ tính chất.
- k8-b17 T1 · đưa `\tinhchat` + `\luuy` lên trước hình; thêm \cherry "Phân giác không chia đôi $BC$, trừ khi $AB=AC$!"
- k8-b20 T3 · thêm \cherry "Trên hình, cột chỉ cao bằng số liệu trừ giá trị gốc!" trước Thử ngay. KHÔNG đổi hình thứ hai sang `loai=cot`: theo cu-phap.md (và lib/bieudo.js) `tu=` chỉ dùng được với `doan-thang`, biểu đồ cột không cho trục bắt đầu khác 0.
- Kết quả kiem-tram (0 lỗi mọi file; cảnh báo chỉ thuộc loại "màn … chỉ có chữ" / "dòng riêng \[…\]"): b10 0/11, b11 0/12, b12 0/15, b13 0/17, b14 0/7, b15 0/35, b16 0/12, b17 0/18, b18 0/6, b19 0/7, b20 0/4 (lỗi/cảnh báo). b18, b19 không sửa (mọi trạm ĐỦ).
### Nhóm 7
- k9-b1 T1 · thêm \cherry "Lớp 8 có $ax+b=0$, một ẩn. Nay thêm ẩn $y$!"; thêm Thử ngay "$0x+3y=5$ có phải phương trình bậc nhất hai ẩn?" sau thẻ định nghĩa.
- k9-b1 T2 · thêm \cherry "Phương trình bậc nhất hai ẩn có vô số nghiệm!" + Thử ngay "$x-y=1$ có mấy nghiệm?".
- k9-b1 T3 · thêm \cherry "Mỗi nghiệm là một điểm. Các điểm ấy nằm trên một đường thẳng!" trước hình tọa độ đầu; thêm \cherry "$b\ne 0$: rút $y$, được $y=-\frac{a}{b}x+\frac{c}{b}$." sau Thử ngay.
- k9-b2 T1 · thêm Thử ngay "Có $y=1$ và $x=2y+1$. Nghiệm của hệ?" (đi tới cặp nghiệm); thêm \cherry "$0x=0$ đúng với mọi $x$; $0x=2$ không có $x$ nào." sau \luuy.
- k9-b3 T1 · thêm 2 \cherry mở bằng bài toán cụ thể (lớp 40 bạn, nam hơn nữ 4 → hai số chưa biết, cần hai ẩn) trước thẻ Đặt ẩn; thêm Thử ngay điều kiện chữ số hàng chục ($1\le x\le 9$). Giữ câu vừa sức.
- k9-b3 T2 · thêm \cherry "Mỗi quan hệ trong đề cho một phương trình." + hình chon-chu (tô "40 bạn" → PT1, "số nam nhiều hơn số nữ 4 bạn" → PT2) trước \vidu.
- k9-b3 T3 · thêm Thử ngay "Hệ $x+y=40$, $x-y=4$. Cộng từng vế được?"; đổi Thử ngay "$x=-3$ nhận hay loại" thành "$x$ là số người, giải ra $x=12{,}5$".
- k9-b3 T4 · thêm \cherry "Coi cả công việc là $1$." trước thẻ năng suất.
- k9-b4 T2 · thêm \cherry "Nhớ: $A^2-B^2=(A-B)(A+B)$ cũng ra tích!" và \cherry "Nhân tử chung có thể là biểu thức: $x(x-2)-3(x-2)=(x-2)(x-3)$." sau \luuy.
- k9-b4 T3 · thêm \cherry "Ẩn nằm ở mẫu. Mẫu bằng $0$ thì phân thức không xác định!" trước hình trục số.
- k9-b4 T4 (THIẾU NẶNG) · thêm \cherry "Quy đồng: $2=\frac{2(x-1)}{x-1}$. Khử mẫu: $x+2=2(x-1)$." trước hình dang-thuc; thêm Thử ngay "$\frac{3}{x+1}=\frac{1}{x-1}$. Khử mẫu được?".
- k9-b5 T2 · thêm Thử ngay "$x\ge 5$ và $5>2$. So sánh $x$ với $2$?" (bắc cầu trộn dấu).
- k9-b5 T4 · thêm \cherry "Nhân hai vế $2<3$ với $-1$: được $-2>-3$, đổi chiều!"; thêm dòng "Tương tự với $\le$, $\ge$." vào cuối thẻ tính chất; thêm \luuy "Chia hai vế cho $c\ne 0$ là nhân với $\frac1c$: cùng quy tắc."
- k9-b6 T1 (THIẾU NẶNG) · thêm thẻ \dinhnghia "Nghiệm của bất phương trình" (kèm ví dụ $x=1$ với $2x-6<0$) trước hình trục số; chuyển câu exfb "Viết ${{a}}x\ge {{c}}$ về dạng $ax+b\ge 0$" sang T2 (T1 còn 4 câu, có \vuasuc).
- k9-b6 T2 · thêm \cherry "Nghiệm $x<2$: mọi số nhỏ hơn $2$ đều là nghiệm." sau hình; \cherry "Chuyển vế là cộng cùng một số vào hai vế." sau thẻ Chuyển vế. (T2 nay 6 câu.)
- k9-b6 T3 · thêm \cherry "Như bài 5: nhân hai vế với số âm thì đổi chiều." và \cherry "Thử $x=-3$: $-2\cdot(-3)=6>4$. Đúng!".
- k9-b7 T2 · thêm \luuy "Kết quả còn dùng để tính tiếp thì chưa làm tròn; tính xong mới làm tròn."
- k9-b7 T3 · thêm \cherry "Số âm không có căn bậc hai, nên cần $A\ge 0$." và \cherry "Căn nằm ở mẫu thì cần $A>0$, vì mẫu khác $0$."
- k9-b7 T4 · thêm thẻ \tinhchat "So sánh căn bậc hai" (với $a$, $b$ không âm: $a<b$ thì $\sqrt a<\sqrt b$; ví dụ $3-\sqrt7>0$).
- k9-b8 T1 · thêm \luuy "Không tách căn của một tổng: $\sqrt{16+9}=5$, còn $\sqrt{16}+\sqrt{9}=7$."
- k9-b9 T1 · thêm \cherry "Chọn số chính phương lớn nhất: $\sqrt{72}=\sqrt{36\cdot 2}=6\sqrt{2}$." và \cherry "Không cộng số dưới căn: $\sqrt{12}+\sqrt{3}=2\sqrt{3}+\sqrt{3}=3\sqrt{3}$."
- k9-b9 T2 (THIẾU NẶNG) · thêm 2 \cherry "Muốn so sánh, đưa thừa số vào trong căn." / "Số dưới căn lớn hơn thì căn lớn hơn." + Thử ngay "So sánh $2\sqrt3$ và $3\sqrt2$?" + \cherry "Có dấu trừ thì ngược lại: $-\sqrt{20}<-\sqrt{18}$."
- k9-b9 T3 · thêm \cherry "Trục căn: làm mẫu hết căn, vì $\sqrt3\cdot\sqrt3=3$."; đưa hình $(\sqrt5-2)(\sqrt5+2)$ và thẻ Biểu thức liên hợp lên trước thẻ quy tắc Trục căn; thêm Thử ngay "$\frac{2}{\sqrt3-1}=?$".
- k9-b10 T2 · thêm \cherry "Số lớn hơn thì căn bậc ba lớn hơn." và \cherry "$8<10<27$ nên $2<\sqrt[3]{10}<3$."

Kết quả kiem-tram (0 lỗi tất cả; cảnh báo chỉ loại "dòng riêng \[…\]" và "màn … chỉ có chữ"): k9-b1 0/24 · k9-b2 0/19 · k9-b3 0/9 · k9-b4 0/30 · k9-b5 0/19 · k9-b6 0/16 · k9-b7 0/29 · k9-b8 0/20 · k9-b9 0/28 · k9-b10 0/22 (lỗi/cảnh báo).
### Nhóm 8
Lưu ý kĩ thuật: nhiều `\cherry` liền nhau trước một màn thì app chỉ giữ câu cuối (`pending.cherry` bị ghi đè). Vì vậy chỗ cần hai câu đã gộp thành một câu, hoặc chuyển ý "vì sao" thành thẻ `\luuy` / dòng cuối thẻ. Đã kiểm bằng script: không còn `\cherry` hay `\hinhrieng` nào bị mất.
- k9-b11 T1 · đưa thẻ `\dinhnghia` "Cạnh đối, cạnh kề, cạnh huyền" lên trước hình chạm cạnh đối.
- k9-b11 T2 · thêm `\cherry` "Mỗi góc nhọn có bốn tỉ số!" trước thẻ; thêm `\cherry` "Tam giác to hay nhỏ, cùng góc thì tỉ số không đổi!" và Thử ngay (3–5 với 6–10, cùng góc $B$: $\sin B$ bằng nhau).
- k9-b11 T3 · thêm `\cherry` "Vì sao? Lật tam giác qua $AB$: được tam giác đều!" + hình xem $BCC'$ đều (A(0,0), B(3.4641,0), C(0,2), C'(0,−2), ba cạnh dài 4) + thẻ `\luuy` cạnh đối góc $30^\circ$ bằng nửa cạnh huyền; thêm `\cherry` "Góc $45^\circ$: tam giác vuông cân, hai cạnh góc vuông bằng nhau." trước bảng giá trị.
- k9-b11 T5 · thêm `\cherry` "Mẹo: $\tan\alpha=\dfrac{\sin\alpha}{\cos\alpha}$ (đối/huyền chia kề/huyền)." (gắn với Thử ngay).
- k9-b12 T4 · đưa thẻ `\dinhnghia` "Góc nâng, góc hạ" lên trước hình chạm góc nâng; thêm `\cherry` "Góc hạ bằng góc ở thuyền (hai góc so le trong)!" trước thẻ quy tắc.
- k9-b13 T1 · thêm `\cherry` "Đường tròn chỉ là đường viền, không gồm phần bên trong!" (sau thẻ định nghĩa) và `\cherry` "Đường kính gồm hai bán kính: dài $2R$." (trước Thử ngay).
- k9-b13 T3 · thêm thẻ `\dinhnghia` "Hai điểm đối xứng" (qua điểm, qua đường thẳng, như SGK) trước hình; thêm `\cherry` "Vì sao đường thẳng qua tâm là trục đối xứng?" + thẻ `\luuy` ($d$ qua $O$ là trung trực của $AA'$ nên $OA'=OA=R$).
- k9-b14 T2 · thêm `\cherry` "Vì sao? $AB$ không qua tâm: tam giác $OAB$ có $AB<OA+OB=2R$." (gộp hai câu đề xuất làm một).
- k9-b14 T3 · đưa thẻ `\dinhnghia` "Góc ở tâm" lên trước hình; thêm `\cherry` "Cung nằm bên trong góc $AOB$ là cung bị chắn."
- k9-b15 T1 · thêm dòng cuối thẻ `\congthuc` độ dài cung: "Vì độ dài cung $n^\circ$ bằng $\frac{n}{360}$ chu vi đường tròn nên $l=2\pi R\cdot\frac{n}{360}=\frac{\pi Rn}{180}$" (không dùng `\cherry` vì sẽ đè lời chào).
- k9-b15 T2 · thêm dòng cuối thẻ `\congthuc` diện tích quạt: "Vì diện tích hình quạt ứng với cung $n^\circ$ bằng $\frac{n}{360}$ diện tích hình tròn nên $S=\pi R^2\cdot\frac{n}{360}$".
- k9-b16 T1 · thêm `\cherry` "Kẻ $OH\perp a$: $d=OH$ là khoảng cách từ $O$ đến $a$." + hình mới (ba đường $a$, $b$, $c$; H(chan:O,PQ), T(chan:O,EF), I(chan:O,GK); $OH=1<R$, $OT=2=R$, $OI=3>R$; góc vuông) + `\lamhinh` "Đường nào cách $O$ đúng bằng $R$?" + 2 `\nhac`.
- k9-b16 T2 · thêm `\cherry` "Vì sao? $d\perp OA$: khoảng cách từ $O$ đến $d$ là $OA=R$." trước dấu hiệu nhận biết.
- k9-b16 T3 · thêm `\cherry` "Vì sao? $\triangle OAM=\triangle OBM$ (cạnh huyền – cạnh góc vuông)." trước định lí.
- k9-b17 T1 · thêm `\cherry` "Vì sao cắt nhau thì $R-r<d<R+r$?" + thẻ `\luuy` (tam giác $OAO'$, bất đẳng thức tam giác); thêm 4 hình xem, mỗi hình một `\cherry`: tiếp xúc ngoài (+ Thử ngay $R=5,r=2,d=7$), tiếp xúc trong (+ thẻ tính chất 1), ở ngoài nhau (+ Thử ngay $R=3,r=1,d=6$), đựng nhau (+ thẻ tính chất 2). Không chuyển hình của T3 (T3 giữ nguyên).
- k6-b1 T1 · thêm `\cherry` "3 quả đỏ tạo thành tập hợp $A$. Mỗi quả là một phần tử."; thêm dòng cuối thẻ "Thuộc, không thuộc": Giỏ $A$ viết là `$A=\{$\bt{tao}$;$ \bt{dau}$;$ \bt{cherry}$\}$`.
- k6-b1 T3 · thêm `\cherry` "Đọc: $x$ thuộc $\mathbb{N}$ sao cho $1<x<5$." trước thẻ "Viết gọn".
- k6-b3 T2 · thêm `\cherry` "Số lớn thì vẽ tia số không nổi! Đếm chữ số xem." và dời Thử ngay $999$ … $1\,000$ lên trước thẻ quy tắc. Không làm phần đổi chỗ hai số ở câu vừa sức (đổi tham số).
- Không sửa câu lấy sao nào.

Kết quả kiem-tram (0 lỗi; cảnh báo chỉ thuộc hai loại chấp nhận "dòng riêng \[…\]", "màn … chỉ có chữ"):
k9-b11: 0 lỗi · 20 cảnh báo · k9-b12: 0 · 18 · k9-b13: 0 · 13 · k9-b14: 0 · 7 · k9-b15: 0 · 12 · k9-b16: 0 · 21 · k9-b17: 0 · 23 · k6-b1-tram: 0 · 11 · k6-b3-tram: 0 · 14.

### Sửa lời Cherry/hình bị mất · lop6


docs/ban-do-tram/k6-b1-tram.tex, k6-b3-tram.tex: kiem-mat sạch từ đầu, không sửa.

- k6-b4 (trạm Cộng nhẩm): gộp 2 \cherry "Giao hoán…" + "Kết hợp…" thành một \cherry.
- k6-b4 (trạm Tìm x, cuối chat): \cherry "Có ngoặc: coi cả ngoặc…" → \luuy (viết đủ ý: tìm giá trị ngoặc trước, rồi tìm x).
- k6-b5 (trạm Tìm x, cuối chat): \cherry "Có thêm số hạng…" → \luuy (thêm dạng a·x+b=c).
- k6-b6 (trạm Nhân lũy thừa, cuối chat): \cherry "Khác cơ số thì không cộng số mũ…" → \luuy.
- k6-b7 (trạm Lập biểu thức): 2 \cherry cuối chat ("Trừ cả một tổng tiền…" + ví dụ 50−(…)) → một \luuy hai dòng.
- k6-b8 (trạm 1): \cherry "0=5·0 nên 0⋮5" đứng trước \tomtat → \luuy "Số 0 chia hết cho mọi số tự nhiên khác 0. Chẳng hạn…".
- k6-b9 (trạm Tìm chữ số): \cherry "Chia hết cho cả 2 và 5…" (bị đè) → \luuy "Số chia hết cho cả 2 và 5 thì có chữ số tận cùng là 0."; \cherry "Nhiều dấu hiệu…" giữ, gắn Thử ngay.
- k6-b10 (trạm Cột dọc): 2 \cherry "ước nguyên tố" trước \tomtat → một \luuy hai dòng.
- k6-b11 (trạm 1): gộp 2 \cherry thành "Liệt kê ước từng số, lấy phần chung: ƯC(12,18)=…"; dời \tomtat xuống sau Thử ngay (trước câu lấy sao đầu tiên).
- k6-b12 (trạm Cộng trừ nhờ BCNN): \cherry quy đồng 1/6, 1/4 → \luuy "Quy đồng: nhân cả tử và mẫu… với thừa số phụ tương ứng" + phép tính; \cherry "thừa số phụ" gắn vào thẻ đó.
- k6-b13 (trạm 1): gộp 3 \cherry → "Chào \ten! −1;−2;−3;… là số nguyên âm; ℤ là tập hợp các số nguyên."
- k6-b14 (trạm 1): gộp "Chào \ten! Cộng số âm: đi sang trái."
- k6-b16 (trạm 1): gộp "Chào \ten! (−2)·4 là tổng của 4 số −2."
- k6-b16 (trạm Tính nhanh): 2 \cherry "phân phối với phép trừ" + "nhân với 1" → một \luuy (thêm điều kiện a,b,c∈ℤ).
- k6-b17 (trạm 1): gộp "Chào \ten! 4·(−7)=−28 nên (−28):4=−7."
- k6-b18 (trạm 1): gộp "Chào \ten! Ba hình đều đây!"; 3 hình tam giác đều / hình vuông / lục giác đều mỗi hình thêm một \luuy ngắn mô tả (cạnh, góc).
- k6-b18 (trạm Ghép lục giác): hình "đang ghép" (3 tam giác) thêm \luuy "Ghép dần… mới có 3 tam giác, ghép đủ 6 thì được lục giác đều."
- k6-b20 (trạm 1): gộp "Chào \ten! Chu vi: cộng mọi cạnh."
- k6-b20 (trạm Diện tích HCN): gộp 2 \cherry "Diện tích đo bằng cm², m²; ô vuông cạnh 1 cm: 1 cm²."
- k6-b21 (trạm 1): gộp "Chào \ten! Gấp đôi: hai phần khít nhau?"
- k6-b21 (trạm Số trục đối xứng): hình vuông 4 trục bị đè → thêm \luuy "Hình vuông có 4 trục đối xứng: hai đường chéo và hai đường thẳng nối trung điểm hai cạnh đối."
- k6-b22 (trạm 1): gộp "Chào \ten! Quay nửa vòng: vẫn khít?"

Kết quả: kiem-mat Tổng: 0 (lop6/*.tex + 2 file docs); kiem-tram 0 lỗi cả 17 file đã sửa.

### Sửa lời Cherry/hình bị mất · lop7


- k7-b11 trạm 3: dời \tomtat xuống sau Thử ngay (trước câu lấy sao đầu) → cherry "Bước dùng kết quả bước khác thì phải đứng sau." gắn vào Thử ngay.
- k7-b13 trạm 1: gộp "Chào \ten!" + "Lật △MNP lên…" thành một \cherry.
- k7-b13 trạm 2: gộp "Cạnh cùng số gạch thì bằng nhau." + "Đỉnh tương ứng là đỉnh chung của hai cạnh tương ứng." thành một \cherry (trước hình chạm đỉnh).
- k7-b14 trạm 2: gộp "Hai cặp cạnh đã có. Còn góc nào?" + "c.g.c cần góc xen giữa…" thành \cherry{Hai cặp cạnh đã có. Còn góc nào? c.g.c cần góc \textbf{xen giữa}.}
- k7-b16 trạm 2: dời \tomtat xuống sau Thử ngay → cherry "Chưa rõ góc ở đỉnh hay ở đáy thì xét cả hai." gắn vào Thử ngay.
- k7-b16 trạm 3: hai cherry "Tam giác đều cân tại mọi đỉnh…" + "Vậy mỗi góc bằng 180°:3=60°" → đổi thành \luuy{Vì sao mỗi góc của tam giác đều bằng 60°? …}; dời \tomtat xuống sau Thử ngay.
- k7-b17 trạm 1: gộp "Chào \ten!" + "Dữ liệu là số hay là chữ?" thành một \cherry.
- k7-b5 trạm 3: cherry "Số âm: làm tròn số đối…" (bị đè bởi câu lấy sao) → đổi thành \luuy{Muốn làm tròn một số âm, ta làm tròn số đối của nó rồi thêm dấu trừ vào trước kết quả.}
- k7-b6 trạm 1: cherry "Số hữu tỉ viết được thành thập phân hữu hạn hoặc vô hạn tuần hoàn." → \luuy (đủ ý), giữ "Chào \ten!" gắn vào \luuy đó; "Còn số thập phân vô hạn không tuần hoàn?" gắn vào thẻ Số vô tỉ.
- k7-b6 trạm 2: dời \tomtat xuống sau hai Thử ngay → cherry "√2=1,41421… là số vô tỉ." gắn vào Thử ngay √81.
- k7-b7 trạm 3: cherry "Hai số âm: số nào xa 0 hơn thì nhỏ hơn." (trước \tomtat) → đổi thành \luuy{Với hai số thực âm, số nào có giá trị tuyệt đối lớn hơn (điểm biểu diễn xa 0 hơn) thì số đó nhỏ hơn.}
- k7-b8 trạm 1: gộp "Chào \ten!" + "xOy là góc bẹt: 180°." thành một \cherry.
- k7-b8 trạm 2: hai cherry chứng minh đối đỉnh bằng nhau → \luuy{Vì sao? …} đặt ngay sau thẻ tính chất Hai góc đối đỉnh.
- k7-b9 trạm 1: bốn cherry liền nhau → giữ \cherry{Chào \ten!} gắn vào \luuy mới "Đường thẳng c cắt hai đường thẳng a, b tại A, B tạo thành tám góc: bốn góc ở đỉnh A và bốn góc ở đỉnh B."; \cherry{Góc trong: nằm giữa a và b.} gắn vào thẻ So le trong.

### Sửa lời Cherry/hình bị mất · lop8-9

- k8-b11 (Chứng minh hình thang cân): "Tính chất…Dấu hiệu: ngược lại!" giữ trước \quytac; "Hình thang có cân không? Nhìn đường chéo!" dời xuống trước \hinhrieng + \lamhinh.
- k8-b11: ví dụ BDEC (3 cherry + hình) → giữ cherry "Dấu hiệu chỉ dùng được khi đã là hình thang!" + hình, hai câu lập luận chuyển thành \vidu{Tam giác ABC cân tại A, AD=AE… chứng minh BDEC hình thang cân}{…}.
- k8-b12: "Dữ kiện nói gì: cạnh, góc hay đường chéo?" dời xuống trước \hinhrieng phan-loai + \lamhinh.
- k8-b13: hình bình hành đầu bài + cherry gắn với \luuy mới "Hai đường chéo của hình bình hành chưa chắc bằng nhau."
- k8-b14: hình bình hành đầu bài + cherry gắn với \luuy mới "Hai đường chéo của hình bình hành chưa chắc vuông góc với nhau."
- k8-b15: hình chia ba phần + cherry gắn với \luuy mới phát biểu đủ ý (chia AB ba đoạn bằng nhau, kẻ song song BC thì AC cũng chia ba đoạn bằng nhau).
- k8-b18, k8-b19, k8-b20, k8-b4, k8-b7: gộp "Chào \ten!" với câu kế tiếp.
- k8-b5: "Thử lại: 2xy·3x²y=6x³y². Đúng!" → \luuy{Thử lại bằng phép nhân… nên 6x³y²:2xy=3x²y là đúng.}
- k8-b6: cherry "Nhân đa thức: đúng với mọi A, B." + hình khai triển (A−B)(A+B) dời lên trước \congthuc Hiệu hai bình phương.
- k8-b8: cherry "Nhân thử (x+2)(x²−2x+4)…" dời lên trước \luuy (hạng tử giữa là AB).
- k9-b1, k9-b3: gộp "Chào \ten!" (k9-b3 gộp cả 3 câu: "Chào \ten! Lớp có 40 bạn, nam nhiều hơn nữ 4 bạn. Số nam, số nữ: cần hai ẩn!").
- k9-b10: hai cherry cuối chat gộp "Số lớn hơn thì căn bậc ba lớn hơn: 8<10<27 nên 2<∛10<3." đặt trước hình trục số + \lamhinh.
- k9-b2: cherry "0x=0 đúng với mọi x…" dời lên trước \luuy.
- k9-b4 (phương trình tích): "Nhớ: A²−B²… cũng ra tích!" dời lên trước \quytac.
- k9-b4 (ẩn ở mẫu): "Giải (x+2)/(x−1)=2 với x≠1 nhé!" dời lên trước \quytac Bốn bước.
- k9-b7: cherry cuối "Căn nằm ở mẫu thì cần A>0…" → \luuy{1/√A xác định khi A>0: …}.
- k9-b9 (đưa ra ngoài): "Chọn số chính phương lớn nhất…" dời trước Thử ngay √50; "Không cộng số dưới căn…" → \luuy (có √12+√3≠√15).
- k9-b9 (đưa vào trong): gộp "Muốn so sánh, đưa thừa số vào trong căn: số dưới căn lớn hơn thì căn lớn hơn."; "Có dấu trừ thì ngược lại…" → \luuy{Có dấu trừ thì chiều so sánh ngược lại: √18<√20 nên −√20<−√18.}
- k9-b9 (trục căn): cherry + hình 6/√3 dời xuống sau \dinhnghia liên hợp, ngay trước \quytac Trục căn thức ở mẫu.
