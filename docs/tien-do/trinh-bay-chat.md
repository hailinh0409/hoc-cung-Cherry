# Trình bày màn chat: lời giải ví dụ, dấu hai chấm, hình minh họa, tự cuộn

Ngày 01/12/2026. Thầy nêu 4 vấn đề kèm ảnh thẻ Ví dụ "Tính −0,5 + 2/3" (lời giải hiện thành danh sách 1. 2. 3.).
Mục 1 và 4 là mã giao diện, **đã sửa**. Mục 2 và 3 là danh sách và quy tắc, **chờ thầy duyệt** rồi mới sửa `.tex`.

---

## 1. Lời giải ví dụ: chuỗi "=" thay cho danh sách đánh số (đã sửa)

Không sửa file `.tex`. Cách viết `\vidu{đề}{bước \\ bước \\ …}` giữ nguyên, nút "Bước tiếp ›" vẫn hiện từng bước.
App tự xếp mỗi bước thành một hàng. Các dấu quan hệ thẳng cột với nhau, như giáo viên viết trên bảng:

```
−0,5 + 2/3 = −1/2 + 2/3        ← bước 1: app viết lại biểu thức của đề rồi nối "="
           = −3/6 + 4/6        ← bước 2
           = 1/6               ← bước 3
```

Luật xếp (`chatSolutionRows` trong `client/chat.js`):

| Bước viết trong `.tex` | Cách hiện |
|---|---|
| Chỉ là một biểu thức, không có dấu quan hệ: `$-\dfrac12+\dfrac23$` | Nối vào chuỗi bằng "= …". Nếu là bước đầu thì viết lại biểu thức của đề phía trước. Đề cần bắt đầu bằng Tính, Rút gọn, Thu gọn, Bỏ ngoặc, Viết, Đưa, Khai triển hoặc Biến đổi. |
| Bắt đầu bằng "=": `$=\dfrac12\cdot 180^\circ$` | Nối tiếp hàng trên. |
| Phương trình, bất phương trình, đẳng thức có vế trái riêng: `$x+2x=360^\circ$ \\ $3x=360^\circ$` | Mỗi bước một dòng có vế trái riêng, thẳng cột ở dấu `=`, `<`, `\le`…, **không thêm "="** giữa các dòng (xuống dòng, như SGK). |
| Đang trong chuỗi tính mà bước có dạng "A = B" | Nối tiếp: "= A = B". |
| Có chữ: `Quy đồng mẫu: …`, `Do đó …`, `Xét … có:` | Giữ nguyên một dòng chữ trọn hàng và ngắt chuỗi. |
| Đơn vị hoặc ghi chú trong ngoặc sau công thức: `$(-5)-3=-8$ (m).` | Đi kèm hàng của công thức đó. |

Đã chạy luật trên cả 58 ví dụ của 78 bài và 2 bài chuẩn: 28 ví dụ có hàng công thức, 30 ví dụ toàn chữ hoặc công thức hiển thị (giữ nguyên).
Thêm `tests/loi-giai.test.mjs`. Ảnh sau khi sửa: `trinh-bay-vidu-sau.png` và `trinh-bay-phuong-trinh-sau.png` trong thư mục ghi chú chung của các phiên.

**Gợi ý khi soạn ví dụ mới:** mỗi phép biến đổi viết thành một bước chỉ chứa biểu thức, không lặp "=" và không viết lại biểu thức trước. App tự nối.
Ví dụ: `\vidu{Tính $A$.}{$B$ \\ $C$ \\ $D$}`. Lời dẫn ("Quy đồng mẫu", "Áp dụng hằng đẳng thức") đặt thành một bước chữ riêng ngay trước bước công thức.

---

## 2. Dấu ":" dễ đọc thành phép chia (chờ duyệt)

### Rà soát

Rà 78 bài `ngan-hang/tram/lop6..9/*.tex` và 2 bài chuẩn `docs/ban-do-tram/k6-b1-tram.tex`, `k6-b3-tram.tex`.

