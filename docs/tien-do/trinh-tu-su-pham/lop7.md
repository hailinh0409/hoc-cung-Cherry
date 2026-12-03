# Soát trình tự sư phạm · Toán 7 (KNTT) · trạm chat

Soát 01/12/2026. File `hoc-cung-cherry/ngan-hang/tram/lop7/k7-b1.tex` … `k7-b19.tex`. Chỉ soát phần chat của trạm (từ `\begin{tram}` tới câu lấy sao đầu tiên), bỏ qua `\begin{lythuyet}` và câu lấy sao. `\tomtat` chỉ hiện ở trang Tóm tắt nên lỗi trong đó ghi là nhẹ.

Mã bài trong file khớp SGK KNTT 7 tập 1: Ch I B1–B4, Ch II B5–B7, Ch III B8–B11, Ch IV B12–B16, Ch V B17–B19.

## Bảng đếm

| Mục | Số |
|---|---|
| Bài | 19 |
| Trạm | 76 |
| **A** (thẻ hoặc lời Cherry nêu kiến thức trước mọi bước học sinh thử, quan sát) | **29** |
| A\* (có thao tác trước, nhưng thao tác chỉ áp dụng luật Cherry vừa nói, hoặc thẻ mới thứ hai không có bước thử riêng) | 15 |
| **B** (dùng ý, thuật ngữ, kí hiệu chưa học) | **14** (4 nặng, 10 nhẹ) |
| **C** (tình huống mở bài dùng thuật ngữ chưa biết) | **1** (cần thầy xác nhận) |
| Trạm sạch lỗi A, A\* | 34 / 76 |

Lỗi A theo bài: B2 4/4 · B3 1/4 · B4 1/5 · B5 1/3 · B6 2/4 · B7 1/4 · B8 1/4 · B9 2/3 · B11 2/3 · B13 1/6 · B15 1/5 · B16 2/5 · **B17 3/3 · B18 4/4 · B19 3/3** · B1, B10, B12, B14 0.

Kí hiệu: d = dòng trong file `.tex`.

## Nhận xét chung

- Lỗi A là **khuôn mẫu**, nhưng không phải ở mọi trạm. Nó lặp đúng một dạng: `\cherry{một câu nêu luật}` → thẻ → Thử ngay. Dạng này gặp ở trạm không có hình mẫu tương tác cho chủ đề đó (cộng trừ nhân chia, bỏ ngoặc, chu kì, máy tính, thống kê). Trạm có `\hinhrieng` + `\lamhinh` thì thường để học sinh chạm, kéo trước rồi mới ra thẻ.
- Chương V (B17–B19) và Bài 2 lỗi 100% trạm.
- Lỗi phụ hay gặp (A\*): Cherry nói luôn kết luận trước khi cho thao tác ("Hai góc ở đáy luôn bằng nhau.", "Ngược với Bài 9, song song thì…"). Khi đó thao tác chỉ còn là áp dụng, không còn là khám phá.
- Lỗi B hay gặp: lệnh `\lamhinh` dùng thuật ngữ trước thẻ định nghĩa ngay dưới nó ("Chạm tia phân giác", "Chạm góc xen giữa", "để dùng c.g.c"). Cách sửa chung là lệnh nói bằng tính chất, còn tên thuật ngữ để trong lời khen.

## Danh sách theo bài

### k7-b1 · Tập hợp các số hữu tỉ
- k7-b1 · T2 (Biểu diễn số hữu tỉ trên trục số) · A\* · d88 · `\cherry{Mẫu là $2$ thì chia mỗi đoạn đơn vị thành $2$ phần bằng nhau.}` nói luôn cách làm trước khi kéo thẻ · Đổi d88 thành `\cherry{Đặt $-\dfrac{3}{2}$ và $\dfrac{1}{2}$ lên trục. Mỗi đoạn đơn vị chia mấy phần?}`. Thêm Thử ngay ngay sau: đúng "$2$ phần" (lời "Mẫu là $2$."), sai "$3$ phần" (lời "Mẫu là mấy?"). Rồi mới đến hình d89.

