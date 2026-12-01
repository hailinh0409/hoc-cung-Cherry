# Rèn lập luận từng bước: nghiên cứu phương án cho app Học cùng Cherry

Lập ngày 01/12/2026, theo yêu cầu của thầy Linh: "Học sinh không làm tự luận không thể hình thành tư duy lập luận từng bước được." Chỉ nghiên cứu, chưa sửa mã.
Nối tiếp bản nghiên cứu hôm trước `docs/tu-luan/huong-dan-trinh-bay.md` (thang 5 mức). Bản này mở rộng: thêm hình thức, nguồn đã kiểm, kinh nghiệm các app, ước công sức.

## Tóm tắt

1. **Khuyến nghị chính:** giữ chặng Tự luận làm "nhà" của việc rèn lập luận, và **tăng dần phần học sinh tự làm** theo thang: xem mẫu → chọn căn cứ → xếp dòng → điền khung → sửa bài sai → tự viết vở. Bốn mức đầu **tự sinh từ bài đã soạn, không phải soạn lại**. Mức "xếp dòng" **đã có trong mã** (xem mục 1).
2. **Không gõ lời giải tự do và không gửi ảnh vở cho AI ở đợt này.** Gõ toán tiếng Việt trên điện thoại cũ quá chậm và không chấm tin cậy được; ảnh vở là dữ liệu học sinh, thầy chưa duyệt, tốn phí. Thay bằng **giấy bút thật + tự đối chiếu bằng bảng kiểm**, thầy xem vở trên lớp.
3. **Đợt 1 (khoảng 25 giờ, +5 KB gzip, ước tính):** chọn căn cứ, điền khung, bài đôi rút bước. **Đợt 2:** sửa bài bạn Bơ, `\xepdong` trong trạm. **Đợt 3 (nếu thầy muốn):** thử ảnh vở với nhóm nhỏ.

## 1. Hiện trạng: app đang làm được gì

Đọc từ mã (`client/tuluan.js`, `lib/latex.js`) và tài liệu tiến độ.

| Thành phần | Có gì | Học sinh làm gì thật sự |
|---|---|---|
| Chặng Tự luận (`giaimau` + `\huong` `\goiy` `\kiemtra`) | Chat từng bước, mỗi câu gồm nhiều bước | **Viết vở** (app không biết), rồi trả lời 1 câu kiểm tra nhỏ (chọn hoặc nhập số), so với dòng mẫu |
| `\doan` | Đoán hướng ở bước then chốt | **Chọn** 1 trong vài hướng |
| Bước "Tớ bí rồi" | Gợi ý bậc thang, trừ ⭐ | Bấm xin gợi ý |
| Dòng mẫu + "Vì sao?" | Hiện **sau** khi làm | **Chỉ đọc** |
| **Xếp lời giải** (`askOrder`, `playXep`, mở sau khi làm trọn bài) | Các dòng của một câu bị xáo, chạm lần lượt, bấm Kiểm tra, 2 lần thử; các dòng "lý do (…)" đổi chỗ được | **Thao tác thật** trên màn hình: đây là mức 2 đã làm xong (trong thư mục làm việc, chưa commit) |
| Bảng tự kiểm 4 ý cuối bài | Có lý do, có "Gọi…", có đối chiếu điều kiện, có "Vậy…" | Tự tick, **không ai kiểm** |
| `sodo` (sơ đồ đi lên) | Có trong cú pháp | Chặng Tự luận **bỏ qua**; Ôn tập TL (`huongdan`) và Thi đấu (`exsd`) dùng |
| Thi đấu `exsx`, `exsd` | Sắp xếp lời giải, sơ đồ chứng minh (chọn căn cứ cho ô) | Chọn/sắp xếp, được chấm theo tỉ lệ ô đúng |
| Ôn tập TL (`extl`) | Đề + gợi ý trừ XP, không lời giải | Làm vở, bấm "Em đã làm xong" |

