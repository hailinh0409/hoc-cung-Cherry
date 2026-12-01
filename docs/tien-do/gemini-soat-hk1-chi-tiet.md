# Gemini soát HK I: chi tiết sư phạm và độ hấp dẫn từng bài

Bản ghi đầy đủ của phiên gemini-soat (01/12/2026). Bản tóm tắt và đề xuất ở [gemini-soat-hk1.md](gemini-soat-hk1.md).
Kí hiệu: [Đ] Gemini đúng (đã kiểm trên file) · [S] Gemini sai · [?] cần thầy quyết. dN = dòng N của file .tex. SP = sư phạm, HD = hấp dẫn (điểm Gemini, thang 5).
## k6-b3 Thứ tự trong tập hợp các số tự nhiên · SP 3.5 · HD 3.5 · KT nặng 0 / nhẹ 4
- [Đ·nhẹ] T2 d83 `\quytac{So sánh}` thiếu đối tượng → "Trong hai số tự nhiên khác nhau, số nào có nhiều chữ số hơn thì lớn hơn. \\ Hai số tự nhiên có cùng số chữ số: so từng cặp chữ số cùng hàng, từ trái sang phải; ở cặp khác nhau đầu tiên, số có chữ số lớn hơn thì lớn hơn."
- [Đ·nhẹ] T3 d139 `\quytac{Liền trước, liền sau}` → "Với số tự nhiên $a$: số liền sau của $a$ là $a+1$. \\ Số liền trước của $a$ ($a\ne 0$) là $a-1$. …"
- [Đ·nhẹ] T4 d239 lời giải "$x\le 3$ nghĩa là $x<4$" chỉ đúng trong ℕ → "Vì $x\in\mathbb N$ nên $x\le 3$ nghĩa là $x<4$. …"
- [Đ·nhẹ] T1 d27 ví dụ "$3$ ở bên trái $6$" → "điểm $3$ ở bên trái điểm $6$".
- (Gemini xếp NẶNG cả 3 mục đầu; hạ xuống nhẹ vì cả bài trong ℕ, nhưng vẫn vi phạm luật "mệnh đề đủ ý".)
- SP: kí hiệu $\le$ dùng trước khi dạy (lời giải T2 d128; `\lamhinh` T4 d190 hỏi $3\le x\le 5$ trước thẻ d193) → đưa thẻ $\le,\ge$ lên trước hình T4. Đ/S cuối T3 hỏi "không có số tự nhiên lớn nhất", "giữa hai số tự nhiên…" chưa dạy. Chưa lường lỗi quên số $0$ ($x\le 3$).
- HD: T3 không có lời Cherry, T4 vào thẳng hình; T2 không có hình; mạch "vé khu vui chơi" đứt ở T2–T3; kết bài không khép tình huống.

## k6-b2 Cách ghi số tự nhiên · SP 4 · HD 3.5 · KT nặng 1 / nhẹ 2
- [Đ·nặng] T1 d37 phương án $30\,520$: `\sai{Mỗi lớp phải đủ ba chữ số.}` mâu thuẫn thẻ "Tách lớp" (lớp ngoài cùng trái có thể ít hơn ba chữ số) → `\sai{Lớp nghìn là "ba trăm linh năm": $305$.}`
- [Đ·nhẹ] T4 d212 `\dinhnghia{Chữ số La Mã}` gọi cả IV, IX là "chữ số" → đổi tiêu đề "Số La Mã từ $1$ đến $30$": "Dùng ba chữ số $\mathrm I=1$, $\mathrm V=5$, $\mathrm X=10$ và hai thành phần đặc biệt $\mathrm{IV}=4$, $\mathrm{IX}=9$. …"
- [Đ·nhẹ] T4 d213 `\luuy` thiếu "V không viết lặp, không đứng trước X" trong khi Đ/S d260 hỏi $\mathrm{VX}$ → thêm "$\mathrm V$ chỉ viết một lần, không đứng trước $\mathrm X$."
- [S] T2 d90 "bỏ chữ số hàng đơn vị thì được số chục" thiếu điều kiện số có ≥ 2 chữ số: quá khắt khe, bỏ.
- SP: quy tắc hệ thập phân "cứ 10 đơn vị ở một hàng = 1 đơn vị hàng liền trước" chỉ có ở khối lythuyet d12, chat không có → thêm vào thẻ T2. $\overline{abc}$ T3 xuất hiện chỉ một thẻ rồi vào Đ/S $\overline{ab0}=10\cdot\overline{ab}$; chưa có Thử ngay cho $\overline{ab}$. Lỗi đọc "lăm/năm" chưa lường.
- HD: T4 không hình, dồn 2 thẻ + 3 Thử ngay; Thử ngay "tiền điện" đặt giữa mạch La Mã T4 làm gãy mạch (dời về cuối T1 hoặc cuối bài); T3 lặp hình `hang-lop` y T1.

## k6-b4 Phép cộng và phép trừ số tự nhiên · SP 3.5 · HD 3.5 · KT nặng 0 / nhẹ 2
- [Đ·nhẹ] T1 d23 `\quytac{Nhóm cho tròn trăm}` chỉ gọi tên "giao hoán, kết hợp", không ghi đẳng thức, trong khi câu d66 bắt nhận ra $a+b=b+a$; "cộng với 0" ($a+0=a$, phương án d66) cũng chưa có trong chat → "Với mọi số tự nhiên $a,b,c$: $a+b=b+a$ (giao hoán); $(a+b)+c=a+(b+c)$ (kết hợp); $a+0=0+a=a$. Nhờ đó ta đổi chỗ, nhóm các số hạng cho tròn chục, tròn trăm."
- [Đ·nhẹ] T3 d154 `\quytac{Tìm $x$}` thiếu đối tượng → "Với các số tự nhiên: $x+a=b$ thì $x=b-a$; …". (Gemini đòi thêm "$b\ge a$", "$a\ge b$": [S] không cần — có $x$ tự nhiên thì điều kiện tự thỏa.)
- [S] T2 d94 `\luuy` đòi thêm "$a\ge b$, $k\in\mathbb N$": thẻ d89 ngay trên đã nêu, bỏ.
- SP: `\luuy` tìm $x$ có ngoặc (d163) không có ví dụ, không Thử ngay → thêm Thử ngay $50-(x+10)=15$. Thiếu Thử ngay dạng $x-a=b$. Lời nhắc d224 (phương án $43$) nên chỉ đúng lỗi "trừ có nhớ $150-117$". Câu Đ/S T2 dùng mẹo "trừ tròn trăm rồi cộng bù" chưa dạy.
- HD: chỉ T2 có hình; T2, T4 vào thẳng không lời dẫn; T3 mở bằng đẳng thức khô → câu đố "Nghĩ một số, cộng 3 được 10".

## k6-b5 Phép nhân và phép chia số tự nhiên · SP 3.5 · HD 3.5 · KT nặng 0 / nhẹ 2
- [Đ·nhẹ] T1 d24 `\quytac{Nhân nhẩm}` không ghi đẳng thức tổng quát, mà câu lấy sao kiểm tra $a\cdot(b+c)=a\cdot b+a\cdot c$ (và chiều xuôi $25\cdot(4+8)$); ví dụ $17\cdot 100$ chưa ra kết quả → "Với các số tự nhiên $a,b,c$: $a\cdot b=b\cdot a$; $(a\cdot b)\cdot c=a\cdot(b\cdot c)$; $a\cdot(b+c)=a\cdot b+a\cdot c$. …$=17\cdot 100=1\,700$."
- [Đ·nhẹ] T2 d82 `\luuy` thiếu "luôn tìm được đúng hai số tự nhiên $q$ (thương), $r$ (số dư)" → "Chia số tự nhiên $a$ cho số tự nhiên $b\ne 0$, luôn tìm được đúng hai số tự nhiên $q$ (thương) và $r$ (số dư) sao cho $a=b\cdot q+r$, $0\le r<b$. …"
- [S] T3 d138 "$a:x=b$ ($b\ne0$) thì $x=a:b$" bị cho là sai khi $a=0$: mệnh đề "nếu… thì" vẫn đúng (khi $a=0$, $b\ne0$ không có $x$), bỏ. Khối lythuyet thiếu "số tự nhiên": không hiện trong chat, bỏ qua.
- SP: thiếu Thử ngay cho dạng $a:x=b$ (lỗi $x=a\cdot b$) và dạng hai bước $a\cdot x+b=c$ (chỉ có `\luuy` chữ); T1 chưa có Thử ngay cho tính chất phân phối; tình huống mở bài (250 bạn, xe 45 chỗ) treo nhưng T1 lại học nhân nhẩm — cần câu nối.
- HD: T3 không lời Cherry, không hình, mở bằng thẻ khô (NẶNG theo Gemini); T4 mở thẳng bằng `\vidu`.

## k6-b6 Lũy thừa với số mũ tự nhiên · SP 4 · HD 4 · KT nặng 0 / nhẹ 2
- [Đ·nhẹ] T3 `\quytac{Nhân}` "$a^m\cdot a^n=a^{m+n}$ ($m$, $n$ là số tự nhiên)": ở T3 chưa định nghĩa $a^0$ (T4 mới có) → ghi "($m$, $n\in\mathbb N^*$)" hoặc dời sau T4. (Gemini xếp NẶNG vì $0^0$; hạ nhẹ.)
- [Đ·nhẹ] T1 `\dinhnghia{Lũy thừa}` thiếu "của số tự nhiên $a$" và câu tổng quát "$a$ là cơ số, $n$ là số mũ" (chỉ có qua ví dụ $2^3$) → bổ sung.
- [S] T2 "$10^n$ là số $1$ theo sau $n$ chữ số $0$": diễn đạt bình thường, bỏ.
- SP: câu treo "vi khuẩn sau 10 giờ" không chốt $2^{10}$ ở T1; Đ/S T2 bẫy $1^5=5$ chưa có Thử ngay cơ số $1$; chưa có Thử ngay $5^3\cdot 5$ (quên mũ 1); Thử ngay T4 nên chặn lỗi "chia số mũ" ($5^6:5^2\ne5^3$).
- HD: T3 không lời Cherry; đưa kết quả vi khuẩn $2^{10}=1\,024$ lên đầu T2; hình $2^3$ T1 chưa gắn hình vi khuẩn tách đôi.

## k6-b7 Thứ tự thực hiện các phép tính · SP 4.5 · HD 4 · KT nặng 0 / nhẹ 1
- [Đ·nhẹ] T2 `\quytac{Dấu ngoặc}` chưa gọi tên ngoặc tròn/vuông/nhọn, mà câu exfb T2 dùng chữ "ngoặc tròn" → "Biểu thức có ngoặc tròn $(\ )$, ngoặc vuông $[\ ]$, ngoặc nhọn $\{\ \}$: làm trong ngoặc trước, theo thứ tự $(\ )\to[\ ]\to\{\ \}$."
- SP: tình huống mở bài ($3\cdot5+2\cdot8=136$?) chưa cho giá bút/vở; thiếu Thử ngay cầu nối "ngoặc + lũy thừa" trước exfb $64-[(12-4)^2:8+5\cdot2]$; lời giải Đ/S T1 chỉ ghi $10^0=1$ (nhắc "vì $a^0=1$"); lời giải Đ/S T4 nên thêm cách trừ lần lượt $200-120-50$.
- HD: T2, T3 không lời Cherry; T2 thiếu Thử ngay có ngoặc vuông/nhọn.

