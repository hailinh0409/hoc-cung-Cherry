# Chơi mà học: âm thanh, chữ, hình cho lớp 6–9

Yêu cầu của thầy (08/12/2026): *"Phải để học sinh thấy rằng mình đang vừa học vừa chơi chứ không phải đang ngồi học. Phần chữ, phần công thức, phần hình ảnh đều khiến các em nghĩ rằng mình đang chơi và kiến thức sẽ ngấm dần, chứ không phải đang đọc một cuốn sách giáo khoa được số hóa."* Ba mảng cần nghiên cứu: (1) âm thanh, (2) phông chữ và ảnh minh họa, (3) tối giản để triển khai được cho 4 khối 6–9.

Trang nghe-nhìn thử (bấm nghe từng âm, so phông trước/sau): [thu/index.html](thu/index.html), bản trên mạng: https://claude.ai/artifact/XbZoft6BFoNREDm4S6GacZ

---

## 0. Vì sao app hiện giờ vẫn "giống sách"

Đọc mã trên `main` (08/12/2026), có ba chỗ kéo cảm giác về phía sách giáo khoa:

| Chỗ | Hiện trạng | Cảm giác em nhận |
|---|---|---|
| Chữ đọc trong bài | **LM Sans**, phông mặc định của LaTeX Beamer (thầy chốt 01/12/2026), nét 400 mảnh | Giống slide bài giảng, giống đề in |
| Công thức | MathJax **New Computer Modern** (chữ có chân, nghiêng kiểu sách) | Đúng hệt trang SGK, đề thi |
| Âm thanh | 11 tiếng "bíp" sinh bằng mã (`client/fx.js`), một nốt sóng tam giác | Tiếng máy tính, không có "chất" trò chơi; câu đúng thứ 1 và thứ 10 kêu y như nhau |

Phần khung (bản đồ, nút, tiêu đề) đã là trò chơi: Baloo 2, Nunito, Cherry, sao, quả cherry vàng. Nhưng khi em **vào trạm**, mọi thứ chuyển sang giọng sách. Đó là chỗ "đứt": em bước từ sân chơi vào lớp học.

Hướng chung: **giữ đúng nội dung SGK, đổi "giọng" trình bày** sang giọng trò chơi ở cả ba mặt nghe, đọc, nhìn.

---

## 1. Âm thanh

### Nguyên tắc (rút từ các trò chơi giáo dục thành công)

1. **Âm báo việc em làm, không trang trí.** Mỗi âm gắn với một hành động: chạm, kéo, thả khớp, đúng, sai, xong. Em nghe là biết chuyện gì vừa xảy ra mà không cần đọc.
2. **Âm đúng leo thang theo chuỗi.** Câu đúng liên tiếp thì nốt cao dần (mỗi câu lên nửa cung, đến câu thứ 8 thì giữ). Đây là "mồi" mạnh nhất của cảm giác chơi: em muốn giữ chuỗi để nghe nốt cao hơn. Sai thì chuỗi về đầu, nhẹ nhàng.
3. **Sai không phạt.** Âm sai trầm, mềm, ngắn (không tiếng còi, không "è è"). Mục tiêu: em dám thử lại.
4. **Cherry có "giọng".** Mỗi lần bóng thoại hiện, Cherry "líu lo" vài âm tiết nhỏ (không phải lời, chỉ là chuỗi nốt ngắn theo số chữ). Bóng thoại thành lời nhân vật nói với em, không còn là đoạn văn để đọc. Đây là kỹ thuật chung của nhiều trò chơi có nhân vật trò chuyện; mã tự sinh, không tốn file.
5. **Thưởng có cao trào.** Xong lượt, xong trạm: đoạn nhạc 1–2 giây, đếm sao "tinh – tinh – tinh" theo từng ngôi, quả cherry vàng rơi vào giỏ có tiếng "cạch".
6. **Không nhạc nền trong lúc học.** Nhạc nền làm mệt, gây ồn khi cả lớp cùng học. Chỉ có ở màn Thi đấu và màn kết (có nút tắt riêng).
7. **Ngắn hơn hoạt ảnh, nhỏ hơn giọng nói.** Mỗi âm ≤ 0,4 giây (trừ nhạc kết), âm lượng mặc định thấp; luôn tôn trọng nút tắt tiếng đã có (`ltt:mute`).
8. **Rung nhẹ** (máy Android): đúng rung 1 nhịp ngắn, sai rung 2 nhịp. iPhone không hỗ trợ rung từ trang web, bỏ qua.

### Bộ âm đề xuất (12 âm, đủ cho cả 4 khối)