**Kết luận hiện trạng.**
- Phần **tự viết** hoàn toàn nằm ngoài app: app tin học sinh viết thật.
- Lần đầu vào bài, học sinh yếu **không được xem ví dụ mẫu trọn vẹn trước** mà bị kéo vào "tự viết từng bước có gợi ý". Với học sinh yếu, đây là bài giải có hỗ trợ, chưa phải ví dụ mẫu (xem mục 3: ví dụ mẫu nên đi trước).
- Chưa có hình thức **chọn căn cứ cho từng dòng** ngoài Thi đấu, chưa có **tìm lỗi sai**, chưa có **rút bước dần** trên một bài.
- Lưu ý chưa thử trên máy: màn xếp dòng có **cả danh sách đã xếp lẫn danh sách chờ trên một màn**; bài nhiều dòng (hơn 6–7) có nguy cơ phải cuộn, trái chuẩn "mỗi màn đọc hết, không cuộn". Cần chia nhóm dòng theo bước.

## 2. Các hình thức rèn lập luận khả thi trên điện thoại

Ký hiệu chấm tự động: **Có** = máy chấm đúng/sai chắc chắn; **Một phần** = chấm được nhưng phải chấp nhận nhiều thứ tự/đáp án; **Không**.
Ví dụ dùng hai bài mẫu sẵn có (Viète lớp 9; tiếp tuyến lớp 9) và bài lớp 7 "hai tam giác bằng nhau c.g.c" cho gọn.

| # | Hình thức | Mô tả | Học sinh tự làm | Ví dụ cụ thể | Chấm tự động | Công sức |
|---|---|---|---|---|---|---|
| A | **Ví dụ mẫu mờ dần** (faded worked example) | Bài 1 xem trọn lời giải; bài 2 (bài đôi, số khác) bỏ bước cuối; bài 3 bỏ hai bước cuối… | Làm nốt các bước bị bỏ, bằng A–E dưới đây | Câu c Viète: lần 1 xem đủ 3 bước; lần 2 bài đôi $x^2-2(m+2)x+m^2+7$: Cherry làm bước 1–2, học sinh làm bước "đối chiếu điều kiện và kết luận" | Theo hình thức dùng để làm bước bỏ | Trung bình: cần **bài đôi** (soạn thêm 1 bài, hoặc tham số hóa số) |
| B | **Chọn căn cứ / lí do** (reason selection) | Mỗi dòng có chỗ "vì…", chọn từ ngân hàng căn cứ | Chọn lí do đúng cho dòng | Dòng $\triangle OHB\backsim\triangle OBA$ → chọn "g.g" (không phải "c.g.c", "Pythagore") | **Có** | Thấp: đáp án = `{vì sao}` của `\buocgiai`, nhiễu lấy từ các bước khác trong bài |
| C | **Xếp dòng** (Parsons) | Các dòng lời giải bị xáo | Chạm theo đúng thứ tự | Câu b Viète: 4 dòng (viết Viète → thay → phương trình → loại $m=0$) | Một phần (đã xử lí các dòng "lý do" đổi chỗ được) | **Đã làm**; thêm dòng nhiễu là tùy chọn |
| D | **Điền bước còn thiếu** (cloze) | Lời giải có ô trống: từ nối, căn cứ, kết luận, một biểu thức | Chọn từ ô hoặc nhập số | "Xét $\triangle ABC$ và $\triangle DEF$ có: $AB=DE$ (gt); $\widehat{A}=\widehat{D}$ (…); $AC=DF$ (gt). Do đó $\triangle ABC=\triangle DEF$ (…)" | **Có** (chọn); số thì có | Thấp–trung bình: ô lí do tự sinh từ dòng có "(…)"; ô khác cần đánh dấu |
| E | **Tìm lỗi bài sai** (erroneous example) | Bài làm "bạn Bơ" có 1–2 lỗi | Chạm dòng sai, chọn lỗi | Bơ viết "$m=0$ thỏa mãn" mà quên đối chiếu $m\ge\tfrac32$ → chạm dòng đó, chọn "quên đối chiếu điều kiện" | **Có** | Trung bình: soạn `\baisai` mỗi bài ~15–20 phút; Gemini soạn được |
| F | **Tự giải thích** (self-explanation) | Sau mỗi dòng mẫu: "Dòng này suy ra từ đâu?" | Chọn căn cứ (kiểm được) | Nếu chỉ hỏi chữ tự do thì học sinh bỏ qua; chọn từ danh sách thì ép nghĩ | **Có** nếu làm dạng chọn | Trùng với B |
| G | **Viết tay + chụp ảnh nộp** | Viết vở, chụp, gửi | Viết thật toàn bài | Giải trọn câu b, chụp trang vở | Thầy chấm: **Không** tự động; AI chấm: **Một phần**, kém tin cậy | Cao + phí + riêng tư (mục 5.3) |
| H | **Gõ lời giải tự do** | Ô văn bản, gõ toán | Viết toàn bài trên máy | Gõ "$\Delta'=(m+1)^2-(m^2+4)=2m-3$" | **Không** (cùng một ý có hàng chục cách viết) | Cao, **không nên** |
| I | **Lộ trình chọn → tự viết** | Mỗi lần làm lại tăng một mức | Dần tự viết | Mức 1 → 5 trong mục 5.1 | Mức 1–4 có | Là sự kết hợp A–E |