## k6-b8 Quan hệ chia hết và tính chất · SP 4 · HD 4 · KT nặng 0 / nhẹ 3
- [Đ·nhẹ] T1 d22 `\dinhnghia{Chia hết}` chưa nói kí hiệu đọc thế nào, mà câu d65 hỏi cách đọc $a\,\vdots\,b$ → "…dư $0$ thì $a$ chia hết cho $b$, kí hiệu $a\,\vdots\,b$; dư khác $0$ thì $a$ không chia hết cho $b$, kí hiệu $a\,\not\vdots\,b$."
- [Đ·nhẹ] T2 d75 `\dinhnghia{Ước và bội}` thiếu đối tượng → "Với hai số tự nhiên $a$, $b$ ($b\ne0$): nếu $a\,\vdots\,b$ thì …"
- [Đ·nhẹ] T3 d152 `\luuy` chưa nói tính chất đúng cho tổng nhiều số hạng (chỉ có trong `\tomtat`), mà câu d201 $18+36+x$ cần → "Tính chất cũng đúng với hiệu ($a\ge b$) và với tổng nhiều số hạng."
- SP: T2 mở bằng hai thẻ chữ liền, chưa có Thử ngay phân biệt "ước hay bội" ngay sau định nghĩa; chưa chặn lỗi "$0\in$ Ư($a$)" (thêm "Số $0$ không là ước của số nào"); hình T3 số hạng nhỏ, HS cộng nhẩm luôn (tăng số: $150+25$, $400+35$…); bẫy "cả hai không chia hết thì chưa kết luận" có trong thẻ nhưng không câu nào luyện.
- HD: T2 không lời Cherry, mật độ thẻ dày nhất bài (1 định nghĩa + 3 lưu ý); T3 vào thẳng hình.

## k6-b9 Dấu hiệu chia hết · SP 4 · HD 3.5 · KT nặng 0 / nhẹ 2
- [Đ·nhẹ] T3 `\quytac{Cách tìm}` thực chất là ví dụ, và thiếu điều kiện "chữ số đứng đầu phải khác $0$" → "Thử lần lượt các chữ số từ $0$ đến $9$ (chữ số đứng đầu phải khác $0$) sao cho số tạo thành thỏa mãn dấu hiệu chia hết. \ Ví dụ $\overline{2{*}5}\,\vdots\,3$: …"
- [?·nhẹ] T2 lời giải Đ/S "$12$ là phản ví dụ": SGK 6 không dùng "phản ví dụ" → "Vì $12\,\vdots\,3$ nhưng $12\,\not\vdots\,9$ nên…". T2 `\luuy` "Ngược lại chưa chắc" hơi khẩu ngữ (giữ được).
- SP: câu treo "245 bạn xếp hàng 2" không chốt ở T1; dấu hiệu chia hết cho 9 rút từ một số duy nhất ($1\,728$); hình T3 thiếu `\nhac` cho $0$, $9$; exfb T3 nhảy từ tìm 1 chữ số lên 2 chữ số; hai exfb đều rơi $b=0$ — thêm câu chỉ chia hết cho 5 ($b\in\{0;5\}$) và câu chữ số đứng đầu.
- HD: T2 không lời Cherry, T3 vào thẳng hình; hai hình `tap-hop` T1 liền nhau không câu nối.

## k6-b10 Số nguyên tố · SP 4 · HD 4 · KT nặng 0 / nhẹ 2
- [Đ·nhẹ] T1 lời giải Đ/S "Tích $p\cdot q$ có ít nhất các ước $1;p;q;p\cdot q$": khi $p=q$ chỉ có 3 ước khác nhau → "$p\cdot q$ có ít nhất ba ước $1$, $p$, $p\cdot q$ nên là hợp số."
- [Đ·nhẹ] T2 `\luuy` "Ước là số nguyên tố gọi là ước nguyên tố" thiếu đối tượng → "Ước của một số tự nhiên mà là số nguyên tố gọi là ước nguyên tố của số đó."
- [?] Gemini đòi đổi "Cột dọc" → "sơ đồ cột". Theo trí nhớ của tôi, SGK KNTT 6 viết "phân tích … theo cột dọc" và "sơ đồ cây" (còn "sơ đồ cột" là cách gọi của sách khác) → thầy xác nhận; tôi nghiêng về GIỮ.
- SP: hình T1 bốn hợp số nhiễu (9,15,21,27) đều là bội của 3, không có số chẵn, không có $1$ → đa dạng hoá; chưa nói "thử chia tới đâu thì dừng"; nên thêm "chia theo thứ tự nào cũng ra cùng một kết quả"; Thử ngay T3 chưa có phương án sai kiểu đếm sai số mũ ($2^3\cdot3\cdot5$).
- HD: T2 không lời Cherry, hai thẻ chữ liền; T3 vào thẳng ví dụ. Gọi lại bài "17 ghế" cuối T3 tốt.

## k6-b11 Ước chung. Ước chung lớn nhất · SP 3.5 · HD 4 · KT nặng 0 / nhẹ 2
- [Đ·nhẹ] T2 d101 `\quytac{Ba bước}` thiếu "của hai hay nhiều số lớn hơn $1$" và thiếu trường hợp "không có thừa số nguyên tố chung thì ƯCLN $=1$" (SGK có) → "Muốn tìm ƯCLN của hai hay nhiều số lớn hơn $1$: … \ Nếu không có thừa số nguyên tố chung thì ƯCLN bằng $1$." (Gemini xếp NẶNG.)
- [Đ·nhẹ] T2 d91 `\dinhnghia{Ước chung lớn nhất}` "Kí hiệu: ƯCLN." → "Kí hiệu $\text{ƯCLN}(a,\,b)$."
- [S] T2 `\luuy` "Nếu $a\,\vdots\,b$ ($b\ne0$) thì ƯCLN$(a,b)=b$" — đúng cả khi $a=0$; bỏ. T3 d177 `\quytac{Rút gọn}` thêm "của một phân số": vụn, bỏ.
- SP: [NẶNG] T4 câu cuối (d299–300) lời nhắc dùng "bội chung" — Bài 12 mới học → "Số học sinh chia hết cho cả $8$ và $10$: là ước hay bội của $8$, $10$?". Chưa có khái niệm "hai số nguyên tố cùng nhau" (SGK có ở bài này) để nối sang phân số tối giản T3. Cặp $(24,36)$ lặp ở T1, T2, T4; chưa có ví dụ ƯCLN của 3 số. Exfb T4 "$112\,\vdots\,x$, $140\,\vdots\,x$, $10<x<20$" chưa có bước đệm.
- HD: T3 không lời Cherry; T2 sáu khối chữ liền trước Thử ngay đầu tiên; tình huống chia quà T4 lại dùng $24$, $36$.

## k6-b12 Bội chung. Bội chung nhỏ nhất · SP 3.5 · HD 4 · KT nặng 0 / nhẹ 4
- [Đ·nhẹ] T1 d31 `\dinhnghia{Bội chung}` chưa giới thiệu kí hiệu BC, mà Thử ngay ngay sau dùng $\text{BC}(4,\,6)$ → thêm "Kí hiệu $\text{BC}(a,\,b)$ là tập hợp các bội chung của $a$ và $b$."
- [Đ·nhẹ] T2 d104 `\quytac{Ba bước}` thiếu "của hai hay nhiều số lớn hơn $1$" (như SGK). (Gemini xếp NẶNG.)
- [Đ·nhẹ] T2 d134 câu "Nếu $a\,\vdots\,b$ ($a$, $b$ khác $0$) thì BCNN$(a,b)$ bằng": khi $a=b$ phương án $b$ cũng đúng, khi $b=1$ phương án $a\cdot b$ cũng đúng → đổi điều kiện thành "($a>b>1$)". (Gemini xếp NẶNG.)
- [Đ·nhẹ] T3 d161 `\vidu` "Mẫu chung là bội chung của $6$ và $4$" + `\lamhinh` d163 "mẫu chung của 6 và 4" → "Mẫu chung là một bội chung khác $0$ của hai mẫu $6$ và $4$"; "Chọn mẫu chung của $\frac16$ và $\frac14$!".
- [S] T4 d238 "$\text{BCNN}(3,4)=12$ ngày": vụn, bỏ.
- SP: [NẶNG] câu T1 d81 hỏi $\text{BC}(4,6)=\text{B}(12)$ trước khi học BCNN và tính chất BC = B(BCNN) (T4 d240 mới có) → dời câu này sang T4, thêm Thử ngay "biết BCNN$(4,6)=12$, tìm BC trong khoảng $20$–$30$". T2 chưa có `\luuy` hai trường hợp đặc biệt ($a\,\vdots\,b$; ƯCLN $=1$ thì BCNN $=a\cdot b$) mà câu d134, Đ/S d285 cần. T3 mang tên "Cộng, trừ phân số" nhưng chỉ minh hoạ phép cộng. Thử ngay T4 "đèn" không nhắc lại chu kì 2 s, 3 s.
- HD: câu treo "đèn cùng nháy" bỏ lửng qua cả T1; T3 không lời Cherry; T4 hai `\luuy` liền rồi hai Thử ngay — dày chữ.

## k6-b1 Tập hợp (bài chuẩn, docs/ban-do-tram/k6-b1-tram.tex) · SP 3.5 · HD 4 · KT nặng 0 / nhẹ 2
- (Gemini treo 2 lần ở bài này, lần 3 mới xong.)
- [Đ·nhẹ] T4 d198 `\dinhnghia{ℕ và ℕ*}` chỉ có hai đẳng thức, thiếu lời → "Tập hợp các số tự nhiên kí hiệu là $\mathbb N$: … \ Tập hợp các số tự nhiên khác $0$ kí hiệu là $\mathbb N^*$: …"
- [Đ·nhẹ] T3 d139 `\luuy` "bỏ/lấy số đầu mút": "đầu mút" lạ với HS lớp 6, chưa đọc nghĩa $\le$, $\ge$ → "$x<a$, $x>a$: không lấy $a$. \ $x\le a$ (nhỏ hơn hoặc bằng), $x\ge a$ (lớn hơn hoặc bằng): lấy cả $a$."
- [?] T2 Thử ngay d82 đáp án "Bằng nhau" ($\{1;3;5\}$ và $\{5;1;3\}$): SGK KNTT 6 Bài 1 không định nghĩa "hai tập hợp bằng nhau" → có thể đổi "Là cùng một tập hợp". Thầy quyết.
- [S] T1 d29 thiếu "chữ cái in hoa đặt tên tập hợp": không phải mệnh đề toán, bỏ.
- SP: [NẶNG] T3 dùng $\mathbb N$ liên tục (d137–176) trước khi T4 (d198) định nghĩa → đưa thẻ ℕ, ℕ* lên đầu T3 hoặc ở T3 viết "x là số tự nhiên". Chưa lường lỗi dùng dấu phẩy thay dấu chấm phẩy khi liệt kê số. Câu ôn "giỏ quả đỏ" chen giữa T4 làm loãng trọng tâm.
- HD: từ "MAM" vô nghĩa — đổi "CHERRY" (hai chữ R lặp) vừa đúng ý vừa gắn nhân vật; T2, T4 thiếu câu Cherry nối hình → thẻ.

## k6-b13 Tập hợp các số nguyên · SP 3.5 · HD 3.5 · KT nặng 0 / nhẹ 3
- [Đ·nhẹ] T1 d20 `\dinhnghia{Số nguyên}` dùng "số nguyên dương", "số nguyên âm" mà chat chưa nói là số nào (chỉ `\tomtat` d21) → "Các số $-1;-2;-3;\ldots$ là số nguyên âm; các số $1;2;3;\ldots$ là số nguyên dương. Tập hợp gồm các số nguyên âm, số $0$ và các số nguyên dương là tập hợp các số nguyên, kí hiệu $\mathbb Z$: … \ Số $0$ không là số nguyên âm, cũng không là số nguyên dương." (Đ/S d57 hỏi "0 là số nguyên dương".)
- [Đ·nhẹ] T2 d79 `\dinhnghia{Trục số}` chưa có quy ước "điểm biểu diễn số $a$ gọi là điểm $a$" mà các câu dùng "điểm $-2$" → bổ sung.
- [?·nhẹ] T1 d22 `\vidu` "Nợ $50$ nghìn đồng viết là $-50$ nghìn đồng": SGK nói "có $-50$ nghìn đồng" (nợ 50 nghìn = có −50 nghìn) → "Nợ $50$ nghìn đồng: ta nói có $-50$ nghìn đồng."
- SP: [NẶNG] T2 d81 `\lamhinh{Chạm số đối của $4$!}` trước khi định nghĩa "số đối" (dòng gợi ý mới nói) → đổi thành "Chạm điểm ở bên kia $0$, cách $0$ như điểm $4$!" rồi lời khen chốt tên "số đối". T1: câu mở bài nhiệt độ Sa Pa – Mẫu Sơn nhảy ngay sang phân loại $\mathbb Z$/$\mathbb N$, chưa nối "3 độ dưới 0" ↔ $-3$. T3: dùng tình huống Sa Pa – Mẫu Sơn trước để tự thấy $-3<-1$, rồi mới chốt quy tắc; `\luuy` "phần số tự nhiên" chưa nói cách lấy. T4: chỉ luyện xếp tăng dần; bộ số Đ/S T4 trùng Đ/S T1.
- HD: T2 không lời Cherry, T3 vào thẳng hình; 5 lời khen `\lamhinh` đều "Chuẩn!" — nên đa dạng.