### k7-b2 · Cộng, trừ, nhân, chia số hữu tỉ
- k7-b2 · T1 (Cộng, trừ số hữu tỉ) · A · d24 · câu hỏi thùng gạo xong ra ngay `\quytac{Cộng, trừ}` · Chèn trước d24 hai Thử ngay. (1) "$2{,}5$ viết thành phân số mẫu $4$?" đúng $\dfrac{10}{4}$ (lời "$2{,}5=\dfrac{5}{2}=\dfrac{10}{4}$."), sai $\dfrac{25}{4}$. (2) "$\dfrac{10}{4}-\dfrac{3}{4}=\;?$" đúng $\dfrac{7}{4}$ (lời "Cùng mẫu, trừ hai tử, giữ mẫu như lớp 6."). Sau đó mới đến thẻ quy tắc.
- k7-b2 · T2 (Nhân, chia số hữu tỉ) · A · d90 · thẻ là dòng đầu trạm, và thẻ dùng "số nghịch đảo" trước `\luuy` định nghĩa ở d92 · Chèn trước d90 Thử ngay "$-\dfrac{2}{3}\cdot\dfrac{5}{7}=\;?$", đúng $-\dfrac{10}{21}$ (lời "Nhân tử với tử, mẫu với mẫu như phân số lớp 6."). Đưa `\luuy` số nghịch đảo (d92) lên trước `\quytac`.
- k7-b2 · T3 (Tính hợp lí với số hữu tỉ) · A · d163 · `\tinhchat{Tính nhanh}` là dòng đầu trạm · Chèn trước d163 Thử ngay "$\dfrac{2}{5}\cdot\dfrac{3}{7}+\dfrac{2}{5}\cdot\dfrac{4}{7}$. Cách nào nhanh hơn?". Đúng "Đặt $\dfrac{2}{5}$ ra ngoài, trong ngoặc được $1$". Sai "Tính từng tích rồi cộng" (lời "Làm được, nhưng phải quy đồng. Có thừa số chung không?"). Rồi thẻ. Bỏ `\vidu` d164 vì trùng.
- k7-b2 · T4 (Giải bài toán thực tiễn) · A (nhẹ) · d230 · `\luuy{Muốn tìm $\dfrac{m}{n}$ của số $a$…}` là dòng đầu trạm · Chèn trước d230 `\cherry{Chai $1{,}5$ lít, uống $\dfrac{1}{3}$ chai.}` và Thử ngay "Đã uống mấy lít?". Đúng $0{,}5$ (lời "$1{,}5\cdot\dfrac{1}{3}=0{,}5$."), sai $1{,}5-\dfrac{1}{3}$ (lời "$\dfrac{1}{3}$ chai, không phải $\dfrac{1}{3}$ lít!"). Rồi `\luuy`.

### k7-b3 · Lũy thừa với số mũ tự nhiên
- k7-b3 · T4 (Rút gọn biểu thức có lũy thừa) · A · d208 · `\quytac{Đưa về cùng cơ số}` là dòng đầu trạm · Chèn trước d208 `\cherry{$4^3:2^5$ khác cơ số. Làm sao đây?}` và Thử ngay "$4$ viết thành lũy thừa cơ số $2$?". Đúng $2^2$, sai $2^4$ (lời "$2^4=16$ rồi!"). Rồi thẻ.

