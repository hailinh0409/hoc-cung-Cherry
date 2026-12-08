# Khuôn học: mỗi kiểu kiến thức một kịch bản trạm

Claude soạn ngày 08/12/2026, **chờ thầy duyệt**. Chưa sửa mã app. Bảng tra từng bài: [khuon-hoc-bang-tra.md](khuon-hoc-bang-tra.md).

Tài liệu này xây tiếp trên [thiet-ke-tram-hai-nhip.md](thiet-ke-tram-hai-nhip.md) (Thử sức đầu trạm, lượt dạy lần đầu mục 9c, câu đố mục 9d) và [chuan-su-pham.md](chuan-su-pham.md) (năm nguyên mẫu A–E). Không thay hai tài liệu đó, chỉ cụ thể hóa thành **khuôn**: thầy hoặc người soạn chỉ khai báo dữ liệu cho từng bài, máy sinh phần còn lại.

---

## 0. Tóm tắt một trang

Thầy làm app một mình, nên không thể soạn tay 558 trạm. Cách làm: gom 151 bài lớp 6–9 (sách **Kết nối tri thức với cuộc sống**) vào **11 khuôn** theo **kiểu kiến thức**. Mỗi khuôn là một kịch bản trạm cố định. Với mỗi bài, người soạn điền khoảng 6–10 trường dữ liệu (công thức, khoảng số, lỗi hay gặp…); máy sinh số, đáp án, phương án sai, lời giải khi sai và lời Cherry.

| Mã | Khuôn | Dùng cho | Bài (khuôn chính) | Ví dụ |
|---|---|---|---|---|
| K1 | Khái niệm – nhận dạng | Định nghĩa, kí hiệu, phân loại, dấu hiệu nhận biết | 26 | Số nguyên tố; Đơn thức; Hình có trục đối xứng |
| K2 | Tính với số | Quy tắc tính ra một con số | 18 | Cộng số nguyên khác dấu; Cộng phân số; ƯCLN |
| K3 | Biến đổi biểu thức chữ | Đa thức, hằng đẳng thức, phân thức, căn | 18 | Bình phương của một tổng; Phân tích nhân tử |
| K4 | Giải phương trình, bất phương trình | Tìm $x$, giải phương trình, hệ, bất phương trình | 10 | $ax + b = 0$; Hệ hai ẩn; Phương trình bậc hai |
| K5 | Bài toán thực tế – lập mô hình | Bài chữ: chọn ẩn, lập, giải, trả lời | 6 (+ khoảng 32 trạm cuối bài khác) | Lập phương trình; Hai bài toán về phân số |
| K6 | Tính chất hình | Thấy trên hình → phát biểu → dùng để tính | 27 | Tổng ba góc tam giác; Thalès; Góc nội tiếp |
| K7 | Chứng minh hình | Viết chuỗi suy luận có lý do | 6 (+ 7 bài có trạm chứng minh) | Trường hợp c.c.c; Đồng dạng |
| K8 | Đo lường – công thức đo | Độ dài, góc, diện tích, thể tích, hệ thức lượng | 12 | Diện tích hình bình hành; Hình trụ |
| K9 | Hàm số – hai đại lượng | Bảng giá trị, công thức, đồ thị | 6 | Tỉ lệ thuận; Hàm số bậc nhất; $y = ax^2$ |
| K10 | Dữ liệu – bảng, biểu đồ | Đọc, vẽ, nhận xét biểu đồ | 13 | Biểu đồ cột; Tần số tương đối |
| K11 | Xác suất – đếm khả năng | Liệt kê kết quả, tính xác suất | 9 | Xác suất bằng tỉ số; Không gian mẫu |
| | **Cộng** | | **151** | |

Ba khuôn phủ nhiều nhất (K6, K1, K2) gánh **71 bài**, gần một nửa. Khuôn áp theo **trạm**: một bài có thể có trạm K1 rồi trạm K2 rồi trạm cuối K5; bảng tra ghi khuôn chính của bài.

Khớp với năm nguyên mẫu đã chốt ở `chuan-su-pham.md`: K1 ≈ D; K2, K3, K4 ≈ B (tách ba vì máy chấm khác nhau, xem mục 2.3); K5 ≈ A; K6, K7 ≈ C; K8 nằm giữa A và C; K9 nằm giữa A và B; K10, K11 ≈ E.

---

## 1. Vì sao chia theo kiểu kiến thức

Chia theo chủ đề (số nguyên, phân số, tam giác…) thì mỗi chủ đề lại cần một kịch bản riêng, và cùng một việc "cộng số nguyên" với "cộng phân số" bị soạn hai lần. Chia theo **việc trong đầu em phải làm** thì ít khuôn hơn hẳn:

- Nhận ra cái gì **là** hay **không là** một khái niệm → K1.
- Làm theo **các bước** ra một con số → K2; ra một **biểu thức** → K3; ra **nghiệm** → K4.
- Đọc **chuyện đời thường** rồi dựng phép tính → K5.
- Nhìn **hình** để thấy điều luôn đúng → K6; **giải thích** vì sao đúng → K7; **đo** → K8.
- Theo dõi **hai đại lượng cùng đổi** → K9.
- Đọc **số liệu** → K10; đếm **khả năng** → K11.

Mỗi kiểu có một nghiên cứu sư phạm riêng nói nên dạy thế nào (ghi ở từng khuôn). Mỗi kiểu cũng cần một **kiểu máy chấm** riêng: máy so số (K2), máy so biểu thức bằng cách thay số (K3), máy thay nghiệm (K4), máy đo trên hình (K6, K8)…; làm một lần, dùng cho mọi bài cùng khuôn.

---

## 2. Phần chung của mọi khuôn

### 2.1. Luồng một trạm (giữ đúng thiết kế hai nhịp)

```
Chạm trạm
  ▼
THỬ SỨC: 2 câu điền hoặc xếp (không đoán được), máy sinh số
  ├─ đúng cả 2 ──► "Em nắm rồi!" ──► LẤY SAO (4 câu)      [em khá, ~3 phút]
  └─ sai ──┬─ trạm chưa từng qua ──► LƯỢT DẠY (5 pha) ─┐
           └─ trạm đã qua, nay quên ─► LƯỢT ÔN (ngắn) ──┤
                                                        ▼
                                  KHÉP VÒNG: làm lại 2 câu Thử sức (đổi số)
                                                        ▼
                                                LẤY SAO (4 câu)
Sau đó: trạm mờ dần khi đến hạn ôn (1–3–7–21 ngày) → ÔN NHANH 5 câu trộn nhiều trạm
```

- **Lượt dạy** (em học lần đầu) đi năm pha của mục 9c: **Nhớ lại → Khám phá → Gọi tên → Xem mẫu → Tự làm**, cuối lượt là **Mẹo có ô trống**. Khoảng 10–14 màn, mỗi màn một việc.
- **Lượt ôn** (em đã học, nay quên; điều này là đề xuất mới, xem Câu chốt 3): bỏ Nhớ lại và Khám phá. Gồm: Mẹo (một dòng, có ô trống) → 1 màn Xem mẫu đoán bước → 3–4 màn Tự làm. Khoảng 6 màn.
- **Lấy sao**: 4 câu máy sinh từ chính dữ liệu của khuôn, chấm như PR #141 (chờ 3 giây, chỉ tính đúng lần đầu, ít nhất một câu điền).
- **Ôn nhanh**: 5 câu trộn từ các trạm đến hạn (luyện xen kẽ, Rohrer & Taylor, 2007). Câu lấy từ phần "Lấy sao" của từng khuôn, đổi số.

### 2.2. Bốn tầng màn và quy ước trong bảng kịch bản

Mỗi màn: thanh tiến trình · Cherry + bóng thoại (đọc thành tiếng) · phần thao tác · một nút. Bảng kịch bản ở mỗi khuôn có năm cột:

- **Pha**: tên pha. Thử sức, Nhớ lại, Khám phá, Gọi tên, Xem mẫu, Tự làm, Mẹo, Khép vòng, Lấy sao, Lượt ôn.
- **Cherry nói**: lời mẫu, chữ trong `{…}` là chỗ máy điền (số, tên, biểu thức).
- **Em làm**: một động từ: **Chạm, Kéo, Xoay, Điền, Xếp, Nối, Chọn**. Không màn nào chỉ đọc. Màn "Gọi tên" cũng bắt em chạm phần ứng với tên trên hình hoặc trên biểu thức.
- **Em sai thì sao**: luật chung (áp cho mọi khuôn, bảng chỉ ghi phần riêng):
  1. Sai lần 1: Cherry nói **đúng chỗ nhầm** (lời lấy từ "luật sai", xem 2.3), em làm lại chính màn đó.
  2. Sai lần 2: hiện đáp án kèm lý do ngắn; màn này quay lại **cuối lượt với số khác**.
  3. Sai 2 lần cùng một ý: hiện lại ví dụ của lượt, em điền bước cuối.
  4. 3 câu liền vừa sai vừa trả lời dưới 4 giây: Cherry dừng "Mình làm chậm lại nhé", câu kế là câu điền có ví dụ đi kèm; ghi một lần "bấm nhanh" cho thầy.
  5. Sai ở kĩ năng lớp dưới: chip **Cần nhớ** trỏ về trạm cũ.
- **Máy tự sinh gì**: phần người soạn không phải viết.

### 2.3. Máy tự sinh gì (dùng chung mọi khuôn)

1. **Số ngẫu nhiên có điều kiện.** Người soạn ghi khoảng và điều kiện, ví dụ "a từ −9 đến −2, b từ 3 đến 9, |a| ≠ b". App đã có bộ tham số này (`lib/params.js`: `ngaunhien`, `chon`, `dieukien`, phân số tối giản `ps`). Quy tắc chung: **chọn đáp án trước, dựng đề sau**, để đáp án luôn đẹp (nghiệm nguyên, phân số gọn).
2. **Đáp án tự tính.** Máy tính bằng chính công thức người soạn ghi. Không ai gõ đáp án tay.
3. **Các bước giải mẫu.** Người soạn viết các bước **một lần**, dạng câu có chỗ trống; máy điền số cho từng bộ số. Với thứ tự phép tính đã có bộ tính từng bước (`lib/bieu-thuc.js`, hình mẫu `tinh-buoc`).
4. **Phương án sai từ "luật sai".** Người soạn ghi 2–3 lỗi thật của học sinh dưới dạng một **phép tính sai** kèm một câu giải thích. Ví dụ với cộng số nguyên khác dấu: "cộng hai trị tuyệt đối rồi lấy dấu trừ" → máy tính ra số sai đúng như em hay nhầm, và khi em chọn (hoặc điền) đúng số đó, Cherry nói đúng câu giải thích của lỗi ấy. Đây là ý của mô hình "lỗi có quy luật" (Brown & Burton, 1978): lỗi tính của học sinh phần lớn là làm theo một quy tắc sai nhất quán, nên đoán trước được.
5. **Chấm biểu thức bằng cách thay số** (K3, K4, K9). Em xếp hay điền một biểu thức, máy thay 3–4 giá trị ngẫu nhiên vào cả bài em và đáp án; trùng hết thì đúng. Nhờ vậy người soạn không phải liệt kê mọi cách viết đúng ($x + y$ hay $y + x$).
6. **Hình theo số.** Hình mẫu đã có trong app vẽ theo số liệu: `hinh-hoc` (điểm, đoạn, góc, chạm chọn), `luoi` (lưới ô, đối xứng), `truc-so`, `tia-so`, `toa-do`, `bieu-do` (tranh, cột, cột kép, quạt, đoạn thẳng; có chế độ em vẽ cột), `chon-chu` (chạm cụm chữ trong câu). Hình xoay, kéo được (như bản thử Két góc) cần mã riêng cho từng kiểu, xem Câu chốt 5.
7. **Lời Cherry theo mẫu.** Mỗi khuôn có sẵn bộ lời ("Cậu chạm {tên} nhé", "Gần đúng rồi, {lời luật sai}"…). Người soạn chỉ viết lời riêng ở màn Khám phá và Gọi tên.
8. **Đổi số khi làm lại.** Câu quay lại cuối lượt, câu Khép vòng, câu Ôn nhanh đều sinh bộ số mới từ cùng khuôn.

### 2.4. Dữ liệu chung mọi bài (người soạn khai báo)

Mỗi trạm, bất kể khuôn nào, có:

| Trường | Là gì | Ví dụ |
|---|---|---|
| `khuon` | Mã khuôn | K2 |
| `ten` | Tên kĩ năng (đã có trong khung trạm) | Cộng hai số nguyên khác dấu |
| `nen` | Trạm lớp dưới cần nhớ (cho chip Cần nhớ và pha Nhớ lại) | k6-b13 trạm 2 (trục số) |
| `meo` | Một câu mẹo ≤ 15 chữ, có một **từ in đậm** để máy che ở cuối lượt | Khác dấu: **trừ** hai số, lấy dấu số lớn hơn. |
| `so` | Khoảng số và điều kiện | a: −9..−2; b: 3..9; \|a\| ≠ b |
| `luatsai` | 2–3 lỗi: phép tính sai + câu giải thích ≤ 12 chữ | −(\|a\|+\|b\|): "Khác dấu thì trừ, không cộng." |

Phần riêng của từng khuôn ghi ở mục "Dữ liệu người soạn khai báo" bên dưới.

