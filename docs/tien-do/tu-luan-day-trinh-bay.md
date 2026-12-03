# Vòng 2: Dạy trình bày tự luận (01/12/2026)

Thầy dặn: "Chấm điểm thì khó, nhưng hãy nghĩ cách DẠY học sinh làm tự luận." Bản này nối tiếp [tu-luan-nghien-cuu.md](tu-luan-nghien-cuu.md) (vòng 1). Mục tiêu là học sinh biết lập luận từng bước và **biết trình bày một lời giải**, không phải để app chấm bài viết tự do. Chỉ nghiên cứu, chưa sửa mã. Tài liệu chung: Claude Docs "Rèn lập luận từng bước", phần "Vòng 2".

## Tóm tắt

1. **Chuỗi 7 hoạt động, dễ dần đến khó, trên cùng một dạng bài:** xem mẫu có Cherry thuyết minh → chọn "vì sao" cho từng dòng → xếp dòng → điền chỗ trống (rút dần) → tìm bước sai của bạn Minh → viết vở theo khung → tự viết rồi tự đối chiếu bảng kiểm. **Năm hoạt động đầu app chấm chắc chắn**; hai hoạt động cuối học sinh viết vở thật, app kiểm đáp số và các chốt chọn được, phần còn lại học sinh tự chấm.
2. **Trình bày là quy ước**, không tự suy ra được, nên trạm trình bày đi theo **lối (c) của chuẩn sư phạm**: thẻ "Cách trình bày" sớm, kèm ví dụ và phản ví dụ. Khám phá trước thẻ bằng câu "Hai bạn cùng đáp số đúng, bài nào được điểm đủ?", không dùng thuật ngữ mới.
3. **Một khối `.tex` duy nhất** (`\begin{trinhbay}`) soạn lời giải một lần, có căn cứ từng dòng; năm hoạt động tự sinh từ khối đó. Soạn thêm mỗi bài: một dòng sai cho bạn Minh và tham số cho bài đôi.
4. **Không cần AI chấm.** Bảng kiểm theo **chốt** (giống hướng dẫn chấm 0,25 điểm của các Sở) cho học sinh tự chấm; thầy chấm ảnh vở **có chọn lọc** (khoảng 20 bài một tuần) để hiệu chỉnh việc tự chấm.
5. **Làm thử nhỏ nhất:** một trang xem thử, không đụng app, với bài hình **"Hình bình hành: chứng minh OE = OF"** (nối k8-b12 trạm 2). Ước khoảng 6–8 giờ, app không tăng KB.

## 1. Hiện trạng tự luận trong app

Đọc từ `client/tuluan.js`, `lib/latex.js`, `docs/tu-luan/`, `docs/gemini-skill-soan-bai.md`, `ngan-hang/tram/`.

| Chỗ | Đã có | Thiếu cho việc dạy trình bày |
|---|---|---|
| Chặng Tự luận cuối chương (`giaimau`: `\buocgiai{mục tiêu}{dòng}{vì sao}`, `\huong`, `\goiy`, `\kiemtra`, `\doan`) | Viết vở từng bước có gợi ý, câu kiểm tra nhỏ, so dòng mẫu; sau khi làm trọn có **Xếp lời giải** (`askOrder`, 2 lần thử, dòng "lí do (…)" liền nhau đổi chỗ được); bảng tự kiểm 4 ý (`TL_CHECKS`) tick không ai kiểm | Lần đầu không xem mẫu trọn; chưa có chọn lí do, điền chỗ trống, tìm lỗi; bảng kiểm chung cho mọi dạng, không theo chốt; màn xếp có cả danh sách đã xếp và danh sách chờ, dễ phải cuộn |
| Câu `exsx` (sắp xếp, có khối nhiễu) và `exsd` (sơ đồ đi lên, ẩn mệnh đề hoặc căn cứ) | Dùng ở mức bài học, Thi đấu, đề TN | Câu lấy sao trong trạm hiện chỉ nhận `ex`, `exfb`, `extf` (theo `cu-phap.md`) |
| Phần chat của trạm (`thu`, `tinh`, `\vidu`, `\theobuoc`, `\hinhmau{chon-chu}` cho GT/KL) | `\vidu` hiện từng bước; `chon-chu` tách giả thiết, kết luận | **Chưa có lệnh nào cho trình bày lời giải** |
| Ví dụ trạm có chứng minh: k8-b12 trạm 4 "Chứng minh tứ giác là hình bình hành", k7-b14 "Dùng trường hợp c.g.c, g.c.g" | Chọn dấu hiệu, chọn trường hợp | Học sinh chưa bao giờ phải **dựng cả lời giải** trong trạm |
| Ngân sách | `public/app.html` nén gzip đo hôm nay **≈ 322 KB** / 330 KB (gồm cả thay đổi chưa commit của agent khác) | Còn khoảng 8 KB |

## 2. Cơ sở nghiên cứu

Độ tin: **Cao** = đã mở trang nguồn lần này; **Vừa** = đã thấy tóm tắt hoặc bài trích dẫn; **Thấp** = nhớ, chưa kiểm lại.