### k7-b4 · Thứ tự thực hiện phép tính. Quy tắc chuyển vế
- k7-b4 · T2 (Bỏ dấu ngoặc với số hữu tỉ) · A · d91 · `\quytac{Bỏ ngoặc}` là dòng đầu trạm · Chèn trước d91 Thử ngay "$\dfrac{1}{2}-\left(\dfrac{1}{3}-\dfrac{1}{4}\right)$ bằng biểu thức nào?". Đúng $\dfrac{1}{2}-\dfrac{1}{3}+\dfrac{1}{4}$ (lời "Tính thử, cả hai cùng bằng $\dfrac{5}{12}$."). Sai $\dfrac{1}{2}-\dfrac{1}{3}-\dfrac{1}{4}$ (lời "Tính thử được $-\dfrac{1}{12}$, khác $\dfrac{5}{12}$!"). Rồi thẻ.
- k7-b4 · T5 (Tìm x bằng quy tắc chuyển vế) · B · d288 · "Có **hệ số** trước $x$…" ("hệ số" học ở Ch VII, đa thức) · Đổi thành `\cherry{Có số nhân với $x$ thì chuyển vế xong rồi chia.}`

### k7-b5 · Số thập phân vô hạn tuần hoàn
- k7-b5 · T1 (Viết phân số thành số thập phân) · A\* · d21–22 · hỏi "chia $3$ cốc thì mỗi cốc mấy lít?" rồi thẻ trả lời ngay, học sinh chưa được chia thử · Chèn giữa d21 và d22 Thử ngay "Chia $2:3$. Phép chia có dừng không?". Đúng "Không, chữ số $6$ lặp lại mãi" (lời "$2:3=0{,}666\ldots$"). Sai "Có, được $0{,}6$" (lời "$0{,}6\cdot 3=1{,}8$, chưa đủ $2$!").
- k7-b5 · T2 (Nhận ra chu kì) · A · d83 · `\dinhnghia{Chu kì}` là dòng đầu trạm · Chèn trước d83 Thử ngay "$\dfrac{3}{11}=0{,}272727\ldots$ Nhóm chữ số nào lặp lại mãi?". Đúng $27$. Sai $2$ (lời "$2$ có đứng liền nhau mãi không?"). Sai $72$ (lời "Nhóm lặp bắt đầu ngay sau dấu phẩy."). Rồi thẻ.

### k7-b6 · Số vô tỉ. Căn bậc hai số học
- k7-b6 · T1 (Nhận ra số vô tỉ) · A · d18–20 · câu hỏi vườn $10\,\text{m}^2$ xong ra ngay `\luuy` + `\dinhnghia{Số vô tỉ}` · Chèn sau d17 Thử ngay "Cạnh $x$ thì $x\cdot x=10$. Biết $3{,}1\cdot 3{,}1=9{,}61$ và $3{,}2\cdot 3{,}2=10{,}24$. Cạnh nằm giữa?". Đúng "$3{,}1$ và $3{,}2$". Tiếp theo `\cherry{Tính tiếp được $x=3{,}16227766\ldots$, không có nhóm chữ số nào lặp lại.}`, rồi mới đến `\luuy` d18 và thẻ.
- k7-b6 · T1 · B (nhẹ, trang Tóm tắt) · d27 · `\tomtat` nêu $\sqrt{2}$ trước trạm 2 dạy căn · Bỏ "$\sqrt{2}=1{,}41421\ldots$" khỏi tóm tắt trạm 1. Trạm 2 đã có ý này ở `\luuy` d100.
- k7-b6 · T3 (Tính căn bậc hai bằng máy tính) · A · d157 · `\quytac{Bấm máy}` là dòng đầu trạm · Chèn trước d157 Thử ngay "Bấm $\sqrt{\square}$, $5$, $=$. Máy hiện $2{,}2360679\ldots$ Làm tròn đến hàng phần trăm?". Đúng $2{,}24$. Rồi thẻ. Bỏ `\vidu` d158 vì trùng.
- k7-b6 · T3 · B (nhẹ, trang Tóm tắt) · d163 · "làm tròn đến hàng (hoặc **độ chính xác**)": độ chính xác học ở Bài 7 trạm 4 · Bỏ "(hoặc độ chính xác)".