## k6-b14 Phép cộng và phép trừ số nguyên · SP 4 · HD 4 · KT nặng 0 / nhẹ 2
- [Đ·nhẹ] T4 `\quytac{Lập phép tính}` "Tăng, lên cao, thu vào: cộng. Giảm…: trừ." mâu thuẫn ví dụ ngay sau ("tăng bao nhiêu độ?" giải bằng phép trừ) → "Tìm giá trị mới: tăng, lên cao, thu vào → cộng; giảm, xuống sâu, chi ra → trừ. \ Tìm mức tăng (giảm): lấy giá trị sau trừ giá trị trước." (SP: NẶNG — HS bám từ khoá.)
- [Đ·nhẹ] T1 `\quytac{Cộng hai số nguyên âm}` câu không có chủ ngữ → "Muốn cộng hai số nguyên âm, ta cộng hai phần số tự nhiên của chúng rồi đặt dấu $-$ trước kết quả."
- [S] T3 `\tomtat` "$a-(-b)=a+b$" thiếu "$b$ dương": tóm tắt không hiện, vụn — bỏ.
- SP: T2 cả ba lượt luyện đều dạng (âm)+(dương), câu lấy sao lại có $8+(-11)$, $(-12)+12$ → đổi một hình sang dương + âm. T3 nhảy từ $2-5$ sang $6-(-4)$; thiếu Thử ngay $(-3)-5$ (lỗi ra $-2$, $2$). `\nhac{3}` hình T3: HS chọn 3 vì đổi thành $5-2$ → "Đừng đổi thành $5-2$: từ $2$ đi sang trái $5$ bước!".
- HD: T4 không lời dẫn; lời Cherry đầu T2, T3 đọc quy tắc thay vì đố tình huống; 4 trạm cùng một thao tác trục số ngang — T4 có thể dùng nhiệt kế dọc.

## k6-b15 Quy tắc dấu ngoặc · SP 4 · HD 4 · KT nặng 0 / nhẹ 3
- [Đ·nhẹ] T1, T2 `\quytac` điều kiện "dấu $+$ / dấu $-$ đằng trước" chỉ nằm ở tiêu đề thẻ, thân thẻ là "Bỏ ngoặc, giữ nguyên dấu…" → "Khi bỏ dấu ngoặc có dấu $+$ đằng trước, ta giữ nguyên dấu các số hạng trong ngoặc." / "Khi bỏ dấu ngoặc có dấu $-$ đằng trước, ta đổi dấu tất cả các số hạng trong ngoặc: $+$ thành $-$, $-$ thành $+$."
- [Đ·nhẹ] T1 câu cuối "Đặt $-b$ và $c$ vào ngoặc…: $a-b+c=a+(\ldots)$" mà phương án là cả biểu thức → "…, ta viết $a-b+c$ thành". Kèm SP: trạm chỉ dạy chiều bỏ ngoặc, câu lại hỏi chiều đặt ngoặc.
- SP: chưa nói "số hạng đầu trong ngoặc không ghi dấu là mang dấu $+$" ($7+(5-9)$, $10-(6-2)$); tình huống quỹ lớp T1 thiếu đơn vị "nghìn"; câu cuối T3 nhảy sang biểu thức chữ $(a-a)+(-b+b)+(c-c)$.
- HD: T2 vào thẳng hình; T1 và T2 lặp y kịch bản `\lamhinh`; sau Thử ngay "quỹ lớp" ở T3 nên có câu Cherry "à há".

## k6-b16 Phép nhân số nguyên · SP 4 · HD 3.5 · KT nặng 0 / nhẹ 4
- [Đ·nhẹ] T1, T2 `\quytac{Nhân hai số khác dấu}`, `{Nhân hai số cùng dấu}` thiếu "nguyên" và câu không chủ ngữ → "Muốn nhân hai số nguyên khác dấu, ta nhân hai phần số tự nhiên của chúng rồi đặt dấu $-$ trước kết quả." / "Muốn nhân hai số nguyên cùng dấu, ta nhân hai phần số tự nhiên của chúng; tích là số nguyên dương."
- [Đ·nhẹ] T3 `\quytac{Dấu của tích}` dòng "Tích có một thừa số bằng $0$ thì bằng $0$" nằm dưới tiền đề "Tích các số nguyên khác $0$" (mâu thuẫn) → tách: "Nếu tích có ít nhất một thừa số bằng $0$ thì tích bằng $0$."
- [Đ·nhẹ] T4 `\tinhchat{Giao hoán, kết hợp}` không ghi đẳng thức, mà Đ/S T4 hỏi $a\cdot b=b\cdot a$ → "Với mọi $a,b,c\in\mathbb Z$: $a\cdot b=b\cdot a$; $(a\cdot b)\cdot c=a\cdot(b\cdot c)$. …"
- SP: [NẶNG] Đ/S T2 ý $(-5)^2=25$: lũy thừa cơ số âm chưa dạy → thêm `\luuy` "$(-5)^2=(-5)\cdot(-5)=25$". Thử ngay "tủ đông" T4 chỉ dùng kiến thức T1; T4 chưa cho HS tự đặt thừa số chung (hình hiện sẵn $(-7)\cdot(37+63)$) — thêm Thử ngay với nhiễu $7\cdot(37+63)$; T4 có 6 câu lấy sao (lệch chuẩn 5).
- HD: T4 mở bằng 2 thẻ liền; T2, T3 không lời dẫn; exfb T3 $1\cdot2\cdot\ldots\cdot6=720$ nặng tính nhẩm so với mục tiêu "dấu của tích".

## k6-b17 Phép chia hết. Ước và bội của một số nguyên · SP 3.5 · HD 3.5 · KT nặng 0 / nhẹ 2
- [Đ·nhẹ] T2 thẻ "Ước của số nguyên" và lời giải Đ/S viết $\text{Ư}(6)=\{\pm1;\pm2;\pm3;\pm6\}$, "$\pm1;\pm7$": kí hiệu $\pm$ chưa dạy ở lớp 6, dễ tưởng tập có 4 phần tử → liệt kê đủ $\{-6;-3;-2;-1;1;2;3;6\}$.
- [Đ·nhẹ] T1 `\tomtat` thiếu "khác $0$" (thẻ quy tắc đã có) — sửa cho khớp.
- SP: [NẶNG] Đ/S T1 hỏi $0:(-7)=0$ mà chat chưa nêu "$0:b=0$ ($b\ne0$)" → thêm `\luuy`. [NẶNG] Đ/S T2 hỏi "$1$, $-1$ là ước của mọi số nguyên", "$a$ và $-a$ có cùng tập ước": chỉ có trong `\tomtat` → đưa vào `\luuy` T2. Chưa có ví dụ ước của số âm ($\text{Ư}(-6)=\text{Ư}(6)$) mà Đ/S hỏi ước của $-7$. Thẻ chia hết chưa nhắc kí hiệu $a\,\vdots\,b$ cho số nguyên.
- HD: [NẶNG theo Gemini] T2 không có lời Cherry, T3 vào thẳng hình; T1 ba thẻ liền trước lượt chạm đầu; hình trục số T3 thiếu `\nhac` cho $\pm4$, $\pm5$; hình `tinh-buoc` T1 ôn thứ tự phép tính thay vì luyện dấu của thương.

## k6-b18 Hình tam giác đều. Hình vuông. Hình lục giác đều · SP 4 · HD 4 · KT nặng 0 / nhẹ 1
- [?·nhẹ] T3 thẻ cách vẽ 2 "Dùng thước đo góc vẽ tia $Ax$ sao cho góc $BAx$ bằng $60^\circ$": Gemini nói SGK KNTT Bài 18 chỉ vẽ tam giác đều bằng thước và compa, số đo góc học ở Tập 2 (Bài 37). Chú thích đầu file (d7) lại ghi SGK có cả hai cách. Dù giữ hay bỏ, nên nêu "mỗi góc của tam giác đều bằng $60^\circ$" trước khi dùng (thẻ d154, câu d174). Thầy quyết.
- [Đ·nhẹ] T3 Thử ngay dùng "cung tâm $A$, $B$", còn thẻ và Đ/S cùng trạm dùng "một phần đường tròn" (như SGK) → thống nhất "phần đường tròn".
- [Đ·nhẹ] T4 `\tinhchat{Ghép lục giác đều}` nêu $AD=2\cdot AB$ mà chưa gọi tên lục giác $ABCDEF$ → "…ta được lục giác đều $ABCDEF$ … $AD=BE=CF=2\cdot AB$."
- SP: Đ/S T1 ý 4 quá dễ loại → "Hình có bốn cạnh bằng nhau thì luôn là hình vuông" (bẫy hình thoi). Thiếu `\nhac` cho BC, DA (T2), OB, OC, OE, OF (T4).
- HD: T3 không có `\lamhinh`, ba thẻ quy tắc dài liền nhau → thêm hình chọn điểm $C$ đúng phía; câu đố "ô tổ ong" T1 nên được hỏi lại đúng nguyên văn ở T4.

## k6-b19 Hình chữ nhật. Hình thoi. Hình bình hành. Hình thang cân · SP 4 · HD 3.5 · KT nặng 0 / nhẹ 3
- [Đ·nhẹ] T1 lời Cherry "Đo được $AC=144$ cm" và T5 Thử ngay khung cửa $AB=80$, $AD=120$ với lời nhắc "$144$ cm: Đó là đường chéo!": đường chéo thật $=\sqrt{20\,800}\approx144{,}2$ cm → đổi bộ số $90\times120$ (đường chéo $150$ cm) ở cả hai chỗ.
- [Đ·nhẹ] T4 lời giải câu 1 "Hai đáy … không bằng nhau; hai cạnh bên không song song" khẳng định tuyệt đối (hình chữ nhật cũng là hình thang cân) → "nói chung không bằng nhau", "nói chung không song song" như T1, T2.
- [Đ·nhẹ] T2, T3, T4 `\tinhchat` "góc $A$ bằng góc $C$…" trong khi hình có vẽ đường chéo; SGK và `\tomtat` của bài viết "góc ở đỉnh $A$" → thống nhất.
- [?] T5 thẻ vẽ hình thoi/hình bình hành bằng ê ke + song song; SGK KNTT vẽ hình thoi bằng thước và compa → bám SGK hoặc ghi rõ dụng cụ ở tiêu đề thẻ.
- SP: câu treo "$BD$ dài bao nhiêu?" T1 không có chỗ trả lời/chốt; hình T1 thiếu `\nhac{BC}`; T3 thiếu câu dẫn trước hình thứ 2 (điểm $O$); T4 dạy "hai góc kề một đáy bằng nhau" nhưng không câu nào kiểm tra, `\muctieu` cũng bỏ; T5 mục tiêu "thứ tự các bước vẽ" nhưng Thử ngay chỉ hỏi độ dài.
- HD: [NẶNG theo Gemini] T2, T3, T4 không một lời Cherry (gợi ý gắn vật thật: gạch bông, cửa xếp, mặt bàn); T5 dồn 2 hình tĩnh + 2 quy tắc dài → tách 2 nhịp; 4 trạm đầu lặp một khuôn.