### 2.5. Chỗ có thể thành câu đố (cho bước game hóa sau)

Mỗi khuôn có mục "Chỗ thành câu đố". Quy ước theo năm luật câu đố ở mục 9d của thiết kế hai nhịp: **Toán là luật chơi** (Habgood & Ainsworth, 2011), không phải câu hỏi bọc vỏ game. Câu đố thường thay cho pha **Khám phá** (màn dạy luật) và cho **Lấy sao** (màn khó dần, đổi số mỗi lần chơi). Mỗi kiểu câu đố viết mã một lần, dùng cho mọi bài cùng khuôn.

---

## 3. Mười một khuôn

### K1. Khái niệm – nhận dạng

**Dùng cho:** bài giới thiệu một định nghĩa, kí hiệu, cách phân loại hoặc dấu hiệu nhận biết; em phải trả lời "cái này có phải là … không?". Ví dụ: Toán 6 Bài 10 *Số nguyên tố*; Toán 8 Bài 1 *Đơn thức*; Toán 6 Bài 21 *Hình có trục đối xứng*.

**Căn cứ sư phạm:**
- Dạy khái niệm bằng **ví dụ và phản ví dụ ghép cặp**: cặp khác nhau đúng ở một đặc điểm quan trọng; các ví dụ đúng khác nhau nhiều ở đặc điểm không quan trọng (Tennyson & Park, 1980, tổng quan các nghiên cứu dạy khái niệm).
- **Đặt các trường hợp cạnh nhau trước khi được nói tên** giúp em thấy đặc điểm cần để ý (Schwartz & Bransford, 1998); so sánh các trường hợp giúp học tốt hơn xem từng trường hợp riêng (tổng hợp của Alfieri, Nokes-Malach & Schunn, 2013).
- Trò "đoán luật chia nhóm" dựa trên cách người học tự rút ra khái niệm từ ví dụ có nhãn (Bruner, Goodnow & Austin, 1956).

**Kịch bản:**

| Pha | Cherry nói | Em làm | Em sai thì sao | Máy tự sinh gì |
|---|---|---|---|---|
| Thử sức 1 | "Chạm **mọi** {tên khái niệm} trong các thẻ." | Chạm 2–3 thẻ đúng trong 6 thẻ (không đoán trúng được vì nhiều đáp án) | Không giải thích ở đây, chỉ ghi nhận rồi chia nhịp | 6 thẻ từ kho đối tượng: 2–3 đúng, 1–2 bẫy theo luật sai, còn lại sai rõ |
| Thử sức 2 | "{Câu điền}" ví dụ "Có mấy số {khái niệm} từ 10 đến 20?" | Điền số | như trên | Khoảng số, máy đếm đáp án |
| Nhớ lại | "Nhớ không: {kiến thức nền}?" | Điền hoặc chạm (ví dụ chạm hết ước của 6) | Chip Cần nhớ nếu sai 2 lần | Số mới mỗi lần |
| Khám phá 1 | "Cherry chia hai giỏ. Cậu đếm {đặc điểm} của từng thứ nhé." | Điền đặc điểm của 4 đối tượng (số ước của 2, 9, 7, 12); máy thả từng thứ vào giỏ trái hoặc phải theo đặc điểm | Máy hiện cách đếm (liệt kê ước) rồi cho điền lại | Đối tượng, đặc điểm, giỏ |
| Khám phá 2 | "Hai giỏ khác nhau ở đâu?" | Chọn 1 trong 3 câu mô tả (câu chọn duy nhất của pha) | Máy tô đặc điểm trên từng thẻ | 2 câu mô tả sai từ luật sai |
| Gọi tên | "Giỏ trái gọi là {tên}. {Định nghĩa lời thường}." | Chạm giỏ đúng tên, rồi chạm phần trong định nghĩa ứng với đặc điểm vừa thấy | Tô sáng chỗ trong định nghĩa | Không |
| Trường hợp biên | "Còn {trường hợp biên}, có phải {tên} không?" | Chọn Có/Không **và** chạm lý do | Lời giải thích ở trường `bien` | Không |
| Xem mẫu | "Cherry xét {đối tượng}. Bước tiếp theo là gì?" | Đoán từng bước kiểm tra (đếm ước → so với 2 → kết luận); mỗi bước điền hoặc chọn | Cherry làm bước đó, giải thích, đi tiếp (không tính sao) | Đối tượng mới |
| Tự làm 1 | "Kéo các thẻ vào đúng giỏ." | Kéo 6 thẻ vào hai giỏ, có gợi ý đếm sẵn trên thẻ | Thẻ sai bật về, Cherry nói lời luật sai | 6 thẻ mới |
| Tự làm 2 | như trên, **không** còn gợi ý | Kéo 6 thẻ | như trên | 6 thẻ mới, nhiều bẫy hơn |
| Mẹo | "{Mẹo có ô trống}" | Điền hoặc chọn từ bị che | Hiện mẹo đủ, điền lại | Che từ in đậm |
| Khép vòng | "Lúc đầu cậu làm câu này, giờ thử lại nhé." | Làm lại 2 câu Thử sức | Luật chung | Đổi số |
| Lấy sao | 4 câu: chạm mọi thẻ đúng; điền đếm; ví dụ–phản ví dụ; "Bạn Minh nói {bẫy} là {tên}, đúng không? Vì sao?" | Chạm, điền, chọn | Luật chung | Thẻ và số mới |
| Lượt ôn | Mẹo có ô trống → Xem mẫu một đối tượng → Kéo thẻ vào giỏ ×2 | | | |

**Dữ liệu người soạn khai báo** (ngoài phần chung):
- `ten`: tên khái niệm; `dn`: định nghĩa lời thường (≤ 20 chữ) và `sgk`: lời SGK (chỉ hiện ở Sổ tay).
- `la(x)`: cách máy biết một đối tượng có phải là khái niệm không. Chọn một trong ba: một hàm có sẵn trong thư viện (số nguyên tố, chia hết cho k, là phân số tối giản, là đơn thức…); hoặc một **danh sách thẻ có nhãn** đúng/sai (khi không tính được, ví dụ hình, chữ cái có trục đối xứng); hoặc một điều kiện ngắn trên số.
- `kho`: kho đối tượng (khoảng số, hoặc danh sách thẻ/hình).
- `dacdiem`: đặc điểm để đếm hoặc đo ở pha Khám phá (số ước, số trục, bậc…).
- `bien`: 1–3 trường hợp biên kèm lý do (số $0$, số $1$, tập rỗng, đơn thức $0$…).
- `luatsai`: bẫy hay gặp, ví dụ "số lẻ thì là số nguyên tố" (máy chọn 9, 15, 21 làm bẫy).

**Máy tự sinh:** thẻ cho mọi màn, số bẫy theo luật sai, đáp án đếm, lời giải thích khi sai, màn Khép vòng và 4 câu lấy sao.

**Chỗ thành câu đố:**
- **Đoán luật của Cherry**: Cherry chia thẻ vào hai giỏ theo một luật bí mật; em thả thêm thẻ, đoán luật sau ít lần thả nhất. Thay pha Khám phá.
- **Băng chuyền phân loại**: thẻ chạy qua, em gạt trái/phải; nhanh dần. Thay Lấy sao.
- **Tìm kẻ lạc**: bốn thẻ, một thẻ không thuộc, phải chạm thẻ và lý do.

**Bài mẫu: Toán 6 Bài 10, Trạm 1 "Phân biệt số nguyên tố và hợp số"**

Dữ liệu: `khuon` K1; `nen` k6-b8 trạm 2 (tìm ước); `ten` số nguyên tố; `dn` "Số lớn hơn 1, chỉ có đúng hai ước là 1 và chính nó"; `la` hàm "số nguyên tố" của thư viện; `kho` số từ 2 đến 50; `dacdiem` số ước; `bien` 0 (không phải, vì có vô số ước), 1 (không phải, chỉ có một ước); `luatsai` "số lẻ là số nguyên tố" (bẫy 9, 15, 21, 25, 27), "số 2 là hợp số vì chẵn" (bẫy 2); `meo` "Số nguyên tố có **đúng hai** ước: 1 và chính nó."

Các màn em gặp (số do máy sinh, đây là một lần chạy):
1. Thử sức 1: "Chạm mọi số nguyên tố": thẻ 7, 9, 13, 15, 2, 21. Em đúng nếu chạm đủ 2, 7, 13 và không chạm bẫy.
2. Thử sức 2: "Có mấy số nguyên tố từ 10 đến 20?" Em điền 4.
3. (Em sai) Nhớ lại: "Chạm hết các ước của 6": thẻ 1…6. Đúng: 1, 2, 3, 6.
4. Khám phá 1: Em điền số ước của 2, 9, 7, 12 (2; 3; 2; 6). Máy thả 2 và 7 vào giỏ trái, 9 và 12 vào giỏ phải.
5. Khám phá 2: "Hai giỏ khác nhau ở đâu?" Chọn: "Giỏ trái chỉ có đúng hai ước" (sai: "Giỏ trái là số lẻ", "Giỏ trái là số nhỏ").
6. Gọi tên: "Giỏ trái là **số nguyên tố**, giỏ phải là **hợp số**." Em chạm giỏ trái, rồi chạm cụm "đúng hai ước" trong lời định nghĩa.
7. Trường hợp biên: "Số 1 có phải số nguyên tố không?" Chọn Không và lý do "chỉ có một ước".
8. Xem mẫu với 15: "Bước 1: 15 chia hết cho số nào ngoài 1 và 15?" Em điền 3 (hoặc 5). "Vậy 15 có hơn hai ước, nên 15 là …?" Em chạm Hợp số.
9. Tự làm 1: Kéo 11, 21, 17, 4, 23, 27 vào hai giỏ, mỗi thẻ hiện sẵn nút "đếm ước".
10. Tự làm 2: Kéo 19, 25, 2, 33, 29, 1 vào ba ô: Số nguyên tố, Hợp số, Không phải cả hai. Nếu em đưa 25 vào giỏ trái, Cherry nói "25 chia hết cho 5, có ba ước."
11. Mẹo: "Số nguyên tố có ___ ước: 1 và chính nó." Em điền "đúng hai" (chọn trong: đúng hai / ít nhất hai / một).
12. Khép vòng: làm lại hai câu Thử sức với số mới (thẻ 3, 27, 31, 49, 5, 39; đếm số nguyên tố từ 20 đến 30).
13. Lấy sao: 4 câu như bảng.

---

### K2. Tính với số

**Dùng cho:** bài dạy một quy tắc tính ra **một con số**: cộng trừ nhân chia số tự nhiên, số nguyên, phân số, số thập phân, số hữu tỉ; lũy thừa; thứ tự phép tính; quy tắc dấu ngoặc; ƯCLN, BCNN; làm tròn. Ví dụ: Toán 6 Bài 14 *Phép cộng và phép trừ số nguyên*; Toán 6 Bài 25 *Phép cộng và phép trừ phân số*; Toán 6 Bài 11 *ƯCLN*.

**Căn cứ sư phạm:**
- Người mới học hiểu nhanh hơn khi xem **lời giải mẫu** (Sweller & Cooper, 1985), rồi được **rút dần** từng bước để tự làm (Renkl & Atkinson, 2003).
- Hiểu **vì sao** quy tắc đúng và **làm thạo** quy tắc bồi đắp lẫn nhau (Rittle-Johnson, Siegler & Alibali, 2001): mỗi quy tắc có một màn mô hình cụ thể (trục số, cột dọc, hình chia ô) trước khi thành kí hiệu (Fyfe, McNeil, Son & Goldstone, 2014).
- Cho em **tìm lỗi trong bài giải sai** cùng với xem bài đúng giúp hiểu quy tắc hơn chỉ xem bài đúng (Booth, Lange, Koedinger & Newton, 2013).
- Lỗi tính có quy luật, đoán trước được (Brown & Burton, 1978), nên máy sinh phương án sai và lời giải thích từ luật sai.

**Kịch bản:**