### k7-b7 · Tập hợp các số thực
- k7-b7 · T1 (Phân loại số thực) · B · d17–18 · hình hai vùng gắn nhãn $\mathbb{R}$ trước thẻ định nghĩa $\mathbb{R}$ ở d23 · Hình đầu đổi sang `phan-loai` với `o=Hữu tỉ: …; o=Vô tỉ: …`, lệnh "Phân loại số!". Sau thẻ d23 mới hiện hình hai vùng $\mathbb{R}$, $\mathbb{Q}$ để củng cố.
- k7-b7 · T2 (So sánh và sắp xếp số thực) · B (nặng) · d91 · `\luuy` dùng "giá trị tuyệt đối", trong khi trạm 3 (d161) mới định nghĩa · Đổi thành `\luuy{Với hai số thực âm, số nào có điểm biểu diễn xa điểm $0$ hơn thì số đó nhỏ hơn.}`
- k7-b7 · T4 (Làm tròn theo độ chính xác) · A · d226–227 · Cherry nêu "sai lệch không quá $0{,}05$" rồi ra ngay thẻ · Đưa hình d228 lên đầu trạm, lệnh đổi thành "$\sqrt{3}=1{,}732\ldots$ Làm tròn đến hàng phần mười!" (khen "$\approx 1{,}7$, lệch $0{,}032$."). Tiếp Thử ngay "Làm tròn đến hàng phần mười thì lệch nhiều nhất bao nhiêu?". Đúng $0{,}05$ (lời "Nửa đơn vị hàng phần mười."), sai $0{,}1$. Sau đó mới đến d226 và thẻ.

### k7-b8 · Góc ở vị trí đặc biệt. Tia phân giác
- k7-b8 · T2 (Nhận ra hai góc đối đỉnh) · A\* · d85 · `\tinhchat` "đối đỉnh thì bằng nhau" hiện ngay sau bước nhận dạng, học sinh chưa tính · Chèn trước d85 Thử ngay "$\widehat{xOy}=50^\circ$. Tính $\widehat{x'Oy'}$.". Đúng $50^\circ$ (lời "$\widehat{yOx'}=180^\circ-50^\circ=130^\circ$, nên $\widehat{x'Oy'}=180^\circ-130^\circ=50^\circ$."). Rồi thẻ. `\luuy` d86 khi đó có thể bỏ.
- k7-b8 · T3 (Nhận ra tia phân giác) · B (nhẹ) · d143 · lệnh "Chạm **tia phân giác**…" đứng trước thẻ d147 · Lệnh đổi thành "Chạm tia chia $\widehat{xOy}$ thành hai góc bằng nhau!", khen "Chuẩn! $Oz$ là tia phân giác của $\widehat{xOy}$."
- k7-b8 · T4 (Vẽ tia phân giác) · A · d208–210 · Cherry nói luôn "Đo, chia đôi, rồi vẽ.", hình tĩnh, rồi thẻ · Chèn trước d210 Thử ngay "$\widehat{xOy}=64^\circ$. Vẽ tia phân giác $Oz$ thì $\widehat{xOz}$ bằng?". Đúng $32^\circ$ (lời "Chia đôi, $64^\circ:2=32^\circ$."), sai $64^\circ$. Rồi thẻ. Bỏ d208.