## k6-b20 Chu vi và diện tích của một số tứ giác đã học · SP 3.5 · HD 4 · KT nặng 0 / nhẹ 2
- [Đ·nhẹ] T4 Thử ngay 2: phương án "$26\ \mathrm{m}^2$" kèm lời nhắc "Đó là chu vi." — chu vi không có đơn vị m² → "Đó là số đo chu vi (m), không phải diện tích."
- [Đ·nhẹ] T1 `\luuy` "Chu vi của một hình là tổng độ dài các cạnh" — hình tròn không có cạnh → "Chu vi của một hình có các cạnh (tam giác, tứ giác) là tổng độ dài các cạnh."
- [?·nhẹ] Thẻ công thức chu vi/diện tích T1, T3 không ghi "(cùng đơn vị đo)" (chỉ có trong `\tomtat`). Lời Cherry T3 "Chiều cao ứng với $DC$: đoạn từ $A$…" (đoạn là đường cao, độ dài là chiều cao) — SGK 6 dùng lỏng; thầy quyết.
- [S] "hai cạnh $8$ m và $5$ m" thiếu "kề": hai cạnh khác độ dài của hình bình hành luôn kề nhau, bỏ.
- SP: [NẶNG] công thức diện tích hình thang (T3) không hình, không thao tác, không Thử ngay; lời Cherry "cắt tam giác ghép sang" không có hình minh hoạ; hình T3 thiếu `\nhac` (AB, CD; BC, CD, DA); chưa Thử ngay đổi đơn vị (lỗi $1\ \mathrm{m}^2=100\ \mathrm{cm}^2$); hai Thử ngay T4 lặp kĩ năng T1, T3, không chạm "trừ cổng, chia hình, số viên gạch" (trùng nhận xét THIẾU NẶNG k6-b20 T4 của đợt sư phạm trước).
- HD: T1 không có `\lamhinh`, 5 hình dồn một thẻ; mạch "vườn" đứt ở T2–T3; T4 thiếu "cao trào" (bài toán lát gạch nên thành Thử ngay).

## k6-b21 Hình có trục đối xứng · SP 4.5 · HD 4 · KT nặng 0 / nhẹ 3
- [Đ·nhẹ] T2 d97 `\luuy`, lời giải d125, lời nhắc d117: "hai đường chéo (là trục)", "Ba đường chéo chính là trục" — trục là đường thẳng, đường chéo là đoạn thẳng → "hai đường thẳng chứa hai đường chéo", "ba đường thẳng chứa ba đường chéo chính".
- [Đ·nhẹ] T2 d99 `\tinhchat{Số trục đối xứng}` "Hình tròn: mọi đường thẳng đi qua tâm" thiếu kết luận số lượng → "Hình tròn: vô số trục đối xứng (mọi đường thẳng đi qua tâm)."
- [Đ·nhẹ] T3 d163 `\luuy` "Chữ cái in hoa có trục đối xứng: A, H, M, O, T, U, V, X, Y" đọc như danh sách đủ, bỏ sót C, D, E, I, W, B, K → "Một số chữ cái in hoa có trục đối xứng: …" (chú thích d12 đã chủ ý chỉ dùng chữ rõ ràng; chỉ cần thêm "Một số").
- [?] "Hình thang cân: 1 trục" chưa loại trường hợp hình chữ nhật — ở lớp 6 chấp nhận được.
- SP: `\nhac{duong:BK}` "hai phần có bằng nhau không?" → "có chồng khít lên nhau không?" (từ khoá SGK); lời nhắc chữ N, S, Z chỉ nói "chiều dọc, chiều ngang" dễ tạo ngộ nhận trục chỉ dọc/ngang; thẻ d99 lặp "Lục giác đều" và thiếu cảnh báo hình bình hành không có trục; lời nhắc phương án 8 (hình vuông) nên chỉ đúng lỗi đếm mỗi trục 2 lần; chữ cái trong câu hỏi đều có trục dọc, thiếu chữ chỉ có trục ngang (C, E).
- HD: câu treo "cắt chữ báo tường" bỏ lửng ở T1; T2 không lời Cherry, cụm 7 dòng hình tĩnh + thẻ liền.

## k6-b22 Hình có tâm đối xứng · SP 4 · HD 4 · KT nặng 0 / nhẹ 2
- [Đ·nhẹ] T1 Thử ngay "Quay hình chữ nhật $ABCD$ nửa vòng quanh giao điểm hai đường chéo…" nhưng lời giải dùng $O$ chưa đặt tên → "…quanh giao điểm $O$ của hai đường chéo…".
- [Đ·nhẹ] T2 lời giải câu 2 "Các chữ A, T, E quay nửa vòng thì bị lộn ngược": E quay nửa vòng thành chữ E ngoảnh sang trái (Ǝ), không "lộn ngược" như A, T → "A, T quay nửa vòng thì lộn ngược; E thì quay mặt sang trái."
- SP: thẻ `\tinhchat{Tâm đối xứng}` thiếu đoạn thẳng (tâm là trung điểm — SGK có); hai hình T2 cùng bản chất (hình bình hành, hình thoi), thiếu lục giác đều; T3 chưa chốt nhóm "có trục nhưng không có tâm" (tam giác đều) trước Đ/S bẫy; Thử ngay 2 T3 lặp mục tiêu T1–T2 → "Chữ nào chỉ có tâm, không có trục?" (Z).
- HD: T2 không lời dẫn; T1 hình và câu lấy sao 1 cùng một kịch bản ($A\to C$); T3 hai thẻ liền; mở bài "SOS" hay nhưng T2–T3 thiếu ví dụ đời sống.

# KHỐI 7

## k7-b1 Tập hợp các số hữu tỉ · SP 4 · HD 4 · KT nặng 0 / nhẹ 3
- [Đ·nhẹ] khối lythuyet d13 "lấy $a$ phần về bên trái điểm $0$ nếu $a<0$" (sai: phải là $-a$ phần; thẻ chat d90 đã viết đúng). Khối lythuyet không hiện trong chat nhưng nên sửa cho khớp. (Gemini xếp NẶNG.)
- [Đ·nhẹ] T3 d157 `\dinhnghia{Số đối}` "hai điểm $x$ và $-x$ nằm về hai phía của điểm $0$" sai khi $x=0$ → "Số đối của số hữu tỉ $x$ là $-x$. Với $x\ne0$, hai điểm $x$ và $-x$ nằm về hai phía điểm $0$ và cách đều điểm $0$. …" (d14 lythuyet tương tự).
- [Đ·nhẹ] T2 d90 thẻ "Đặt $\frac ab$ lên trục ($b>0$)" thiếu "$a,b\in\mathbb Z$" và trường hợp $a=0$.
- SP: Cherry nói "hỗn số cũng là số hữu tỉ" nhưng không có ví dụ hỗn số âm ($-1\frac12$, lỗi đổi sai); chưa nói phân số mẫu âm thì đổi về mẫu dương trước khi biểu diễn; Đ/S T2 có số thập phân $-1{,}5$ trong khi T2 chỉ luyện phân số.
- HD: T1 chỉ chữ + trắc nghiệm, chưa có hình (gợi ý phân loại vào giỏ $\mathbb Q$); T3 vào thẳng hình. Mạch Sa Pa – Mẫu Sơn T1→T4 tốt.

## k7-b2 Cộng, trừ, nhân, chia số hữu tỉ (bài mẫu "đủ ý" thầy đã duyệt) · SP 4 · HD 3 · KT nặng 0 / nhẹ 0
- [S] Gemini đòi thêm "$b,d\ne0$", "$n\ne0$" vào thẻ nhân chia và "$\frac mn$ của $a$": thầy đã duyệt độ dài các thẻ này (mẫu), phân số mặc định mẫu khác 0 — chỉ ghi chú. Khối lythuyet "đưa về số thập phân rồi tính" nên thêm "(nếu viết được dưới dạng số thập phân hữu hạn)" — nhẹ, không hiện trong chat.
- SP: [NẶNG theo Gemini] câu treo "thùng gạo $2{,}5$ kg dùng $\frac34$ kg" bỏ lửng cả T1 → chốt bước 1 ở cuối T1; mục tiêu T1 nói "đưa về số thập phân" nhưng chỉ có ví dụ phân số; T3 ví dụ toàn số dương rồi Thử ngay nhảy sang thừa số chung âm (trùng nhận xét THIẾU NẶNG k7-b2 T3 đợt trước).
- HD: [NẶNG] cả bài không có hình tương tác nào; T2, T3 không lời Cherry.

## k7-b3 Lũy thừa với số mũ tự nhiên của một số hữu tỉ · SP 4 · HD 4 · KT nặng 0 / nhẹ 1
- [Đ·nhẹ] T2 `\quytac{Cùng cơ số}` "Với $m,n\in\mathbb N$, giữ nguyên cơ số…" chưa nói $x$ là số hữu tỉ → "Với số hữu tỉ $x$ và $m,n\in\mathbb N$: …".
- [S] T1 gộp lũy thừa của thương vào thẻ định nghĩa; lời Cherry T3 dùng $k$ không nói $k\in\mathbb N$: vụn, bỏ.
- SP: T2 chưa có ví dụ chia lũy thừa trước hình "chia"; T3 vào thẳng hình gộp $(x^2)^3$ không có ví dụ tách $x^2\cdot x^2\cdot x^2$; `\luuy` so sánh $a^n<b^n$ thiếu ví dụ đưa về cùng số mũ ($2^{30}$ vs $3^{20}$) trước Đ/S; T4 chưa nhắc thứ tự phép tính (lũy thừa → nhân chia → cộng trừ) trước exfb.
- HD: tình huống bóng nảy tốt; T2 hai cụm nhân/chia sát nhau — xen Thử ngay; T4 hai Thử ngay liền.

## k7-b4 Thứ tự thực hiện các phép tính. Quy tắc chuyển vế · SP 4 · HD 4 · KT nặng 0 / nhẹ 1
- [Đ·nhẹ] T4 `\quytac{Chuyển vế}` chưa nói rõ "dấu $+$ đổi thành $-$, dấu $-$ đổi thành $+$" (chỉ có ví dụ) → bổ sung. Gemini còn đòi "với các số hữu tỉ" cho thẻ T3, T4 ([?] vụn).
- SP: `\luuy` $-3^2$ vs $(-3)^2$ đặt sau hình đầu có lũy thừa → đưa lên trước; T2 không hình minh hoạ đổi dấu khi bỏ ngoặc; T5 nhảy từ $x+a=b$ sang $2x+1=-3$ — thêm Thử ngay riêng bước "$2x=\ldots$".
- HD: câu treo "hai bút + tẩy = 23 nghìn" đặt ở T1 nhưng T5 mới giải; T2, T3 thiếu lời dẫn đầu trạm.

## k7-b5 Làm quen với số thập phân vô hạn tuần hoàn · SP 4.5 · HD 4 · KT nặng 0 / nhẹ 0
- KT: Không có.
- SP: T1 hỏi "chia 3 cốc" khi chưa chốt kết quả 5 cốc ($0{,}4$ lít); T2 đưa `\dinhnghia{Chu kì}` trước khi cho HS tự nhận ra nhóm lặp (thêm Thử ngay nhận diện); `\luuy` làm tròn số âm T3 chen trước bài nước cam, chưa có Thử ngay số âm ($-1{,}(27)$).
- HD: T2 không hình (gợi ý tô màu nhóm chữ số lặp); T1 có thể tạo "bất ngờ" chia mãi không hết ($2:3$); T3 `\vidu` + `\luuy` liền.

## k7-b6 Số vô tỉ. Căn bậc hai số học · SP 4 · HD 4 · KT nặng 0 / nhẹ 0
- KT: Không có. ([?] Gemini gợi ý ghi "$a\ge0$" trong `\quytac{Kẹp căn}` T4 — vụn.)
- SP: T1 mở bằng vườn $10\ \mathrm{m^2}$ khi chưa học căn — nên đối lập trước với số thập phân vô hạn tuần hoàn quen thuộc; T2 chưa nói vì sao $\sqrt2$ vô tỉ (không phân số nào bình phương bằng 2); T3 hình chia vạch $0{,}1$ rồi câu sau đòi làm tròn hàng phần trăm — thêm Thử ngay $\sqrt2\approx1{,}41$.
- HD: hình thả thẻ T1 chỉ 1/5 thẻ đúng ($\pi$) — dễ đoán; T2 một định nghĩa + 2 lưu ý liền trước Thử ngay. (Gemini gợi ý thêm hướng dẫn bấm máy tính — trái quyết định "cho sẵn giá trị", chỉ ghi chú.)