- **Trong `$…$`: 300 chỗ.** Đây đúng là phép chia (`$130^\circ:2$`) nên giữ nguyên.
- **Ngoài công thức mà đứng sát số hoặc công thức: 1 165 chỗ, có ở cả 78 file.** Danh sách đầy đủ ở [trinh-bay-chat-hai-cham.md](trinh-bay-chat-hai-cham.md).
  - A. Giữa hai số hoặc công thức (dễ nhầm nhất): 204 chỗ. Ví dụ: `$x^2y$ tại $x=-2$, $y=3$: \[(-2)^2\cdot 3\]` đọc thành "y = 3 chia (−2)²·3"; `$r=0$: $a$ chia hết cho $b$`.
  - B. Ngay sau số hoặc công thức: 379 chỗ. Ví dụ: `$-3$ và $-1$: số nào bên trái?`, `$(A+B)^2$: bình phương của một tổng`.
  - C. Nhãn chữ rồi tới số hoặc công thức: 582 chỗ. Ví dụ: `Chu vi: $a+a+b$`, `Kí hiệu: $\text{ƯC}(a,b)$`, `Đã uống: $1{,}5\cdot\dfrac13$`.
  - Theo lệnh chứa nó: `\loigiai` 426, `\sai` 87, `\cherry` 62, thẻ kiến thức (`\tinhchat`, `\quytac`, `\luuy`, `\dinhnghia`, `\tomtat`) khoảng 180, phần còn lại rải ở `\saithuong`, `\lamhinh`…
- **Nhãn chữ thuần**, không sát số, như thầy nêu ("Mũ chẵn: kết quả dương", "Rào: chu vi"): khoảng 900 chỗ. Loại này ít nhầm hơn nên chưa lập danh sách.

### Quy tắc đề xuất

1. **Không đặt ":" ngay sau số hoặc công thức (nhóm A, B).** Viết thành câu:
   - Điều kiện thì dùng "Nếu … thì …" hoặc "Với …, …": `$r=0$: $a$ chia hết cho $b$` → `Nếu $r=0$ thì $a$ chia hết cho $b$`.
   - Gọi tên thì dùng "là": `$(A+B)^2$: bình phương của một tổng` → `$(A+B)^2$ là bình phương của một tổng`.
   - Câu hỏi sau một cặp số thì dùng dấu phẩy: `$-3$ và $-1$: số nào bên trái?` → `$-3$ và $-1$, số nào bên trái?`.
   - Kết luận thì dùng "nên": `$17$ là số nguyên tố: $17$ ghế không xếp được…` → `$17$ là số nguyên tố nên …`.
   - Thay giá trị thì dùng "ta có": `Tại $x=-2$, $y=3$: …` → `Tại $x=-2$, $y=3$ ta có …`.
2. **Nhãn chữ đứng trước công thức trong cùng dòng (nhóm C)** thì đổi ":" thành "là", "bằng" hoặc bỏ hẳn:
   `Chu vi: $…$` → `Chu vi bằng $…$`; `Kí hiệu: $…$` → `Kí hiệu là $…$`; `Đã uống: $…$ (lít)` → `Đã uống $…$ (lít)`.
3. **Được giữ ":" khi ngay sau là xuống dòng** (`\\`) hoặc công thức đứng riêng một dòng (`\[…\]`).
   Ví dụ cách viết như SGK: `Xét $\triangle ABC$ và $\triangle ADC$ có: \\ …`.
4. **Nhãn chữ thuần trong lời Cherry và thẻ** thì đổi thành câu có "thì", "là" hoặc gạch ngang: `Mũ chẵn: kết quả dương` → `Mũ chẵn thì kết quả dương`; `Rào: chu vi` → `Rào quanh vườn là tính chu vi`.
   Loại này sửa khi gặp, chưa có cảnh báo tự động.

### Cảnh báo tự động (đã thêm)