| Pha | Cherry nói | Em làm | Em sai thì sao | Máy tự sinh gì |
|---|---|---|---|---|
| Thử sức 1, 2 | "Tính {biểu thức}." | Điền kết quả (bàn phím số riêng, có dấu −) | Ghi nhận, chia nhịp | Hai bộ số ở hai mức khó |
| Nhớ lại | "{Phép tính nền}" ví dụ "Trên trục số, từ 0 đi lùi 7 bước là số mấy?" | Chạm vạch trên trục số hoặc điền | Chip Cần nhớ | Số mới |
| Khám phá 1 | "Cherry đi trên trục số: {a} rồi {b}. Cậu chạm chỗ Cherry dừng." | Chạm vạch (2–3 lần với bộ số khác nhau) | Máy chạy lại từng bước nhảy | Bộ số; mô hình vẽ theo số |
| Khám phá 2 | "Nhìn ba phép tính vừa làm. Kết quả mang dấu của số nào?" | Chạm số quyết định dấu ở cả ba dòng | Tô hai trị tuyệt đối để so | Bảng ba dòng từ Khám phá 1 |
| Gọi tên | "Quy tắc: {quy tắc lời thường}." | Chạm phần quy tắc ứng với từng bước trên một ví dụ (nối "trừ hai số" ↔ $7 − 3$) | Tô chỗ ứng | Ví dụ mới |
| Xem mẫu | "Cherry tính {biểu thức}. Bước {k}: cậu đoán xem?" | Trước mỗi bước, điền hoặc chọn (dấu kết quả; hiệu hai trị tuyệt đối) | Cherry làm bước đó và nói vì sao; không mất sao | Các bước từ mẫu bước + số |
| Tự làm 1 | "Cherry làm dòng đầu, cậu làm dòng sau." | Điền dòng cuối | Lời luật sai | Bộ số mới |
| Tự làm 2 | "Cậu tự làm cả bài." | Điền mọi chỗ trống của các bước | như trên | Bộ số mới |
| Tự làm 3 | "Bạn Minh làm thế này. Chạm dòng sai." | Chạm dòng sai, rồi điền số đúng | Tô dòng sai, đọc lời luật sai | Bài giải sai dựng từ một luật sai |
| Mẹo | "{Mẹo có ô trống}" | Điền từ bị che | Hiện mẹo đủ | Che từ in đậm |
| Khép vòng | Làm lại 2 câu Thử sức | Điền | Luật chung | Đổi số |
| Lấy sao | 4 câu: tính (điền); chọn trong 4 phương án sinh từ luật sai; tìm số chưa biết ($? + {b} = {c}$); một câu tính hợp lí hoặc bài chữ một bước | | | |
| Lượt ôn | Mẹo ô trống → Xem mẫu đoán bước → Tự làm 1, 2, 3 | | | |

**Dữ liệu người soạn khai báo:**
- `bieuthuc`: dạng phép tính có tham số, ví dụ `{a} + {b}`.
- `so`: khoảng và điều kiện của tham số (chung).
- `buoc`: các bước giải, mỗi bước một câu có chỗ trống và một công thức để máy tính chỗ trống. Ví dụ: "Hai số khác dấu. Lấy {|b|} − {|a|} = [{|b|−|a|}]"; "Số lớn hơn mang dấu [{dấu}]".
- `mohinh`: mô hình cụ thể ở pha Khám phá, chọn trong thư viện: trục số, tia số, cột dọc, hình chữ nhật chia ô (phân số), cây thừa số, thẻ dương/âm.
- `luatsai`: 2–3 phép tính sai + lời.

**Máy tự sinh:** mọi bộ số, đáp án, các bước có số, bài giải sai (thay một bước bằng luật sai), phương án nhiễu, hình mô hình, câu tìm số chưa biết (đảo vai đáp án và tham số).

**Chỗ thành câu đố:**
- **Ô số bí ẩn / kim tự tháp số**: mỗi ô là tổng (hoặc tích) hai ô dưới, điền ô thiếu; luật là chính phép tính.
- **Đường về đích trên trục số**: chọn các bước nhảy (thẻ số âm, dương) để tới đúng ô; ít bước nhất được 3 sao.
- **Ghép thẻ ra số đích**: dùng 4 thẻ số và phép tính để ra kết quả (luyện thứ tự phép tính).
- **Két số**: mật mã là kết quả phép tính; sai thì két nói "lớn quá / nhỏ quá".

**Bài mẫu: Toán 6 Bài 14, Trạm 2 "Cộng hai số nguyên khác dấu"**

Dữ liệu: `nen` k6-b13 trạm 2 (biểu diễn số nguyên trên trục số); `bieuthuc` `{a} + {b}`; `so` a từ −9 đến −2, b từ 2 đến 9, |a| ≠ |b|, đổi chỗ a và b ngẫu nhiên; `buoc` (1) "Trị tuyệt đối: |{a}| = [ ], |{b}| = [ ]", (2) "Số lớn hơn trừ số nhỏ hơn: [ ] − [ ] = [ ]", (3) "Lấy dấu của số có trị tuyệt đối lớn hơn: kết quả [ ]"; `mohinh` trục số từ −10 đến 10; `luatsai` (i) cộng hai trị tuyệt đối "Khác dấu thì **trừ**, không cộng." (ii) lấy dấu của số đứng trước "Dấu theo số **xa 0 hơn**." (iii) luôn ra số âm "Số dương xa 0 hơn thì kết quả dương."; `meo` "Khác dấu: **trừ** hai trị tuyệt đối, lấy dấu số xa 0 hơn."

Các màn:
1. Thử sức: "(−7) + 3 = ?" (điền −4); "5 + (−8) = ?" (điền −3).
2. Nhớ lại: "Từ 0 đi lùi 6 bước là số mấy?" Em chạm −6 trên trục số.
3. Khám phá 1: "Cherry đứng ở −7, đi tới 3 bước. Chạm chỗ Cherry dừng." Em chạm −4. Lặp với 6 + (−2) → 4 và (−3) + 8 → 5.
4. Khám phá 2: Ba dòng $(−7) + 3 = −4$; $6 + (−2) = 4$; $(−3) + 8 = 5$. "Kết quả mang dấu của số nào?" Em chạm −7, 6, 8 (số xa 0 hơn).
5. Gọi tên: Quy tắc hiện một dòng. Em nối "trừ hai trị tuyệt đối" với $7 − 3$, "lấy dấu số xa 0 hơn" với dấu − của −7.
6. Xem mẫu $(−9) + 4$: em đoán dấu kết quả (chạm −), điền $9 − 4 = 5$, Cherry ghép thành $−5$.
7. Tự làm 1: $(−6) + 2$; Cherry viết "|−6| = 6, |2| = 2"; em điền $6 − 2 = [4]$ và kết quả $[−4]$.
8. Tự làm 2: $7 + (−4)$, em điền cả ba bước.
9. Tự làm 3: "Bạn Minh: $(−8) + 5 = −13$. Chạm chỗ sai." Em chạm dòng cộng; Cherry: "Khác dấu thì trừ, không cộng." Em điền −3.
10. Mẹo: "Khác dấu: ___ hai trị tuyệt đối, lấy dấu số xa 0 hơn." Em chọn "trừ".
11. Khép vòng: "(−5) + 2"; "4 + (−9)".
12. Lấy sao: ví dụ "(−12) + 7"; "9 + (−4)" chọn trong {5, −5, 13, −13}; "? + (−6) = 2"; "Nhiệt độ −5°C, tăng 8°C. Nhiệt độ mới?".

---

### K3. Biến đổi biểu thức chữ

**Dùng cho:** bài biến đổi một biểu thức có chữ thành biểu thức khác: thu gọn, cộng trừ nhân chia đơn thức và đa thức, hằng đẳng thức, phân tích nhân tử, phân thức, biến đổi căn thức. Ví dụ: Toán 8 Bài 6 *Bình phương của một tổng*; Toán 8 Bài 9 *Phân tích đa thức thành nhân tử*; Toán 9 Bài 9 *Rút gọn biểu thức chứa căn*.

Tách khỏi K2 vì: đáp án là một **biểu thức**, máy phải chấm bằng thay số (mục 2.3 ý 5); và kĩ năng mấu chốt là **khớp khuôn** (nhận ra $a$, $b$ trong công thức), không phải tính.

**Căn cứ sư phạm:**
- Học sinh hay áp dụng quy tắc theo **vẻ ngoài** của biểu thức, ví dụ viết $(a+b)^2 = a^2 + b^2$ vì "trông giống" $(ab)^2 = a^2b^2$ (Kirshner & Awtry, 2004). Vì vậy khuôn có hẳn một pha **khớp khuôn**: chạm $a$, $b$ trong biểu thức trước khi thay.
- Mô hình diện tích (hình vuông cạnh $a + b$) trước, kí hiệu sau (Fyfe và cộng sự, 2014).
- Bài giải sai để tìm lỗi (Booth và cộng sự, 2013); so sánh hai cách làm cạnh nhau, ví dụ khai triển bằng nhân phá ngoặc và bằng hằng đẳng thức (Rittle-Johnson & Star, 2007).
- Lời giải mẫu rút dần (Renkl & Atkinson, 2003).

**Kịch bản:**

| Pha | Cherry nói | Em làm | Em sai thì sao | Máy tự sinh gì |
|---|---|---|---|---|
| Thử sức 1 | "Điền vào chỗ trống." | Điền hệ số vào khuôn có sẵn: $({a} + {b})^2 = □x^2 + □x + □$ | Ghi nhận | $a$, $b$ từ kho |
| Thử sức 2 | "Xếp thẻ thành {biểu thức đích}." | Xếp thẻ (có 1–2 thẻ nhiễu) | Ghi nhận | Thẻ và nhiễu từ luật sai |
| Nhớ lại | "Nhân phá ngoặc: $({p})({q}) = ?$" (kĩ năng bài trước) | Điền hệ số | Chip Cần nhớ | Số mới |
| Khám phá 1 | "Hình vuông cạnh {3 + 2} được chia bốn mảnh. Điền diện tích từng mảnh." | Điền 4 diện tích (9, 6, 6, 4), rồi tổng | Máy đếm ô trên mảnh | Hình chia ô theo số |
| Khám phá 2 | "Giờ cạnh là $a + b$." | Kéo nhãn $a^2$, $ab$, $ab$, $b^2$ vào bốn mảnh | Mảnh sai bật về | Hình chữ |
| Gọi tên | "Đây là **bình phương của một tổng**: {công thức}." | Chạm mỗi hạng tử vế phải và chạm mảnh hình ứng với nó | Tô mảnh | Không |
| Khớp khuôn | "Trong $({2x} + {5})^2$, $a$ là gì? $b$ là gì?" | Chạm phần là $a$, phần là $b$ trên biểu thức | "$a$ là cả cụm $2x$, kể cả số 2." | Biểu thức mới; bẫy chỉ chạm $x$ |
| Xem mẫu | "Cherry khai triển $({2x} + {5})^2$. Dòng tiếp theo là gì?" | Trước mỗi dòng (thay vào khuôn → tính từng hạng tử → gọn), chọn hoặc điền | Cherry làm và nói vì sao | Các dòng |
| Tự làm 1 | Cherry làm dòng thay khuôn, em làm dòng tính | Điền hệ số | Lời luật sai | Biểu thức mới |
| Tự làm 2 | Cả bài | Xếp thẻ hoặc điền hệ số | như trên | Mới |
| Tự làm 3 | "Chiều ngược: viết {đa thức} thành bình phương." hoặc "Bạn Minh sai ở đâu?" | Xếp thẻ $(□ + □)^2$ hoặc chạm dòng sai | Chấm bằng thay số | Đa thức dựng từ $a$, $b$ |
| Mẹo | "{Mẹo có ô trống}" ví dụ "Bình phương một tổng có **ba** hạng tử." | Điền | | |
| Khép vòng | Làm lại 2 câu Thử sức | | | Đổi $a$, $b$ |
| Lấy sao | 4 câu: khai triển (điền hệ số); chiều ngược (xếp); chọn biểu thức đúng trong 4 (3 sinh từ luật sai); tính nhanh $101^2$ | | | |
| Lượt ôn | Mẹo → Khớp khuôn → Xem mẫu → Tự làm 2, 3 | | | |

**Dữ liệu người soạn khai báo:**
- `khuon`: công thức hai vế bằng chữ khuôn, ví dụ `(A + B)^2 = A^2 + 2AB + B^2`.
- `kho`: kho cho các chữ khuôn: đơn thức mẫu (`x`, `2x`, `3y`, `x^2`), số từ 1 đến 9, có hoặc không phân số.
- `chieu`: khai triển, gộp, hay cả hai.
- `hinh`: mô hình hình (diện tích, thể tích) nếu có; không có thì bỏ pha Khám phá 1 và dùng lối "làm bằng cách cũ" (nhân phá ngoặc ba lần, thấy quy luật).
- `luatsai`: ví dụ `A^2 + B^2` "Thiếu **hai lần tích**."; `A^2 + AB + B^2` "Hạng tử giữa là **hai** lần tích."; `2x^2` thay vì `4x^2` "Bình phương **cả** số 2."

**Máy tự sinh:** biểu thức đề, kết quả, các dòng giải, thẻ xếp và thẻ nhiễu, phương án sai, chấm bằng thay số (nhận mọi cách viết đúng), câu chiều ngược, câu tính nhanh (chọn $A$ tròn chục).

**Chỗ thành câu đố:**
- **Ghép mảnh**: kéo mảnh hình chữ nhật, hình vuông lấp kín một hình vuông lớn; diện tích các mảnh chính là các hạng tử (thay Khám phá; dùng được cho phân tích nhân tử: cho mảnh, ghép thành hình chữ nhật).
- **Domino biểu thức**: nối các thẻ bằng nhau thành chuỗi.
- **Két khuôn**: chọn $A$, $B$ để khuôn khớp đúng đa thức cho trước.

**Bài mẫu: Toán 8 Bài 6, Trạm 3 "Khai triển bình phương của một tổng, một hiệu"** (phần bình phương một tổng)

Dữ liệu: `nen` k8-b4 trạm 2 (nhân đa thức với đa thức); `khuon` `(A + B)^2 = A^2 + 2AB + B^2`; `kho` A ∈ {x, 2x, 3x, y}, B ∈ số 1..9; `chieu` cả hai; `hinh` hình vuông chia bốn mảnh; `luatsai` ba lỗi ở trên; `meo` "$(A + B)^2$ có **ba** hạng tử: $A^2$, $2AB$, $B^2$."