### k7-b9 · Hai đường thẳng song song và dấu hiệu nhận biết
- k7-b9 · T1 (Gọi tên các cặp góc) · C (cần xác nhận) · d20 · "Đo góc nào để biết $a\parallel b$?": kí hiệu $\parallel$ tới trạm 2 (tóm tắt d89) mới giới thiệu. Nếu lớp 6 chưa dùng kí hiệu này thì · đổi thành "…để biết $a$, $b$ song song?"
- k7-b9 · T1 · A · d21–24 · `\luuy` tám góc + hai `\dinhnghia` đứng ngay sau câu hỏi · Đưa hình d26 lên trước d21 với lệnh "Chạm các góc nằm giữa $a$ và $b$!" (đúng là 4 góc trong). Rồi d22, rồi các định nghĩa. Sau đó mới đến lệnh tìm góc đồng vị d27.
- k7-b9 · T1 · A\* · d37 · `\tinhchat{Cặp góc bằng nhau}` không có bước thử · Chèn trước d37 Thử ngay "Một cặp so le trong cùng bằng $50^\circ$. Mỗi góc của cặp so le trong kia bằng?". Đúng $130^\circ$ (lời "Mỗi góc kề bù với một góc $50^\circ$.").
- k7-b9 · T2 (Dùng dấu hiệu so le trong, đồng vị) · A · d81–82 · Cherry + thẻ dấu hiệu là hai dòng đầu trạm · Đưa hình d85 lên trước. Thử ngay "$c$ tạo với $a$ và $b$ hai góc so le trong cùng $50^\circ$, tạo với $d$ góc $55^\circ$. Kéo dài mãi, đường nào không cắt $b$?" đúng $a$. Rồi thẻ, rồi d83.
- k7-b9 · T3 (Vẽ đường thẳng song song) · B · d154 · `\luuy` "vẽ $c\perp a$ rồi $b\perp c$ thì $b\parallel a$": đây là tính chất ở Bài 10 trạm 4 · Thêm căn cứ đã học: "Khi đó hai góc đồng vị cùng bằng $90^\circ$ nên $b\parallel a$."

### k7-b10 · Tiên đề Euclid. Tính chất hai đường thẳng song song
- k7-b10 · T2 (Dùng tính chất góc khi có song song) · A\* · d77 · Cherry nói luôn kết luận trước khi chạm · Đổi d77 thành `\cherry{$a\parallel b$. Góc nào ở $B$ bằng $48^\circ$?}`. Lời khen d80 đổi thành "Chuẩn! Song song thì so le trong, đồng vị bằng nhau."
- k7-b10 · T4 (Song song, vuông góc bắc cầu) · A\* · d217 · thẻ có 3 tính chất, nhưng hình chỉ cho khám phá tính chất thứ 3 · Chèn trước d217 Thử ngay "$a\parallel c$, $b\parallel c$. Nếu $a$ cắt $b$ tại $M$ thì qua $M$ có mấy đường thẳng song song với $c$?". Đúng "Hai, trái tiên đề Euclid" (lời "Vậy $a$ không cắt $b$, nên $a\parallel b$.").

### k7-b11 · Định lí và chứng minh định lí
- k7-b11 · T1 (Tách giả thiết và kết luận) · A · d18, d20 · `\dinhnghia{Định lí}` đứng trước cả câu hỏi của Minh (d19). `\quytac{Nếu… thì…}` theo ngay sau · Đưa d19 lên trước d18, kèm Thử ngay "'Hai góc đối đỉnh thì bằng nhau' có được từ đâu?". Đúng "Suy ra từ hai góc kề bù (Bài 8)". Rồi `\dinhnghia`. Đưa hình d22 lên trước `\quytac`, lệnh đổi thành "Tô phần cho trước và phần suy ra!". Sau đó mới đến `\quytac` gọi tên GT, KL.
- k7-b11 · T3 (Sắp xếp các bước chứng minh) · A · d139 · `\dinhnghia{Chứng minh định lí}` hiện trước mọi bước thử · Đưa Thử ngay d148–152 (Minh đo $5$ lần, cần gì để chắc) lên trước d139. Rồi thẻ, d140, `\vidu`, Thử ngay căn cứ.

### k7-b12 · Tổng các góc trong một tam giác
- k7-b12 · T1 (Tính góc thứ ba) · A\* · d18 · lệnh "Chạm góc bằng $70^\circ$" có gợi ý "Ba góc cộng lại bằng $180^\circ$", tức là dùng định lí trước khi học sinh khám phá · Chèn trước hình d17 hai Thử ngay. (1) "Tam giác có ba góc $50^\circ$, $60^\circ$, $70^\circ$. Tổng?" đúng $180^\circ$. (2) "Tam giác có ba góc $90^\circ$, $30^\circ$, $60^\circ$. Tổng?" đúng $180^\circ$. Tiếp `\cherry{Cắt ba góc ghép lại, luôn được góc bẹt!}`. Rồi `\tinhchat`, sau đó mới đến hình d17 (gợi ý giữ nguyên).