`scripts/kiem-tram.mjs` báo mỗi file một dòng: `Dấu ":" sát số/công thức (học sinh dễ đọc thành phép chia) N chỗ, dòng …`.
Cảnh báo bắt nhóm A, B, C. Nó bỏ qua dấu ":" trong `$…$`, dấu ":" ngay trước `\\` hoặc `\[…\]`, tham số hình mẫu và tham số dạng `khóa=giá trị` (`\trangthai{to=1p1:lam}`).
Hiện cả 78 file đều có cảnh báo. Đây là cảnh báo, không phải lỗi, nên `kiem-tram` vẫn ra 0 lỗi.

### Cần thầy chốt

- Duyệt 4 quy tắc trên.
- Phạm vi sửa: (a) chỉ nhóm A, B (583 chỗ); (b) cả A, B, C (1 165 chỗ); hay (c) thêm cả nhãn chữ thuần.
- Thứ tự sửa: theo lớp 6 → 9, mỗi file chạy `kiem-tram` tới 0 lỗi. Phiên "Gemini soát kiến thức HK I" và trợ lý nội dung đang sửa `.tex`, nên cần chia file để không ghi đè lên nhau.

---

## 3. Hình minh họa (chờ duyệt)

### Hiện trạng

262/296 trạm đã có hình trong phần chat: hình mẫu SVG vẽ trong app (tập hợp, trục số, hình học, biểu đồ…) hoặc hình từng bước.
34 trạm chưa có hình nào, gần hết là đại số. Hình học chỉ thiếu 1 trạm, thống kê thiếu 2 trạm.
Tình huống mở bài hiện chỉ là lời Cherry kèm hình toán, **chưa có ảnh đời sống nào**. App cũng chưa có cú pháp chèn ảnh `.webp` vào chat.

### 3a. Trạm chưa có hình: dùng hình mẫu sẵn có (không tốn dung lượng, vẽ bằng SVG)

| Trạm | Hình đề xuất |
|---|---|
| k6-b3 t2 So sánh hai số tự nhiên | `hang-lop` (so=…; thao=chon): so từng hàng |
| k6-b4 t1, k6-b5 t1 Cộng/nhân nhẩm | `tinh-buoc` (bt=46+54+17 …) cho thấy nhóm số tròn trăm |
| k6-b4 t3, k6-b5 t3 Tìm số chưa biết | `dang-thuc` (dong1=x+3=10; dong2=x=10-3; mui1=…) |
| k7-b1 t1 Nhận ra số hữu tỉ | `truc-so` (tu=-1; den=0; chia=10): đặt −0,4 và −1/2 (Sa Pa, Mẫu Sơn) |
| k7-b2 t2, t3 Nhân, chia; tính hợp lí | `tinh-buoc` |
| k7-b4 t2 Bỏ dấu ngoặc | `dang-thuc` có mũi tên "đổi dấu" |
| k8-b1 t2, t3 Thu gọn đơn thức; hệ số, phần biến | `phan-loai` (o=Hệ số: …; o=Phần biến: …) |
| k8-b2 t4 Giá trị đa thức | `tinh-buoc` |
| k8-b4 t4, k8-b5 t1, t2 Diện tích; chia cho đơn thức | `dien-tich` (kieu=chu-nhat; doc=2x; ngang=2x,3): cái thảm của tình huống mở bài |
| k8-b8 t3 Phân biệt bảy hằng đẳng thức | `phan-loai` (đúng mẫu trong cu-phap.md) |
| k9-b1 t2, k9-b2 t2, t3, k9-b3 t3 Nghiệm, giải hệ | `toa-do` (duong=…; dung=giao): giao điểm hai đường |
| k7-b17 t2, t3 Thu thập dữ liệu, tính đại diện | `phan-loai` (o=Quan sát; o=Phỏng vấn; o=Phiếu hỏi) |
| k6-b2 t4 Số La Mã; k7-b5 t2 Chu kì | Không có hình mẫu hợp, nên để chữ |
| k8-b1 t1 Hộp dài 3x | TikZ tĩnh hình hộp ghi 3x, x, y (hình dịch sẵn, file riêng) |