## k7-b7 Tập hợp các số thực · SP 4 · HD 4 · KT nặng 0 / nhẹ 0
- KT: Không có.
- SP: T2 quy tắc so sánh thiếu ví dụ ngay trong thẻ (âm–dương, vô tỉ–hữu tỉ); T3 chưa có Thử ngay $|-a|=|a|$ trước câu "lời Lan và Hùng"; Đ/S T4 $x=12{,}3(45)$ dễ nhầm hàng phần nghìn — lời giải nên viết khai triển $12{,}34545\ldots$.
- HD: T2 quy tắc + lưu ý liền; T4 nặng tính kiểm tra (2 Thử ngay + câu lấy sao + Đ/S nhiều ý), thiếu lời động viên.

## k7-b8 Góc ở vị trí đặc biệt. Tia phân giác của một góc · SP 4 · HD 3.5 · KT nặng 0 / nhẹ 0
- KT: Không có.
- SP: T1 chưa cho HS nhận diện trực giác ("có kề bù không?") trước thẻ định nghĩa (khớp lỗi "chạm trước khi học" đợt trước); `\luuy` T2 suy đối đỉnh từ kề bù nhưng không gọi tên "kề bù" → "Vì $\widehat{xOy}$ và $\widehat{yOx'}$ kề bù nên…"; hình T3 ghi sẵn cả hai số đo $40^\circ$ — lộ đáp án; Thử ngay gấp giấy T4 ($60^\circ$ → $120^\circ$ → chia đôi) cần gợi ý bước 1.
- HD: T2 không lời dẫn; thiếu tình huống đời sống (cánh cửa, kéo, thước giao nhau); T3 nên có phản ví dụ "tia nằm giữa nhưng hai góc không bằng nhau".

## k7-b9 Hai đường thẳng song song và dấu hiệu nhận biết · SP 4 · HD 4 · KT nặng 0 / nhẹ 0
- [S] `\nhac{goc:ABR}` mà hình khai báo RBA: app chấp nhận tên viết ngược (lib/hinhhoc.js `hhKhoa`) — không lỗi. Gợi ý của Gemini đổi lời nhắc thành "Cả hai góc đều nằm trong, chưa có góc ngoài" (rõ hơn) — tuỳ.
- SP: câu mở T1 hỏi "Đo góc nào để biết $a\parallel b$?" — thuộc mục tiêu T2; `\tinhchat{Cặp góc bằng nhau}` đặt cuối T1 hơi sớm; T3 mục tiêu "các bước vẽ song song bằng ê ke" nhưng câu lại kiểm tra bước vẽ vuông góc; hình T2 cần chạm 2 đường, thiếu `\nhac` khi mới chạm một.
- HD: T2 thiếu Thử ngay "bẫy" (hai góc bằng nhau nhưng không ở vị trí so le trong/đồng vị); T1 thiếu thao tác khám phá trước định nghĩa.

## k7-b10 Tiên đề Euclid. Tính chất của hai đường thẳng song song · SP 4.5 · HD 4.5 · KT nặng 0 / nhẹ 2
- [Đ·nhẹ] T4 `\tinhchat{Bắc cầu}` điều kiện "($a$, $b$ phân biệt)" để cuối, không gắn vào hai mệnh đề cần nó → viết lời: "Hai đường thẳng phân biệt cùng song song với một đường thẳng thứ ba thì song song với nhau. \ Hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thứ ba thì song song với nhau. \ Một đường thẳng vuông góc với một trong hai đường thẳng song song thì vuông góc với đường thẳng kia."
- [Đ·nhẹ] T3 `\vidu` "một góc ở $A$ bằng $70^\circ$" — đỉnh $A$ có 4 góc → "cho $\widehat{MAB}=70^\circ$".
- SP: hình T2 phải chạm đủ 2 góc nhưng lời nhắc tách rời; "góc trong cùng phía" xuất hiện lần đầu ở `\luuy` sau hình và ví dụ T3 (bù nhau đã định nghĩa ở k7-b8 theo chốt của thầy); T4 ba Thử ngay liền.
- HD: motif "cây $M$" T1–T4 tốt.

## k7-b11 Định lí và chứng minh định lí · SP 4 · HD 4 · KT nặng 0 / nhẹ 2
- [S] Gemini đòi sửa định nghĩa định lí bỏ "được coi là": SGK KNTT 7 viết đúng "…suy ra từ những khẳng định được coi là đúng" (theo trí nhớ) — giữ.
- [Đ·nhẹ] T3 `\vidu` chuỗi "$\widehat{mOn}=\ldots=\frac12\cdot180^\circ=90^\circ$ (kề bù)": căn cứ "kề bù" gắn sai chỗ, thiếu căn cứ "tia phân giác" → tách 3 dòng: (1) $\widehat{mOy}=\frac12\widehat{xOy}$, $\widehat{yOn}=\frac12\widehat{yOz}$ (tia phân giác); (2) $\widehat{xOy}+\widehat{yOz}=180^\circ$ (hai góc kề bù); (3) $\widehat{mOn}=90^\circ$. (SP: Gemini xếp NẶNG — đây là bài dạy chứng minh, mẫu phải chuẩn từng căn cứ.)
- [Đ·nhẹ] T2 `\vidu` "…thì vuông góc với đường kia" → "đường thẳng kia" (như `\tomtat`).
- SP: chưa có câu bắt lỗi "lập luận sai thứ tự / thiếu căn cứ"; hình T2 nhiều điểm ẩn, chưa nối hình ↔ GT/KL.
- HD: mở bài "đo 5 lần đều $90^\circ$ — sao vẫn phải chứng minh?" tốt; T2 hai hình liền; T3 thiếu lời Cherry khi hoàn thành chứng minh đầu tiên.

## k7-b12 Tổng các góc trong một tam giác · SP 4.5 · HD 4 · KT nặng 0 / nhẹ 0
- KT: Không có.
- SP: `\luuy` chứng minh (đường thẳng qua $A$ song song $BC$) toàn chữ, chưa gắn hình; "phụ nhau" (đã học) nên gọi lại trước tính chất hai góc nhọn tam giác vuông; Thử ngay "khung mái $50^\circ$, $60^\circ$" T3 trùng số T1.
- HD: chỉ có một tình huống (khung mái) — thêm cầu trượt, mái lệch ở T2–T3.

## k7-b13 Hai tam giác bằng nhau. Trường hợp bằng nhau thứ nhất (c.c.c) · SP 4.5 · HD 4 · KT nặng 0 / nhẹ 1
- [Đ·nhẹ] T4 `\luuy` "Cạnh thuộc cả hai tam giác là cạnh chung; nó là một cặp cạnh bằng nhau" — một cạnh không phải "một cặp cạnh" → "Cạnh chung thuộc cả hai tam giác; khi xét hai tam giác, nó cho ta một cặp cạnh bằng nhau."
- SP: hình T1 vẽ hai tam giác rời nhau nhưng lời bảo "Lật $\triangle MNP$ lên…" — HS không thấy thao tác chồng khít; lời Cherry T2 "Đỉnh tương ứng là đỉnh chung của hai cạnh tương ứng" dễ hiểu sai → nói rõ "đỉnh chung của $AB$, $AC$ ứng với đỉnh chung của $MN$, $MP$"; T5 có ví dụ mẫu "Xét… có… Do đó… (c.c.c)" nhưng không Thử ngay điền bước/lí do; T6 nhảy sang "AC chia đôi $\widehat{BAD}$" cần gợi nhắc tia phân giác.
- HD: mạch "khung diều" khép vòng tốt; T3–T6 lặp thao tác "chạm cạnh/góc tương ứng" — thêm phản ví dụ "viết sai thứ tự đỉnh".

## k7-b14 Trường hợp bằng nhau thứ hai và thứ ba của tam giác (c.g.c, g.c.g) · SP 4 · HD 4 · KT nặng 0 / nhẹ 0
- [S] Gemini đề nghị viết lại `\dinhnghia{Góc xen giữa hai cạnh}`, `{Hai góc kề một cạnh}` cho "đủ" — câu hiện tại đã đúng và đủ, chỉ khác diễn đạt; bỏ.
- SP: `\luuy` T2 chưa có phản ví dụ "hai cạnh và một góc không xen giữa thì chưa đủ"; lời nhắc phương án $AB=DE$ ở Thử ngay T4 nên chỉ ra "thiếu góc kề thứ hai"; ví dụ T5 nên nói rõ "$\widehat{BAC}$ xen giữa $AB$, $AC$".
- HD: T3–T4 (g.c.g) lặp khuôn T1–T2 (c.g.c) — đổi hướng xoay hình; T5 quy tắc gộp 3 trường hợp nên tách dòng.

## k7-b15 Các trường hợp bằng nhau của tam giác vuông · SP 4 · HD 4 · KT nặng 0 / nhẹ 0
- KT: Không có.
- SP: lời nhắc T1 "$HB$ đi qua đỉnh góc vuông", "$MN$ có đi qua đỉnh góc vuông không?" dễ hiểu sai (cả hai cạnh góc vuông đều chứa đỉnh) → nói "kề/đối diện góc vuông"; `\luuy` T2 nên nhắc nêu đủ "hai tam giác cùng vuông + hai cặp cạnh góc vuông"; hình T4 đánh dấu sẵn $\widehat B$ (ABC:1) trước khi HS chọn — gây nhiễu.
- HD: T2, T3 thiếu ví dụ trình bày mẫu (chỉ T5 có); câu "Nhớ cột cờ không?" T5 sát ngay Thử ngay trước.

## k7-b16 Tam giác cân. Đường trung trực của đoạn thẳng · SP 4 · HD 4 · KT nặng 0 / nhẹ 1
- [Đ·nhẹ] T3 `\dinhnghia{Tam giác đều}` gộp tính chất "mỗi góc bằng $60^\circ$" vào định nghĩa → tách: định nghĩa "ba cạnh bằng nhau" + `\tinhchat` "mỗi góc bằng $60^\circ$".
- [?·nhẹ] T5 dùng lẫn "hai mút" và "hai đầu mút" — thống nhất một cách.
- SP: lời Cherry T2 "Chưa rõ góc ở đỉnh hay ở đáy thì xét cả hai" đặt giữa ví dụ và Thử ngay đã cho rõ góc ở đỉnh — gây nhiễu; `\luuy` chứng minh hai góc đáy bằng nhau đặt trước ví dụ tính góc; câu $D,E$ trên tia đối T3 nhảy độ khó; `\luuy` T5 chỉ chứng minh chiều thuận.
- HD: câu mở "giếng cách đều nhà $B$, $C$" thuộc ý T5 — nhắc lại ở T5 làm cú chốt; T4 thao tác lặp, nên đổi tên đoạn ($MN$), hình nghiêng.

## k7-b17 Thu thập và phân loại dữ liệu · SP 3.5 · HD 3.5 · KT nặng 0 / nhẹ 0
- [S] Gemini báo NẶNG: hình `chon-chu` d19 "dung=2,4,6" sai (đáng lẽ 1,3,5). Sai: theo cú pháp (cu-phap.md d449, `dung=2` là cụm thứ hai) các cụm đánh số từ 1 kể cả cụm "Phiếu của Bình:", nên 2,4,6 = cân nặng, số anh chị em, cỡ giày — ĐÚNG.
- [S] câu bóng rổ d157 "Không, vì các bạn bóng rổ thường cao hơn" bị cho là "định kiến": lí do đúng bản chất (mẫu lệch), lời giải d158 đã nói "nhóm đặc biệt". Giữ.
- SP: `\luuy` "định tính có thứ tự / không thứ tự" đưa ngay sau định nghĩa, trước khi HS phân biệt số/chữ; T2 chưa có tình huống so sánh "phỏng vấn" vs "lấy dữ liệu có sẵn"; T3 `\luuy` "dữ liệu không hợp lí" không có Thử ngay (tổng % > 100%).
- HD: T2 không hình; mạch "căng tin" chưa xuyên suốt; T3 chuỗi câu lấy sao dài không lời động viên.