### k7-b13 · Hai tam giác bằng nhau. Trường hợp c.c.c
- k7-b13 · T1 (Tìm phần tương ứng) · B (nhẹ) · d21 · "Chạm cạnh **tương ứng**…" trước thẻ d25 · Lệnh đổi thành "…Chạm cạnh trùng với $AB$!", khen "Chuẩn! $AB$ và $MN$ là hai cạnh tương ứng."
- k7-b13 · T2 (Viết kí hiệu đúng thứ tự) · A · d77 · `\dinhnghia{Hai tam giác bằng nhau}` là dòng đầu trạm · Chèn trước d77 Thử ngay "$\triangle ABC$ và $\triangle MNP$ chồng khít. Cạnh $AB$ và cạnh $MN$ thế nào?". Đúng "Bằng nhau" (lời "Chồng khít thì trùng nhau."). Rồi thẻ.
- k7-b13 · T4 (Nhận đủ 3 cặp cạnh) · A\* · d214–222 · Cherry và lệnh mặc nhiên "cần 3 cặp cạnh" khi c.c.c chưa phát biểu · Chèn trước d214 Thử ngay "Hai bạn cùng vẽ tam giác có ba cạnh $3$ cm, $4$ cm, $5$ cm. Hai hình có chồng khít không?". Đúng "Có". Rồi `\tinhchat` c.c.c, sau đó mới đến d214 và hình tìm cạnh chung.

### k7-b14 · Trường hợp c.g.c và g.c.g
- k7-b14 · T1 (Nhận ra góc xen giữa) · B (nhẹ) · d21 · "Chạm **góc xen giữa**…" trước thẻ d24 · Lệnh đổi thành "Chạm góc tạo bởi $BA$ và $BC$!", khen "Chuẩn! $\widehat{B}$ là góc xen giữa $BA$, $BC$."
- k7-b14 · T2 (Dùng trường hợp c.g.c) · A\* · d79 · Cherry nêu luôn "c.g.c cần góc xen giữa"; chưa có bước thấy vì sao đủ · Chèn trước d79 Thử ngay "Hai bạn cùng vẽ tam giác có hai cạnh $3$ cm, $4$ cm và góc xen giữa $60^\circ$. Hai hình có chồng khít không?". Đúng "Có". Đổi d79 thành `\cherry{Hai cặp cạnh bằng nhau rồi. Thêm cặp góc nào?}`.
- k7-b14 · T2 · B · d79, d82 · tên "c.g.c" dùng trong lời và lệnh trước thẻ d87 · Lệnh đổi thành "Chạm cặp góc xen giữa hai cạnh có gạch!".
- k7-b14 · T3 (Nhận ra cạnh và hai góc kề) · B (nhẹ) · d151 · "hai góc **kề** cạnh $BC$" trước thẻ d153 · Đổi thành "Chạm hai góc ở hai đầu cạnh $BC$!"
- k7-b14 · T4 (Dùng trường hợp g.c.g) · A\* · d208–214 · như T2: chưa có bước vẽ thử · Chèn Thử ngay "Hai bạn cùng vẽ tam giác có cạnh $4$ cm, hai góc kề $40^\circ$, $60^\circ$. Chồng khít không?" trước d208.
- k7-b14 · T4 · B · d211 · lệnh "để dùng **g.c.g**" trước thẻ d214 · Đổi thành "Chạm cặp góc kề cạnh có gạch, ở đầu kia!"