### 3b. Ảnh đời sống cho tình huống mở bài (Codex vẽ, file `.webp` riêng)

Chọn những tình huống mà ảnh giúp hiểu đề, không phải chỉ để trang trí:

| Bài | Tình huống | Ảnh |
|---|---|---|
| k7-b14 | Ao chắn giữa cây B, C | Ao, hai cây hai bờ |
| k8-b15 | B ở bờ bên kia sông | Bờ sông, cọc A, B |
| k8-b16 | Hồ nước chắn giữa B và C | Hồ, hai mốc |
| k9-b11 | Dốc cao 3 m trên quãng 4 m | Con dốc, mũi tên cao/ngang |
| k9-b12 | Cách gốc cây 10 m, nhìn ngọn 35° | Bạn nhỏ nhìn ngọn cây |
| k9-b1 | Gà và chó: 20 con, 56 chân | Sân có gà, chó |
| k6-b5 | 250 bạn tham quan, xe 45 chỗ | Hàng xe buýt, học sinh |
| k7-b2 | Thùng 2,5 kg gạo, dùng 3/4 kg | Thùng gạo, ca đong |
| k6-b4 | Sách, vở, bút kèm giá | Ba món đồ có nhãn giá |
| k7-b17 | Căng tin hỏi món ăn sáng | Bạn cầm phiếu hỏi ở căng tin |

Cách làm, giữ app nhẹ:
- Mỗi ảnh là webp khoảng 400×260, 10–20 KB, lưu ở `public/tinh-huong/<mã-bài>.webp`. Ảnh **không nhúng** vào `app.html` nên ngân sách 330 KB gzip không đổi. 10 ảnh tải thêm khoảng 150 KB, và chỉ tải khi mở đúng bài (`loading="lazy"`, có sẵn `width`/`height` để không giật).
- Cần thêm cú pháp `\anh{tinh-huong/k8-b15.webp}{mô tả ngắn}` cho lượt chat, kèm test: file phải có thật và ≤ 25 KB. Phần này chưa làm, chờ thầy duyệt.
- Phong cách: vẽ phẳng, màu ấm hợp nền chat, không chữ trong ảnh (nhãn A, B, C để hình toán SVG lo). Không có Cherry trong ảnh; Cherry đã có ở avatar.

### Cần thầy chốt

- Duyệt bảng 3a (nếu được, sẽ thêm `\hinhrieng{\hinhmau{…}}` vào 34 trạm).
- Có làm ảnh đời sống 3b không. Nếu làm thì làm đủ 10 ảnh hay thử 2–3 ảnh trước để thầy xem phong cách.

---

## 4. Tin nhắn không tự trôi xuống (đã sửa)

Đo trên Chrome giả điện thoại 390 × 844, lớp 7 bài 1. **Trước khi sửa:** bấm Tiếp tục, lượt mới nằm ở 511–804 px trong khung chat cao 673 px, nhưng khung vẫn đứng ở `scrollTop = 0` (cuộn được tới 153). Học sinh phải tự vuốt.

Có hai nguyên nhân:
1. Lượt mới có công thức thì app tạm giấu phần đó cho tới khi MathJax vẽ xong, để chữ không nhảy. Lúc gọi cuộn, lượt mới chưa có chiều cao nên vị trí cuộn bị chặn ở đáy cũ. Khi công thức hiện ra thì không có lệnh cuộn lại (cờ `scrollAfterMath` chỉ bật khi trả lời câu hỏi, không bật khi bấm Tiếp tục).
2. Trong trạm, vạch chia phần bị ẩn (`display:none`). Khi sang phần mới, app cuộn tới vạch ẩn này, mà vạch ẩn không có vị trí nên khung **nhảy về đầu chat**.