## k7-b18 Biểu đồ hình quạt tròn · SP 4.5 · HD 4 · KT nặng 0 / nhẹ 0
- KT: Không có.
- SP: hình T3 hiện số bạn (donvi=bạn), hỏi "phần nào có 6 bạn" rồi lời khen mới đổi ra %, lệch mục tiêu "điền tỉ lệ % còn thiếu"; Thử ngay T4 (40% − 25% của 40 bạn) cần lời nhắc cho lỗi "15%→15 bạn"; Thử ngay T2 "Theo biểu đồ trên" nên nhắc lại "lớp 7A có 40 bạn".
- HD: bốn trạm đều Thử ngay 3 lựa chọn — đơn điệu; T3 chưa có hình trước Thử ngay đầu.

## k7-b19 Biểu đồ đoạn thẳng · SP 4 · HD 4 · KT nặng 0 / nhẹ 0
- [S] Gemini chỉ nêu lỗi văn ("nhiệt độ lúc 15 giờ?" thiếu "là bao nhiêu"; "Đặt điểm" → "xác định điểm biểu diễn") — không phải lỗi kiến thức; tuỳ thầy.
- SP: câu mở T1 "Từ mấy giờ trời mát dần?" hỏi xu hướng (T3) trước khi đọc giá trị; mục tiêu T2 "các bước vẽ" nhưng thao tác là chấm điểm trên khung có sẵn; `\lamhinh` "năm nào tăng nhiều nhất so với năm trước" cần nhắc "tính chênh lệch hai năm liền nhau", không nhìn điểm cao nhất.
- HD: "Nhớ hôm dã ngoại không?" T3 nên nối thẳng vào biểu đồ; thêm câu khích lệ trước loạt câu lấy sao.

# KHỐI 8

## k8-b1 Đơn thức · SP 4.5 · HD 4.2 · KT nặng 0 / nhẹ 2
- [Đ·nhẹ] T1 `\dinhnghia{Đơn thức}` thiếu "biểu thức đại số chỉ gồm" (SGK) → "Đơn thức là biểu thức đại số chỉ gồm một số, hoặc một biến, hoặc một tích giữa các số và các biến."
- [Đ·nhẹ] T4 `\quytac{Đồng dạng}` câu cụt → "Hai đơn thức đồng dạng là hai đơn thức có hệ số khác $0$ và có cùng phần biến."
- [S] T2 "Đơn thức thu gọn" (đã có "số mũ nguyên dương"), T3 "bậc… các biến" thêm "có trong đơn thức đó": vụn, bỏ.
- SP: Thử ngay bậc $4x^2yz$ nên nhắc "biến không ghi mũ là mũ 1"; T4 có hình nhưng không `\lamhinh`.
- HD: T2, T3 chỉ 1 Thử ngay, T4 có 3 — cân đối.

## k8-b2 Đa thức · SP 3.5 · HD 3 · KT nặng 0 / nhẹ 0
- KT: Không có. ([S] Gemini nói lời nhắc phương án $68$ nghìn (d222) không khớp lỗi: $68=4\cdot5+6\cdot8$ là lỗi đổi chỗ $x$, $y$, lời nhắc "$x$ là giá vở" khớp — giữ.)
- SP: T2 chưa gọi lại "đơn thức đồng dạng" trước khi thu gọn; T3 chỉ 1 Thử ngay bậc đa thức (nên thêm câu hạng tử bậc cao nằm giữa); Thử ngay mua vở/bút T4 gộp thu gọn + thay số.
- HD: [Gemini 3/5] sau T1 ít đổi kiểu tương tác — thêm hình chạm hạng tử đồng dạng (T2), chạm hạng tử bậc cao nhất (T3).

## k8-b3 Phép cộng và phép trừ đa thức · SP 4.5 · HD 4 · KT nặng 0 / nhẹ 0
- KT: Không có.
- SP: câu mở T1 nói "hai luống diện tích $A$, $B$" nhưng biểu thức $A$, $B$ chỉ có trong khối lythuyet/hình → ghi luôn $A=x^2+2xy$, $B=3x^2-xy$ trong lời Cherry; T2 thiếu bước minh hoạ đổi dấu từng hạng tử khi bỏ ngoặc trước quy tắc; T3 ba Thử ngay cùng dạng "tìm $M$".
- HD: T2 không lời dẫn (gợi ý "Giờ bớt luống $B$ khỏi $A$. Cẩn thận dấu trừ!").

## k8-b4 Phép nhân đa thức · SP 4 · HD 3.5 · KT nặng 0 / nhẹ 0
- [S] Gemini cho câu mở T1 "Vườn $(x+3)(x+2)$" lệch mục tiêu T1 và đề nghị đổi; cũng chê T4 lặp lại đúng đề vườn. Cả hai là chủ ý theo luật thầy chốt (câu hỏi treo ở T1, giải lại ở trạm cuối) — chỉ ghi chú.
- [?·nhẹ] Tiêu đề thẻ T2 "Nhân hai đa thức" — SGK: "Nhân đa thức với đa thức".
- SP: T4 ba Thử ngay liền nhau (diện tích → hình vuông/hộp) cần câu nối.
- HD: T2 vào thẳng công thức, T4 không hình mở trạm.

## k8-b5 Phép chia đa thức cho đơn thức · SP 3.5 · HD 3.5 · KT nặng 0 / nhẹ 2
- [Đ·nhẹ] T2 `\quytac{Chia từng hạng tử}` thiếu "($B\ne0$)" (thẻ T1 có) → "Đa thức $A$ chia hết cho đơn thức $B$ ($B\ne0$) khi mọi hạng tử của $A$ chia hết cho $B$. …" (Gemini xếp NẶNG.)
- [Đ·nhẹ] T1 lời giải Thử ngay "Số mũ của $y$: $2>1$" chưa nói của đơn thức nào → "Số mũ của $y$ trong $xy^2$ là $2$, lớn hơn trong $x^2y$ là $1$."
- [S] lời nhắc phương án "$3x+3xy$: Chia cả hạng tử thứ hai nữa!" khớp lỗi (giữ nguyên $3xy$) — giữ. Câu mở T1 dùng $4x^2+6x$ chia $2x$ là câu treo theo luật — ghi chú.
- SP: chưa có Thử ngay riêng "đơn thức này có chia hết đơn thức kia không" (T1) và "mọi hạng tử có chia hết không" (T2) trước khi tính.
- HD: T2 không hình, không lời Cherry; Thử ngay "tấm thảm" T3 lặp nguyên số liệu T1 (chủ ý giải lại tình huống).

## k8-b6 Hiệu hai bình phương. Bình phương của một tổng hay một hiệu · SP 4 · HD 4 · KT nặng 0 / nhẹ 0
- KT: Không có.
- SP: hình cắt ghép T2 ($x^2-4$) chưa có lời nói rõ $a$ là cạnh hình vuông lớn, $b$ là phần cắt bỏ — nối hình ↔ $A^2-B^2$; `\lamhinh{Chạm các ô tạo nên $2ab$!}` T3 cần nói "chạm đủ hai hình chữ nhật"; `\chamhinh` T4 có cả $6x$ và $2\cdot x\cdot3$ — nên chấp nhận cả hai.
- HD: câu đố "Nam nhẩm $21\cdot19$" tốt; T4 ít dạng tương tác.

## k8-b7 Lập phương của một tổng hay một hiệu · SP 4 · HD 3.5 · KT nặng 0 / nhẹ 1
- [Đ·nhẹ] T3 lời giải Đ/S "$(1-x)^3=1-3x+3x^2-x^3$, đối với $(x-1)^3$" — "đối với" tối nghĩa → "khác với $(x-1)^3$" (hoặc "$=-(x-1)^3$").
- SP: câu mở "khối gỗ cạnh $x$ thêm 2 cm" chưa nối cạnh $x+2$ → $(x+2)^3$ trước công thức (trùng THIẾU NẶNG k8-b7 T1 đợt trước); `\chamhinh` T2 tô sẵn màu hai hạng tử — đoán theo màu; `\quytac` T3 chưa nhắc tìm $A$ từ $A^3$ khi có hệ số ($8x^3=(2x)^3$).
- HD: T1 thiếu tương tác với khối gỗ; T2 hai câu Cherry liền không có thao tác xen; T3 hai Thử ngay cùng dạng.

## k8-b8 Tổng và hiệu hai lập phương · SP 4 · HD 4 · KT nặng 0 / nhẹ 1 (áp cả k8-b6, k8-b7)
- [Đ·nhẹ] Mọi thẻ `\congthuc` hằng đẳng thức thiếu "Với hai biểu thức tùy ý $A$, $B$" (SGK có): k8-b6 d81, d144; k8-b7 d19, d89; k8-b8 T1, T2, T3 ("Bảy hằng đẳng thức") → thêm một dòng đầu thẻ. (Không file nào có cụm "tùy ý".)
- SP: lời nhắc hình T1 chưa nói "$8=2^3$ nên $B=2$"; T2 chỉ cho chạm một cặp triệt tiêu ($3x^2$, $-3x^2$), bỏ cặp $9x$, $-9x$; T3 chưa có câu phân biệt dấu $A^3-B^3$ với $(A-B)(A^2-AB+B^2)$.
- HD: T2 thiếu câu dẫn; T3 ba Thử ngay "là dạng nào?" liền.

## k8-b9 Phân tích đa thức thành nhân tử · SP 4 · HD 4 · KT nặng 0 / nhẹ 1
- [Đ·nhẹ] T1 thẻ định nghĩa d20 lấy ví dụ $3x^2+6x=3x(x+2)$, nhưng hình ngay sau d22 lại vẽ $6x^2+9x$ (doc=3x; ngang=2x,3) → đổi hình thành "doc=3x; ngang=x,2" cho khớp, hoặc đổi ví dụ thẻ.
- [?] "Phân tích triệt để" (T4 d213, d219, d230, d237, Đ/S d260) — không phải thuật ngữ SGK; có thể thay "phân tích thành nhân tử (đến khi không phân tích được nữa)". Thầy quyết. (Gemini cũng đòi thêm "(hay thừa số)" vào định nghĩa — vụn.)
- SP: `\quytac{Đặt nhân tử chung}` chưa nói cách chọn hệ số, phần biến; T2 vào thẳng kéo thả phân loại hằng đẳng thức, chưa nhắc lại bảng 7 HĐT; hình T3 (4 ô) chọn xong $xy$, $2y$ nên hiện cặp còn lại để thấy hai nhóm.
- HD: câu đố "$x^2=3x$" T1 giải ở T5 — nối gọn; T2, T4 thiếu câu chuyển; 5 câu lấy sao liền đều đều.

## k8-b10 Tứ giác · SP 4.5 · HD 4 · KT nặng 0 / nhẹ 0
- KT: Không có.
- SP: chưa cho HS tự phân biệt tứ giác lồi / không lồi trước định nghĩa; T2 gợi ý "kẻ một đường chéo" nhưng hình chưa làm nổi đường chéo $AC$; T3 hai Thử ngay gộp hai dạng (đặt ẩn $x$ / cho ba góc).
- HD: câu mở T1 (vườn ba góc, tìm góc thứ tư) là câu treo cho T3 — hợp luật, ghi chú.