### 2.1 Gõ tự do (H): vì sao không
- Bàn phím điện thoại: gõ $\widehat{ABC}$, $\triangle$, phân số, dấu tiếng Việt cho 6–10 dòng mất rất lâu, nhất là máy cũ; học sinh yếu sẽ bỏ cuộc hoặc gõ tắt.
- Một lập luận đúng có rất nhiều cách viết; chấm máy sẽ báo sai oan hoặc đúng oan, làm học sinh mất tin vào app.
- Chỗ gõ được và đáng gõ: **một đáp số** (đã có `\kiemtra{=đáp số}`), **một biểu thức ngắn** (chấm bằng so sánh giá trị, chưa có, khoảng 8–12 giờ), **một từ nối** (nên chọn thay gõ).

### 2.2 Chọn căn cứ (B) là hình thức "giá trị cao, công thấp" nhất
Khớp với Aleven & Koedinger 2002 (mục 3): học sinh giải tiếp và **chọn lí do từ bảng** tốt hơn chỉ giải. Phần mềm kiểm câu chọn nên học sinh không bỏ qua được (khác lời nhắc "hãy tự giải thích" mà không ai kiểm).

## 3. Cơ sở sư phạm

Độ tin: **Cao** = đã đọc kết quả và nguồn; **Vừa** = nhớ từ tài liệu, đã kiểm có bài; **Thấp** = nhớ chưa kiểm lại.