| Sự kiện | Âm | Ghi chú |
|---|---|---|
| Chạm nút/thẻ | "póc" ngắn | có rồi (`chon`), làm tròn hơn |
| Nhấc thẻ khi kéo | "vút" lên | mới |
| Thả khớp vào ô | "cạch" giòn | mới, quan trọng cho kéo thả công thức |
| Thả trượt ra | "phụp" thấp | mới |
| Đúng | 2 nốt sáng, **cao dần theo chuỗi** | thay `ok`/`dung` |
| Sai | 2 nốt trầm mềm | giữ `sai`, bỏ `no` (sóng răng cưa gắt) |
| Cherry nói | líu lo theo số chữ | mới |
| Mở thẻ Mẹo / lật thẻ | "xoạt" | mới |
| Nhận sao (mỗi ngôi) | "tinh" cao dần | mới |
| Nhận quả cherry vàng | "cạch" + lấp lánh | mới |
| Xong lượt | nhạc ngắn 1 giây | thay `ket` |
| Xong trạm 3 sao | nhạc 2 giây + pháo giấy | thay `ket3` |

### Làm bằng gì

- **Sinh bằng mã (Web Audio), không dùng file.** Lý do: `app.html` đang phải giữ dưới 1005 KB; âm sinh bằng mã gần như 0 KB, không phải tải, chạy ngay cả mạng yếu. Nâng chất lượng bằng: chồng 2 sóng lệch nhau (đầy tiếng hơn), có đoạn "bật" và "tắt" mềm, lọc bớt tần số cao (đỡ chói trên loa điện thoại), thêm chút tiếng vang ngắn.
- Nếu sau khi nghe thử thầy thấy âm mã vẫn "điện tử" quá: thay 3–4 âm chủ chốt (cạch, đúng, nhạc kết) bằng file thu sẵn trong kho âm thanh miễn phí bản quyền (giấy phép CC0, ví dụ bộ âm giao diện của Kenney). Mỗi file 3–8 KB, để ở `public/am/` và tải sau khi màn đầu đã hiện (giống cách `public/hm/` đang làm), không gói vào `app.html`.
- Đọc to bằng giọng máy (Web Speech): giọng tiếng Việt có trên nhiều máy nhưng chất lượng không đều giữa các máy; **chưa nên dùng**.

---

## 2. Phông chữ, công thức và hình minh họa

### 2a. Phông chữ

**Đề xuất:** chữ đọc trong bài dùng **Nunito** (đã tải sẵn trong app, có đủ dấu tiếng Việt và đã có bản bổ sung ký hiệu toán `nunito-toan`), nét **700**, cỡ 20px; tiêu đề/số to dùng **Baloo 2**. Bỏ LM Sans khỏi phần học.

Vì sao:
- Nunito có đầu nét tròn, khoảng chữ rộng: đọc như lời nói, không như văn bản in. LM Sans là phông của bài giảng LaTeX, tức là đúng giọng "thầy chiếu slide".
- Nét 700 trên điện thoại rõ hơn nét 400 mảnh; em lớp 6 đọc nhanh hơn.
- Không tốn thêm dung lượng: Nunito đã tải cho phần khung; bỏ LM Sans còn **nhẹ hơn** (bớt 2 file phông).

Đây là thay đổi ngược với quyết định thầy chốt ngày 01/12/2026 (LM Sans), nên **cần thầy nghe-nhìn so sánh trên trang thử rồi chốt lại**. Đổi chỉ là một dòng: biến `--nd-phong` trong `client/head.html`.

Quy tắc viết đi kèm (quan trọng ngang phông):
- Mỗi bóng thoại ≤ 15 từ; tối đa 2 bóng trước khi em phải chạm làm gì đó.
- Số, đáp án, kết quả: to hơn chữ thường (24–28px, Baloo 2), nằm trong "thẻ" có gờ dưới (nút nổi 3D), nhìn là muốn bấm.
- **Mỗi khái niệm một màu, giữ suốt bài**: ví dụ trong phép chia, số bị chia luôn cam, số chia luôn xanh. Màu thay cho câu giải thích "số bị chia là số…".

### 2b. Công thức

Công thức là chỗ "sách" nhất. Đề xuất chia hai loại:

1. **Công thức ngắn một dòng** (phép tính, đẳng thức, `x + 3 = 5`, `a^2`, `2/3` đơn giản), chiếm phần lớn lớp 6–7: hiện bằng **thẻ số** (chữ Nunito/Baloo, biến nghiêng tô màu), mỗi hạng tử một thẻ. Thẻ **kéo được**: chuyển vế thì thẻ bay qua dấu "=" và đổi dấu có hoạt ảnh, kèm âm "vút – cạch". Công thức thành đồ chơi để xếp, không còn là dòng chữ để đọc. App đã có nền tảng (kéo thả `exsx`, thẻ trong hình mẫu); chỉ cần một kiểu hiển thị chung.
2. **Công thức nhiều tầng** (phân số chồng, căn lồng nhau, hệ phương trình, lớp 8–9): giữ MathJax cho đúng, nhưng **phóng to, tô màu từng phần, đặt trong khung thẻ** và hiện dần từng phần (không hiện cả công thức một lúc).