Các màn:
1. Thử sức: "$(x + 3)^2 = □x^2 + □x + □$" (1, 6, 9); "Xếp thành $(2x + 1)^2$ khai triển" (thẻ $4x^2$, $+$, $4x$, $+$, $1$, nhiễu $2x^2$).
2. Nhớ lại: "$(x + 2)(x + 2) = x^2 + □x + □$" (4, 4).
3. Khám phá 1: Hình vuông cạnh $3 + 2$ chia bốn mảnh; em điền 9, 6, 6, 4 và tổng 25; Cherry: "Đúng bằng $5^2$!"
4. Khám phá 2: cạnh $a + b$; em kéo $a^2$, $ab$, $ab$, $b^2$ vào mảnh.
5. Gọi tên: công thức hiện; em chạm $2ab$ rồi chạm hai mảnh $ab$.
6. Khớp khuôn: "Trong $(2x + 5)^2$, chạm $A$, chạm $B$." Nếu em chỉ chạm $x$: "$A$ là cả cụm $2x$."
7. Xem mẫu: "$(2x + 5)^2 = (2x)^2 + 2 · 2x · 5 + 5^2$" (em chọn dòng này trong hai dòng), "$= 4x^2 + 20x + 25$" (em đoán $4x^2$ trước khi Cherry hiện).
8. Tự làm 1: $(x + 4)^2$; Cherry viết dòng thay khuôn; em điền $x^2 + [8]x + [16]$.
9. Tự làm 2: $(3x + 1)^2$, em xếp thẻ cả kết quả.
10. Tự làm 3: "Viết $x^2 + 6x + 9$ thành bình phương." Em xếp $(x + 3)^2$.
11. Mẹo: "$(A + B)^2$ có ___ hạng tử." Em điền 3.
12. Khép vòng và 4 câu lấy sao.

---

### K4. Giải phương trình, bất phương trình

**Dùng cho:** tìm $x$ bằng chuyển vế (lớp 7), tìm số hạng chưa biết của tỉ lệ thức, phương trình bậc nhất một ẩn, phương trình tích, phương trình chứa ẩn ở mẫu, hệ hai phương trình (thế, cộng đại số), bất đẳng thức và bất phương trình, phương trình bậc hai, Viète. Ví dụ: Toán 8 Bài 25 *Phương trình bậc nhất một ẩn*; Toán 9 Bài 2 *Giải hệ hai phương trình*; Toán 9 Bài 6 *Bất phương trình bậc nhất một ẩn*.

**Căn cứ sư phạm:**
- Mô hình **cân thăng bằng** giúp học sinh hiểu "làm cùng một việc ở hai vế" với phương trình đơn giản, nhưng hết tác dụng khi có số âm, nên phải **rút dần** mô hình (Vlassis, 2002; Fyfe và cộng sự, 2014).
- Hiểu dấu "=" là **quan hệ giữa hai vế** (không phải "ra kết quả") đi cùng với giải phương trình tốt hơn (Knuth, Stephens, McNeil & Alibali, 2006). Vì vậy khuôn có màn **thay nghiệm kiểm tra** ở đầu và cuối.
- So sánh hai cách giải cạnh nhau giúp em linh hoạt hơn (Rittle-Johnson & Star, 2007), dùng cho hệ (thế hay cộng) và phương trình bậc hai (công thức nghiệm hay nhẩm nghiệm).
- Lời giải mẫu rút dần (Renkl & Atkinson, 2003); tìm dòng sai (Booth và cộng sự, 2013).

**Kịch bản:**

| Pha | Cherry nói | Em làm | Em sai thì sao | Máy tự sinh gì |
|---|---|---|---|---|
| Thử sức 1, 2 | "Giải {phương trình}. $x = ?$" | Điền nghiệm (bất phương trình: điền số và chọn dấu, hoặc tô tập nghiệm trên trục số) | Ghi nhận | Chọn nghiệm trước, dựng phương trình sau |
| Nhớ lại | "$x = {m}$ có làm {phương trình} đúng không? Thay vào xem." | Điền giá trị hai vế, rồi chạm Đúng/Sai | Máy thay từng bước | Một $m$ đúng, một $m$ sai |
| Khám phá 1 | "Cân đang thăng bằng. Bớt gì ở hai đĩa để còn mỗi hộp $x$?" | Chạm/kéo bớt quả cân ở **cả hai** đĩa | Bớt một bên thì cân lệch, Cherry: "Hai bên phải như nhau." | Cân dựng từ hệ số dương |
| Khám phá 2 | "Hai bạn làm cạnh nhau, bạn nào giữ được cân thăng bằng?" | Chạm bạn đúng | Cân bạn sai nghiêng | Một bài đúng, một bài theo luật sai |
| Gọi tên | "Quy tắc: {chuyển vế đổi dấu / chia hai vế}." | Chạm hạng tử cần chuyển và chạm vế nó sang | Tô hạng tử | Phương trình mới |
| Xem mẫu | "Cherry giải {phương trình}. Bước tiếp theo làm gì?" | Trước mỗi dòng, chọn thẻ thao tác (chuyển vế / thu gọn / chia hai vế cho {k}) rồi điền số | Cherry làm và nói vì sao | Dòng giải sinh tự động từ dạng |
| Tự làm 1 | Em làm dòng cuối | Điền | Lời luật sai | Mới |
| Tự làm 2 | Em làm cả bài | Điền từng dòng hoặc xếp các dòng | như trên | Mới |
| Tự làm 3 | "Bạn Minh làm thế này. Chạm dòng sai." | Chạm dòng sai, điền đúng | Lời luật sai | Bài sai dựng từ luật sai |
| Kiểm tra | "Thay nghiệm vào xem đúng chưa." | Điền giá trị hai vế | | |
| Mẹo | "{Mẹo ô trống}" | Điền | | |
| Khép vòng | Làm lại 2 câu Thử sức | | | Đổi số |
| Lấy sao | 4 câu: giải (điền); chọn bước đúng tiếp theo; tìm dòng sai; với BPT: tô tập nghiệm trên trục số | | | |
| Lượt ôn | Mẹo → Xem mẫu → Tự làm 2, 3 → Kiểm tra | | | |

**Dữ liệu người soạn khai báo:**
- `dang`: chọn trong thư viện dạng: $ax + b = c$; $ax + b = cx + d$; $a(x + b) = c$; tỉ lệ thức; tích $(ax + b)(cx + d) = 0$; chứa ẩn ở mẫu; hệ hai ẩn; bất phương trình bậc nhất; bậc hai (đủ, khuyết).
- `nghiem`: khoảng nghiệm (nguyên, hoặc phân số tối giản), và có cho nghiệm âm không.
- `heso`: khoảng hệ số.
- `thaotac`: các thẻ thao tác được dùng ở Xem mẫu (chuyển vế, thu gọn, chia hai vế, nhân chéo, thế, cộng hai phương trình…).
- `dkxd`: có điều kiện xác định không (chứa ẩn ở mẫu, căn).
- `luatsai`: ví dụ "chuyển vế không đổi dấu" "Chuyển vế phải **đổi dấu**."; "chia hai vế cho số âm mà giữ chiều" "Chia cho số âm thì **đổi chiều**."; "nhận nghiệm làm mẫu bằng 0" "Đối chiếu **điều kiện** trước khi kết luận."

**Máy tự sinh:** phương trình có nghiệm đẹp; mọi dòng giải; cân thăng bằng (khi hệ số dương nhỏ); tập nghiệm trên trục số (hình `truc-so`); bài giải sai; phương án nhiễu; màn kiểm tra nghiệm.

**Chỗ thành câu đố:**
- **Cân thăng bằng**: kéo quả cân, hộp bí ẩn; mỗi màn thêm một điều (hai hộp $x$, quả bóng bay là số âm…). Thay Khám phá.
- **Mê cung biến đổi**: mỗi ngã rẽ là một phép biến đổi; rẽ sai thì vào ngõ cụt.
- **Két mật mã**: nghiệm là mật mã; với hệ, hai mật mã cùng mở một két.

**Bài mẫu: Toán 8 Bài 25, Trạm 4 "Đưa phương trình về dạng ax + b = 0"**

Dữ liệu: `nen` k7-b4 trạm 5 (tìm $x$ bằng chuyển vế); `dang` $ax + b = cx + d$ với $a > c > 0$; `nghiem` nguyên từ −6 đến 9; `heso` 1..9; `thaotac` chuyển vế, thu gọn, chia hai vế; `luatsai` "chuyển vế không đổi dấu", "chia sai: $2x = 12 ⇒ x = 10$" "Chia hai vế cho 2, không trừ."; `meo` "Chuyển hạng tử sang vế kia thì **đổi dấu**."

Các màn:
1. Thử sức: "$3x − 5 = x + 7$" ($x = 6$); "$5x + 2 = 2x − 7$" ($x = −3$).
2. Nhớ lại: "$x = 6$ có làm $3x − 5 = x + 7$ đúng không?" Em điền 13 và 13, chạm Đúng.
3. Khám phá 1: Cân: trái 3 hộp $x$ và 1 quả 2 kg; phải 1 hộp $x$ và 8 kg. Em bớt 1 hộp ở hai đĩa, rồi bớt 2 kg ở hai đĩa, còn 2 hộp = 6 kg; điền $x = 3$.
4. Khám phá 2: Bạn An bớt 2 kg chỉ ở đĩa trái (cân nghiêng), bạn Bình bớt ở cả hai. Em chạm Bình.
5. Gọi tên: "Bớt $x$ ở hai vế cũng là **chuyển $x$ sang vế trái và đổi dấu**." Em chạm $x$ ở vế phải $3x − 5 = x + 7$, kéo sang vế trái, thấy hiện $− x$.
6. Xem mẫu: $3x − 5 = x + 7$ → (em chọn "chuyển vế") $3x − x = 7 + 5$ → (em chọn "thu gọn") $2x = 12$ → (em chọn "chia hai vế cho 2") $x = 6$.
7. Tự làm 1: $4x + 1 = x + 10$; Cherry viết đến $3x = 9$; em điền $x = 3$.
8. Tự làm 2: $5x − 3 = 2x + 9$, em điền từng dòng.
9. Tự làm 3: "Bạn Minh giải $2x + 3 = x − 1$, dòng đầu viết $2x + x = −1 + 3$. Chạm chỗ sai." Em chạm $+ x$ hoặc $+ 3$; Cherry: "Chuyển vế phải đổi dấu." Em sửa thành $2x − x = −1 − 3$, rồi điền $x = −4$.
10. Kiểm tra: em thay $x = 4$ vào $5x − 3 = 2x + 9$, điền 17 và 17.
11. Mẹo: "Chuyển hạng tử sang vế kia thì ___." Em chọn "đổi dấu".
12. Khép vòng và 4 câu lấy sao.

---

### K5. Bài toán thực tế – lập mô hình

**Dùng cho:** bài chữ phải dịch sang phép tính hoặc phương trình: hai bài toán về phân số, tỉ số phần trăm, chia tỉ lệ, giải bài toán bằng cách lập phương trình, lập hệ, lập phương trình bậc hai; và **trạm cuối "Giải bài toán thực tiễn"** của khoảng 32 trạm ở các bài K2, K6, K8, K9. Ví dụ: Toán 8 Bài 26 *Giải bài toán bằng cách lập phương trình*; Toán 6 Bài 27 *Hai bài toán về phân số*; Toán 9 Bài 3 *Lập hệ phương trình*.

**Căn cứ sư phạm:**
- Học sinh mới học đại số giải bài chữ đơn giản **bằng lời và đoán thử** tốt hơn bằng phương trình; cái khó nằm ở **dịch sang kí hiệu** (Koedinger & Nathan, 2004). Vì vậy khuôn đi từ đoán–thử bằng số sang ẩn $x$.
- Dạy theo **sơ đồ dạng bài** (nhận ra bài thuộc dạng nào, điền sơ đồ, rồi mới tính) cải thiện giải bài tỉ lệ ở lớp 7 (Jitendra, Star và cộng sự, 2009).
- Bốn bước hiểu đề → lập kế hoạch → thực hiện → nhìn lại (Pólya, 1945).
- Đề chữ dài làm quá tải trí nhớ làm việc (Sweller, 1988): em **chạm từng câu** trong đề thay vì đọc hết một lần; Cherry đọc thành tiếng.

**Kịch bản:**