## k8-b11 Hình thang cân · SP 4.5 · HD 4 · KT nặng 0 / nhẹ 1
- [Đ·nhẹ] T2 lời giải Đ/S ý 4 "Từ $AC=BD$ suy ra $OA=OB$" nhảy bước (thiếu $\triangle ABD=\triangle BAC$ (c.g.c) ⇒ $\widehat{ABD}=\widehat{BAC}$ ⇒ $\triangle OAB$ cân tại $O$) → viết đủ 2 dòng.
- SP: `\luuy` T1 "hai cạnh bên bằng nhau chưa chắc là hình thang cân, ví dụ hình bình hành" — nên kèm hình (hình bình hành không phải hình chữ nhật); ví dụ T3 "$DE\parallel BC$ (đồng vị)" nên tách 2 dòng, nói rõ dùng $\widehat B=\widehat C$.
- HD: hình ví dụ T3 tô sẵn vùng, đánh dấu góc — bớt cơ hội tự tìm; T1 thiếu thao tác trước định nghĩa.

## k8-b12 Hình bình hành · SP 4 · HD 4 · KT nặng 0 / nhẹ 0
- KT: Không có.
- SP: ví dụ T4 "$AB=CD$, $AE=CF$ nên $EB=DF$" thiếu bước $EB=AB-AE$, $DF=CD-CF$; lời nhắc hình T4 chưa dẫn về dấu hiệu "song song và bằng nhau"; chưa có Thử ngay phân biệt chiều "tính chất" ↔ "dấu hiệu" ở đầu T3 (trùng THIẾU NẶNG k8-b12 T2 đợt trước).
- HD: hình mở bài "cắt góc tấm gỗ" chỉ để xem; gợi ý hình T2 "Cùng nằm trên đường chéo $AC$" lộ đáp án $OC$.

## k8-b13 Hình chữ nhật · SP 4.5 · HD 4.2 · KT nặng 0 / nhẹ 0
- KT: Không có.
- SP: T2 đưa `\luuy` đường chéo trước thẻ dấu hiệu nhận biết; gợi ý hình T3 "$ABDC$ là hình chữ nhật: nhìn hai đường chéo" chưa nói vì sao $ABDC$ là hình chữ nhật; T3 hai Thử ngay cùng dạng (cạnh huyền → trung tuyến) — đổi một câu sang chiều ngược.
- HD: T2 hai hình liền xen thẻ; câu mở "cột cờ giữa sân" nên nối ngay thao tác chạm.

## k8-b14 Hình thoi và hình vuông · SP 4.5 · HD 4 · KT nặng 0 / nhẹ 1
- [Đ·nhẹ] T1 Thử ngay, lời giải "$AC$ là phân giác góc $BAD$" → "Tia $AC$ là tia phân giác của góc $BAD$."
- SP: câu mở T1 (diều hình thoi hai thanh chéo bằng nhau → hình vuông) là câu treo cho T4 — hợp luật, ghi chú; T2 hình bình hành tĩnh, chưa thao tác trước quy tắc; lời nhắc hình T4 (AC⊥BD, AC=BD) nên nói "còn thiếu điều kiện gì để thành hình vuông".
- HD: T2, T3 có hình nhưng không `\lamhinh`.

## k8-b15 Định lí Thalès trong tam giác · SP 4 · HD 4 · KT nặng 0 / nhẹ 0
- [S] Gemini xếp NẶNG hai thẻ Thalès thuận/đảo T2, T4 "thiếu điều kiện nằm giữa": thẻ đã ghi "$M$ thuộc cạnh $AB$, $N$ thuộc cạnh $AC$ ($M$, $N$ khác $A$, $B$, $C$)" — tương đương "nằm giữa". Giữ.
- [?·nhẹ] T1 d22 `\lamhinh{Chạm điểm $X$ để $\frac{AX}{AB}=\frac35$!}`: $X$ là điểm cần chọn (hình có A, P, Q, R, S, B) — hiểu được; Gemini (NẶNG) đề nghị "Chạm điểm chia ứng với $\frac35$ độ dài $AB$ tính từ $A$". Tuỳ thầy.
- SP: T2 chưa nối "3 phần bằng nhau" → các tỉ số bằng nhau trước định lí; T3 vào thẳng đặt ẩn giải $2x=12$ — thêm Thử ngay "chọn tỉ lệ thức đúng" trước khi tính (trùng THIẾU NẶNG k8-b15 T2 đợt trước); T4 `\nhac` chỉ có cho MP.
- HD: câu treo "qua sông" T1 giải ở T5 — hợp luật (ghi chú); T3 ít tương tác.

## k8-b16 Đường trung bình của tam giác · SP 4.5 · HD 4 · KT nặng 0 / nhẹ 0
- KT: Không có.
- SP: T2 gọi "Thalès đảo" ngay trước tính chất — nên đặt câu hỏi "Vì sao $MN\parallel BC$?" để HS tự nối; `\luuy` T3 "bằng nửa một cạnh của tam giác ban đầu" → "nửa cạnh tương ứng".
- HD: T2 thiếu câu nối từ T1; mạch "hồ nước" khép vòng tốt.

## k8-b17 Tính chất đường phân giác của tam giác · SP 4.5 · HD 4.5 · KT nặng 0 / nhẹ 1
- [Đ·nhẹ] T1 Thử ngay "$AD$ là phân giác của tam giác $ABC$, $AB=4$, $AC=6$. $\frac{DB}{DC}=?$" thiếu "$D$ thuộc cạnh $BC$" → "$AD$ là đường phân giác của $\triangle ABC$ ($D\in BC$)…".
- SP: T2 chưa có ví dụ trước Thử ngay đầu; mục tiêu T3 nói "tỉ số diện tích, hiệu chu vi" nhưng chat chỉ có tỉ số diện tích, hai Thử ngay cùng dạng → đổi một câu sang hiệu chu vi.
- HD: mạch "rào vườn tam giác" tốt.

## k8-b18 Thu thập và phân loại dữ liệu · SP 4 · HD 4 · KT nặng 0 / nhẹ 0
- [?] T1 thẻ "Dữ liệu không là số (dữ liệu định tính)…": SGK 8 dùng "số liệu / dữ liệu không là số", nhãn "định tính" là của lớp 7 — giữ ngoặc để nối lớp 7 hay bỏ, thầy quyết. `\luuy` T3 "dữ liệu không hợp lí" câu dài, gộp — nên tách 2 ý (giá trị vô lí / mâu thuẫn tổng thể).
- SP: hình T1 bắt "tô rời rạc, liên tục, để trống không là số" — nên có câu nhắc lọc "không là số" trước; T3 đưa `\tinhchat{Tính đại diện}` muộn sau hình; chưa nhấn yếu tố "chọn ngẫu nhiên".
- HD: mạch "phiếu lớp trưởng" T1→T3 rời; T2 hai thẻ liền trước Thử ngay.

## k8-b19 Biểu diễn dữ liệu bằng bảng, biểu đồ · SP 4 · HD 3.5 · KT nặng 0 / nhẹ 0
- KT: Không có.
- SP: `\quytac{Từ bảng sang biểu đồ}` T2 thiếu biểu đồ cột kép; T2 đổi qua lại số lượng ↔ % chưa có nhắc phân biệt; hình T3 không ghi số đỉnh cột, gợi ý "dóng ngang từ vạch 35" nên nói rõ "dóng từ đỉnh cột sang trục đứng".
- HD: lời Cherry ba trạm cùng kiểu ra lệnh, thiếu tình huống xuyên suốt; T2 chỉ một thao tác vẽ cột.

## k8-b20 Phân tích số liệu thống kê dựa vào biểu đồ · SP 4.5 · HD 4 · KT nặng 0 / nhẹ 1
- [Đ·nhẹ] T3 d157 `\luuy` nói "Trong biểu đồ cột, khi gốc trục đứng khác $0$ thì tỉ lệ chiều cao các cột…", nhưng hai hình kèm theo (d156, d158) là biểu đồ đoạn thẳng → đổi hình sang `loai=cot` (minh hoạ đúng "chiều cao cột") hoặc viết lại lưu ý cho đoạn thẳng ("độ cao các điểm").
- SP: T1 hỏi "8A gấp mấy lần 8B" ngay sau chạm cột cao/thấp — chưa có bước đọc giá trị; hình T2 thiếu `\nhac{2020}` (năm đầu không có năm trước); mục tiêu T3 có "tỉ lệ % sai trên biểu đồ quạt" nhưng không có ví dụ/Thử ngay nào.
- HD: câu mở "quảng cáo khách tăng vọt" chuyển ngay sang biểu đồ trồng cây (rời mạch); T3 hai Thử ngay cùng ý.

# KHỐI 9

## k9-b1 Khái niệm phương trình và hệ hai phương trình bậc nhất hai ẩn · SP 4 · HD 4 · KT nặng 0 / nhẹ 0
- KT: Không có.
- SP: sau "Gọi $x$ gà, $y$ chó. Viết hai điều đó thế nào?" chưa có Thử ngay cho HS tự chọn $x+y=20$, $2x+4y=56$; T2 thiếu câu "nghiệm là cặp số làm hai vế bằng nhau" trước Thử ngay; T3 chỉ có Thử ngay $2x+0y=4$, thiếu $0x+2y=6$; T4 chưa nối giao điểm $(2;1)$ ↔ "nghiệm chung của hệ" trước bài gà–chó.
- HD: hình mặt phẳng tọa độ T3–T4 tốt; thêm thao tác "chạm điểm thuộc một đường nhưng không thuộc đường kia".

## k9-b2 Giải hệ hai phương trình bậc nhất hai ẩn · SP 4 · HD 4 · KT nặng 0 / nhẹ 0
- KT: Không có.
- SP: thẻ cộng đại số có bước "nhân hai vế với số thích hợp (khác 0)" nhưng không Thử ngay nào luyện bước này (hệ $2x+3y=13$, $3x+2y=12$). (Gemini muốn thêm hướng dẫn bấm máy T4 — trái quyết định "cho sẵn giá trị", ghi chú.)
- HD: T2, T3 thiếu lời dẫn Cherry.

## k9-b3 Giải bài toán bằng cách lập hệ phương trình · SP 4 · HD 3.5 · KT nặng 0 / nhẹ 1
- [Đ·nhẹ] T4 `\quytac{Năng suất, chuyển động}` "xong việc trong $x$ ngày thì mỗi ngày làm $\frac1x$ công việc" thiếu "($x>0$)".
- SP: Đ/S ca nô T1 cần điều kiện $x>y>0$ — chưa có Thử ngay "vì sao vận tốc riêng > vận tốc dòng nước"; T3 chưa có bước thế ngược tìm ẩn còn lại; "Nhớ lớp 40 bạn không? Giải trọn nhé!" nhưng Thử ngay chỉ hỏi kết quả cuối.
- HD: T3 không lời mở, không hình; T4 vào thẳng bài toán ẩn ở mẫu (exfb).

## k9-b4 Phương trình quy về phương trình bậc nhất một ẩn · SP 4 · HD 4 · KT nặng 0 / nhẹ 1
- [S] Gemini báo NẶNG Đ/S T4 d267 ($\frac{x+2}{x-3}=2$): ý "Khử mẫu được $x+2=2x-3$" đã đánh SAI đúng, "nghiệm duy nhất $x=8$" đánh ĐÚNG đúng, lời giải d268 đúng. Gemini đọc nhầm — giữ nguyên.
- [Đ·nhẹ] T1 d25 `\quytac{Phương trình tích}` thiếu đối tượng → "Với hai biểu thức $A$, $B$: $A\cdot B=0$ khi và chỉ khi $A=0$ hoặc $B=0$."
- [?] nhãn hình d221 "khử mẫu (x khác 0 và -10)" viết chữ "khác" — có thể đổi "$x\ne0$, $x\ne-10$" nếu hình mẫu render được công thức.
- SP: T2 chưa có Thử ngay dạng nhân tử chung là biểu thức $x(x-2)-3(x-2)=0$; T3 chưa luyện mẫu là tích ($\frac1{(x-1)(x+2)}$); hình T4 bắt đầu từ $x+2=2(x-1)$, bỏ qua bước chọn mẫu chung — đúng chỗ THIẾU NẶNG k9-b4 T4 đợt trước, vẫn còn.
- HD: câu treo "xe máy–ô tô" T1 giải ở T4 (hợp luật); T2 ba khối chữ liền; T4 ba Thử ngay liền.