Thứ tự trình bày trong bài: **ví dụ cụ thể → em làm → mới đặt tên và hiện công thức**. Công thức xuất hiện như "phần thưởng" tổng kết điều em vừa tự làm được, không phải điểm xuất phát.

### 2c. Hình minh họa

- **Cherry là người dẫn chuyện duy nhất**, với bộ biểu cảm đã có (vui, nghĩ, ngạc nhiên, cổ vũ…). Mỗi phản hồi đúng/sai đổi biểu cảm Cherry, nhún nhảy nhẹ. Không thêm nhân vật khác để giữ gọn.
- **Một bộ đồ vật chung (~30 hình)** vẽ phẳng, nét dày, 6 màu cố định: kẹo, quả cherry, bi, hộp, thước, đồng hồ, xe, cây, nhiệt kế, cân, tiền xu, bánh pizza (cắt phần cho phân số)… Vẽ bằng SVG (mỗi hình 1–2 KB), dùng lại cho mọi khối. Không ảnh chụp, không lấy ảnh mạng lẫn phong cách.
- **Hình toán (trục số, lưới, hình học) giữ hệ hình mẫu hiện có** (`public/hm/`), chỉ đổi "da": nét dày hơn, đỉnh/điểm là chấm tròn to chạm được, màu theo quy tắc mỗi khái niệm một màu.
- **Hoạt ảnh nhỏ bằng CSS** (không dùng thư viện nặng): thẻ nảy khi đúng, rung ngang khi sai, số đếm tăng dần khi nhận sao, pháo giấy (đã có `confetti`). Tôn trọng chế độ "giảm chuyển động" của máy (đã có biến `calm`).

---

## 3. Tối giản để nhân rộng cho 4 khối

Điều kiện để làm được 4 khối × hàng chục bài: **người soạn bài (Gemini) không phải nghĩ về âm thanh, phông, hình.** Mọi thứ "chơi" do giao diện tự lo theo sự kiện.

### Bộ dùng chung (làm một lần)

| Bộ | Gồm | Người soạn bài làm gì |
|---|---|---|
| Âm | 12 âm ở mục 1, tự gắn theo sự kiện | Không làm gì |
| Chữ | Nunito + Baloo 2, quy tắc ≤ 15 từ/bóng | Viết câu ngắn (trình kiểm tra tự cảnh báo câu dài) |
| Màu khái niệm | Bảng ~8 màu có tên (`cam`, `xanh`, …) | Đánh dấu `{cam:số bị chia}` khi cần |
| Thẻ công thức | Công thức một dòng tự thành thẻ | Viết `$x+3=5$` như cũ |
| Hình | Cherry + ~30 đồ vật + hình mẫu hiện có | Gọi tên: `\vat{keo}{12}` |

### Phân theo khối (cùng bộ, khác liều lượng)

| Khối | Trọng tâm "chơi" |
|---|---|
| 6 | Đồ vật đếm được (kẹo, bi, cherry), thẻ số kéo thả, nhiều âm thưởng |
| 7 | Thẻ công thức chuyển vế, trục số, bắt đầu hình học chạm đỉnh/cạnh |
| 8 | Thẻ biểu thức (nhân đa thức, hằng đẳng thức = ghép thẻ), hình học chạm chọn |
| 9 | Ít đồ vật hơn, giữ thẻ, màu khái niệm, chuỗi đúng và nhạc kết; công thức nhiều tầng hiện dần |

Lớp 9 vẫn chơi, nhưng "người lớn" hơn: bớt đồ vật trẻ con, giữ phần thưởng và cảm giác thao tác.

### Lộ trình đề xuất

1. **Thầy nghe-nhìn trang thử** ([thu/index.html](thu/index.html)) và chốt: bộ âm mới, phông Nunito thay LM Sans, thẻ công thức.
2. **Bước mã 1 (nhỏ, 0 KB thêm):** thay `client/fx.js` bằng bộ âm mới + âm đúng leo thang + Cherry líu lo; đổi `--nd-phong`. Áp ngay cho mọi bài đã có.
3. **Bước mã 2:** thẻ công thức một dòng kéo được; bảng màu khái niệm trong cú pháp soạn.
4. **Bước mã 3:** bộ ~30 đồ vật SVG tải theo nhu cầu (`public/vat/`).
5. **Học thử một trạm mỗi khối** (theo quyết định thầy: thử trên bản mẫu trước khi chạy trên app), đo: tỉ lệ em bỏ giữa lượt, thời gian mỗi lượt, số lần em tự bấm "Học tiếp".

### Ba câu cần thầy chốt

1. Đổi chữ đọc trong bài từ LM Sans sang Nunito (đảo lại quyết định 01/12)?
2. Cherry "líu lo" khi nói: giữ hay bỏ?
3. Âm sinh bằng mã là đủ, hay muốn thử thêm vài âm thu sẵn (CC0)?