| Pha | Cherry nói | Em làm | Em sai thì sao | Máy tự sinh gì |
|---|---|---|---|---|
| Thử sức 1 | "Câu nào trong đề cho biết {đại lượng}? Chạm nó." | Chạm cụm chữ trong đề (hình `chon-chu`) | Ghi nhận | Đề từ mẫu đề + bộ số |
| Thử sức 2 | "Gọi {ẩn} là $x$. Xếp thẻ thành phương trình." | Xếp thẻ | Ghi nhận | Thẻ và thẻ nhiễu |
| Nhớ lại | "Nếu {đại lượng 1} là {20} thì {đại lượng 2} là bao nhiêu?" | Điền | Chip Cần nhớ | Số đoán |
| Khám phá 1 | "Mình đoán thử nhé. Đoán {20}: tổng ra bao nhiêu? Đúng chưa?" | Điền hai dòng của bảng đoán–thử (đoán, tính, so với đề) | Máy tính hộ một ô | Bảng đoán–thử |
| Khám phá 2 | "Đoán mãi mệt quá. Thay số đoán bằng $x$." | Điền vào bảng cột $x$: các ô là biểu thức (chọn thẻ $x + 6$, $x − 6$, $6x$) | Lời luật sai | Biểu thức đúng, nhiễu |
| Gọi tên | "Năm bước: chọn ẩn → biểu diễn → lập phương trình → giải → trả lời." | Nối mỗi bước với dòng tương ứng trên lời giải mẫu (xếp thứ tự 5 thẻ) | Tô dòng | Không |
| Xem mẫu | "Cherry làm bài {đề mới}. Bước tiếp theo?" | Mỗi bước: chạm câu đề tương ứng, rồi chọn/điền | Cherry làm, nói vì sao | Đề mới cùng dạng, ngữ cảnh khác |
| Tự làm 1 | Cherry chọn ẩn và biểu diễn; em lập phương trình | Xếp thẻ | Lời luật sai | Mới |
| Tự làm 2 | Em làm từ chọn ẩn đến trả lời | Chạm, điền, xếp | | Mới |
| Tự làm 3 | "Có hai nghiệm $x = {m}$ và $x = {n}$. Nghiệm nào hợp đề?" | Chọn và chạm điều kiện trong đề | "Số người phải là số tự nhiên." | Nghiệm loại (âm, lẻ) |
| Mẹo | "{Mẹo ô trống}" | Điền | | |
| Khép vòng | Làm lại 2 câu Thử sức | | | Đề mới |
| Lấy sao | 4 câu: chạm dữ kiện; xếp phương trình; điền đáp số; chọn câu trả lời có đơn vị đúng | | | |
| Lượt ôn | Mẹo → Xem mẫu → Tự làm 1, 2 | | | |

**Dữ liệu người soạn khai báo:**
- `de`: mẫu đề có chỗ trống, chia cụm để chạm, ví dụ "An và Bình có tất cả {tong} quyển vở. | An có nhiều hơn Bình {hieu} quyển. | Hỏi mỗi bạn có bao nhiêu quyển?"
- `ngucanh`: 2–4 bộ từ thay nhau (vở/bạn; cây/lớp; tiền/người) để đề không lặp.
- `an`: các đại lượng chưa biết, chọn trước số đẹp (ví dụ Bình = 17..40, An = Bình + hieu) và quan hệ giữa chúng.
- `pt`: phương trình đúng theo ẩn (máy chấm bằng thay số nên mọi cách viết tương đương đều đúng).
- `dk`: điều kiện của ẩn (nguyên dương, nhỏ hơn tổng…).
- `luatsai`: "đảo chiều hơn kém" ($x − 6$ thay $x + 6$) "Ai **nhiều hơn** thì cộng thêm."; "quên trả lời đủ hai đại lượng"; "nhận nghiệm âm".

**Máy tự sinh:** đề cụ thể (bộ số + ngữ cảnh), bảng đoán–thử, thẻ biểu thức và thẻ nhiễu, phương trình, lời giải từng bước (dùng lại K4 để giải), câu trả lời, nghiệm loại cho Tự làm 3.

**Chỗ thành câu đố:**
- **Thám tử manh mối**: đề là "hồ sơ vụ án", mỗi câu là manh mối; em chạm manh mối gắn vào sơ đồ.
- **Đoán nóng lạnh**: em đoán số, máy nói "lớn quá / nhỏ quá / đúng"; ít lần đoán nhất được 3 sao; sau đó là màn "đoán bằng $x$" để thắng ngay lần đầu.
- **Sơ đồ đoạn thẳng**: kéo dài thanh của An, Bình cho khớp đề rồi đọc số.

**Bài mẫu: Toán 8 Bài 26, Trạm 3 "Lập phương trình"**

Dữ liệu: `de` như trên; `ngucanh` (vở; An, Bình), (cây; lớp 8A, 8B), (nghìn đồng; anh, em); `an` Bình từ 12 đến 30, hiệu từ 4 đến 10, tổng = 2·Bình + hiệu; `pt` $x + (x + hieu) = tong$ với $x$ là số của Bình; `dk` $x$ nguyên dương; `luatsai` như trên; `meo` "Ai **nhiều hơn** thì biểu thức của bạn ấy có dấu cộng."

Các màn:
1. Thử sức 1: Đề "An và Bình có 40 quyển. An nhiều hơn Bình 6 quyển." "Chạm câu cho biết An nhiều hơn." Em chạm cụm thứ hai.
2. Thử sức 2: "Gọi số vở của Bình là $x$. Xếp phương trình." Thẻ $x$, $+$, $(x + 6)$, $=$, $40$, nhiễu $(x − 6)$.
3. Nhớ lại: "Nếu Bình có 15 quyển thì An có bao nhiêu?" Em điền 21.
4. Khám phá 1: Bảng đoán: Bình 15 → An 21 → tổng 36 (ít hơn 40); Bình 20 → An 26 → tổng 46 (nhiều hơn). Em điền các ô.
5. Khám phá 2: Cột $x$: An = ? Em chọn $x + 6$. Tổng = ? Em chọn $x + (x + 6)$. "Tổng phải bằng?" Em điền 40.
6. Gọi tên: Em xếp 5 thẻ bước theo thứ tự.
7. Xem mẫu với đề "8A và 8B trồng 50 cây, 8A trồng nhiều hơn 8B 8 cây": em chạm câu đề cho từng bước; Cherry giải $2x + 8 = 50$, $x = 21$; em điền "8A trồng [29] cây".
8. Tự làm 1: Đề mới; Cherry viết "Gọi số tiền của em là $x$ (nghìn đồng), anh có $x + 7$"; em xếp phương trình.
9. Tự làm 2: Đề mới, em làm hết.
10. Tự làm 3: "Ra $x = −3$ và $x = 13$ (bài khác). Chọn nghiệm hợp đề." Em chọn 13 và chạm "số quyển vở".
11. Mẹo: "Ai ___ thì biểu thức có dấu cộng." Em chọn "nhiều hơn".
12. Khép vòng và lấy sao.

---

### K6. Tính chất hình – thấy, nói, dùng

**Dùng cho:** bài có một tính chất, định lí hoặc dấu hiệu về hình mà em **thấy được trên hình** rồi **dùng để tính**: góc đặc biệt, đường song song, tổng ba góc, tam giác cân, quan hệ cạnh–góc, bất đẳng thức tam giác, đường đồng quy, tứ giác đặc biệt, Thalès, đường trung bình, Pythagore, đường tròn, góc nội tiếp, tứ giác nội tiếp. Ví dụ: Toán 7 Bài 12 *Tổng các góc trong một tam giác*; Toán 8 Bài 15 *Định lí Thalès*; Toán 9 Bài 27 *Góc nội tiếp*.

**Căn cứ sư phạm:**
- Tư duy hình học đi qua các mức: **nhận ra hình** → **mô tả tính chất** → **suy luận**; em phải vững mức trước mới lên được mức sau (van Hiele, 1986). Khuôn này lo mức hai và nối sang mức ba (K7).
- Kéo, xoay hình trong phần mềm hình động giúp học sinh tìm ra điều **không đổi** khi hình thay đổi (Arzarello, Olivero, Paola & Robutti, 2002, chưa kiểm chi tiết số trang).
- Đặt hai hình cạnh nhau trước khi nói tên (Schwartz & Bransford, 1998); câu đố mà Toán là luật chơi (Habgood & Ainsworth, 2011), đã làm thử ở Két góc.

**Kịch bản:**

| Pha | Cherry nói | Em làm | Em sai thì sao | Máy tự sinh gì |
|---|---|---|---|---|
| Thử sức 1, 2 | "Tính {góc/đoạn} trên hình." | Điền số đo | Ghi nhận | Hình vẽ theo bộ số thỏa tính chất |
| Nhớ lại | "{Kiến thức nền}: ví dụ hai góc kề bù cộng lại bằng mấy độ?" | Điền | Chip Cần nhớ | |
| Khám phá 1 | "Cậu kéo đỉnh {A} đi chỗ khác. Ghi số đo ba góc vào bảng." | Kéo/xoay hình 3 lần, mỗi lần điền tổng | Máy hiện số đo sẵn ở lần đầu | Số đo thật từ hình |
| Khám phá 2 | "Ba lần kéo, cái gì không đổi?" | Chạm cột không đổi trong bảng, điền giá trị | Tô cột | |
| Gọi tên | "Tính chất: {GT} thì {KL}." | Chạm phần GT, phần KL trong câu (hình `chon-chu`), rồi chạm các yếu tố tương ứng trên hình | Tô | |
| Đọc hiểu | "Hình nào dùng được tính chất này?" | Chạm hình đủ điều kiện trong 3 hình (một hình **thiếu điều kiện**, ví dụ hai đường không song song) | "Thiếu {điều kiện}." | Hình bẫy từ luật |
| Xem mẫu | "Cherry tính {x}. Bước tiếp theo là gì, vì sao?" | Trước mỗi dòng, điền số và chọn lý do | Cherry làm, nói lý do | Dòng tính + lý do nhiễu |
| Tự làm 1 | Em làm dòng cuối | Điền | Lời luật sai | Hình và số mới |
| Tự làm 2 | Em làm cả bài | Điền từng dòng, chọn lý do | | Mới |
| Tự làm 3 | "Bài chữ không có hình. Cherry vẽ hình giúp nếu cậu cần." | Điền | Gợi ý đầu là vẽ hình (không mất sao) | Đề chữ từ cùng dữ liệu |
| Mẹo | "{Mẹo ô trống}" | Điền | | |
| Khép vòng | Làm lại 2 câu Thử sức | | | Đổi số |
| Lấy sao | 4 câu: tính trên hình; chọn hình dùng được tính chất; điền lý do; bài chữ | | | |
| Lượt ôn | Mẹo → Đọc hiểu → Xem mẫu → Tự làm 2, 3 | | | |

**Dữ liệu người soạn khai báo:**
- `tinhchat`: phát biểu GT ⇒ KL (lời) và **dạng tính được** cho máy (ví dụ `A + B + C = 180`; `AM/AB = AN/AC`).
- `hinh`: hình mẫu có tham số (các điểm, đoạn, góc; theo cú pháp hình `hinh-hoc` đã có), chỉ ra số nào là cho, số nào cần tìm.
- `keo`: kiểu thao tác ở Khám phá: kéo đỉnh, xoay tia, trượt điểm trên đường (chọn trong thư viện; xem Câu chốt 5).
- `dieukien`: điều kiện của tính chất, để máy vẽ **hình bẫy thiếu điều kiện**.
- `lydo`: lý do đúng và lý do nhiễu thường gặp (đối đỉnh, kề bù, so le trong…).
- `luatsai`: ví dụ "lấy 180 trừ một góc" (quên góc thứ hai) "Phải trừ **cả hai** góc đã biết."; "nhầm cặp tỉ số Thalès".

**Máy tự sinh:** số đo thỏa tính chất (chọn cái cho, tính cái cần tìm), hình vẽ theo số, bảng Khám phá, hình bẫy, dòng tính kèm lý do, đề chữ từ cùng dữ liệu.

**Chỗ thành câu đố:**
- **Két** (như Két góc đã làm): khóa có nhiều ổ, mỗi ổ là một số đo, mở bằng tính chất; màn sau che bớt số.
- **Kéo hình cho đạt số**: kéo đỉnh đến khi góc bằng đúng $70°$; luật ẩn là tính chất.
- **Tô màu góc bằng nhau**: tô cùng màu mọi góc bằng nhau trong hình có hai đường song song bị cắt.
- **Tia sáng**: đặt gương để tia sáng tới đích (góc tới bằng góc phản xạ, song song).

**Bài mẫu: Toán 7 Bài 12, Trạm 1 "Tính góc thứ ba khi biết hai góc"**

Dữ liệu: `nen` k6-b37 (số đo góc), k7-b8 (kề bù); `tinhchat` "Tổng ba góc của một tam giác bằng $180°$", dạng tính `A + B + C = 180`; `hinh` tam giác ABC, cho hai góc từ $25°$ đến $110°$ (tổng dưới $160°$), tìm góc còn lại; `keo` kéo đỉnh; `dieukien` (không có bẫy thiếu điều kiện; thay bằng bẫy "tứ giác" để em không dùng 180 cho tứ giác); `luatsai` "180 trừ một góc" "Phải trừ **cả hai** góc."; "cộng ba góc ra 360" "Tổng ba góc tam giác là **180°**."; `meo` "Ba góc của tam giác cộng lại bằng **180°**."

Các màn:
1. Thử sức: tam giác có $∠A = 50°$, $∠B = 70°$, tìm $∠C$ (60); tam giác vuông có một góc $35°$, tìm góc nhọn còn lại (55).
2. Nhớ lại: "Góc bẹt bằng mấy độ?" Em điền 180.
3. Khám phá 1: Em kéo đỉnh A ba lần; mỗi lần máy hiện ba số đo (ví dụ 50, 70, 60; 95, 40, 45; 30, 30, 120), em điền tổng.
4. Khám phá 2: "Cái gì không đổi?" Em chạm cột Tổng, điền 180.
5. Gọi tên: Em chạm "ba góc của một tam giác" (GT) và "bằng 180°" (KL), rồi chạm ba góc trên hình.
6. Đọc hiểu: ba hình: tam giác, tứ giác, tam giác tù. "Hình nào dùng được?" Em chạm hai tam giác.
7. Xem mẫu: $∠A = 65°$, $∠B = 45°$. Em đoán dòng "$∠C = 180° − (65° + 45°)$" (chọn trong hai dòng, dòng kia là $180° − 65°$), rồi điền $70°$.
8. Tự làm 1: $∠A = 80°$, $∠C = 35°$; Cherry viết dòng đầu, em điền $∠B = [65]°$.
9. Tự làm 2: $∠B = 105°$, $∠C = 40°$; em điền cả hai dòng.
10. Tự làm 3: Bài chữ: "Tam giác MNP có $∠M = 90°$, $∠N = 28°$. Tính $∠P$." (Gợi ý đầu: Cherry vẽ hình.)
11. Mẹo: "Ba góc của tam giác cộng lại bằng ___." Em điền 180.
12. Khép vòng và lấy sao.