## k9-b5 Bất đẳng thức và tính chất · SP 4.5 · HD 4 · KT nặng 0 / nhẹ 0
- KT: Không có.
- SP: lời giải Thử ngay T2 "Có một dấu $>$ thì được $>$" là mẹo (đúng nhưng nên nói "theo tính chất bắc cầu…"); ví dụ đời sống "An cao hơn Bình…" nên đưa lên trước thẻ bắc cầu; T3–T4 chưa có câu bẫy tách "cộng số âm" với "nhân số âm" (quên đổi chiều).
- HD: câu mở T1 hỏi tính chất nhân (T4) — câu treo, hợp luật; T3 không lời dẫn, không Thử ngay sau hình.

## k9-b6 Bất phương trình bậc nhất một ẩn · SP 3.5 · HD 3.5 · KT nặng 0 / nhẹ 0
- [?] lời Cherry T2 "Chuyển vế là cộng cùng một số vào hai vế." — nói cơ sở, không phải quy tắc; có thể "Chuyển vế thực chất là cộng cùng một số vào hai vế." Tuỳ.
- [S] `\nhac{11}{Mua thêm được nữa đấy!}` (T4) — gợi đúng ý "chưa nhiều nhất". Ví dụ T4 đã ghi "$x$ tự nhiên".
- SP: T2 vào thẳng biến đổi $x+3<5$ trước khi nói "giải BPT là tìm mọi nghiệm" (nhận xét THIẾU NẶNG k9-b6 T1 đợt trước: chưa định nghĩa "nghiệm của BPT"); lời Cherry T3 "Như bài 5: …" nên nói thẳng tính chất; ví dụ T4 nhảy $8x\le100\Rightarrow x\le12{,}5\Rightarrow$ 12 quyển — thêm bước chia 8 và lí do lấy 12; thiếu Thử ngay phân biệt "không quá" / "ít nhất".
- HD: mạch "mua vở 100 nghìn" đứt từ T1 đến T4; T2, T3 cùng khuôn.

## k9-b7 Căn bậc hai và căn thức bậc hai · SP 4 · HD 4 · KT nặng 0 / nhẹ 1
- [Đ·nhẹ] T4 Thử ngay $\sqrt{(-7)^2}=?$, lời nhắc phương án $-7$: "Kí hiệu $\sqrt{\;}$ cho số âm được không?" — dễ hiểu là đang lấy căn số âm (số dưới căn là $49$) → "$\sqrt{\;}$ (căn bậc hai số học) có cho kết quả âm không?" hoặc "Tính $(-7)^2$ trước."
- [S] `\tinhchat{So sánh căn bậc hai}` kèm ví dụ $3=\sqrt9>\sqrt7$ — chấp nhận được.
- SP: [NẶNG theo Gemini] T1 mở bằng "sân vuông 50 m²" rồi nhảy sang hình lũy thừa $(-6)^2$ — nên nối "$x^2=a$ → căn bậc hai" trước; hình trục số T3 ($x\ge2$, chỉ tới 5) nên thêm câu hỏi $x=10$; lời giải Đ/S nên nhấn "căn bậc hai" vs "căn bậc hai số học".
- HD: mạch "sân 50 m²" T1→T4 tốt, nhắc nhẹ ở T2–T3; T2 đưa hình làm tròn $\sqrt7$ lên trước, cho ước lượng giữa 2 và 3.

## k9-b8 Khai căn bậc hai với phép nhân và phép chia · SP 4 · HD 4 · KT nặng 0 / nhẹ 0
- [S] Gemini đòi viết lại 4 thẻ quy tắc căn tích/thương theo kiểu "Với hai số không âm $a$, $b$, ta có…": thẻ hiện đã đủ điều kiện ("với $a\ge0$, $b\ge0$", "$b>0$") — chỉ khác thứ tự câu; bỏ. ([?] T2 `\quytac{Nhân các căn}` có câu mẹo "Gộp lại để được số chính phương" lẫn trong quy tắc — có thể tách thành lời Cherry.)
- SP: T1 chưa nối "diện tích 400 m² → cạnh = $\sqrt{400}$"; T2, T4 chưa nói rõ chiều "tách căn" ↔ "gộp căn"; gợi ý hình T3 nên nói "$\sqrt{9/25}=3/5$, tìm vạch thứ 3".
- HD: mạch "khu vườn" khép vòng tốt; T2, T3 thiếu lời dẫn.

## k9-b9 Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai · SP 4 · HD 3.5 · KT nặng 0 / nhẹ 0
- [?] T3 `\quytac{Trục căn thức ở mẫu}` viết bằng $a,b,c$ (đã có $a\ge0$, $a\ne b^2$) trong khi SGK dùng biểu thức $A,B,C$ — đúng toán; tuỳ thầy có muốn đổi chữ in hoa cho khớp SGK.
- SP: T1 quy tắc $\sqrt{a^2b}=|a|\sqrt b$ rồi Thử ngay $\sqrt{50}$ — thiếu gợi ý "tách thừa số chính phương lớn nhất $25\cdot2$"; T2 so sánh $2\sqrt3$ và $3\sqrt2$ nên tách 2 bước; lời giải Thử ngay $\frac2{\sqrt3-1}$ T3 thiếu bước $\frac{2(\sqrt3+1)}2$; exfb T4 gộp 3 phép biến đổi — `\saithuong` nên nhắc dấu trừ.
- HD: bốn trạm cùng khuôn — xen câu "bắt lỗi sai"; câu treo $\sqrt{18}+\sqrt8\overset?=\sqrt{26}$ tốt.

## k9-b10 Căn bậc ba và căn thức bậc ba · SP 3.5 · HD 3.5 · KT nặng 0 / nhẹ 0
- [S] Gemini xếp NẶNG thẻ `\quytac{Bấm máy}` T2 "thiếu đọc kết quả, dấu âm": không phải lỗi toán; theo chốt "câu dùng máy tính cho sẵn giá trị" — chỉ ghi chú. `\tinhchat` căn thức bậc ba T3 và lời khen `\lamhinh` T1: chỉ đổi câu chữ — bỏ.
- SP: [NẶNG theo Gemini] T1 mở "bể 216 lít, cạnh?" rồi nhảy sang $(-2)^3=-8$ trước khi chốt định nghĩa — nên đi bể nước ($6^3=216$) trước, số âm sau; T3 nên mở bằng Thử ngay đối chiếu $\sqrt{x^2}=|x|$ với $\sqrt[3]{x^3}=x$; T2 thiếu Thử ngay ước lượng "$\sqrt[3]{10}$ giữa 2 và 3" và làm tròn số âm; Thử ngay $\sqrt[3]{8x^3}$ thiếu phương án nhiễu $2x^3$.
- HD: mạch bể nước bị cắt ở T1, quay lại T3 không có câu chốt.

## k9-b11 Tỉ số lượng giác của góc nhọn · SP 4.5 · HD 4 · KT nặng 0 / nhẹ 0
- KT: Không có.
- SP: `\luuy` T3 (góc 30°, $C'$ đối xứng) nhảy "tam giác đều ⇒ $AC=\frac12CC'$" — thêm "$AB\perp CC'$ tại $A$, $A$ là trung điểm $CC'$"; T4 nên nêu $\widehat B+\widehat C=90^\circ$ trước khi chạm; T3 góc 45°, 60° không có thao tác như 30°.
- HD: mạch "con dốc 3 m – 4 m" T1→T5 tốt; T2 hai Thử ngay liền.

## k9-b12 Một số hệ thức giữa cạnh, góc trong tam giác vuông và ứng dụng · SP 4.5 · HD 4 · KT nặng 0 / nhẹ 0
- KT: Không có.
- SP: tình huống cây T1 chuyển sang $\triangle ABC$ tổng quát không có câu nối hai hình; T2 thiếu câu phân biệt "biết cạnh huyền" / "biết cạnh góc vuông kia"; ví dụ "giải tam giác" T3 chưa ghi đủ các bước tìm cạnh còn lại (khuôn trình bày); lời nhắc hình góc hạ T4 nói "thân hải đăng" lệch tên điểm $A,H,B$.
- HD: T1–T2 cùng thao tác chạm đoạn trên cùng một hình $ABC$ — đổi đỉnh vuông/góc.

## k9-b13 Mở đầu về đường tròn · SP 4.2 · HD 3.8 · KT nặng 0 / nhẹ 1
- [Đ·nhẹ] T1 lời Cherry "Đường kính gồm hai bán kính: dài $2R$." — dễ hiểu mọi cặp bán kính ghép lại là đường kính → "Đường kính đi qua tâm, dài $2R$."
- SP: T2 vào thẳng hình "chạm điểm ngoài $(O)$" trước thẻ so sánh $OM$ với $R$; T3 định nghĩa "hai điểm đối xứng" dài, làm loãng trọng tâm.
- HD: câu đố "tìm tâm tấm bìa tròn không cần thước" T1 → T3 mới giải, quá xa; T2 ít thao tác.

## k9-b14 Cung và dây của một đường tròn · SP 4 · HD 4 · KT nặng 0 / nhẹ 0
- KT: Không có.
- SP: câu Cherry T1 "Đầu kim vạch nên cung bao nhiêu độ?" là câu treo cho T4 (hợp luật); lời Cherry T2 nói sẵn cả lập luận bất đẳng thức tam giác — nên đặt câu hỏi gợi mở; T3 có "cung bị chắn" trong mục tiêu nhưng không câu nào luyện nhận ra.
- HD: T2, T3 thiếu tình huống dẫn (nan hoa, mặt đồng hồ); T4 ba Thử ngay liền.

## k9-b15 Độ dài của cung tròn. Diện tích hình quạt tròn và hình vành khuyên · SP 4.5 · HD 4 · KT nặng 0 / nhẹ 1
- [Đ·nhẹ] T2 lời Cherry "Hình quạt: phần hình tròn giữa hai bán kính." thiếu cung — SGK: "phần hình tròn giới hạn bởi một cung và hai bán kính đi qua hai mút của cung" (nếu thẻ định nghĩa đã đủ thì chỉ cần sửa lời Cherry: "giữa hai bán kính và cung").
- SP: `\luuy` T4 ($C=\pi d$, quãng đường $k\pi d$) chưa nhắc kiểm tra đơn vị và phân biệt $d$ / $R$.
- HD: câu treo "khúc cua sân chạy 60°, R = 30 m" T1 giải ở T4 (hợp luật); T2 không `\lamhinh`.

## k9-b16 Vị trí tương đối của đường thẳng và đường tròn · SP 4 · HD 4 · KT nặng 0 / nhẹ 0
- KT: Không có.
- SP: câu mở T1 "bồn hoa R = 3 m, đứng cách tâm 5 m" rồi hình tiếp theo dùng `tron=O,2` không nói bán kính; T2 vào thẳng "Chạm tiếp tuyến tại $A$" chưa nói $A$ thuộc $(O)$; lời nhắc góc T3 ($\widehat{AOM}$, $\widehat{OBM}$) chưa phân biệt; lời giải Thử ngay T4 dừng ở $10^2-6^2=64$, thiếu "$MA=\sqrt{64}=8$".
- HD: T2–T4 cùng khuôn (1 chạm → 1 thẻ → 1 Thử ngay); hình $a,b,c$ T1 không gắn vị trí đứng của nhân vật.

## k9-b17 Vị trí tương đối của hai đường tròn · SP 4 · HD 4 · KT nặng 0 / nhẹ 0
- KT: Không có.
- SP: T1 dồn bốn hệ thức ($d=R+r$, $d=R-r$, $d>R+r$, $d<R-r$) qua 4 lời Cherry liền — tách 2 nhóm (có/không có điểm chung); chưa nhắc "luôn lấy $R-r$ với $R>r$"; T3 chưa có Thử ngay chiều ngược (cho $R,r,d$, kết luận vị trí).
- HD: T1 thẻ dày; phân loại T2 nên có thẻ nhiễu tiếp xúc trong/ngoài; thiếu câu chốt đời sống (bánh răng).