| Chủ đề | Kết quả chính | Điều đáng cho học sinh THCS yếu | Nguồn | Độ tin |
|---|---|---|---|---|
| **Cognitive load** và **worked example effect** | Người mới học: làm bài tự giải tốn bộ nhớ làm việc cho việc tìm cách giải, ít còn cho việc học; **xem lời giải mẫu rồi mới tự làm** học tốt hơn | Học sinh yếu nên **xem mẫu trọn vẹn trước** rồi mới tự làm. Mỗi màn ít chữ, một ý (đã khớp chuẩn của app) | Sweller & Cooper 1985, *Cognition and Instruction* 2(1) (ví dụ đại số); Sweller, van Merriënboer, Paas 1998, *Educ. Psychol. Review* 10(3); Atkinson, Derry, Renkl, Wortham 2000, *Review of Educational Research* 70(2) | Vừa–Cao |
| **Fading** | Chuyển từ mẫu sang tự giải **mượt** (bỏ dần bước, bỏ từ bước cuối lên) tốt hơn nhảy từ mẫu sang bài tự giải | Hình thức A | Renkl, Atkinson, Maier, Staley 2002, *J. Experimental Education* 70(4); Renkl & Atkinson 2003, *Educational Psychologist* 38(1); Atkinson, Renkl, Merrill 2003, *J. Educational Psychology* 95(4) | Vừa (đã có link ở bản trước) |
| **Expertise reversal** | Hỗ trợ giúp người mới nhưng **cản trở** người đã giỏi | Cho học sinh khá **nút "Tự viết luôn"**, đừng bắt đi hết các mức | Kalyuga, Ayres, Chandler, Sweller 2003, *Educational Psychologist* 38(1) | Vừa |
| **Self-explanation** | Giải thích từng bước cho chính mình làm hiểu sâu hơn; học sinh tự phát ít khi làm | Phải **ép bằng thao tác chọn**, không chỉ nhắc | Chi và cs. 1989 (Cognitive Science 13), 1994 (Cognitive Science 18); Hodds, Alcock, Inglis 2014, *JRME* 45(1) (hiểu chứng minh tốt hơn, sinh viên) | Vừa–Cao |
| **Chọn lí do trong dạy hình** | Học sinh giải bài hình trên Geometry Cognitive Tutor và **chọn định lí/định nghĩa làm lí do** hiểu hơn, giải bài chuyển tốt hơn nhóm chỉ giải. Bản đầu "nhắc giải thích nhưng không kiểm" thì học sinh bỏ qua | Hình thức B/F: ô chọn có kiểm | Aleven & Koedinger 2002, *Cognitive Science* 26(2), 147–179 ([trang tóm tắt](https://serc.carleton.edu/resources/40402.html)) | **Cao** (đã tra) |
| **Parsons / xếp dòng** | Trong lập trình: xếp khối nhanh hơn viết mà học ngang. Trong **chứng minh toán** (sinh viên): ngang với tự viết, nhanh hơn nhiều | Dùng được, nhưng chứng cứ ở **sinh viên**, chưa có ở THCS | Parsons & Haden 2006; Ericson, Margulieux, Rick 2017 (CS); Poulsen và cs. 2023, SIGCSE ([arXiv](https://arxiv.org/pdf/2211.09609)) | Vừa (CS) / Cao (chứng minh, bản trước đã đọc) |
| **Ví dụ sai (erroneous examples)** | Tìm lỗi giúp **hiểu khái niệm và nhớ lâu**, nhất là kiểm sau 1 tuần; học sinh ít thích | **Chỉ dùng sau khi đã xem mẫu đúng.** Học sinh yếu chưa có kiến thức nền dễ rối khi chính "mẫu" là sai: Große & Renkl 2007 thấy hỗn hợp đúng/sai chỉ giúp nhóm học sinh khá. Cũng có nghiên cứu khác (Booth và cs.) cho thấy ví dụ sai giúp cả học sinh đại số lớp 8–9 | McLaren, Adams, Mayer 2015 ([tổng hợp](https://www.cs.cmu.edu/~bmclaren/projects/AdaptErrEx/literature.html)); Große & Renkl 2007, *Learning and Instruction* 17(6); Booth, Lange, Koedinger, Newton 2013, *Learning and Instruction* 25, 24–34 | Vừa; **hai chiều chưa hòa giải**: chưa kiểm toàn văn, nên thử với dữ liệu thật |
| **Phản hồi trên bài viết thật** | Phản hồi cụ thể trên thứ học sinh làm giúp tiến bộ | Lí do để cân nhắc ảnh vở sau này | Hattie & Timperley 2007 (chưa kiểm số liệu) | Thấp |

**Rút ra cho học sinh yếu, dùng điện thoại cũ:**
1. **Mẫu trước, tự làm sau.** Trình tự: xem trọn → làm một bài đôi bỏ bước cuối → bỏ nhiều bước dần.
2. **Chọn trước, viết sau:** chọn, xếp, điền ít tốn công gõ và tốn bộ nhớ hơn viết, nhưng **vẫn buộc nghĩ về căn cứ**.
3. **Lỗi sai đặt sau**, một lỗi mỗi bài, gắn nhân vật bạn Bơ. Không đưa cho học sinh yếu bài sai ở lần đầu.
4. **Tự viết vở vẫn phải có**: thao tác chạm không thay hẳn viết; mục tiêu cuối cùng của thầy vẫn là học sinh tự viết được. Các nghiên cứu về xếp dòng chủ yếu cho thấy "ngang tự viết ở bài kiểm tra chọn/chứng minh ngắn", chưa chứng minh nó dạy được **kĩ năng viết** (chưa kiểm chứng).

## 4. Kinh nghiệm các app khác

Chỉ ghi điều đã tra hoặc đã biết rõ; phần còn lại ghi "chưa kiểm chứng".

| App | Cách làm lập luận từng bước | Bài học cho Cherry |
|---|---|---|
| **Khan Academy** | Có bài hình "điền chỗ trống trong chứng minh hai tam giác bằng nhau" (video "Fill-in-the-blank triangle proofs" ở [ví dụ 1](https://rosetta.to/u/khanacademy/fill-in-the-blank-triangle-proofs-example-1)); nhiều bài đại số hiện gợi ý từng bước. Phần lớn bài tập là **trắc nghiệm/nhập số**, không viết tự do. Khanmigo (AI dạy kèm) hỏi dắt thay vì cho đáp án (chưa kiểm chi tiết) | Điền chỗ trống/chọn lí do là chuẩn chung; tự viết thì Khan cũng không tự chấm |
| **Brilliant** | Bài tương tác từng bước nhỏ, chọn/điền/kéo, phản hồi tức thì. Không chấm lời giải viết tự do (chưa kiểm chứng chi tiết) | Hợp với màn theo bước của Cherry |
| **Photomath** (và Mathway, Symbolab) | Chụp đề, **hiện lời giải từng bước có giải thích**. Học sinh **xem**, không phải làm; dễ thành "chép đáp án". Chủ yếu đại số/số, hình học chứng minh yếu | Cho thấy **nhu cầu xem từng bước** nhưng cũng cho thấy rủi ro lười. Cherry nên bắt học sinh làm bước, không chỉ xem |
| **Azota** (VN) | Giáo viên giao đề tự luận; học sinh **chụp/đính kèm ảnh bài làm**, giáo viên chấm trên web; quảng cáo OCR/AI chấm (độ chính xác 99,8% là **lời quảng cáo, chưa kiểm chứng**, nguồn: [tin Thế Giới Di Động](https://www.thegioididong.com/game-app/azota-ung-dung-giao-va-cham-bai-tap-251439)) | Mô hình **ảnh nộp + thầy chấm** là thông dụng ở VN; độ tin của AI chấm chữ viết tay toán chưa có bằng chứng độc lập |
| **VietJack, Hocmai, OLM** | Phần nhớ được: VietJack chủ yếu **lời giải chi tiết đọc** + trắc nghiệm; Hocmai và OLM chủ yếu **video + bài tập trắc nghiệm**, có phần tự luận do giáo viên/cộng tác viên chấm (chưa kiểm chứng, **chưa tra được tài liệu chính thức**) | Hầu hết app VN thiên về xem lời giải hoặc trắc nghiệm; rèn trình bày bằng thao tác là **khoảng trống** mà Cherry lấp được |
| **Geometry Cognitive Tutor** (nghiên cứu, Mỹ) | Học sinh giải từng bước, **chọn lí do từ bảng định lí**, hệ thống kiểm; gợi ý bậc thang | Là mô hình gần nhất với hình thức B và hệ gợi ý của Cherry. Nguồn: Aleven & Koedinger 2002 |

Nhận xét chung: **không app nào** trong nhóm này chấm tin cậy lời giải toán tự luận tự do trên điện thoại; họ dùng chọn/điền/xếp hoặc nhờ người chấm.

## 5. Đề xuất cho app

### 5.1 Gắn vào đâu

| Chỗ | Vai trò | Khuyến nghị |
|---|---|---|
| **Chặng Tự luận cuối chương** (đã có) | Nhà chính của thang mức, mở lại để luyện mức cao hơn | **Chọn làm chính.** Học sinh đã học xong cả chương nên chuyên tâm vào trình bày; có rương thưởng sẵn |
| **Trạm riêng cuối bài** | Rèn "trình bày chứng minh" ngay sau bài hình (ví dụ Toán 7 Bài 13 "Trình bày chứng minh c.c.c") | **Làm sau**, chỉ bằng lệnh nhỏ `\xepdong`, `\chonlido` dùng lại thao tác của chặng Tự luận. Hợp bài hình, vì đây là lúc học sinh vừa học định lí |
| **Ôn tập TL** | Đề tự luận tự học, gợi ý trừ XP | Giữ như cũ; thêm "Tự đối chiếu bảng kiểm" khi bấm "Em đã làm xong". Không thêm hình thức mới |
| **Thi đấu** | Có `exsx`, `exsd` | Giữ. Không thêm mức mới: Thi đấu tính giờ, hợp chọn nhanh, không hợp việc tập viết |

### 5.2 Thang mức (đề xuất chỉnh bản trước)

Giữ thang 5 mức của bản trước, **thêm vào đầu mức "xem mẫu trọn vẹn"** và đổi thứ tự cho học sinh yếu.

| Mức | Tên | Học sinh làm | Soạn thêm | Tự sinh được |
|---|---|---|---|---|
| 0 | **Xem mẫu** | Đọc từng bước dòng mẫu + lí do, bấm tiếp (như màn học bài) | Không | Có (từ `\buocgiai`) |
| 1 | **Chọn căn cứ** | Với mỗi dòng then chốt, chọn "vì sao" | Không | Có |
| 2 | **Xếp dòng** | **Đã làm** | Tùy chọn dòng nhiễu | Có |
| 3 | **Điền khung** | Ô trống rút dần từ cuối | Không (hoặc đánh dấu ô) | Phần lớn |
| 4 | **Bài đôi rút bước** | Bài mới cùng dạng, Cherry làm đầu, học sinh làm cuối (vở) | **Có**: bài đôi | Không |
| 5 | **Sửa bài bạn Bơ** | Chạm dòng sai, chọn lỗi | **Có**: `\baisai` | Không |
| 6 | **Tự viết vở** | Như hiện nay (chặng Tự luận hiện tại) + bảng kiểm | Không | Có |

Quyết định cần thầy: có đổi thứ tự để **mức hiện tại ("tự viết có gợi ý") thành mức 6** cho học sinh yếu, hay giữ mức này làm lần đầu và coi "xem mẫu" là tùy chọn? (câu 1 ở mục 7)

### 5.3 Kết hợp với giấy bút

Nguyên tắc: **học sinh vẫn viết vở thật**, app chỉ dẫn và làm chuẩn so sánh. Ba tầng, từ nhẹ tới nặng:

| Tầng | Cách làm | Chi phí | Riêng tư | Độ tin cậy |
|---|---|---|---|---|
| **1. Tự đối chiếu** (đã có) | Làm vở theo từng bước, so dòng mẫu, tick bảng kiểm 4 ý. Đề xuất bổ sung: **mỗi bước hỏi "vở cậu có dòng này chưa" trước khi hiện đáp án** | 0 | Không gửi gì | Tự khai |
| **2. Thầy xem vở trên lớp** | Thầy có danh sách em đã bấm "làm trọn", xem vở 3–5 em/buổi theo bảng kiểm | Thời gian thầy | Không gửi gì | Cao nhưng không phủ hết lớp |
| **3. Ảnh vở** | Học sinh chụp, gửi; (a) thầy chấm hoặc (b) AI nhận xét | (a) giờ thầy; (b) phí gọi AI mỗi ảnh (chưa tính, cần theo bảng giá hiện hành) | **Cao**: ảnh vở có chữ, có thể có mặt, tên; cần thầy và phụ huynh đồng ý | (b) chữ viết tay + hình vẽ tiếng Việt dễ đọc sai; chưa có số liệu |

**Khuyến nghị:** làm tầng 1 và 2 ngay. Tầng 3 chỉ thử với một nhóm nhỏ đã đồng ý, ảnh cắt chỉ giữ phần chữ, không kèm tên, lưu ngắn hạn, và thầy duyệt trước khi bất kì ảnh nào rời máy học sinh. Nếu thử AI, nên để AI chỉ **gạch chân chỗ nghi lỗi** và thầy quyết, không chấm điểm.

### 5.4 Cú pháp `.tex` cần thêm hoặc sửa

| Mức | Cú pháp | Ghi chú |
|---|---|---|
| 0, 1, 2, 3, 6 | **Không đổi** | Tự sinh từ `\buocgiai{mục tiêu}{dòng}{vì sao}`. Nhiễu của "chọn căn cứ" lấy từ `{vì sao}` các bước khác của bài; nếu bài ít hơn 3 bước thì bỏ qua |
| 3 (chủ động đánh dấu ô) | Trong dòng: `\o{đáp án}` (tùy chọn). Không có `\o` thì app tự ẩn phần "(…)" cuối dòng | Ví dụ: `$AB=DE$ (\o{gt})` |
| 2 (nhiễu, tùy chọn) | `\nhieu{dòng nhiễu}{vì sao sai}` ngay sau `\buocgiai` | Thống nhất tên với `exsx` đang có |
| 4 | `\baidoi{mã bài đôi}` ở đầu bài gốc, hoặc để bài đôi là một bài `giaimau` có `\bangbai{mã bài gốc}` | Cần thầy chọn: bài đôi là **bài riêng** (dễ soạn nhất) |
| 5 | `\baisai{k}{dòng sai}{lỗi gì}[{lỗi khác}{…}]` : thay dòng của bước k bằng dòng sai | Ví dụ: `\baisai{4}{$m=0$ và $m=4$ đều thỏa mãn. Vậy $m\in\{0;4\}$.}{Quên đối chiếu điều kiện $m\ge\tfrac32$}` |
| Trạm | `\xepdong{lệnh}{dòng 1 \\ dòng 2 \\ …}`, `\chonlido{dòng}{lí do đúng}{sai 1}{sai 2}` | Dùng lại hàm xếp/chọn đang có; **cần tách hàm dùng chung** giữa `tuluan.js` và `chat.js`, tránh chép hai nơi |

Gemini và skill `nap-bai-leo-thap` cần cập nhật: `yeu-cau-gemini.md` thêm 2 dòng cho `\baisai` và `\nhieu`.

### 5.5 Ước công sức và dung lượng

Ước theo quy mô mã hiện có (`tuluan.js` 9 KB gzip, `tuluan.css` 3 KB gzip; app khoảng 308/330 KB). Con số **ước lượng**, chưa đo.

| Hạng mục | Giờ (mã + kiểm tra) | KB gzip thêm | Ghi chú |
|---|---|---|---|
| Sửa màn xếp dòng không cuộn (chia nhóm ≤6 dòng) | 3–4 | ≈0,3 | Việc nên làm trước |
| Mức 1 chọn căn cứ | 4–6 | ≈1 | Dùng lại `askMC` |
| Mức 3 điền khung | 6–8 | ≈1,5 | |
| Mức 0 xem mẫu + thứ tự mức, lưu tiến độ | 4–6 | ≈0,7 | `P.bm` thêm trường mức |
| Mức 4 bài đôi (mã) | 4–6 | ≈0,8 | Soạn thêm bài |
| Mức 5 `\baisai` (mã + bộ đọc + test) | 8–10 | ≈1,5 | Soạn ~20 phút/bài |
| `\xepdong`, `\chonlido` trong trạm | 6–10 | ≈1,5 | Tách hàm dùng chung |
| Cập nhật tài liệu Gemini/skill | 2 | 0 | |
| **Đợt 1** (xếp không cuộn + 1 + 3 + 0) | **≈ 17–24** | **≈ +3,5** | |
| **Đợt 2** (4 + 5 + trạm) | **≈ 18–26** | **≈ +3,8** | |
| Ảnh vở + AI (thử nhóm nhỏ) | 20–30 + vận hành | Mã khách ≈ 1–2; **phát sinh phí máy chủ/AI** | Chưa khuyến nghị |

Đợt 1 + 2 cộng khoảng +7,3 KB, ước lên khoảng **315 KB** (< 330 KB). Phải chạy lại `kich-thuoc.test.mjs` và báo thầy số KB thực tăng.
Soạn nội dung: mức 0–3, 6 không tốn; mức 4–5 mỗi bài thêm khoảng 30–40 phút (Gemini soạn, Claude rà theo quy trình kiểm tra hiện có).
Hình/ảnh: không thêm ảnh; hình dùng chung hình đang có.

### 5.6 Lộ trình thử nhỏ (1–2 bài mẫu)

| Bước | Việc | Cách đo |
|---|---|---|
| 1 | Chọn **2 bài đã có**: hình học (`mau-hinh-tiep-tuyen`, lớp 9) và đại số (`mau-dai-so-viete`). Thêm bài hình lớp 7 "c.g.c" cho học sinh yếu thật (cần soạn) | |
| 2 | Làm **mức 1 + 3** trên 2 bài mẫu, **thử trên artifact** để thầy bấm trên điện thoại trước khi vào app | Thầy xem, 5–10 em lớp thử |
| 3 | Xem **dữ liệu**: số lần sai theo mức, bỏ dở ở mức nào, thời gian mỗi màn (chỉ ở máy học sinh, không thêm dịch vụ ngoài) | Tỉ lệ làm trọn, tỉ lệ đúng lần đầu |
| 4 | Nếu ổn, thêm mức 5 `\baisai` cho **một** bài (Viète: lỗi quên đối chiếu điều kiện, đã có sẵn trong `\nhanxet`) | So em có/không làm mức 5, kiểm tra vở sau 1 tuần |
| 5 | Giữ một nhóm đối chứng nhỏ: em chỉ làm mức 6 (như cũ) | Nhìn bài viết vở của hai nhóm sau 2–3 tuần (thầy nhận xét) |

Mục tiêu của thử: xem học sinh yếu có **làm trọn** không, và vở có **trình bày đủ lí do** hơn không; con số của nghiên cứu nước ngoài chưa chắc đúng với lớp thầy.

## 6. Rủi ro

| Rủi ro | Cách giảm |
|---|---|
| Học sinh bấm bừa chọn/xếp cho qua mà không nghĩ | Giữ luật "chạm chỉ để chọn, bấm Kiểm tra mới chấm"; sai thì giải thích lí do, không cho thử vô hạn (2 lần như hiện tại) |
| Chạm thay viết: học sinh không còn viết vở | Giữ mức 6 và bảng kiểm; thầy xem vở; không tính sao tối đa nếu chưa qua mức 6 (xem câu 4) |
| Bài đôi tốn công soạn | Dùng Gemini + quy trình kiểm tra; giai đoạn thử chỉ 1–2 bài |
| Nhiều mức làm màn rối cho học sinh yếu | Chỉ mở **một mức tiếp theo** mỗi lần, đúng theo Cherry dẫn, không hiện bảng mức dài |
| Vượt ngân sách KB | Tách hàm dùng chung; đo lại sau mỗi đợt |

## 7. Câu hỏi để thầy quyết

1. **Thứ tự lần đầu:** học sinh yếu vào bài tự luận nên **xem mẫu trọn vẹn trước** (mức 0) rồi mới tự làm từng bước (như hiện nay), hay giữ như hiện nay và chỉ coi xem mẫu là tùy chọn?
2. **Có làm "chọn căn cứ" (mức 1) và "điền khung" (mức 3) trước không?** Hai mức này tự sinh từ bài đã có, không phải soạn lại.
3. **Bài đôi (mức 4):** soạn bài đôi riêng cho từng bài mẫu (thầy/Gemini soạn), hay thôi, chỉ rút bước trên chính bài đó?
4. **Sao của bài tự luận:** có tính theo mức cao nhất học sinh tự làm đúng (khuyến khích lên mức viết) hay giữ như nay (làm trọn là xong)? Có yêu cầu **qua mức tự viết** mới mở rương không?
5. **Bài sai bạn Bơ (mức 5):** có dùng không, và có đồng ý chỉ đưa **sau** khi học sinh đã làm xong bài đúng, mỗi bài chỉ một lỗi?
6. **Giấy bút:** ngoài bảng kiểm tự tick, thầy muốn app hỏi "vở cậu có dòng này chưa" từng bước, và có danh sách em đã làm trọn để thầy xem vở trên lớp không?
7. **Ảnh vở + AI:** thầy có muốn thử không? Nếu có: nhóm bao nhiêu em, ai lo xin phép phụ huynh, có đồng ý để ảnh rời máy học sinh sang dịch vụ AI không, ngân sách tối đa mỗi tháng?
8. **Trạm "Trình bày chứng minh" cuối bài hình** (lệnh `\xepdong`): có làm ở đợt 2 không, hay chỉ ở chặng Tự luận?
9. **Học sinh khá:** có nút "Tự viết luôn" nhảy thẳng lên mức 6 không?
10. **Thi đấu:** giữ nguyên `exsx`, `exsd` hiện có (khuyến nghị), hay thêm dạng khác?
11. **Bài thử:** thầy muốn thử trước với bài nào, lớp nào, bao nhiêu em, và ai nhận xét vở sau 1–2 tuần?

## Nguồn

Đã tra trực tiếp trong lần này:
- Aleven & Koedinger 2002, *An Effective Metacognitive Strategy…*, Cognitive Science 26(2): https://serc.carleton.edu/resources/40402.html
- Große & Renkl 2007 và Booth và cs. 2013 (xác nhận có bài, chưa đọc toàn văn): https://www.cs.cmu.edu/~bmclaren/projects/AdaptErrEx/literature.html
- Khan Academy, ví dụ chứng minh điền chỗ trống: https://rosetta.to/u/khanacademy/fill-in-the-blank-triangle-proofs-example-1
- Azota: https://www.thegioididong.com/game-app/azota-ung-dung-giao-va-cham-bai-tap-251439 (bài của nhà bán lẻ, không độc lập)

Từ bản trước (`docs/tu-luan/huong-dan-trinh-bay.md`, đã có link): Poulsen và cs. 2023 (https://arxiv.org/pdf/2211.09609); McLaren, Adams, Mayer 2015; Hodds, Alcock, Inglis 2014 (https://mjinglis.github.io/files/JRME_SelfExpl_Paper.pdf); Renkl, Atkinson (https://faculty.engineering.asu.edu/mre/wp-content/uploads/sites/31/2020/02/Exp_Rev_LI06.pdf).

Từ trí nhớ, chưa kiểm lại: Sweller & Cooper 1985; Sweller, van Merriënboer, Paas 1998; Atkinson và cs. 2000; Kalyuga và cs. 2003; Chi và cs. 1989, 1994; Parsons & Haden 2006; Ericson và cs. 2017; Hattie & Timperley 2007; mô tả Brilliant, Photomath, VietJack, Hocmai, OLM.