---

### K7. Chứng minh hình

**Dùng cho:** trạm mà em phải viết **chuỗi suy luận có lý do**: định lí và chứng minh, các trường hợp bằng nhau, đồng dạng, chứng minh tam giác cân, hình thang cân, hình bình hành, tứ giác nội tiếp. Ví dụ: Toán 7 Bài 13 *Trường hợp c.c.c*; Toán 7 Bài 14 *c.g.c, g.c.g*; Toán 8 Bài 34 *Ba trường hợp đồng dạng*.

Khuôn này **đã có cú pháp** (kiểu gọn, mục "Bài chứng minh" trong `docs/ly-thuyet-bac-thang/cu-phap.md`, làm thử ở `k7-b14.js`): người soạn viết **một** bài chứng minh, máy sinh năm loại câu `mau`, `lydo`, `thieu`, `sai`, `xep`. Khuôn dưới đây chỉ thêm Thử sức, Khám phá, Gọi tên và đổi tên điểm.

**Căn cứ sư phạm:**
- Lời giải mẫu rút dần từng bước (Renkl & Atkinson, 2003); tự giải thích từng dòng ("vì sao dòng này đúng?") giúp hiểu sâu (Chi, de Leeuw, Chiu & LaVancher, 1994).
- Luyện tự giải thích giúp sinh viên **hiểu chứng minh** tốt hơn rõ rệt (Hodds, Alcock & Inglis, 2014).
- Tìm dòng sai trong bài chứng minh sai (Booth và cộng sự, 2013).
- Mức suy luận của van Hiele (1986): chỉ lên được khi em đã nắm tính chất (K6) ở trạm trước.

**Kịch bản:**

| Pha | Cherry nói | Em làm | Em sai thì sao | Máy tự sinh gì |
|---|---|---|---|---|
| Thử sức 1 | "Xếp các dòng thành bài chứng minh." | Xếp 4 dòng (có 1 dòng thừa) | Ghi nhận | Đổi tên điểm |
| Thử sức 2 | "Viết $△{ABC} = △{…}$ đúng thứ tự đỉnh." | Xếp thẻ đỉnh | Ghi nhận | |
| Nhớ lại | "Chạm các cặp cạnh có cùng số gạch." | Chạm cặp trên hình | Chip Cần nhớ | |
| Khám phá | "Hai tam giác que có ba cạnh dài bằng nhau. Kéo, xoay, lật tam giác này chồng lên tam giác kia." | Kéo/xoay cho khít | Máy gợi ý xoay | Hình theo số |
| Gọi tên | "Đó là trường hợp **c.c.c**." | Chạm ba cặp cạnh trên hình, mỗi lần một cặp | Tô cặp | |
| Xem mẫu (`mau`, `lydo`) | "Cherry chứng minh. Vì sao dòng {k} đúng?" | Chọn lý do mỗi dòng | Cherry nói lý do | Lý do nhiễu |
| Tự làm 1 (`thieu`) | "Dòng {k} bị che. Dòng nào đúng?" | Chọn khẳng định | | Khẳng định nhiễu |
| Tự làm 2 (`sai`) | "Một lý do bị đánh tráo. Chạm dòng sai." | Chạm | | Lý do nhiễu |
| Tự làm 3 (`xep`) | "Xếp cả bài." | Xếp | | Dòng thừa |
| Mẹo | "{Mẹo ô trống}" | Điền | | |
| Khép vòng | Làm lại 2 câu Thử sức | | | Đổi tên điểm, đổi hình |
| Lấy sao | 4 câu: xếp; thiếu; sai; suy ra cạnh/góc tương ứng | | | |
| Lượt ôn | Mẹo → `lydo` → `sai` → `xep` | | | |

**Dữ liệu người soạn khai báo** (đã có cú pháp): `hinh`, `de`, `cm` (các dòng [khẳng định, lý do, lý do nhiễu]), `nhieu` (khẳng định nhiễu). Thêm hai trường mới:
- `doiten`: cho máy đổi tên điểm ($ABC$ ↔ $MNP$, $DEF$) mỗi lần chơi, để em không thuộc vị trí thẻ.
- `hinhkhac`: 1–2 hình cùng cấu hình (lật, xoay) để đổi khi Khép vòng.

**Máy tự sinh:** năm loại câu, đổi tên điểm, hình lật/xoay, lý do nhiễu từ thư viện lý do chung (đối đỉnh, cạnh chung, trung điểm, c.g.c…).

**Chỗ thành câu đố:**
- **Xích suy luận**: kéo mắt xích (khẳng định + lý do) nối từ GT tới KL; mắt xích thừa làm đứt xích.
- **Thám tử tìm dòng giả**: bài chứng minh có một dòng "giả mạo".
- **Chồng hình**: kéo, xoay, lật cho hai tam giác khít; ít thao tác nhất được 3 sao.

**Bài mẫu: Toán 7 Bài 13, Trạm 5 "Trình bày chứng minh c.c.c"**

Dữ liệu: `hinh` tứ giác $ABCD$ với $AB = AD$, $CB = CD$, đường chéo $AC$; `de` "Cho $AB = AD$, $CB = CD$. Chứng minh $△ABC = △ADC$."; `cm` [$AB = AD$, giả thiết], [$CB = CD$, giả thiết], [$AC$ chung, cạnh chung], [$△ABC = △ADC$, c.c.c]; `nhieu` [$∠B = ∠D$], [$AB = CB$]; `doiten` có; `meo` "c.c.c cần **ba** cặp cạnh bằng nhau."

Các màn: Thử sức (xếp 4 dòng có dòng thừa "$∠B = ∠D$"; xếp $△ABC = △AD□$) → Nhớ lại (chạm cặp cạnh cùng gạch) → Khám phá (chồng $△ADC$ lên $△ABC$ bằng cách lật qua $AC$) → Gọi tên (chạm ba cặp cạnh, cặp thứ ba là cạnh chung $AC$) → `mau` + `lydo:3` ("Vì sao $AC = AC$?" chọn "cạnh chung") → `thieu:2` → `sai:4` (lý do bị tráo thành "c.g.c") → `xep` → Mẹo "c.c.c cần ___ cặp cạnh bằng nhau" → Khép vòng (hình đổi tên thành $MNPQ$) → Lấy sao.

---

### K8. Đo lường – công thức đo

**Dùng cho:** bài tính độ dài, số đo góc, chu vi, diện tích, thể tích bằng công thức; tỉ số lượng giác và hệ thức trong tam giác vuông; độ dài cung, diện tích hình quạt; hình khối (hộp, lăng trụ, chóp, trụ, nón, cầu). Ví dụ: Toán 6 Bài 20 *Chu vi và diện tích*; Toán 9 Bài 12 *Hệ thức giữa cạnh và góc*; Toán 9 Bài 31 *Hình trụ và hình nón*.

**Căn cứ sư phạm:**
- Hiểu diện tích dựa trên việc thấy hình **được lát bằng các ô đơn vị xếp thành hàng, cột** (Battista, Clements, Arnoff, Battista & Van Auken Borrow, 1998); vì vậy khuôn mở bằng đếm ô, cắt ghép trước khi đưa công thức.
- Cụ thể trước, kí hiệu sau (Fyfe và cộng sự, 2014); lời giải mẫu (Sweller & Cooper, 1985).
- Em khá đã thạo công thức thì bỏ qua phần dạy (Kalyuga, Ayres, Chandler & Sweller, 2003).

**Kịch bản:**

| Pha | Cherry nói | Em làm | Em sai thì sao | Máy tự sinh gì |
|---|---|---|---|---|
| Thử sức 1, 2 | "Tính {đại lượng} của hình." | Điền số (và chọn đơn vị ở câu 2) | Ghi nhận | Kích thước, hình vẽ theo tỉ lệ |
| Nhớ lại | "{Công thức nền}" ví dụ "Hình chữ nhật 5 × 3 có bao nhiêu ô?" | Điền | Chip Cần nhớ | |
| Khám phá 1 | "Cắt miếng tam giác này, dán sang bên kia." (hoặc gấp hình khai triển, đổ nước vào hộp) | Kéo mảnh | Mảnh bật về, Cherry chỉ chỗ | Hình trên lưới ô |
| Khám phá 2 | "Hình mới là hình gì? Đếm cạnh dài và cạnh cao." | Điền hai số, rồi diện tích | Máy đếm ô | |
| Gọi tên | "Công thức: {công thức}." | Chạm trên hình đúng các đoạn ứng với từng chữ (đáy, chiều cao) | Bẫy: chạm cạnh bên thay chiều cao → "Chiều cao **vuông góc** với đáy." | Hình có cạnh bên ghi số (bẫy) |
| Xem mẫu | "Cherry tính. Bước tiếp?" | Chọn công thức → thay số → tính → chọn đơn vị | Cherry làm, nói vì sao | Dòng giải |
| Tự làm 1, 2 | Rút dần: dòng cuối → cả bài | Điền | Lời luật sai | Mới |
| Tự làm 3 | "Ngược lại: biết {diện tích}, tìm {chiều cao}." hoặc bài thực tế (lát nền, sơn tường) | Điền | | Đảo vai đáp án |
| Mẹo | "{Mẹo ô trống}" | Điền | | |
| Khép vòng | Làm lại 2 câu Thử sức | | | Đổi số |
| Lấy sao | 4 câu: tính; tính ngược; chọn đơn vị; bài thực tế | | | |
| Lượt ôn | Mẹo → Gọi tên (chạm đoạn) → Xem mẫu → Tự làm 2, 3 | | | |

**Dữ liệu người soạn khai báo:**
- `congthuc`: công thức máy tính được, ví dụ `S = a*h`; `V = pi*r^2*h`.
- `hinh`: hình có tham số, ghi chữ nào gắn đoạn nào; có thêm đoạn bẫy (cạnh bên) hay không.
- `so`: khoảng kích thước, kiểu số (nguyên, một chữ số thập phân, để $π$ hay lấy $3{,}14$), làm tròn đến đâu.
- `donvi`: đơn vị độ dài, và đơn vị kết quả (cm, cm², cm³).
- `mohinh`: cách Khám phá: đếm ô, cắt ghép, gấp khai triển, đổ đầy.
- `luatsai`: "dùng cạnh bên thay chiều cao", "quên chia 2", "nhầm đơn vị cm và cm²", "nhầm bán kính với đường kính".

**Máy tự sinh:** kích thước, hình đúng tỉ lệ, kết quả và đơn vị, câu tính ngược, phương án sai theo luật, bài thực tế từ mẫu đề (lát nền, sơn tường, bể nước).

**Chỗ thành câu đố:**
- **Lát gạch**: chọn loại gạch, số viên để lát kín nền đúng diện tích; ít viên thừa nhất được 3 sao.
- **Đổ nước**: rót từ hộp này sang hộp kia, đoán mực nước (thể tích).
- **Rào vườn**: cùng một chiều dài lưới rào, chọn hình chữ nhật có diện tích lớn nhất.

**Bài mẫu: Toán 6 Bài 20, Trạm 3 "Tính diện tích hình bình hành, hình thoi, hình thang"** (phần hình bình hành)

Dữ liệu: `nen` diện tích hình chữ nhật (lớp 5, trạm 2 của bài này); `congthuc` `S = a*h`; `hinh` hình bình hành trên lưới, đáy $a$ từ 4 đến 9 ô, chiều cao $h$ từ 2 đến 6 ô, cạnh bên ghi số (bẫy); `donvi` cm, cm²; `mohinh` cắt ghép; `luatsai` "nhân đáy với cạnh bên" "Dùng **chiều cao**, không dùng cạnh bên."; "chia 2 như tam giác" "Hình bình hành **không** chia 2."; `meo` "Diện tích hình bình hành = **đáy × chiều cao**."

Các màn: Thử sức (đáy 7, cao 4, cạnh bên 5 → 28; đổi đơn vị) → Nhớ lại (hình chữ nhật 5 × 3) → Khám phá 1 (kéo miếng tam giác bên trái sang phải, được hình chữ nhật) → Khám phá 2 (điền dài 6, rộng 3, diện tích 18) → Gọi tên (chạm đáy, chạm chiều cao; chạm cạnh bên thì Cherry nhắc) → Xem mẫu (đáy 8, cao 5, cạnh bên 6: em chọn $8 × 5$ chứ không $8 × 6$) → Tự làm 1, 2 → Tự làm 3 ("Diện tích 36 cm², đáy 9 cm. Chiều cao?") → Mẹo "Diện tích hình bình hành = đáy × ___" → Khép vòng → Lấy sao.