| Ý | Kết quả chính | Áp vào app | Nguồn | Độ tin |
|---|---|---|---|---|
| Ví dụ mẫu (worked examples) | Người mới học xem lời giải mẫu rồi mới làm thì học tốt hơn tự mò | Hoạt động 1 đứng đầu, nhất là học sinh yếu | Sweller & Cooper 1985; Atkinson, Derry, Renkl, Wortham 2000 | Vừa |
| Rút dần từ cuối (backward fading) | Bỏ dần bước, bắt đầu từ bước cuối, chuyển từ xem mẫu sang tự giải mượt hơn | Hoạt động 4: lần 1 trống dòng kết luận, lần 2 trống thêm dòng giữa… | Renkl, Atkinson, Maier, Staley 2002 (J. Experimental Education) | Vừa |
| Rút dần **kèm câu hỏi tự giải thích** | Hỏi "bước này dùng nguyên lí nào" ở mỗi bước mẫu làm tăng hiệu quả của rút dần; học sinh **có thể** tự giải thích nhưng **không tự làm** nếu không được hỏi | Hoạt động 2 chọn "vì sao" đi liền với xem mẫu, không để cuối chuỗi | Atkinson, Renkl, Merrill 2003 (J. Educational Psychology 95(4)) | Vừa |
| Chọn lí do có kiểm (hình học) | Học sinh chọn định lí làm lí do cho từng bước hiểu sâu hơn nhóm chỉ giải; nhắc giải thích mà không kiểm thì bị bỏ qua | Lí do phải là **câu chọn có Kiểm tra**, không phải lời nhắc | Aleven & Koedinger 2002 (Cognitive Science 26(2)) | Cao (vòng 1) |
| Bài hoàn thành (completion problems) | Bài cho sẵn một phần lời giải để học sinh làm nốt học ngang ví dụ mẫu đủ, tốn ít công hơn tự giải | Hoạt động 4, 6 | van Merriënboer 1990; Paas 1992 | Vừa |
| Nhãn bước (subgoal labels) | Đặt tên cho nhóm bước (vd. "Gọi ẩn", "Lập phương trình") giúp chuyển sang bài khác dạng bề mặt | Mỗi dòng mẫu có nhãn khớp 3 bước SGK | Catrambone 1998 | Thấp |
| Xếp khối chứng minh (Parsons, Proof Blocks) | 332 sinh viên: xếp khối học về chứng minh quy nạp **ngang** viết tự do, **mất ít thời gian hơn nhiều**. Chấm theo **đồ thị phụ thuộc** cho phép nhiều thứ tự đúng. Xếp khối **sau khi đọc bài** hiệu quả hơn xếp khối ngay | Hoạt động 3 đặt **sau** xem mẫu; chấm theo phụ thuộc thay cho "một thứ tự" | Poulsen và cs. 2023 (SIGCSE); Poulsen và cs. 2022 (ITiCSE); luận án Poulsen 2023 | Cao / Vừa |
| Ví dụ sai (erroneous examples) | Ví dụ có một bước sai kèm câu tự giải thích giúp hiểu khái niệm đại số ở học sinh lớp 8–9; nhưng hỗn hợp đúng/sai có thể chỉ giúp học sinh khá | Hoạt động 5 **sau** khi đã làm đúng; một lỗi mỗi bài; học sinh chỉ dòng sai rồi chọn lỗi gì | Booth, Lange, Koedinger, Newton 2013 (Learning and Instruction 25); Große & Renkl 2007 | Vừa |
| Tự đánh giá | Học sinh yếu hay **chấm mình cao hơn thực tế**; tự chấm tốt lên khi có tiêu chí rõ và được đối chiếu với người chấm | Bảng kiểm theo chốt cụ thể; thầy chấm mẫu để hiệu chỉnh | Kruger & Dunning 1999; Panadero và cs. 2016 | Thấp |
| Khan Academy | Bài nhiều bước có **một gợi ý cho mỗi bước**; xem hết gợi ý thành một ví dụ mẫu; khuyên học sinh tự giải thích từng bước thay vì chép đáp án | Bước "Tớ bí rồi" hiện tại đã giống; thêm câu "vì sao" sau khi xem | Blog Khan Academy (K. DiCerbo) | Cao |
| Photomath | Bản miễn phí hiện lời giải từng bước; bản trả phí thêm gợi ý, bước chi tiết hơn, **hoạt hình cho từng bước** | Cách hiển thị: **một bước một màn**, dòng mới hiện dần. Rủi ro: chỉ xem, không làm | Trang hỗ trợ Photomath | Cao |
| Brilliant | Bài tương tác nhỏ, chọn/kéo/điền, phản hồi ngay | Hợp màn theo bước của Cherry | Trải nghiệm chung | Thấp |
| SGK KNTT Toán 8 Bài 26 | Ba bước: lập phương trình (chọn ẩn, **điều kiện**, biểu diễn đại lượng, lập phương trình) → giải → trả lời (**đối chiếu điều kiện**, kết luận) | Khung trình bày và nhãn bước của dạng lập phương trình | VietJack, lí thuyết KNTT 8 Bài 26 | Vừa–Cao |
| Cách chấm ở Việt Nam | Hướng dẫn chấm chia **chốt 0,25 điểm**; ví dụ Hà Nội 2026 câu 5: phần đầu cho việc gọi ẩn, điều kiện, lập biểu thức; ghi sai điều kiện chỉ trừ 0,25 | Bảng kiểm theo chốt, học sinh quen từ đề thi | VTC News 04/06/2026 | Cao |

**Rút ra.**
1. "Vì sao" đi **cùng** ví dụ mẫu, ngay từ đầu (Atkinson 2003), không đặt ở bước thứ tư.
2. Mỗi hoạt động dùng **bài đôi đổi số** (tham số đã có trong app), để học sinh không thuộc lòng thứ tự dòng.
3. Ví dụ sai chỉ đến **sau** khi học sinh đã xếp và điền đúng.
4. Tự viết vở vẫn là đích. Các thao tác chạm chỉ là giàn giáo; bằng chứng "xếp khối ngang viết" mới có ở sinh viên.

## 3. Chuỗi 7 hoạt động

### 3.1 Ba bài ví dụ dùng xuyên suốt

**Bài A, đại số ngắn (k8-b1 Đơn thức).** Thu gọn A = −2x²y · 3xy³ rồi chỉ ra hệ số, phần biến, bậc.

| Dòng | Lời giải mẫu | Vì sao |
|---|---|---|
| 1 | A = (−2 · 3) · (x² · x) · (y · y³) | Đổi chỗ, nhóm số với số, biến cùng tên với nhau |
| 2 | A = −6x³y⁴ | Nhân các số; xᵐ · xⁿ = xᵐ⁺ⁿ |
| 3 | Đơn thức A có hệ số −6, phần biến x³y⁴, bậc 3 + 4 = 7 | Bậc là tổng số mũ của các biến |

**Bài B, giải bài toán bằng cách lập phương trình (KNTT 8 Bài 26).** Hai lớp 8A và 8B quyên góp được tất cả 120 quyển vở. Lớp 8A quyên góp nhiều hơn lớp 8B 14 quyển. Hỏi mỗi lớp quyên góp được bao nhiêu quyển vở?

| Dòng | Nhãn | Lời giải mẫu | Vì sao |
|---|---|---|---|
| 1 | Gọi ẩn | Gọi x (quyển) là số vở lớp 8B quyên góp được (x nguyên dương, x < 120). | Chọn đại lượng đề hỏi làm ẩn; ghi đơn vị và điều kiện |
| 2 | Biểu diễn | Khi đó số vở lớp 8A quyên góp được là x + 14 (quyển). | Lớp 8A nhiều hơn lớp 8B 14 quyển |
| 3 | Lập phương trình | Vì hai lớp quyên góp được tất cả 120 quyển nên ta có phương trình x + (x + 14) = 120. | Tổng số vở hai lớp là 120 |
| 4 | Giải | 2x + 14 = 120; 2x = 106; x = 53. | Thu gọn, chuyển vế, chia hai vế cho 2 (mỗi phương trình một dòng) |
| 5 | Đối chiếu | x = 53 thỏa mãn điều kiện. | Nghiệm phải hợp với điều kiện của ẩn |
| 6 | Trả lời | Vậy lớp 8B quyên góp được 53 quyển vở, lớp 8A quyên góp được 53 + 14 = 67 quyển vở. | Trả lời đủ câu hỏi của đề, có đơn vị |