### k7-b15 · Các trường hợp bằng nhau của tam giác vuông
- k7-b15 · T1 (Gọi tên cạnh huyền, cạnh góc vuông) · A · d18 · `\dinhnghia` hiện ngay sau câu cột cờ · Đưa hình d20 lên trước d18, lệnh "Chạm cạnh đối diện góc vuông $H$ của $\triangle AHB$!", khen "Chuẩn! $AB$ là cạnh huyền.". Rồi thẻ.
- k7-b15 · T5 (Cạnh huyền – cạnh góc vuông) · A\* · d264 · thẻ không suy ra được từ c.g.c, g.c.g, và trước thẻ không có bước thử · Chèn trước d264 Thử ngay "Hai bạn cùng vẽ tam giác vuông có cạnh huyền $5$ cm, một cạnh góc vuông $3$ cm. Chồng khít không?". Đúng "Có".

### k7-b16 · Tam giác cân. Đường trung trực
- k7-b16 · T1 (Nhận biết tam giác cân) · A · d17 · `\dinhnghia{Tam giác cân}` ngay sau câu giếng · Chèn trước d17 hình tam giác $ABC$ có gạch $AB=AC$, lệnh "Chạm hai cạnh bằng nhau!", khen "Chuẩn! Tam giác có hai cạnh bằng nhau là tam giác cân.". Rồi thẻ. Ghi thêm: d16 gọi giếng là $A$, d276 gọi là $M$, nên thống nhất một tên.
- k7-b16 · T2 (Tính góc trong tam giác cân) · A\* · d75 · `\cherry{Hai góc ở đáy luôn bằng nhau.}` nói trước khi chạm · Đổi d75 thành `\cherry{Gấp tam giác cân theo tia phân giác góc $A$ thì $B$ trùng $C$.}`. Thêm Thử ngay "$\widehat{B}$ so với $\widehat{C}$?", đúng "Bằng nhau". Rồi hình d77.
- k7-b16 · T3 (Chứng minh tam giác cân) · A · d143–144 · hỏi "Hai góc bằng nhau thì sao?" rồi ra thẻ ngay · Đưa hình d147 lên trước d144. Thử ngay "$\widehat{B}=\widehat{C}$. Gấp cho $B$ trùng $C$, $AB$ so với $AC$?", đúng "Bằng nhau". Rồi `\tinhchat`.
- k7-b16 · T3 · A\* · d150 · `\dinhnghia{Tam giác đều}` chen vào giữa, không có bước thử · Chèn trước d150 Thử ngay "Tam giác có ba cạnh bằng nhau. Mỗi góc bằng?". Đúng $60^\circ$ (lời "Cân tại mọi đỉnh nên ba góc bằng nhau, $180^\circ:3=60^\circ$."). Khi đó `\luuy` d151 có thể bỏ.
- k7-b16 · T4 (Nhận ra đường trung trực) · A\* · d207 · Cherry đọc luôn định nghĩa trước khi chạm · Đổi thành `\cherry{Đường nào vừa vuông góc với $AB$, vừa đi qua trung điểm $M$?}`
- k7-b16 · T4 · B (nhẹ) · d210 · lệnh "Chạm **đường trung trực**…" trước thẻ d213 · Đổi thành "Chạm đường đó!", khen "Chuẩn! Đó là đường trung trực của $AB$."
- k7-b16 · T5 (Dùng tính chất đường trung trực) · A\* (nhẹ) · d268 · chiều đảo trong thẻ chưa có bước thử, mà Thử ngay cuối trạm (d276) lại dùng chiều đảo · Chèn trước d268 Thử ngay (cùng hình) "Điểm $N$ có $NA=NB$. $N$ có nằm trên $d$ không?", đúng "Có".