---

### K9. Hàm số – hai đại lượng liên hệ

**Dùng cho:** bài về hai đại lượng cùng thay đổi theo một quy luật: đại lượng tỉ lệ thuận, tỉ lệ nghịch (lớp 7); khái niệm hàm số và đồ thị, hàm số bậc nhất, hệ số góc (lớp 8); hàm số $y = ax^2$ (lớp 9). Ví dụ: Toán 7 Bài 22 *Đại lượng tỉ lệ thuận*; Toán 8 Bài 28 *Hàm số bậc nhất và đồ thị*; Toán 9 Bài 18 *Hàm số $y = ax^2$*.

**Căn cứ sư phạm:**
- Cái khó chính của hàm số là **chuyển qua lại** giữa bảng giá trị, công thức và đồ thị (Leinhardt, Zaslavsky & Stein, 1990).
- Nhiều cách biểu diễn chỉ giúp khi em được **nối chúng với nhau** (Ainsworth, 2006). Vì vậy mỗi màn của khuôn nối hai cách biểu diễn.
- Cụ thể trước (tình huống taxi, bể nước) rồi kí hiệu (Fyfe và cộng sự, 2014).

**Kịch bản:**

| Pha | Cherry nói | Em làm | Em sai thì sao | Máy tự sinh gì |
|---|---|---|---|---|
| Thử sức 1 | "Điền bảng giá trị của {hàm số}." | Điền 2–3 ô $y$ | Ghi nhận | Hệ số, các $x$ |
| Thử sức 2 | "Chạm điểm thuộc đồ thị." | Chạm điểm trên lưới tọa độ (hình `toa-do`) | Ghi nhận | |
| Nhớ lại | "Chạm điểm $({m}; {n})$." | Chạm trên lưới | "Đi ngang trước, lên xuống sau." | |
| Khám phá 1 | "Taxi: mở cửa {b} nghìn, mỗi km {a} nghìn. Kéo thanh km, điền tiền." | Kéo thanh trượt $x$, điền $y$ cho 3 giá trị | Máy tính hộ một ô | Tình huống, hệ số |
| Khám phá 2 | "Chấm ba điểm lên lưới. Thấy gì?" | Chạm ba điểm; chọn "thẳng hàng" | | |
| Gọi tên | "Đây là hàm số bậc nhất $y = ax + b$." | Chạm $a$ và $b$ trong công thức của taxi; chạm trên đồ thị chỗ ứng với $b$ (cắt trục tung) | Tô | |
| Xem mẫu | "Cherry vẽ $y = {a}x + {b}$. Bước tiếp?" | Chọn hai giá trị $x$ dễ → điền $y$ → chạm hai điểm → nối | Cherry làm, nói vì sao | |
| Tự làm 1, 2 | Rút dần | Điền bảng, chạm điểm | Lời luật sai | Hệ số mới |
| Tự làm 3 | "Nối mỗi công thức với đồ thị của nó." | Nối 3 cặp | | Đồ thị nhiễu theo luật sai (đảo dấu $b$, đảo $a$) |
| Mẹo | "{Mẹo ô trống}" | Điền | | |
| Khép vòng | Làm lại 2 câu Thử sức | | | |
| Lấy sao | 4 câu: điền bảng; chạm điểm thuộc đồ thị; nối công thức–đồ thị; bài thực tế | | | |
| Lượt ôn | Mẹo → Xem mẫu → Tự làm 2, 3 | | | |

**Dữ liệu người soạn khai báo:**
- `ham`: dạng trong thư viện: $y = kx$; $y = k/x$; $y = ax + b$; $y = ax^2$.
- `heso`: khoảng hệ số (nguyên, phân số đơn giản), có cho âm không.
- `khung`: khung lưới tọa độ.
- `tinhhuong`: 1–3 mẫu tình huống có chỗ trống (taxi, bể nước, giá vé).
- `luatsai`: "đảo $x$ và $y$ khi chấm điểm", "nhầm dấu $b$", "tỉ lệ nghịch mà nhân chéo như tỉ lệ thuận".

**Máy tự sinh:** hệ số, bảng giá trị, điểm, đồ thị (đúng và nhiễu), câu nối, tình huống có số.

**Chỗ thành câu đố:**
- **Bắn tên**: chọn $a$, $b$ để đường thẳng đi qua hai bia; màn sau thêm vật cản.
- **Hộp đen**: máy nhận số vào, trả số ra; em thử vài số rồi đoán luật (đoán công thức).
- **Đường song song**: vẽ đường đi qua điểm cho trước và không bao giờ cắt đường kia (hệ số góc).

**Bài mẫu: Toán 8 Bài 28, Trạm 3 "Vẽ đồ thị hàm số bậc nhất"**

Dữ liệu: `nen` k8-b27 trạm 3 (đọc, xác định tọa độ điểm); `ham` $y = ax + b$; `heso` $a$ ∈ {−2, −1, 1, 2, 3}, $b$ từ −3 đến 3, $b ≠ 0$; `khung` $x$, $y$ từ −5 đến 5; `tinhhuong` taxi; `luatsai` "chấm $(y; x)$" "Hoành độ $x$ đi **ngang** trước."; "đổi dấu $b$"; `meo` "Vẽ đường thẳng chỉ cần **hai** điểm."

Các màn: Thử sức (điền bảng $y = 2x − 1$ tại $x = 0, 1, 2$; chạm điểm thuộc đồ thị $y = x + 2$) → Nhớ lại (chạm $(2; −1)$) → Khám phá 1 (taxi 10 nghìn mở cửa, 5 nghìn/km: kéo 1, 2, 3 km, điền 15, 20, 25) → Khám phá 2 (chấm ba điểm, thấy thẳng hàng) → Gọi tên (chạm $a = 5$, $b = 10$) → Xem mẫu $y = 2x + 1$ (chọn $x = 0$ và $x = 1$, điền 1 và 3, chạm hai điểm, máy nối) → Tự làm 1, 2 → Tự làm 3 (nối 3 công thức với 3 đồ thị) → Mẹo "Vẽ đường thẳng cần ___ điểm" → Khép vòng → Lấy sao.

---

### K10. Dữ liệu – bảng, biểu đồ

**Dùng cho:** thu thập và phân loại dữ liệu; bảng thống kê; biểu đồ tranh, cột, cột kép, quạt tròn, đoạn thẳng; bảng tần số, tần số tương đối, ghép nhóm. Ví dụ: Toán 6 Bài 40 *Biểu đồ cột*; Toán 7 Bài 18 *Biểu đồ hình quạt tròn*; Toán 9 Bài 23 *Tần số tương đối*.

**Căn cứ sư phạm:**
- Đọc biểu đồ có ba mức: **đọc số liệu** (đọc đúng một giá trị), **đọc giữa các số liệu** (so sánh, tính), **đọc vượt ra ngoài** (dự đoán, nhận xét) (Curcio, 1987; Friel, Curcio & Bright, 2001). Câu trong khuôn đi lần lượt ba mức.
- Nối các cách biểu diễn (danh sách – bảng – biểu đồ) với nhau (Ainsworth, 2006).

**Kịch bản:**

| Pha | Cherry nói | Em làm | Em sai thì sao | Máy tự sinh gì |
|---|---|---|---|---|
| Thử sức 1 | "{Nhãn} có bao nhiêu {đơn vị}?" | Điền số đọc từ biểu đồ | Ghi nhận | Dữ liệu, biểu đồ |
| Thử sức 2 | "Vẽ nốt cột {nhãn}." | Chạm chiều cao cột (hình `bieu-do`, chế độ vẽ) | Ghi nhận | |
| Nhớ lại | "Đếm số phiếu ghi {Toán}." | Điền | Chip Cần nhớ | Danh sách phiếu |
| Khám phá 1 | "Lớp mình bỏ phiếu môn thích. Cậu kiểm đếm vào bảng." | Chạm từng phiếu, máy gạch kiểm; điền tổng mỗi dòng | Máy đếm lại một dòng | Danh sách lộn xộn |
| Khám phá 2 | "Cherry dựng cột từ bảng của cậu. Cột nào cao nhất?" | Chạm cột | | Biểu đồ từ bảng em lập |
| Gọi tên | "Đây là **biểu đồ cột**: trục ngang là {…}, trục đứng là {…}." | Chạm trục ngang, trục đứng, một vạch chia | Tô | |
| Xem mẫu | "Cherry đọc cột {nhãn}: dóng ngang sang trục đứng." | Mức 1: điền giá trị; mức 2: điền hiệu hai cột; mức 3: chọn nhận xét | Cherry dóng đường kẻ | |
| Tự làm 1, 2 | Ba mức câu với dữ liệu mới; vẽ cột còn thiếu | Điền, chạm, chọn | Lời luật sai | |
| Tự làm 3 | "Biểu đồ này có chỗ sai. Chạm cột sai." | Chạm | | Biểu đồ lệch một cột |
| Mẹo | "{Mẹo ô trống}" | Điền | | |
| Khép vòng | Làm lại 2 câu Thử sức | | | Dữ liệu mới |
| Lấy sao | 4 câu: đọc một giá trị; so sánh/tính; nhận xét; vẽ hoặc chuyển bảng ↔ biểu đồ | | | |
| Lượt ôn | Mẹo → Xem mẫu → Tự làm 1, 3 | | | |

**Dữ liệu người soạn khai báo:**
- `loai`: tranh, cột, cột kép, quạt, đoạn thẳng, tần số, tần số tương đối, ghép nhóm.
- `ngucanh`: 2–4 mẫu (tên biểu đồ, nhãn, đơn vị, khoảng số), ví dụ "Số bạn thích môn | Toán, Văn, Anh, KHTN | bạn | 4..15".
- `vach`: bước vạch chia (1, 2, 5, 10) và có nửa biểu tượng không (biểu đồ tranh).
- `muc`: câu ở mức nào (1, 2, 3) cho trạm này.
- `luatsai`: "đọc nhầm vạch khi bước là 2", "quên nhân với giá trị mỗi biểu tượng", "cộng phần trăm không bằng 100".

**Máy tự sinh:** dữ liệu theo ngữ cảnh, biểu đồ, danh sách phiếu lộn xộn, bảng, câu ba mức theo mẫu, đáp án, biểu đồ sai một cột, phương án nhận xét đúng và sai (máy kiểm từ số liệu: "tăng đều", "cao nhất là …").

**Chỗ thành câu đố:**
- **Biểu đồ bị lỗi**: tìm cột, phần quạt, điểm sai so với bảng.
- **Thám tử dữ liệu**: tìm dữ liệu vô lí (chiều cao 3 m, tuổi âm).
- **Đoán nhãn**: biểu đồ mất nhãn, em ghép nhãn theo manh mối ("Anh gấp đôi Văn").

**Bài mẫu: Toán 6 Bài 40, Trạm 1 "Đọc biểu đồ cột"**

Dữ liệu: `loai` cột; `ngucanh` "Số bạn thích môn | Toán, Văn, Anh, KHTN | bạn | 4..15", "Số cây lớp trồng | 6A, 6B, 6C, 6D | cây | 10..40"; `vach` 1 hoặc 2 (ngẫu nhiên), 5 với cây; `muc` 1 và 2; `luatsai` "đọc nhầm vạch" "Mỗi vạch là **2** bạn."; `meo` "Đọc cột: dóng **ngang** từ đỉnh cột sang trục đứng."

Các màn: Thử sức ("Môn Anh có bao nhiêu bạn thích?" điền 10; vẽ cột KHTN cao 6) → Nhớ lại (đếm phiếu ghi Toán) → Khám phá 1 (kiểm đếm 20 phiếu vào bảng) → Khám phá 2 (máy dựng cột, em chạm cột cao nhất) → Gọi tên (chạm trục ngang, trục đứng, một vạch chia) → Xem mẫu (dóng cột Văn: em điền 8; hiệu Toán − Văn: điền 4; nhận xét: chọn "Toán được thích nhất") → Tự làm 1, 2 (dữ liệu cây với vạch 5) → Tự làm 3 (biểu đồ có cột 6B không khớp bảng, em chạm) → Mẹo → Khép vòng → Lấy sao.

---

### K11. Xác suất – đếm khả năng

**Dùng cho:** kết quả có thể và sự kiện; xác suất thực nghiệm; biến cố chắc chắn, không thể, ngẫu nhiên; xác suất bằng tỉ số; phép thử và không gian mẫu. Ví dụ: Toán 6 Bài 43 *Xác suất thực nghiệm*; Toán 8 Bài 31 *Cách tính xác suất bằng tỉ số*; Toán 9 Bài 25 *Không gian mẫu*.

**Căn cứ sư phạm:**
- Nhiều học sinh hiểu xác suất là **dự đoán đúng một lần** ("chắc ra mặt 6") thay vì tỉ lệ khi làm nhiều lần (Konold, 1989). Khuôn cho em **làm thí nghiệm nhiều lần** trên máy rồi đếm.
- Học sinh hay nghĩ mọi kết quả đều có khả năng như nhau, kể cả khi không phải (thiên kiến đồng khả năng, Lecoutre, 1992); và phán đoán theo "trông có vẻ ngẫu nhiên" (Kahneman & Tversky, 1972). Khuôn đặt **hai túi khác thành phần cạnh nhau** để em thấy.
- Đặt các trường hợp cạnh nhau (Schwartz & Bransford, 1998).