**Bài C, chứng minh hình (KNTT 8 Bài 12 Hình bình hành, dùng g.c.g lớp 7).** Cho hình bình hành ABCD, hai đường chéo cắt nhau tại O. Một đường thẳng đi qua O cắt AB tại E và cắt CD tại F. Chứng minh OE = OF.
GT: ABCD là hình bình hành, AC cắt BD tại O, đường thẳng qua O cắt AB tại E, cắt CD tại F. KL: OE = OF.

| Dòng | Lời giải mẫu | Vì sao |
|---|---|---|
| 1 | Xét △OAE và △OCF có: | Hai tam giác chứa OE và OF |
| 2 | ∠OAE = ∠OCF (hai góc so le trong, AB // CD); | ABCD là hình bình hành nên AB // CD; AC cắt hai đường thẳng song song |
| 3 | OA = OC (tính chất đường chéo hình bình hành); | Hai đường chéo cắt nhau tại trung điểm mỗi đường (k8-b12 trạm 2) |
| 4 | ∠AOE = ∠COF (hai góc đối đỉnh). | E, O, F thẳng hàng; A, O, C thẳng hàng |
| 5 | Do đó △OAE = △OCF (g.c.g). | Cạnh OA nằm giữa hai góc ở A và O; tương ứng O↔O, A↔C, E↔F |
| 6 | Suy ra OE = OF (hai cạnh tương ứng). | Kết luận đúng điều phải chứng minh |

Dòng 2, 3, 4 đổi chỗ cho nhau vẫn đúng.

### 3.2 Bảng tổng hợp

| # | Hoạt động | Mục đích | App chấm | Công sức mã (ước) | Soạn thêm mỗi bài |
|---|---|---|---|---|---|
| 1 | Xem lời giải mẫu, Cherry thuyết minh | Thấy một lời giải đúng dạng, từng dòng có nhãn bước | Không chấm; có 1 câu chọn ở dòng then chốt để không lướt | 2–3 giờ | Không (lấy từ khối `trinhbay`) |
| 2 | Chọn "vì sao" cho từng dòng | Tự giải thích: mỗi dòng dựa vào đâu | **Có** (chọn rồi Kiểm tra) | 2–3 giờ (dùng lại `thu`) | Không: đáp án là cột "vì sao", nhiễu lấy từ dòng khác và kho căn cứ chung |
| 3 | Xếp các dòng đúng thứ tự, có 1 dòng thừa | Thấy mạch: dòng sau cần dòng trước | **Có**, chấm theo phụ thuộc | 4–6 giờ (tách `askOrder` dùng chung, giao diện một danh sách) | Tùy chọn 1 dòng nhiễu |
| 4 | Điền chỗ trống, rút dần từ cuối | Tự tạo dần từng phần: từ nối, căn cứ, điều kiện, đơn vị, kết luận | **Có** (ô chọn; đáp số ngắn thì nhập số) | 5–7 giờ | Đánh dấu ô `\o{…}` (vài giây mỗi ô) |
| 5 | Tìm bước sai trong bài của bạn Minh | Nhận ra lỗi trình bày kinh điển | **Có** (chạm dòng, rồi chọn lỗi gì) | 4–6 giờ | 1 dòng sai + lỗi đúng + 2 lỗi nhiễu, khoảng 10 phút |
| 6 | Viết vở theo khung gợi ý (bài đôi) | Tự viết, có giàn khung | **Một phần**: đáp số nhập, điều kiện và phương trình chọn; phần chữ tự khai | 3–4 giờ | Bài đôi (tham số), khoảng 15 phút |
| 7 | Tự viết trọn, tự đối chiếu bảng kiểm | Viết như đi thi, biết tự soát | **Tự chấm** theo chốt + app kiểm đáp số; thầy chấm ảnh chọn lọc | 4–5 giờ | Bài mới cùng dạng; bảng kiểm theo dạng soạn một lần |

Cộng mã: khoảng **24–34 giờ**, cộng 4–6 giờ cho bộ đọc `.tex`, test và luật `kiem-tram` (mục 5).

### 3.3 Từng hoạt động

**Hoạt động 1 · Xem lời giải mẫu có Cherry thuyết minh.**
- Mục đích: học sinh yếu thấy **trọn một lời giải đúng dạng** trước khi phải làm gì.
- Cách hiện (học Photomath, Khan): **mỗi màn một dòng mới**, các dòng cũ vẫn ở trên, dòng mới tô màu. Cherry nói một câu ngắn, nhãn bước nằm trên dòng ("Gọi ẩn", "Lập phương trình"…). Bài hình: hình ghim trên cùng, phần đang dùng sáng màu cam (như chặng Tự luận).
- Ví dụ (Bài B, dòng 1): nhãn **Gọi ẩn**. Dòng "Gọi x (quyển) là số vở lớp 8B…". Cherry: "Đề hỏi số vở, nên tớ gọi số vở là x. Có đơn vị, có điều kiện."
- Chấm: không. Ở **một** dòng then chốt có câu chọn "Vì sao có x < 120?" để học sinh không bấm lướt.

**Hoạt động 2 · Chọn "vì sao" cho từng dòng.**
- Mục đích: tự giải thích có kiểm (Aleven & Koedinger; Atkinson 2003).
- Ví dụ (Bài C, dòng 3): "OA = OC vì…" → **tính chất đường chéo hình bình hành** / giả thiết / cạnh chung. Lời `\sai` hai vế, ví dụ: "Đề không cho OA = OC. Điều này suy ra từ tính chất hai đường chéo của hình bình hành."
- Ví dụ (Bài C, dòng 5): "△OAE = △OCF theo trường hợp…" → **g.c.g** / c.g.c / c.c.c.
- Chấm: có. Hỏi 2–3 dòng then chốt, không hỏi mọi dòng.

**Hoạt động 3 · Xếp các dòng đúng thứ tự.**
- Mục đích: thấy mạch "dòng sau cần dòng trước".
- Ví dụ (Bài C, bài đôi đổi tên điểm): 6 dòng + 1 dòng thừa "OE = OF (gt)". Dòng thừa là lỗi kinh điển: **dùng điều phải chứng minh làm căn cứ**.
- Chấm: có, **theo phụ thuộc** (Proof Blocks): dòng 2, 3, 4 đổi chỗ được; dòng 5 phải sau cả ba; dòng 6 sau dòng 5. Mã hiện tại đã xử lí một phần (nhóm dòng "lí do (…)" liền nhau).
- Giao diện để **không cuộn**: một danh sách duy nhất, chạm hai dòng để đổi chỗ, thay cho hai danh sách "đã xếp" và "chờ". Tối đa 7 dòng; lời giải dài thì chia theo nhãn bước.

**Hoạt động 4 · Điền chỗ trống, rút dần từ cuối.**
- Mục đích: chuyển dần từ xem sang tự làm (rút dần, bài hoàn thành).
- Ví dụ (Bài B, ba bài đôi đổi số):
  - Lần 1, trống dòng **Trả lời**: "Vậy lớp 8B … quyển, lớp 8A … quyển" / "Vậy x = 53" / "Vậy lớp 8B quyên góp được 53 quyển".
  - Lần 2, trống thêm **điều kiện**: "x nguyên dương, x < 120" / "x < 14" / "x là số bất kì".
  - Lần 3, trống thêm **phương trình**: x + (x + 14) = 120 / x + 14 = 120 / x + (x − 14) = 120.
- Ví dụ (Bài A, ngắn): "A = (−2 · 3) · (x² · x) · (y · y³) = −6x^[ô]y^[ô]" nhập số mũ; "bậc là [ô]".
- Ví dụ (Bài C): ô từ nối "[Xét] △OAE và △OCF có", ô căn cứ "(…)", ô trường hợp "(g.c.g)", ô kết luận "Suy ra OE = OF (…)".
- Chấm: có. Mỗi màn tối đa 2 ô.

**Hoạt động 5 · Tìm bước sai trong bài của bạn Minh.**
- Mục đích: nhận ra lỗi trình bày hay gặp. Chỉ mở **sau** khi học sinh đã làm đúng hoạt động 3–4.
- Ví dụ (Bài B): Minh viết đủ dòng 1–5, dòng cuối "Vậy x = 53." Học sinh chạm dòng sai, rồi chọn lỗi: **chưa trả lời câu hỏi của đề (thiếu lớp 8A, thiếu đơn vị)** / quên đối chiếu điều kiện / lập sai phương trình.
- Ví dụ (Bài C): Minh viết "Do đó △OAE = △OFC (g.c.g)." Lỗi: **viết sai thứ tự đỉnh tương ứng** / sai trường hợp bằng nhau / thiếu căn cứ.
- Ví dụ khác cho kho lỗi: nối các phương trình bằng dấu bằng "2x + 14 = 120 = 2x = 106"; ghi "OA = OC (gt)".
- Chấm: có, hai tầng (đúng dòng, đúng lỗi). Mỗi bài **một lỗi**, đúng luật 5 chuẩn sư phạm "chỉ dùng khi có lỗi kinh điển rõ".

**Hoạt động 6 · Viết vở theo khung gợi ý.**
- Mục đích: tự viết thật, có giàn khung.
- Ví dụ (Bài B, bài đôi): "Một mảnh vườn hình chữ nhật có chu vi 56 m, chiều dài hơn chiều rộng 6 m. Tính chiều dài và chiều rộng." App hiện khung, học sinh chép khung vào vở và điền:
  - Gọi x (…) là …, điều kiện …
  - Khi đó … là … (…)
  - Vì … nên ta có phương trình …
  - Giải phương trình …
  - … (thỏa mãn / không thỏa mãn điều kiện)
  - Vậy …
- App hỏi các **chốt chấm được**: "Điều kiện em ghi?" (chọn 0 < x < 14), "Phương trình em lập?" (chọn 2(x + x + 6) = 56), "Chiều rộng bằng?" (nhập 11). Rồi hiện từng dòng mẫu để so (như chặng Tự luận hiện nay).
- Chấm: một phần. Kết luận có đơn vị là tự khai.

**Hoạt động 7 · Tự viết trọn, tự đối chiếu bảng kiểm.**
- Mục đích: viết như đi thi và biết tự soát.
- Ví dụ (Bài B): "Tuổi mẹ hiện nay gấp 3 lần tuổi Lan. Sau 12 năm nữa, tuổi mẹ gấp 2 lần tuổi Lan. Tính tuổi Lan hiện nay." Học sinh viết vở, nhập đáp số (12). App hiện lời giải mẫu **theo từng chốt**, mỗi màn một chốt: "Vở em có ý này chưa?" → Có / Có nhưng thiếu (đơn vị, điều kiện…) / Chưa có.
- Bảng kiểm dạng lập phương trình (5 chốt, mỗi chốt 0,25 như hướng dẫn chấm):
  1. Gọi ẩn có đơn vị và điều kiện.
  2. Biểu diễn đại lượng còn lại theo ẩn.
  3. Lập đúng phương trình, có câu dẫn "Vì … nên …".
  4. Giải đúng, mỗi phương trình một dòng.
  5. Đối chiếu điều kiện; kết luận trả lời đủ câu hỏi, có đơn vị.
- Bảng kiểm dạng chứng minh hai tam giác bằng nhau (5 chốt): hình và GT/KL; "Xét … có" đúng cặp tam giác; mỗi yếu tố bằng nhau có căn cứ trong ngoặc; đúng trường hợp và đúng thứ tự đỉnh; "Suy ra …" đúng điều phải chứng minh, có căn cứ "tương ứng".
- Chấm: **tự chấm**, app kiểm chéo: nhập đáp số sai mà tick đủ 5 chốt thì Cherry nhắc so lại chốt 3–4. Cuối cùng học sinh chọn **một chốt** sẽ sửa ở bài sau (ghi nhớ ở lần làm kế).

## 4. Thầy chấm và học sinh tự chấm

Không cần AI. Ba tầng, từ nhẹ đến nặng:

| Tầng | Ai chấm | Cách làm | Công của thầy | Dữ liệu ra khỏi máy em |
|---|---|---|---|---|
| 1. Tự chấm theo bảng kiểm | Học sinh | Hoạt động 7; app kiểm chéo bằng đáp số | 0 | Không (hoặc chỉ điểm tự chấm, khi thầy cho phát hành) |
| 2. Thầy xem vở trên lớp | Thầy | App liệt kê em đã làm hoạt động 7, kèm **điểm tự chấm**. Thầy xem vở 3–5 em mỗi buổi, ưu tiên em tự chấm đủ mà đáp số sai, và em mới lên hoạt động 7 lần đầu | Khoảng 5 phút mỗi buổi | Không |
| 3. Thầy chấm ảnh vở có chọn lọc | Thầy | Mỗi em **tối đa 1 ảnh mỗi 2 tuần**, chỉ ở hoạt động 7. App hiện "Phiếu nộp": tên bài, bảng kiểm em đã tick, đáp số; em chụp màn hình phiếu kèm ảnh vở, gửi qua kênh thầy đang dùng với lớp. Thầy tick lại 5 chốt và chọn một nhận xét có sẵn | Khoảng 1 phút một bài; 40 em là khoảng 20 bài một tuần, 20 phút | Ảnh đi qua kênh thầy đã dùng, **không qua app, không qua AI** |

**Hiệu chỉnh tự chấm.** Mỗi lần thầy chấm, so điểm thầy với điểm tự chấm của em. Em lệch nhiều (tự chấm cao hơn 2 chốt trở lên) thì lần sau được ưu tiên xem vở. Lí do: học sinh yếu hay tự chấm cao; bảng kiểm cụ thể và được đối chiếu thì tự chấm sát dần.

**Nếu sau này muốn nộp ảnh trong app:** cần chỗ lưu ảnh (Supabase Storage), xóa sau 14 ngày, phụ huynh đồng ý, ảnh chỉ thầy xem. Chưa khuyến nghị ở đợt này vì tốn lưu lượng (app đang giảm truy cập máy chủ) và là dữ liệu học sinh.

## 5. Tích hợp vào cấu trúc hiện có

### 5.1 Đặt ở đâu

| Chỗ | Hoạt động | Lí do |
|---|---|---|
| **Trạm "Trình bày" cuối bài** có lời giải mẫu (vd. k8-b12 thêm trạm 5 "Trình bày chứng minh"; Bài 26 "Giải bài toán bằng cách lập phương trình"; k7-b13, b14) | 1 → 5 trong chat; câu lấy sao là bài đôi dạng xếp, điền, tìm lỗi | Học sinh vừa học định lí, học ngay cách viết. Chỉ thêm trạm ở **cuối** bài, không đổi thứ tự trạm cũ |
| **Chặng Tự luận cuối chương** (đã có) | 1 (xem mẫu trọn trước) → 6 → 7 | Bài dài nhiều câu, hợp viết vở |
| **Ôn tập TL** (`extl`) | 7 + phiếu nộp | Đã có nút "Em đã làm xong"; thêm bảng kiểm theo dạng |
| **Bài tập về nhà** thầy giao | 7, mỗi tuần một bài | Nguồn ảnh cho tầng 3 |
| Thi đấu | Giữ `exsx`, `exsd` | Không thêm: thi đấu tính giờ, không hợp tập viết |

**Trạm "Trình bày" theo khuôn chuẩn sư phạm (lối c, thẻ sớm):**
1. Khám phá: "Hai bạn cùng ra OE = OF. Bài nào được điểm đủ?" (một bài chỉ có các đẳng thức, một bài có "Xét", căn cứ, "Do đó"). Không dùng thuật ngữ mới.
2. Thẻ **"Cách trình bày"** (khung của dạng), đủ ý như SGK, mỗi thẻ một ý.
3. Đọc hiểu: hoạt động 2 (chọn vì sao) trên lời giải mẫu.
4. Ví dụ: hoạt động 1 (dòng hiện dần).
5. Tự làm: hoạt động 3, rồi 4.
6. Tranh luận: hoạt động 5 (bạn Minh).
7. Câu lấy sao: bài đôi đổi số của 3, 4, 5.

Mỗi màn đọc hết không cuộn: tối đa 7 dòng lời giải mỗi màn, tối đa 2 ô trống mỗi màn.

### 5.2 Cú pháp `.tex` đề xuất

Một khối soạn lời giải **một lần**, các lệnh sau dùng lại theo mã. Ví dụ cho Bài C:

```text
\begin{trinhbay}{oe-of}{Cho hình bình hành $ABCD$, hai đường chéo cắt nhau tại $O$.
  Một đường thẳng qua $O$ cắt $AB$ tại $E$, cắt $CD$ tại $F$. Chứng minh $OE=OF$.}
\dong[Xét]{\o{Xét} $\triangle OAE$ và $\triangle OCF$ có:}{Hai tam giác chứa $OE$ và $OF$.}
\dong[1]{$\widehat{OAE}=\widehat{OCF}$ (\o{so le trong|đồng vị|gt}, $AB\parallel CD$);}{$ABCD$ là hình bình hành nên $AB\parallel CD$.}
\dong[1]{$OA=OC$ (\o{tính chất đường chéo hình bình hành|gt|cạnh chung});}{Hai đường chéo cắt nhau tại trung điểm mỗi đường.}
\dong[1]{$\widehat{AOE}=\widehat{COF}$ (\o{đối đỉnh|so le trong});}{$E,O,F$ thẳng hàng và $A,O,C$ thẳng hàng.}
\dong{Do đó $\triangle OAE=\triangle OCF$ (\o{g.c.g|c.g.c|c.c.c}).}{Cạnh $OA$ nằm giữa hai góc ở $A$ và $O$.}
\dong{Suy ra $OE=OF$ (\o{hai cạnh tương ứng}).}{Đúng điều phải chứng minh.}
\nhieu{$OE=OF$ (gt)}{Dùng điều phải chứng minh làm căn cứ.}
\minh{5}{Do đó $\triangle OAE=\triangle OFC$ (g.c.g).}{Viết sai thứ tự đỉnh tương ứng}{Sai trường hợp bằng nhau}{Thiếu căn cứ}
\end{trinhbay}

\xemmau{oe-of}             % hoạt động 1
\visao{oe-of}{3,5}         % hoạt động 2: hỏi dòng 3 và 5
\xepdong{oe-of}            % hoạt động 3 (dùng \nhieu)
\dientrong{oe-of}{1}       % hoạt động 4, mức rút dần 1, 2, 3…
\timsai{oe-of}             % hoạt động 5 (dùng \minh)
```

- `\dong[nhóm]{dòng}{vì sao}`: các dòng cùng `[nhóm]` liền nhau đổi chỗ được (giống `\buoc[1]` của `exsx`). `[Xét]`, `[Gọi ẩn]`… là nhãn bước hiện ở hoạt động 1.
- `\o{đúng|nhiễu|nhiễu}`: ô trống. Phương án đầu là đúng. App xáo. Không có `\o` thì hoạt động 4 tự ẩn phần "(…)" cuối dòng.
- `\minh{k}{dòng sai}{lỗi đúng}{nhiễu}{nhiễu}`: thay dòng k bằng dòng sai của bạn Minh.
- Tham số `%@` dùng như câu lấy sao để sinh bài đôi.
- Chặng Tự luận: khối `giaimau` đã có `\buocgiai{mục tiêu}{dòng}{vì sao}`, nên chỉ cần thêm `\o{…}` và `\minh` vào khối đó; hoạt động 6–7 thêm `\bangkiem{lap-pt}` trỏ tới bảng kiểm dùng chung theo dạng.
- Câu lấy sao trong trạm: cho phép thêm `exsx` (đã có bộ đọc). Cần kiểm mã trạm có nhận chưa.
- `kiem-tram.mjs` thêm luật: mỗi `\o` có ít nhất 2 phương án; `\minh` trỏ đúng số dòng; tối đa 7 `\dong`.

Tên lệnh khớp vòng 1: `\xepdong`, `\nhieu`, `\o` giữ nguyên. `\chonlido` đổi thành `\visao` (dùng mã khối), `\baisai` (bạn Bơ) thành `\minh` (bạn Minh, theo chuẩn sư phạm).

### 5.3 Ngân sách 330 KB gzip

| Hạng mục | Ước tăng (gzip) |
|---|---|
| Bộ đọc `trinhbay` trong `lib/latex.js` | ≈ 0,8 KB |
| Hoạt động 1–2 (dùng lại `thu`) | ≈ 0,6 KB |
| Hoạt động 3 (tách `askOrder` dùng chung, chấm phụ thuộc) | ≈ 0,8 KB |
| Hoạt động 4 | ≈ 1,2 KB |
| Hoạt động 5 | ≈ 1,0 KB |
| Hoạt động 6–7, bảng kiểm, phiếu nộp | ≈ 1,2 KB |
| CSS | ≈ 0,5 KB |
| **Cộng** | **≈ 6 KB** → khoảng 328/330 KB |

Sát trần. Hai cách:
1. **Tách file `trinhbay.js` tải khi vào trạm trình bày** (như ảnh để file riêng): `app.html` chỉ tăng khoảng 0,3 KB. Khuyến nghị.
2. Gộp vào app và tìm chỗ giảm (gộp `askOrder` của `tuluan.js` vào module chung, tiết kiệm khoảng 0,5–1 KB).

Con số là ước lượng; phải chạy `tests/kich-thuoc.test.mjs` và báo thầy số KB thật.

## 6. Lộ trình làm thử nhỏ nhất

**Bài mẫu: Bài C "OE = OF" trong hình bình hành**, làm như trạm 5 "Trình bày chứng minh" của k8-b12.
- Vì sao bài này: k8-b12 trạm 2 vừa dạy tính chất đường chéo; g.c.g đã học ở k7-b14; lời giải 6 dòng vừa một màn; có lỗi kinh điển rõ (sai thứ tự đỉnh, dùng điều phải chứng minh).
- Không đụng `client/`, không đụng k8-b1, không ghi Supabase.

| Bước | Việc | Thời gian | Thầy làm gì |
|---|---|---|---|
| 1 | Viết `docs/ban-do-tram/trinh-bay-oe-of.tex` theo cú pháp 5.2 (chỉ là tài liệu, chưa có bộ đọc) | 1 giờ | Đọc lời giải mẫu, căn cứ, lỗi của Minh |
| 2 | Làm trang xem thử tĩnh `xem-thu/trinh-bay-thu.html` (một file, tự chứa), chạy hoạt động 1–5 và màn tự đối chiếu của 7, khung điện thoại 390×844 | 5–6 giờ | Bấm thử trên điện thoại |
| 3 | Thầy duyệt: thứ tự hoạt động, độ dài, lời Cherry, có màn nào phải cuộn | | Tick hoặc ghi sửa |
| 4 | Cho 3–5 em yếu làm thử, rồi viết vở một bài đôi (đổi tên điểm); thầy chấm vở theo bảng kiểm 5 chốt | 1 buổi | Chấm 5 vở |
| 5 | Nếu ổn: làm bộ đọc + module thật, đưa vào k8-b12 theo quy trình một bài; rồi làm Bài B (lập phương trình) khi đến Chương VII | | Chốt phát hành |

Đo: tỉ lệ làm trọn chuỗi, số lần sai ở mỗi hoạt động, và **vở có đủ 5 chốt không** (thầy nhìn).

## 7. Câu hỏi cần thầy quyết

1. **Bài thử đầu:** hình k8-b12 "OE = OF" (khuyến nghị) hay đại số "lập phương trình" (Bài 26, app chưa có bài)?
2. **Đặt chỗ nào trước:** trạm "Trình bày" cuối bài trên bản đồ (có sao), hay chặng Tự luận cuối chương?
3. **Thứ tự:** đồng ý đưa "chọn vì sao" lên ngay sau xem mẫu (theo nghiên cứu) thay vì đứng thứ tư? Học sinh khá có được nhảy thẳng hoạt động 7 không?
4. **Điểm tự chấm:** chỉ lưu trên máy em, hay gửi về tiến độ để thầy thấy (khi phát hành)?
5. **Ảnh vở:** thầy muốn chấm ảnh qua kênh đang dùng với lớp (app chỉ tạo phiếu nộp), chỉ xem vở trên lớp, hay chưa cần?
6. **Ngân sách:** tách `trinhbay.js` thành file tải khi cần (gần như không tốn 330 KB), hay gộp vào app (+6 KB, sát trần)?

## 8. Trang thử "Trình bày chứng minh" và bản nháp `.tex` (01/12/2026)

Thầy chốt cả 6 câu ở mục 7 theo khuyến nghị:
1. Thử bài hình k8-b12 "OE = OF" trước.
2. Đặt trạm "Trình bày" cuối bài trên bản đồ trước.
3. "Chọn vì sao" đứng ngay sau xem mẫu; học sinh khá nhảy thẳng hoạt động 7.
4. Điểm tự chấm gửi về tiến độ, chỉ khi phát hành.
5. Ảnh vở: chỉ xem trên lớp.
6. Tách `trinhbay.js`, tải khi vào trạm.

**Trang thử:** `hoc-cung-cherry/xem-thu/trinh-bay-thu.html`.
- Một file độc lập, không dùng mã app, không gửi dữ liệu đi đâu.
- Ảnh Cherry lấy từ `public/cherry/`, phông LM Sans từ `public/phong/`, MathJax 4 `mathjax-newcm` như `client/head.html`. Hình bình hành vẽ SVG ngay trong trang.
- Xem trên máy: chạy một máy chủ tĩnh ở thư mục `hoc-cung-cherry/`, mở `/xem-thu/trinh-bay-thu.html` (trang cần đường dẫn `../public/`).

**25 màn.** Ảnh chụp 390×844 ở `docs/man-hoc-mau/trinh-bay-thu/` (39 ảnh, gồm cả màn phản hồi đúng và sai).

| Màn | Nội dung | Kiểu |
|---|---|---|
| 1 | Giới thiệu, đề, hình; nút "Tớ làm được rồi, tự viết luôn" nhảy tới hoạt động 7 | |
| 2 | Khám phá: bài An (chỉ có đẳng thức) và bài Bình (đủ khung). Chạm vào bài được điểm đủ | Chạm là phản hồi |
| 3 | Thẻ "Cách trình bày": Xét → ba cặp có lí do → Do đó (trường hợp, đỉnh tương ứng) → Suy ra | |
| 4–9 | Hoạt động 1: mỗi màn thêm một dòng, có nhãn bước, hình tô phần đang dùng | |
| 10–11 | Hoạt động 2: vì sao OA = OC; trường hợp bằng nhau nào | Tính điểm, Kiểm tra, 2 lần thử |
| 12 | Hoạt động 3: xếp 6 dòng của bài đôi MNPQ, bỏ dòng thừa "IH = IK (gt)". Chạm để đánh số trên một danh sách; ba cặp đổi chỗ được | Tính điểm |
| 13–14 | Hoạt động 4: bài đôi OM = ON. Lần 1 trống 1 ô (kết luận), lần 2 trống 2 ô (trường hợp, so le trong) | Tính điểm |
| 15–16 | Hoạt động 5: bạn Minh viết △OAE = △OFC. Chạm dòng sai, rồi chọn lỗi | Tính điểm, hai tầng |
| 17 | Hoạt động 7: tự viết vở bài BE = DF (c.g.c) | |
| 18 | "Trong vở cậu dùng trường hợp nào?", dùng để kiểm chéo ở chốt 4 | Chạm là phản hồi |
| 19–23 | Đối chiếu 5 chốt: Có / Có, nhưng thiếu / Chưa có | Chạm là phản hồi |
| 24 | Bảng tự chấm, chọn một chốt sẽ sửa ở bài sau | |
| 25 | Kết: số câu đúng ngay lần đầu (7 câu tính điểm), chốt cần chú ý | |

Kiểm bằng Playwright (Chrome, 390×844), 39 ảnh:
- Không màn nào phải cuộn, không tràn ngang.
- Không sót mã TeX chưa dựng.
- 0 lỗi console.

**Trang thử chưa làm:**
- Hoạt động 6 (viết theo khung) chưa có màn riêng.
- Chưa có tham số đổi số; các bài đôi viết sẵn.
- Điểm tự chấm chưa lưu đi đâu.
- Chưa có âm thanh, chưa thử MathJax 3 trên máy cũ.

### 8.1 Bản nháp `.tex` cho trạm này

Bản nháp để thầy duyệt cú pháp, **chưa có bộ đọc**; không đặt vào `ngan-hang/`. Hình dùng `\hinhmau{hinh-hoc}` sẵn có.

```latex
\begin{tram}{Trình bày chứng minh}
\muctieu{Viết một bài chứng minh hai đoạn thẳng bằng nhau đủ ý, có lí do.}
\yccd{Thực hiện được việc trình bày chứng minh hình học đơn giản.}

% --- Khám phá: hai bài, chạm bài được điểm đủ (không tính điểm)
\cherry{An và Bình đều ra $OE=OF$. Chạm vào bài \textbf{được điểm đủ}.}
\begin{haibai}
\bai{Bài của An}{$OA=OC$, $\widehat{OAE}=\widehat{OCF}$, $\widehat{AOE}=\widehat{COF}$. Nên $OE=OF$.}{An chưa nói vì sao $OA=OC$, cũng chưa nói hai tam giác nào bằng nhau.}
\baidung{Bài của Bình}{oe-of}{Bình ghi rõ xét hai tam giác nào, mỗi điều có lí do, rồi mới kết luận.}
\end{haibai}

% --- Thẻ (lối c: quy ước trình bày)
\quytac{Chứng minh hai đoạn thẳng bằng nhau}{1. \textbf{Xét} hai tam giác chứa hai đoạn thẳng ấy.\\
2. Kể ba cặp cạnh, góc bằng nhau; mỗi cặp ghi \textbf{lí do trong ngoặc}.\\
3. \textbf{Do đó} hai tam giác bằng nhau (ghi trường hợp); viết đỉnh tương ứng cùng thứ tự.\\
4. \textbf{Suy ra} hai đoạn thẳng bằng nhau (hai cạnh tương ứng).}

% --- Lời giải mẫu: soạn một lần
\begin{trinhbay}{oe-of}
\de{Cho hình bình hành $ABCD$, hai đường chéo cắt nhau tại $O$. Một đường thẳng qua $O$ cắt $AB$ tại $E$, cắt $CD$ tại $F$. Chứng minh $OE=OF$.}
\hinhrieng{\hinhmau{hinh-hoc}{diem=A(0,0),B(4.2,0),C(5.6,2.4),D(1.4,2.4),O(2.8,1.2),E(1.7,0),F(3.9,2.4); doan=AB,BC,CD,DA,AC,BD:dut,EF}}
\dong[Chọn hai tam giác]{Xét $\triangle OAE$ và $\triangle OCF$ có:}{Muốn có $OE=OF$, tìm hai tam giác chứa $OE$ và $OF$.}
\dong[Ba cặp bằng nhau][1]{$\widehat{OAE}=\widehat{OCF}$ (\o{so le trong|đồng vị|gt}, $AB\parallel CD$);}{$AB\parallel CD$ nên hai góc so le trong bằng nhau.}
\dong[1]{$OA=OC$ (\o{tính chất đường chéo hình bình hành|giả thiết|cạnh chung});}{Hai đường chéo cắt nhau tại trung điểm mỗi đường.}
\dong[1]{$\widehat{AOE}=\widehat{COF}$ (\o{đối đỉnh|so le trong});}{Hai góc đối đỉnh thì bằng nhau.}
\dong[Hai tam giác bằng nhau]{Do đó $\triangle OAE=\triangle OCF$ (\o{g.c.g|c.g.c|c.c.c}).}{Góc, cạnh xen giữa, góc. Đỉnh theo cặp: $O$ với $O$, $A$ với $C$, $E$ với $F$.}
\dong[Kết luận]{Suy ra $OE=OF$ (\o{hai cạnh tương ứng|giả thiết}).}{Hai tam giác bằng nhau thì cạnh tương ứng bằng nhau.}
\minh{5}{Do đó $\triangle OAE=\triangle OFC$ (g.c.g).}{Viết sai thứ tự đỉnh tương ứng}{Sai trường hợp bằng nhau}{Thiếu lí do}
\end{trinhbay}

\xemmau{oe-of}              % hoạt động 1: mỗi màn một dòng, lời Cherry lấy từ {vì sao}
\visao{oe-of}{3,5}          % hoạt động 2: hỏi ô \o của dòng 3 và 5

% --- Bài đôi cho xếp dòng: đổi tên điểm, có dòng thừa
\begin{trinhbay}{ih-ik}
\de{Hình bình hành $MNPQ$, hai đường chéo cắt nhau tại $I$. Đường thẳng qua $I$ cắt $MN$ tại $H$, cắt $PQ$ tại $K$. Chứng minh $IH=IK$.}
\dong{Xét $\triangle IMH$ và $\triangle IPK$ có:}{}
\dong[1]{$\widehat{IMH}=\widehat{IPK}$ (so le trong, $MN\parallel PQ$);}{}
\dong[1]{$IM=IP$ (tính chất đường chéo hình bình hành);}{}
\dong[1]{$\widehat{MIH}=\widehat{PIK}$ (đối đỉnh).}{}
\dong{Do đó $\triangle IMH=\triangle IPK$ (g.c.g).}{}
\dong{Suy ra $IH=IK$ (hai cạnh tương ứng).}{}
\nhieu{$IH=IK$ (gt).}{Lấy điều phải chứng minh làm lí do.}
\end{trinhbay}
\xepdong{ih-ik}             % hoạt động 3

% --- Bài đôi cho điền chỗ trống (rút dần từ cuối)
\begin{trinhbay}{om-on}
\de{Hình bình hành $ABCD$, hai đường chéo cắt nhau tại $O$. Đường thẳng qua $O$ cắt $AD$ tại $M$, cắt $BC$ tại $N$. Chứng minh $OM=ON$.}
\dong{Xét $\triangle OAM$ và $\triangle OCN$ có:}{}
\dong[1]{$\widehat{OAM}=\widehat{OCN}$ (\o{so le trong|đồng vị|đối đỉnh}, $AD\parallel BC$);}{}
\dong[1]{$OA=OC$ (tính chất đường chéo hình bình hành);}{}
\dong[1]{$\widehat{AOM}=\widehat{CON}$ (đối đỉnh).}{}
\dong{Do đó $\triangle OAM=\triangle OCN$ (\o{g.c.g|c.g.c|c.c.c}).}{}
\dong{Suy ra $OM=ON$ (\o{hai cạnh tương ứng|giả thiết|tính chất đường chéo}).}{}
\end{trinhbay}
\dientrong{om-on}{6}        % lần 1: ô ở dòng 6
\dientrong{om-on}{2,5}      % lần 2: ô ở dòng 2 và 5 (tối đa 2 ô mỗi màn)

\timsai{oe-of}              % hoạt động 5: dùng \minh

% --- Hoạt động 7: tự viết vở, đối chiếu theo chốt
\begin{tuviet}{be-df}
\de{Cho hình bình hành $ABCD$, hai đường chéo cắt nhau tại $O$. Lấy $E$ trên $OA$, $F$ trên $OC$ sao cho $OE=OF$. Chứng minh $BE=DF$.}
\hoivo{Trong vở, cậu dùng trường hợp nào?}{c.g.c}{g.c.g}{c.c.c}
\chot{Hình và GT, KL}{GT: $ABCD$ là hình bình hành, $OE=OF$. KL: $BE=DF$.}
\chot{Xét hai tam giác}{Xét $\triangle OBE$ và $\triangle ODF$ có:}
\chot{Ba cặp bằng nhau, có lí do}{$OB=OD$ (tính chất đường chéo hình bình hành); $\widehat{BOE}=\widehat{DOF}$ (đối đỉnh); $OE=OF$ (gt).}
\chot[kiemcheo]{Hai tam giác bằng nhau}{Do đó $\triangle OBE=\triangle ODF$ (c.g.c).}
\chot{Kết luận}{Suy ra $BE=DF$ (hai cạnh tương ứng).}
\end{tuviet}

% --- Câu lấy sao: bài đôi đổi tên điểm, dạng exsx (xếp) và ex (tìm lỗi)
\end{tram}
```

Ghi chú cú pháp so với mục 5.2:
- `\dong[nhãn bước][nhóm]{dòng}{vì sao}`: nhãn bước hiện ở hoạt động 1; các dòng cùng `[nhóm]` đổi chỗ được.
- `\begin{haibai}` (khám phá, so sánh hai bài) và `\begin{tuviet}` với `\hoivo`, `\chot` là **lệnh mới**, sinh ra khi làm trang thử.
- `\chot[kiemcheo]`: câu `\hoivo` chọn khác đáp án mà học sinh vẫn tự tick "Có" ở chốt này thì Cherry nhắc so lại.
- `\dientrong{mã}{số dòng}` thay cho "mức 1, 2, 3" ở mục 5.2: ghi rõ dòng nào có ô trống.

## Nguồn

Đã mở trang trong lần này:
- Poulsen, Gertner, Cosman, West, Herman 2023, *Efficiency of Learning from Proof Blocks Versus Writing Proofs*, SIGCSE: https://arxiv.org/abs/2211.09609
- Poulsen, Viswanathan, Herman, West 2022, *Proof Blocks: Autogradable Scaffolding Activities for Learning to Write Proofs*, ITiCSE (chấm theo đồ thị phụ thuộc): https://arxiv.org/abs/2106.11032 ; chấm điểm từng phần: https://arxiv.org/pdf/2204.04196v1.pdf ; luận án Poulsen 2023 (xếp khối sau khi đọc bài học hiệu quả hơn xếp khối không đọc): https://www.ideals.illinois.edu/items/128611 (thấy qua tóm tắt)
- Khan Academy, K. DiCerbo, *How Should People Practice on Khan Academy?*: https://blog.khanacademy.org/?p=963
- Photomath, trang hỗ trợ: https://support.google.com/photomath/answer/14328660?hl=en
- VietJack, lí thuyết KNTT Toán 8 Bài 26: https://vietjack.com/toan-8-kn/ly-thuyet-bai-26-giai-bai-toan-bang-cach-lap-phuong-trinh.jsp
- VTC News, Sở GD&ĐT Hà Nội chốt cách chấm câu 5 thi lớp 10 năm 2026: https://vtcnews.vn/so-gd-dt-ha-noi-chot-cach-cham-bai-toan-thi-lop-10-gay-tranh-luan-ar1021682.html

Thấy qua tóm tắt, trích dẫn (chưa đọc toàn văn):
- Renkl, Atkinson, Maier, Staley 2002; Atkinson, Renkl, Merrill 2003: https://escholarship.org/content/qt2854h4v0/qt2854h4v0.pdf
- Booth, Lange, Koedinger, Newton 2013: https://ies.ed.gov/use-work/awards/improving-students-skill-solving-equations-through-better-encoding-algebraic-concepts
- Paas & van Merriënboer 1994 (biến thiên ví dụ mẫu, hình học): https://research.utwente.nl/en/publications/variability-of-worked-examples-and-transfer-of-geometric-problem-/
- Tổng quan worked-example effect, completion: https://en.wikipedia.org/wiki/Worked-example_effect

Từ vòng 1: Aleven & Koedinger 2002 (https://serc.carleton.edu/resources/40402.html); Große & Renkl 2007 (https://www.cs.cmu.edu/~bmclaren/projects/AdaptErrEx/literature.html).

Từ trí nhớ, chưa kiểm lại: Sweller & Cooper 1985; Atkinson và cs. 2000; van Merriënboer 1990; Paas 1992; Catrambone 1998; Kruger & Dunning 1999; Panadero và cs. 2016; mô tả Brilliant.