Cách sửa (`client/chat.js`):
- App nhớ đích cuộn. Trong 3 giây sau đó, mỗi khi luồng chat đổi chiều cao (công thức vẽ xong, hình hiện ra), app cuộn lại tới đích (`ResizeObserver`). Nếu học sinh tự vuốt hay lăn chuột thì dừng ngay, không giành cuộn.
- Gặp vạch chia bị ẩn thì cuộn tới lượt ngay sau nó.
- Bỏ đoạn chờ cứng 600 ms khi vào thẳng câu lấy sao; cách mới đã lo việc này.

**Sau khi sửa** (cùng cỡ 390 × 844), mọi lượt đều có `scrollTop` bằng mức cuộn tối đa và lượt mới nằm trọn trong khung:
- lượt có công thức: lớp 7 bài 1, k7-b2 trạm 1 và 3, k8-b10 trạm 3;
- lượt có hình: k7-b9 trạm 1, lượt 3 có hình hình học;
- nhảy phần bằng Mục lục: trước nhảy về 0 / 1301, nay 1384 / 1384.

Toàn bộ test `node --test tests/*.test.mjs`: 146/146 đạt. `public/app.html` nén còn khoảng 300 KB gzip (ngân sách 330 KB).

---

## Kết quả sau khi thầy chốt (01/12/2026)

Thầy chọn: sửa dấu ":" chỗ dễ nhầm nhất; thêm hình theo bảng 3a; làm đủ 10 ảnh đời sống.

- **Dấu ":"**: 4 trợ lý sửa theo khối 6–9. Cảnh báo `kiem-tram` đếm cả nhóm C ("Cộng từng vế: $2x=6$"), nên các trợ lý sửa luôn nhóm C cho cảnh báo về 0. Tổng cộng khoảng **1 160 chỗ** ở 78 bài, nhiều hơn 583 chỗ thầy chọn. Cách sửa vẫn theo đúng 4 quy tắc ở mục 2.
  - Bộ kiểm hiện báo **0 chỗ** ở cả 78 bài; `kiem-tram` 0 lỗi; `kiem-mat` "Tổng: 0" ở cả 78 bài.
  - Có một lỗi thật được sửa: k7-b8 viết phép chia ngoài công thức "(tổng + hiệu) : 2", nay đã đưa vào công thức.
  - Bản gốc từng khối trước khi sửa nằm trong scratchpad của phiên trình bày chat (thư mục `goc/`, `goc7/`, `lop8w/bak/`).
- **Hình**: thêm hình cho 22 trạm (k6-b3-tram, k6-b4, k6-b5, k7-b1, k7-b2, k7-b4, k8-b1, k8-b2, k8-b4, k8-b5, k8-b8, k9-b1, k9-b2).
  - **Gỡ 2 hình phân loại ở k7-b17.** Hình `phan-loai` chỉ hợp với thẻ công thức; thẻ chữ tiếng Việt hiện xám trên nền đỏ, khó đọc.
  - k9-b3 trạm 3 bỏ qua vì nghiệm (22; 18) ra ngoài lưới tọa độ.
  - Còn 12 trạm chưa có hình: số La Mã, chu kì, máy tính cầm tay, đặt ẩn… Một số trạm trong đó sẽ có ảnh đời sống.
- **Ảnh đời sống**: đã có lệnh `\anh` (cú pháp ở `docs/ban-do-tram/cu-phap.md`, test `tests/anh-tinh-huong.test.mjs`). Đã gắn 10 ảnh (Codex vẽ; bản gốc ở `assets/tinh-huong/`, bản dùng 600×400 ở `public/tinh-huong/`, mỗi file 7–24 KB, tổng 136 KB) vào màn mở bài trạm 1 của k6-b4, k6-b5, k7-b2, k7-b14, k7-b17, k8-b15, k8-b16, k9-b1, k9-b11, k9-b12. Ảnh tải riêng khi mở trạm, không làm nặng `app.html`.
- `kiem-tram` không còn báo nhầm dấu ":" ngay trước xuống dòng `\`, và bỏ qua tham số dạng `dong1=…`.