**Kịch bản:**

| Pha | Cherry nói | Em làm | Em sai thì sao | Máy tự sinh gì |
|---|---|---|---|---|
| Thử sức 1 | "Có bao nhiêu kết quả có thể khi {thí nghiệm}?" | Điền | Ghi nhận | Thí nghiệm, số lượng |
| Thử sức 2 | "Xác suất {sự kiện} là bao nhiêu?" | Điền phân số (hai ô tử, mẫu) | Ghi nhận | Đáp án tối giản |
| Nhớ lại | "Viết phân số: {3} phần trên {8} phần." | Điền | Chip Cần nhớ | |
| Khám phá 1 | "Túi A có {3} bi đỏ, {1} bi xanh; túi B {2} đỏ, {2} xanh. Bấm rút 20 lần mỗi túi." | Bấm rút (máy rút thật ngẫu nhiên), điền số lần ra đỏ | | Mô phỏng |
| Khám phá 2 | "Túi nào hay ra đỏ hơn? Vì sao?" | Chạm túi và chạm lý do (số bi đỏ trên tổng số bi) | Máy rút thêm 100 lần | |
| Gọi tên | "**Xác suất** = số kết quả thuận lợi / số kết quả có thể." | Chạm các bi thuận lợi, rồi chạm tất cả bi; máy ghép thành phân số | Tô bi | |
| Xem mẫu | "Cherry tính xác suất rút được thẻ {chẵn}. Bước tiếp?" | Liệt kê kết quả có thể (chạm hết) → chạm kết quả thuận lợi → điền phân số | Cherry làm, nói vì sao | |
| Tự làm 1, 2 | Rút dần | Chạm, điền | Lời luật sai | Mới |
| Tự làm 3 | "So sánh: rút được {A} hay {B} dễ hơn?" | Điền hai xác suất, chọn | | |
| Mẹo | "{Mẹo ô trống}" | Điền | | |
| Khép vòng | Làm lại 2 câu Thử sức | | | Đổi số |
| Lấy sao | 4 câu: đếm kết quả; tính xác suất; so sánh; xác suất thực nghiệm từ bảng | | | |
| Lượt ôn | Mẹo → Xem mẫu → Tự làm 2, 3 | | | |

**Dữ liệu người soạn khai báo:**
- `thinghiem`: chọn trong thư viện: đồng xu, xúc xắc, túi bi, thẻ số, vòng quay; một hay hai lần (hai đối tượng ở lớp 9).
- `soluong`: khoảng số bi, số thẻ, số phần vòng quay.
- `sukien`: mẫu sự kiện: "số chẵn", "lớn hơn {k}", "chia hết cho {k}", "màu {đỏ}", "tổng hai xúc xắc bằng {k}".
- `luatsai`: "đếm thiếu kết quả (coi (1; 2) và (2; 1) là một)", "lấy số thuận lợi chia số không thuận lợi", "xác suất lớn hơn 1".

**Máy tự sinh:** thí nghiệm, danh sách kết quả, kết quả thuận lợi, phân số tối giản, mô phỏng rút/tung, bảng xác suất thực nghiệm.

**Chỗ thành câu đố:**
- **Chọn túi để thắng**: hai túi, chọn túi dễ ra bi vàng hơn; màn sau số bi lớn, khó nhìn bằng mắt.
- **Thiết kế vòng quay**: tô các phần để xác suất ra đỏ đúng $\frac{1}{4}$.
- **Đoán túi bí ẩn**: rút 30 lần (có hoàn lại), đoán thành phần túi.

**Bài mẫu: Toán 8 Bài 31, Trạm 2 "Tính xác suất khi rút thẻ, chọn bi"**

Dữ liệu: `nen` k8-b30 trạm 3 (liệt kê kết quả thuận lợi); `thinghiem` thẻ số và túi bi; `soluong` thẻ 1..n với n từ 8 đến 20, bi 2..8 mỗi màu; `sukien` "số chẵn", "chia hết cho 3", "màu đỏ"; `luatsai` "chia số thuận lợi cho số không thuận lợi" "Mẫu là **tất cả** kết quả có thể."; `meo` "Xác suất = thuận lợi **chia tất cả**."

Các màn: Thử sức (hộp thẻ 1–12, rút một thẻ: có mấy kết quả? điền 12; xác suất thẻ chia hết cho 3? điền $\frac{4}{12}$ hoặc $\frac{1}{3}$) → Nhớ lại → Khám phá 1, 2 (hai túi, rút 20 lần) → Gọi tên (chạm bi đỏ, chạm tất cả bi) → Xem mẫu (thẻ 1–10, sự kiện "số chẵn": chạm 10 thẻ, chạm 5 thẻ chẵn, điền $\frac{5}{10}$) → Tự làm 1, 2 → Tự làm 3 (túi 3 đỏ 5 xanh: đỏ hay xanh dễ hơn?) → Mẹo "Xác suất = thuận lợi chia ___" → Khép vòng → Lấy sao.

---

## 4. Bảng tra và thống kê

Bảng đầy đủ 151 bài: [khuon-hoc-bang-tra.md](khuon-hoc-bang-tra.md). Thống kê:

| Khuôn | Lớp 6 | Lớp 7 | Lớp 8 | Lớp 9 | Bài (khuôn chính) | Thêm: bài có vài trạm dùng khuôn này |
|---|---|---|---|---|---|---|
| K1 Khái niệm – nhận dạng | 16 | 4 | 3 | 3 | **26** | 8 |
| K2 Tính với số | 15 | 2 | 0 | 1 | **18** | 6 |
| K3 Biến đổi biểu thức chữ | 0 | 5 | 11 | 2 | **18** | 3 |
| K4 Giải phương trình, bất phương trình | 0 | 2 | 1 | 7 | **10** | 2 |
| K5 Bài toán thực tế – lập mô hình | 2 | 1 | 1 | 2 | **6** | 14 |
| K6 Tính chất hình | 1 | 10 | 10 | 6 | **27** | 0 |
| K7 Chứng minh hình | 0 | 4 | 2 | 0 | **6** | 7 |
| K8 Đo lường – công thức đo | 3 | 2 | 2 | 5 | **12** | 6 |
| K9 Hàm số – hai đại lượng | 0 | 2 | 3 | 1 | **6** | 0 |
| K10 Dữ liệu – bảng, biểu đồ | 4 | 3 | 3 | 3 | **13** | 0 |
| K11 Xác suất – đếm khả năng | 2 | 2 | 3 | 2 | **9** | 0 |
| **Cộng** | **43** | **37** | **39** | **32** | **151** | |

Nhận xét:
- **Lớp 6 dồn vào K1 và K2** (31/43 bài): làm hai khuôn này trước là đủ cho gần hết lớp 6.
- **Lớp 7–8 dồn vào K3 và K6** (36/76 bài).
- **K5 ít bài chính nhưng nhiều trạm**: khoảng 32 trạm "giải bài toán thực tiễn" nằm cuối các bài khác. Làm K5 một lần là phủ được trạm cuối của rất nhiều bài.
- **K7 đã có cú pháp** (bài chứng minh kiểu gọn), chỉ cần thêm Thử sức, Khám phá và đổi tên điểm.

---

## 5. Câu thầy cần chốt

> **Thầy trả lời 08/12/2026:**
> 1. Giữ 11 khuôn.
> 2. Thầy cần xem cái được, cái mất của gắn khuôn theo trạm và theo bài (đang phân tích).
> 3. Mỗi bài hoặc mỗi chương có một phần **học vượt**; em không học vượt thì học lần lượt.
> 4. Ô điền biểu thức **chỉ điền số**.
> 5. Thầy hỏi lại câu này nghĩa là gì (Claude giải thích lại).
> 6. **Tạm bỏ phần đọc thành tiếng**: Cherry chỉ hiện chữ, nên lời phải thật ngắn.

**1. Bao nhiêu khuôn?**
- (a) 11 khuôn như trên.
- (b) Gộp còn 9: K2 với K3 (tính với số và biến đổi biểu thức), K10 với K11 (dữ liệu và xác suất).
- (c) Gộp còn 6 theo năm nguyên mẫu A–E cộng chứng minh.
- **Đề xuất: (a).** Gộp thì một khuôn phải mang hai kiểu máy chấm và hai kiểu Khám phá; người soạn lại phải chọn "nhánh" trong khuôn, phức tạp hơn. Phần mã chung (số ngẫu nhiên, luật sai, lời Cherry) vẫn dùng chung cho cả 11.

**2. Khuôn gắn theo bài hay theo trạm?**
- (a) Theo trạm: mỗi trạm ghi `khuon` riêng.
- (b) Theo bài: cả bài một khuôn.
- **Đề xuất: (a).** Nhiều bài có trạm đầu K1, trạm giữa K2, trạm cuối K5 (46 bài có khuôn phụ). Bảng tra theo bài chỉ để ước khối lượng.

**3. Em đã học trạm rồi, nay Thử sức sai: cho học lại thế nào?**
- (a) Học lại cả lượt dạy (5 pha, 10–14 màn).
- (b) Lượt ôn ngắn (Mẹo, Xem mẫu, Tự làm; khoảng 6 màn); sai tiếp ở Khép vòng thì mới vào lượt dạy.
- **Đề xuất: (b).** Em đã thấy Khám phá rồi, xem lại làm em chán và bấm cho qua (hiệu ứng đảo ngược do trình độ, Kalyuga và cộng sự, 2003).

**4. Ô điền biểu thức (K3, K4, K5, K9) làm thế nào?**
- (a) Chỉ điền **hệ số** vào khuôn có sẵn ($□x^2 + □x + □$) và **xếp thẻ**.
- (b) Thêm bàn phím biểu thức (có $x$, $y$, mũ, ngoặc, phân số).
- **Đề xuất: (a) trước.** Đủ cho gần hết bài lớp 6–9, không bật bàn phím điện thoại, chấm bằng thay số. Bàn phím biểu thức để sau nếu thấy thiếu.

**5. Hình kéo, xoay được ở pha Khám phá (K6, K7, K8) làm thế nào?**
- (a) Viết một ít **kiểu hình động dùng chung**: xoay tia quanh điểm, kéo đỉnh tam giác, trượt điểm trên đường, lật/chồng hình, cắt ghép mảnh trên lưới. Người soạn chỉ chọn kiểu và ghi số.
- (b) Mỗi bài vẽ hình động riêng.
- (c) Không có hình động; Khám phá bằng 3 hình tĩnh cạnh nhau với số đo khác nhau.
- **Đề xuất: (a), dùng (c) cho bài chưa có kiểu hợp.** Năm kiểu trên ước phủ phần lớn bài hình lớp 6–9 (chưa đếm từng bài). Bản thử Két góc đã có xoay tia.

**6. Cherry đọc lời có số do máy sinh thế nào?**
- (a) Giọng có sẵn của trình duyệt (miễn phí, đọc được mọi số, nhưng có máy không có giọng Việt và giọng kém tự nhiên).
- (b) Thu sẵn phần lời cố định, **ghép** với tiếng đọc số thu sẵn (0–100, "âm", "phần", "độ"…).
- (c) Chỉ đọc lời không có số; màn có số thì Cherry im, em đọc.
- **Đề xuất: (b), dự phòng (a).** Nghiên cứu TTS ngày 01/12 đã ghi câu có tham số là 80% câu lấy sao và bản đầu chưa đọc được; ghép đoạn giải quyết phần lớn chỗ đó mà không gửi dữ liệu gì lúc em học. Cần thầy nghe thử độ liền mạch khi ghép.

---

## 6. Chỗ chưa chắc

- **Danh sách bài**: lấy từ repo (`docs/ban-do-tram/khung-tram/k6.md`…`k9.md`, khớp `CURR` trên `origin/main`), đúng sách Kết nối tri thức. Chưa đối chiếu lại với SGK in. Không tính Luyện tập chung, Bài tập cuối chương, hoạt động trải nghiệm.
- **Xếp bài vào khuôn**: 15 bài nằm giữa hai khuôn, đánh dấu \* ở bảng tra (ví dụ Toán 7 Bài 4, Bài 20, Bài 22; Toán 8 Bài 35 Pythagore; Toán 9 Bài 5, Bài 20 Viète). Số đếm trạm K5, K7 ước bằng từ khóa trong tên trạm, chưa soát tay.
- **Trích dẫn**: chỉ ghi tác giả và năm của các nghiên cứu Claude biết rõ. Hai chỗ chưa kiểm chi tiết: Arzarello và cộng sự (2002) về kéo hình trong phần mềm hình động (chưa kiểm tạp chí, số trang); Lecoutre (1992) về thiên kiến đồng khả năng (chưa kiểm số trang). Nghiên cứu của Hodds, Alcock & Inglis (2014) làm trên sinh viên đại học, chưa có bằng chứng trực tiếp cho học sinh THCS. Jitendra, Star và cộng sự (2009) làm trên lớp 7 ở Mỹ.
- **Lượt ôn** (mục 2.1) là đề xuất mới, chưa có trong thiết kế hai nhịp đã duyệt.
- Các "chỗ thành câu đố" mới là ý; chưa làm thử, chưa thử với học sinh.
- Bài mẫu là kịch bản bằng chữ; số trong bài mẫu là một lần chạy ví dụ, chưa chạy máy sinh thật.