### k7-b17 · Thu thập và phân loại dữ liệu
- k7-b17 · T1 (Phân loại dữ liệu) · A · d17 · `\dinhnghia` định lượng, định tính ngay sau câu căng tin · Đưa hình phiếu của Bình (d20–23) lên trước d17, lệnh "Chạm các mục ghi bằng số!", khen "Chuẩn! Đó là dữ liệu định lượng.". Rồi thẻ. Ghi thêm: câu mở d16 "Nên hỏi ai?" là nội dung trạm 3, nên trạm 1 có thể hỏi "Phiếu ghi những gì?"
- k7-b17 · T2 (Chọn cách thu thập) · A · d81 · `\quytac` là dòng đầu trạm · Chèn trước d81 Thử ngay "Muốn biết món các bạn thích, làm thế nào?". Đúng "Phát phiếu hỏi", sai "Đo, cân từng bạn". Rồi thẻ.
- k7-b17 · T3 (Đánh giá tính đại diện) · A · d135 · `\dinhnghia{Tính đại diện}` ngay đầu trạm · Đưa Thử ngay d138–141 (chỉ hỏi lớp 7A) lên trước d135.
- k7-b17 · T3 · B · d138, d142 · "**Mẫu** có đại diện không?": khái niệm mẫu thống kê chưa dạy ở lớp 7 · Đổi thành "Dữ liệu thu được có đại diện cho cả trường không?"

### k7-b18 · Biểu đồ hình quạt tròn
- k7-b18 · T1 (Đọc biểu đồ hình quạt tròn) · A · d20 · `\dinhnghia` hiện trước hình · Đưa hình d21 và lệnh d22 lên trước d20. Thêm Thử ngay "Bốn phần cộng lại được?", đúng $100\%$. Rồi thẻ.
- k7-b18 · T2 (Tính số lượng từ tỉ lệ) · A · d98–99 · Cherry + `\quytac` là hai dòng đầu trạm · Chèn trước d98 Thử ngay "Lớp $40$ bạn, $25\%$ đi bộ, tức là $\dfrac{1}{4}$ lớp. Mấy bạn đi bộ?". Đúng $10$ (lời "$40\cdot\dfrac{1}{4}=10$, như tìm phân số của một số."). Rồi thẻ, bỏ `\vidu` d100 vì trùng.
- k7-b18 · T3 (Hoàn thiện biểu đồ) · A · d183–184 · Cherry + `\quytac` đầu trạm · Đưa Thử ngay d185–189 lên trước d183 (học sinh tự suy từ "cả hình tròn $100\%$" đã học ở T1). Rồi thẻ.
- k7-b18 · T4 (Rút ra nhận xét) · A (nhẹ) · d263–264 · Cherry + `\luuy` đầu trạm · Đưa hình d265–266 (chạm phần nhỏ nhất) lên trước d263. Rồi `\luuy`.

### k7-b19 · Biểu đồ đoạn thẳng
- k7-b19 · T1 (Đọc biểu đồ đoạn thẳng) · A · d18 · `\dinhnghia` hiện trước hình · Đưa hình d19 và lệnh d20 lên trước d18. Thêm Thử ngay "Mỗi điểm cho biết gì?", đúng "Nhiệt độ tại một mốc giờ". Rồi thẻ.
- k7-b19 · T2 (Vẽ biểu đồ đoạn thẳng) · A · d109–110 · bốn bước nêu ngay đầu trạm · Đưa hình d111–113 (đặt điểm) lên trước d109. Thêm Thử ngay d114 "Xác định xong các điểm, bước tiếp theo là". Rồi `\quytac`.
- k7-b19 · T3 (Nhận ra xu hướng) · A · d172–173 · Cherry + `\luuy` đầu trạm · Chèn trước d172 Thử ngay "Tháng 5 là $120$ mm, tháng 6 là $180$ mm. Đoạn nối hai điểm đi lên hay đi xuống?", đúng "Đi lên". Rồi `\luuy`.

## Trạm không có lỗi A, A\*, B, C
B1 T1, T3, T4 · B3 T1–T3 · B4 T1, T3, T4 · B5 T3 · B6 T2, T4 · B7 T3 · B8 T1 · B10 T1, T3 · B11 T2 · B12 T2, T3 · B13 T3, T5, T6 · B14 T5 · B15 T2–T4.
