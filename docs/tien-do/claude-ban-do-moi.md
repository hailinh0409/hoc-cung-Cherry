# Tiến độ: Thiết kế lại trạm trên bản đồ (một đường đi, hai nhịp độ)

- Nhánh: `claude/ban-do-moi` · PR: xem PR nháp cùng tên nhánh
- Người đang làm: Claude · Cập nhật lần cuối: 08/12/2026 (thêm bản thử Bài 30)
- Trạng thái: xong bản thiết kế và bản thử artifact, chờ thầy duyệt (chưa sửa mã app)

## Bắt đầu từ đâu
Đọc `docs/ban-do-tram/thiet-ke-tram-hai-nhip.md`. Mới có bản thiết kế; thầy chốt 3 câu ở mục 11 rồi mới làm các bước ở mục 12.

## Mục tiêu
Thầy (08/12/2026): "Nghiên cứu lại màn bản đồ của app Cherry sao cho vừa có thể giúp các em học khá ôn lại bài, vừa có thể giúp các em học lực yếu và trung bình hiểu bài và tự làm được bài. Nguyên tắc thiết kế bài phải ngắn gọn và tối giản, mỗi màn học phải cho học sinh một việc cụ thể để làm, không để học sinh bấm bừa cho qua. Thiết kế phải dựa trên các căn cứ khoa học sư phạm. Nhớ rằng dạy lý thuyết trên app là một điều cực kỳ chán, các em thường có xu hướng lười đọc và lướt cho qua."

## Quyết định đã chốt với thầy
- 08/12/2026: mỗi khối chọn 1 kiểu bài, làm thử trên artifact trước khi chạy trên app. Màn tối giản, từ trên xuống: 1. thanh tiến trình · 2. Cherry + bóng thoại · 3. phần thao tác · 4. nút điều hướng.
- Phông kí hiệu Toán và dấu căn kiểu SGK: thầy để sau (08/12/2026). Đã có trang so sánh https://claude.ai/artifact/JSby7XciRivCRjmFrdbV76 (đề xuất M PLUS Rounded 1c; dấu căn vẽ bằng SVG, cú pháp dự kiến `√{…}`); chưa đưa vào app hay bản thử.
- 08/12/2026: điểm mấu chốt là em **học lần đầu**, không chỉ ôn. Trạm có lượt dạy (mới) và lượt ôn (bài tập). Thầy chọn làm thử lượt dạy trên Lớp 7 – Hai góc đối đỉnh.
- Còn chờ 3 câu ở mục 11 của bản thiết kế.

## Đã xong (đã commit)
- [x] Bản thiết kế — `docs/ban-do-tram/thiet-ke-tram-hai-nhip.md`
- [x] Bản thử 4 khối (lớp 6 khái niệm, 7 hình học, 8 quy tắc biến đổi, 9 bài toán thực tế) — `docs/ban-do-tram/thu-hai-nhip/index.html`; đã đăng artifact https://claude.ai/artifact/1xL5AM3QTWw6kqSAu325MX (ảnh Cherry đăng kèm ở `cherry/*.webp`, lấy từ `hoc-cung-cherry/public/cherry/`)

- [x] Bản thử lượt dạy lần đầu (Lớp 7, hai góc đối đỉnh, 13 màn, Cherry đọc thành tiếng) — `docs/ban-do-tram/thu-hai-nhip/day-lan-dau.html`; artifact https://claude.ai/artifact/5quX3LK2YJvwoMSxz5n5a7

- [x] Bản thử câu đố Két góc (Lớp 7, 7 két, kéo xoay đường thẳng, gợi ý trừ sao, két cuối là bài chữ) — `docs/ban-do-tram/thu-hai-nhip/ket-goc.html`; artifact https://claude.ai/artifact/JXGrmLkcfURFt18g9qYwzQ ; thiết kế ở mục 9d

- [x] Khuôn học 6–9: 151 bài gom vào 11 khuôn, mỗi khuôn một kịch bản trạm, bảng tra từng bài, 6 câu thầy cần chốt — `docs/ban-do-tram/khuon-hoc.md`, `khuon-hoc-bang-tra.md`; báo cáo artifact https://claude.ai/artifact/K7pr7wWmkikZnGVdM29sN8

- [x] Bản thử bản đồ dạng lưới ô (Toán 7 chương II–IV, mỗi chương một trang vuốt ngang, mỗi bài một hàng ô + rương, ô đỏ học tiếp, ô khóa, Vượt bài / Vượt chương giả lập) — `docs/ban-do-tram/thu-hai-nhip/luoi-o.html`; artifact https://claude.ai/artifact/2nUKFYyviqZAbgeQsmHskC

- Thầy chốt bản đồ lưới ô (08/12/2026): không hiện chữ "Bài" và số bài; "Chương" gọi là **Phần**, đánh số thường; tên hàng và tên phần dùng **tên gọn của app** (`TEN_GON`), thầy chốt giữ tên gọn. Thiết kế Phần: mở khối vào thẳng phần đang học; đầu trang màu phân môn, có Sổ tay và Vượt phần; hàng Ôn tập (Luyện tập chung) màu tím; ô lớn Thử thách cuối phần = Bài tập cuối chương đang có (`client/cuoi-chuong.js`); chạm tên phần mở mục lục cả năm chia Học kì I/II.

- Thầy chốt (08/12/2026): **hai mạch song song cả năm**, Đại số (gồm Thống kê & Xác suất) và Hình học; mỗi mạch tự mở lần lượt, có ô đỏ riêng, Thử thách cuối phần mở phần sau cùng mạch. Giữ thanh dưới Nhiệm vụ · Luyện tập · Thi đấu; đề ôn ở Luyện tập › Ôn tập; mục lục có dòng Ôn thi học kì I/II. Đã cập nhật bản thử lưới ô.
- Thêm nút **‹ Khối 7** ở góc trái đầu trang lưới ô: chạm mở màn chọn khối (giả lập 6–9, bản thử chỉ có khối 7), chọn lại khối thì về đúng ô đỏ đang học.
- Thầy ưng cách tổ chức lưới ô (08/12/2026), bắt tay làm **màn lý thuyết**. Bản thử đầu: `docs/ban-do-tram/thu-hai-nhip/hoc.html`, mở từ ô đỏ Hình học trên lưới (Toán 7 Bài 9, trạm 2 *Dùng dấu hiệu so le trong, đồng vị*, khuôn K6), học xong quay về lưới với số sao. Gồm lượt dạy 11 lần trả lời (Nhớ lại 1 · Khám phá 3 có **xoay đường b** · Gọi tên 1 · Đọc hiểu 1 · Xem mẫu 2 · Tự làm 2 · Mẹo 1), Khép vòng 2 câu, Lấy sao 4 câu. Mọi số đo máy sinh từ hình (góc φ của c, độ nghiêng θ của b); sai lần 2 thì câu quay lại cuối lượt với số mới; chép số ở A khi a không song song b là bẫy có lời riêng. Cùng artifact lưới ô (file `hoc.html`).
- Thầy chốt (08/12/2026): **thay luôn màn bản đồ của giáo viên** bằng lưới ô. Bản thử (`luoi-o.html`, chuyển vai ở màn chọn khối): mọi ô mở; dưới ô là số em đã xong / sĩ số, vạch sáng trong ô theo tỉ lệ; chấm đỏ là số em đang kẹt; ô Nháp/Ẩn màu khóa; hàng Ôn tập chưa có câu hiện ô viền đứt "Trống". Chạm ô: Chơi thử (không tính sao), Sửa trạm, Duyệt/Ẩn, Xem các em kẹt. Nút Giao ở mỗi hàng; ô lớn cuối phần hiện số em đã đạt; mục lục hiện % lớp đã xong; thanh dưới thêm Giao bài · Theo dõi như app. Số liệu lớp là giả lập.
- Thầy muốn (08/12/2026) **công thức đồng nhất với phông chữ**. Màn học: chữ số, °, −, +, =, ×, ÷ dùng thẳng Nunito; các kí hiệu Nunito không có (∥ ⊥ ∠ ≠ ≤ ≥ ⇒ Δ π ∈) vẽ bằng SVG nét tròn cùng độ đậm (`KH` trong `hoc.html`), hiện dần cùng chữ, máy đọc màn hình đọc thành lời ("song song"). Chưa vẽ ℕ ℤ ℚ ℝ, √, phân số: cần cho mạch Đại số.
- Thầy chốt (08/12/2026): **công thức theo nét Nunito chỉ ở màn lý thuyết**; Luyện tập và Thi đấu giữ nguyên MathJax 4 + New Computer Modern, chữ LM Sans. Đã đếm lệnh công thức trong 157 file .tex trên main: nhiều nhất `^` `widehat` `ot` `	rc` `dfrac/rac` `sqrt` `	riangle` `	ext` `overrightarrow/ec` `_` `parallel` `in` `{ }` `pi` `mathbb` `
e ge le` `dots` `left 
ight` `perp`; ít hơn: `pprox 	imes sin s 	an overline mid Leftrightarrow Rightarrow equiv pmod lpha sim subset pm cases`. Bộ kí hiệu nét Nunito làm dần trong màn học; mạch Đại số cần thêm phân số, căn, mũ, ℕ ℤ ℚ ℝ.

## Đang làm dở
- Không có.

## Việc tiếp theo
Thầy đã chốt 6 câu (08/12/2026, mục 5 `khuon-hoc.md`): giữ 11 khuôn; khuôn mặc định theo bài, trạm ghi đè; vượt bài + vượt chương thay Thử sức từng trạm; ô điền chỉ nhận số; hình kéo xoay được; không đọc thành tiếng, lời hiện dần từng chữ. Việc tiếp: phương án game hóa toàn chương trình 6–9 dựa trên 11 khuôn.

Thầy bấm thử artifact (mỗi lớp hai lượt: làm đúng hết, cố tình làm sai) và chốt mục 11. Sau đó làm bước 1–2 ở mục 12 trên Toán 6 Bài 1 (dựa trên kiểu gọn PR #148), rồi học thử ba kiểu em.

## Còn lại
- [ ] Các bước 1–6 ở mục 12 của bản thiết kế
- [ ] Chạy kiểm tra (AGENTS.md mục 3) khi có sửa mã

## File liên quan
- `AGENTS.md`
- `docs/ban-do-tram/thiet-ke-tram-hai-nhip.md`
- `docs/ly-thuyet-bac-thang/cu-phap.md` (kiểu gọn)
- `hoc-cung-cherry/ly-thuyet/k6-b1.js`
- `hoc-cung-cherry/client/bac-thang.js`, `hoc-cung-cherry/client/tram.js`, `hoc-cung-cherry/lib/srs.js`
- `docs/cham-phan-tram/ke-hoach.md` (PR #141, chấm sao theo phần trăm)

## Cách kiểm tra
Bản thử: mở `thu-hai-nhip/index.html` qua máy chủ tĩnh (cần thư mục `cherry/` cạnh trang). Đã chạy cả 4 lớp theo đường làm sai (có nhắc bấm vội, câu sai quay lại, làm lại cuối trạm) và đường làm đúng hết (bỏ qua phần học); không lỗi. Khi làm: chạy thử cỡ 390×844, ba lượt: làm đúng hết (phải bỏ qua phần học), sai vài câu (phải học rồi khép vòng), bấm bừa thật nhanh (phải bị dừng lại).

## Lưu ý cho người tiếp quản
- Không thêm loại màn mới; chỉ thêm trường `thu`, `meoTrong` và kiểu điền `{ dien }` vào kiểu gọn.
- Phần chấm sao không làm ở đây (PR #141).

## Kế hoạch làm trọn Toán 7 (thầy chốt 08/12/2026: làm trọn khối 7 trước, chưa làm theo khuôn cho cả 6–9)

Toán 7 có 37 bài, dùng đủ 11 khuôn: K6 10 bài, K3 5, K1 4, K7 4, K10 3, K2 2, K4 2, K8 2, K9 2, K11 2, K5 1.
Mỗi khuôn: bài mẫu → kịch bản khoảng 11 lần trả lời → đồ chơi Khám phá → máy sinh → thầy duyệt bản thử → chốt bảng dữ liệu khuôn.
Thứ tự theo Học kì I trước, xen hai mạch (mỗi bước là một bản thử mở từ ô trên lưới ô):

1. K1 · Bài 1 Tập hợp các số hữu tỉ (kèm phân số, ℚ nét Nunito) · đồ chơi: kéo thẻ vào 2 giỏ, đoán luật
   - **Xong bản thử 08/12/2026:** `thu-hai-nhip/hoc-k1.html`, mở từ ô Đại số Phần 1 · trạm "Nhận ra số hữu tỉ" (bảng `MAN` tên trạm → trang trong `luoi-o.html`). Giỏ ℚ: viết số thành phân số để thả vào giỏ; ba vòng lồng nhau ℕ ⊂ ℤ ⊂ ℚ kéo thẻ (hoặc chạm thẻ rồi chạm vòng); chọn ∈/∉. Phân số `{a/b}` và ℕ ℤ ℚ ℝ ∉ ⊂ vẽ nét Nunito. Máy sinh 11 loại thẻ, có bẫy {12/4}, {0/5}. Chạy máy giải trọn lượt + 4 câu lấy sao: không lỗi. Chờ thầy xem.
2. K2 · Bài 2 Cộng, trừ, nhân, chia số hữu tỉ · nhảy trên trục số
   - **Xong bản thử 08/12/2026:** `thu-hai-nhip/hoc-k2.html`, trạm 1 "Cộng, trừ số hữu tỉ" (Đại số Phần 1, hàng 2). Cherry nhảy trên trục chia phần tư, phần sáu, em chạm chỗ dừng (sai thì hiện từng bước nhảy); ba dòng vừa nhảy cho em tự thấy phải đưa về cùng mẫu; Gọi tên quy tắc; Xem mẫu đoán mẫu chung, quy đồng; Tự làm dòng sau, cả bài (6 ô, nhận mọi mẫu chung), tìm dòng sai của Minh (cộng cả mẫu / quên nhân tử); Mẹo. Lấy sao: tính, chọn 4 phương án sinh từ luật sai, tìm x, bài thực tế. Ô điền nhận mọi phân số bằng đáp án. Máy sinh 300 lượt không lỗi, chạy trọn lượt không lỗi. Chờ thầy xem. Thầy nói phần nhảy trên trục khó hiểu → sửa: dưới mỗi vạch có số đếm nhỏ (tử theo mẫu chung), em bấm **Nhảy** từng vạch cho Cherry đi, rồi điền tử chỗ Cherry dừng; dòng {−2/4} + {3/4} = {?/4} hiện ngay dưới trục.
3. K7 · Bài 13 Trường hợp c.c.c · nối mắt xích suy luận
   - **Xong bản thử 08/12/2026:** `thu-hai-nhip/hoc-k7.html`, trạm 5 "Trình bày chứng minh c.c.c" (Hình học Phần 2; ô có nhãn Học thử mở được dù chưa tới lượt). Hình cánh diều AB = AD, CB = CD: chạm cạnh cùng gạch; bấm Lật ΔADC qua AC thấy chồng khít; viết kí hiệu đúng thứ tự; chọn đủ 3 cặp cạnh (có cạnh chung); Xem mẫu chọn lý do; Tự làm dòng bị che, dòng có lý do bị tráo, xếp mắt xích (có mắt xích thừa); Mẹo. Khép vòng và lấy sao đổi tên điểm (ABCD, MNPQ, EFGH, RSTU) và đổi hình (đứng, quay ngược). Chạy trọn lượt không lỗi. Chờ thầy xem.
   - **Làm lại theo SGK KNTT Bài 13 (08/12/2026):** thầy thấy bản đầu khó với em học lần đầu. SGK để ở `D:\sgk` (ngoài kho). Thứ tự mới theo SGK: gấp giấy (lật, chồng khít) → hai tam giác cùng ba cạnh, bấm **Đo góc** thấy góc bằng nhau từng cặp → phát biểu c.c.c, chọn 3 cặp → **Xem mẫu** từng bước có bảng GT/KL, mỗi cặp cạnh tô màu cả trên hình lẫn dòng chữ → lý do, dòng thiếu, dòng sai, xếp xích, mẹo. Trình bày như SGK: "Hai tam giác … có:", "(theo giả thiết);", "Vậy … (c.c.c)."; góc viết có mũ. Màn viết kí hiệu chuyển xuống Khép vòng. Chạy trọn lượt không lỗi.
4. K4 · Bài 4 Quy tắc chuyển vế · cân thăng bằng
   - **Xong bản thử 08/12/2026:** `thu-hai-nhip/hoc-k4.html`, trạm 4 "Chuyển vế, đổi dấu" (Đại số Phần 1, hàng "Thứ tự phép tính và chuyển vế"). Theo thứ tự SGK KNTT Bài 4 mục 2: bài toán mở đầu là cái cân (quả bưởi x kg + quả cân = quả cân bên kia); em bấm **Bớt** ở từng đĩa, bớt một bên thì cân nghiêng, bớt cả hai thì thăng bằng, rồi tính x → viết cân thành đẳng thức (vế trái, vế phải) → thêm cùng số kg vào hai đĩa (a = b thì a + c = b + c) → Ví dụ 2 với vế phải âm (bỏ cân): cộng số đối vào hai vế, tính → số hạng sang vế kia đổi dấu gì → quy tắc chuyển vế → Xem mẫu như Ví dụ 3 (chuyển vế, quy đồng, em làm dòng cuối) → tự làm, dòng sai của Minh (quên đổi dấu), mẹo "A + B = C thì A = C − B". Khép vòng: x ± b = c, a − x = c. Lấy sao: tìm x, chọn dòng tiếp theo, a − x = c, bài chữ. Máy sinh 300 lượt mỗi màn không lỗi; chạy trọn lượt không lỗi. Chờ thầy xem.
5. K10 · Bài 18 Biểu đồ quạt tròn · kéo phần quạt, cột cho khớp bảng
   - **Xong bản thử 08/12/2026:** `thu-hai-nhip/hoc-k10.html`, trạm 1 "Đọc biểu đồ hình quạt tròn" (Đại số, chương "Đọc và vẽ biểu đồ", hàng "Biểu đồ quạt tròn"). Theo SGK KNTT Bài 18 mục 1: nhớ lại phân số → phần trăm → ba thành phần (tiêu đề, hình tròn, chú giải; khoanh vàng nhấp nháy) → cộng mọi phần ra 100% → hai hình quạt bằng nhau cùng tỉ lệ → nửa hình tròn là 50% → biểu đồ không ghi số, phần nào lớn nhất (quạt to hơn thì tỉ lệ lớn hơn) → gọi tên: mỗi hình quạt biểu diễn tỉ lệ → Xem mẫu lập bảng thống kê (Cherry viết hai dòng đầu) → tự tìm phần bị mờ (100% trừ các phần kia) → nhận xét sai của Minh (cộng sai hai phần) → mẹo một phần tư là 25%. Khép vòng: đọc tỉ lệ, phần bị mờ. Lấy sao: đọc tỉ lệ, quạt nhỏ nhất khi không có số, phần bị mờ, tổng hai phần. Số liệu đời thường tự sinh (3–4 phần, bội của 5, ít nhất 10%), không lấy số liệu SGK. Sai lần đầu thì biểu đồ không lộ số. Máy sinh 300 lượt mỗi màn không lỗi; chạy trọn lượt không lỗi. Các trạm 2–4 của hàng (tính số lượng, hoàn thiện biểu đồ chia sẵn, nhận xét) dùng lại cách vẽ này. Chờ thầy xem.
6. K5 · Bài 21 Dãy tỉ số bằng nhau · sơ đồ đoạn thẳng
   - **Xong bản thử 08/12/2026:** `thu-hai-nhip/hoc-k5.html`, trạm 1 "Dùng tính chất dãy tỉ số bằng nhau" (Đại số, chương "Tỉ lệ thức, tỉ lệ thuận – nghịch", hàng "Dãy tỉ số bằng nhau"). Theo SGK KNTT Bài 21: nhớ lại x/a = k thì x = k · a → HĐ1: từ một tỉ lệ thức tính (a + c)/(b + d) rồi (a − c)/(b − d), thấy vẫn bằng tỉ số cũ → sơ đồ đoạn thẳng: x/a = y/b nghĩa là x gồm a ô, y gồm b ô; bấm **Gộp hai đoạn** (đoạn y trượt nối vào x), tìm một ô = (x + y) : (a + b) → tính x, y → gọi tên tính chất → Xem mẫu như Ví dụ 1 (em tính x, y) → tự làm bài có tổng → dòng sai của Minh (tử trừ mà mẫu cộng) → mẹo "tử trừ thì mẫu trừ". Khép vòng: biết tổng, biết hiệu. Lấy sao: biết tổng, biết hiệu (có thể ra số âm như Luyện tập SGK), ba tỉ số, bài chữ chia theo tỉ lệ. Máy sinh 300 lượt mỗi màn không lỗi; chạy trọn lượt không lỗi. Trạm 2–3 của hàng (tìm hai số, chia theo tỉ lệ như Ví dụ 2) dùng lại sơ đồ này. Chờ thầy xem.
7. K9 · Bài 22 Đại lượng tỉ lệ thuận · hộp đen số vào số ra
   - **Xong bản thử 08/12/2026:** `thu-hai-nhip/hoc-k9.html`, trạm 1 "Nhận ra hai đại lượng tỉ lệ thuận" (Đại số, chương "Tỉ lệ thức, tỉ lệ thuận – nghịch", hàng "Tỉ lệ thuận"). Theo SGK KNTT Bài 22 mục 1: nhớ lại quãng đường đi đều → HĐ1 bảng t, s của ô tô (t = 1; 1,5; 2; 3) → HĐ2 chọn công thức s = vt, gọi tên tỉ lệ thuận, hệ số tỉ lệ → **hộp đen máy nhân**: bấm **Thả số**, số x bay vào máy, ra y; từ một cặp tìm a = y : x → thả ba số, điền hàng "y : x" trong bảng, thấy ba thương bằng a (Ví dụ 2) → gọi tên định nghĩa → Xem mẫu như Ví dụ 1 (a có thể âm; em tính y) → tự làm: tìm a rồi x khi biết y; chọn bảng tỉ lệ thuận; dòng sai của Minh (a = x/y) → mẹo x tỉ lệ thuận với y theo hệ số 1/a. Khép vòng: tìm a rồi y; tìm a rồi x. Lấy sao: thêm chọn bảng, bài chữ mua hàng. Máy sinh 300 lượt mỗi màn không lỗi; chạy trọn lượt không lỗi. Chờ thầy xem.
8. K3 · Bài 26 Cộng, trừ đa thức · thẻ đơn thức, ghép mảnh
   - **Xong bản thử 08/12/2026:** `thu-hai-nhip/hoc-k3.html`, trạm 1 "Cộng hai đa thức" (Đại số, chương "Đa thức một biến", hàng "Cộng, trừ đa thức"). Theo SGK KNTT Bài 26 mục 1: nhớ lại cộng hai hạng tử cùng bậc → mở đầu bằng số (coi 7 như x, gom các số hạng có 7²) → bỏ dấu ngoặc (chọn dòng đúng; luật sai đổi dấu Q) → **xếp thẻ vào khay cùng bậc**: thẻ mỗi bậc một màu (x³ tím, x² xanh dương, x xanh lá, số cam), chạm thẻ rồi chạm khay, nhầm khay thì Cherry nói vì sao → cộng hệ số trong từng khay, hạng tử lẻ giữ nguyên (Cách 1) → gọi tên → Xem mẫu Cách 2 đặt tính cột (Cherry làm hai cột đầu) → tự đặt tính cột → dòng sai của Minh (bỏ sót hạng tử không có bạn cùng bậc) → mẹo bậc khuyết để khoảng trống. Khép vòng: đặt tính cột, chọn tổng đúng. Lấy sao: thêm hệ số của một bậc, cộng ba đa thức (Vận dụng 1). Số mũ viết bằng kí tự ² ³ của phông (thẻ là ô flex nên chỉ số trên bị vỡ). Máy sinh 300 lượt mỗi màn không lỗi; chạy trọn lượt không lỗi. Trạm 2 (trừ hai đa thức) và trạm 3 (cột dọc) dùng lại thẻ, khay, bảng cột. Chờ thầy xem.
9. K11 · Bài 30 Xác suất của biến cố · rút bi, quay vòng
   - **Xong bản thử 08/12/2026:** `thu-hai-nhip/hoc-k11.html`, trạm 2 "Tính xác suất khi các kết quả đồng khả năng" (Đại số, chương "Biến cố và xác suất", hàng "Xác suất của biến cố"). Theo SGK KNTT Bài 30 (soạn theo nội dung sách đã biết, không mở được `D:\sgk`): nhớ lại biến cố chắc chắn, không thể, ngẫu nhiên (Bài 29) → ba hộp bi: hộp nào "rút được bi đỏ" là chắc chắn (xác suất 1) → điền xác suất 1 và 0 cho hộp toàn đỏ, hộp không có đỏ; hộp trộn "ở giữa 0 và 1" → **rút bi có hoàn lại**: bấm **Rút 10 lần** đủ 60 lần, bảng đếm từng màu, thấy ba màu ra gần bằng nhau (đồng khả năng) → **vòng quay** k phần bằng nhau: bấm **Quay** 3 lần (kim quay thật, có bảng đếm), điền xác suất 1/k → gọi tên: k biến cố đồng khả năng, luôn xảy ra đúng một thì mỗi biến cố 1/k → Xem mẫu xúc xắc chẵn/lẻ (Cherry viết hai dòng đầu) → tự làm: rút thẻ 1..n; xúc xắc "chia hết cho 3" chia 3 nhóm, mỗi nhóm 2 mặt; Minh dùng 1/2 cho hộp 2–3 bi đỏ, 1 bi xanh (thiên kiến đồng khả năng) → mẹo "chỉ dùng 1/k khi các biến cố đồng khả năng". Khép vòng: rút thẻ hoặc chọn 1 bạn trong tổ; vòng quay. Lấy sao: xác suất 0 hoặc 1; hộp k bi khác màu; thẻ chẵn/lẻ hoặc đồng xu; chọn tình huống đồng khả năng. Không dùng "thuận lợi / có thể" (của Toán 8 Bài 31); ô phân số nhận mọi phân số bằng đáp án. Rút bi mô phỏng có giảm dao động (70% rút theo lượt xáo, 30% ngẫu nhiên) để 60 lần đã thấy gần bằng nhau. Máy sinh 300 lượt mỗi màn không lỗi; chạy trọn lượt (đúng hết và cố tình sai) không lỗi. Chờ thầy xem.
10. K8 · Bài 36 Hình hộp chữ nhật · trải hình, đếm khối
   - **Xong bản thử 08/12/2026:** `thu-hai-nhip/hoc-k8.html`, trạm 4 "Tính thể tích" (Hình học, chương "Hình hộp và lăng trụ đứng", hàng "Hình hộp chữ nhật và hình lập phương"). Thầy gửi ảnh SGK KNTT Toán 7 tập 2 trang 85–91; bám mục 2 phần Thể tích: nhớ lại số ô của đáy (dài · rộng) → bấm **Xếp thêm 1 lớp** hình lập phương cạnh 1 dm vào hộp carton đến đầy (như Hình 10.8), đếm cả hộp = số lớp · số hình mỗi lớp → mỗi hình 1 dm³ nên thể tích = a · b · c dm³ → chọn tích đúng (bẫy tổng, thiếu một kích thước) → gọi tên V = abc → lập phương V = a³ → Xem mẫu hộp sữa đáy vuông như Ví dụ 2 (Cherry viết công thức, thay số) → tự làm hộp quà; tìm chiều cao (c = V : [diện tích đáy]); dòng sai của Minh quên nhân chiều cao → mẹo đơn vị thể tích mũ 3. Khép vòng: hộp, lập phương. Lấy sao: hộp; tìm chiều cao; chọn đơn vị cm³/cm²/cm; bể nước đổi dm³ ra lít (như Vận dụng 2). Viết dấu nhân "·" như SGK. Ô điền nhận tới 5 chữ số. Diện tích xung quanh (trạm 3) chưa làm; trải hình khai triển (Hình 10.4, 10.6) dành cho trạm 2–3.
   - Lưới ô: hai hàng đều có trạm "Tính thể tích" nên bảng `MAN` nhận thêm khoá `tên hàng|tên trạm` (hàm `manO`).
(K6 đã có bài mẫu: Bài 9 dấu hiệu song song.)
11. Đổ dữ liệu cả 37 bài: Claude soạn nháp dữ liệu mọi trạm theo khuôn, máy kiểm, thầy duyệt theo từng phần ngay trên lưới ô (mọi ô mở màn học thật).
   - **Bắt đầu 08/12/2026 (thầy: "ok làm đi"), làm theo từng Phần, Phần 1 Số hữu tỉ trước.** Mỗi trạm một trang `thu-hai-nhip/hoc-7-<số phần>-<tên>.html`, chép máy chạy của trang khuôn gần nhất rồi thay DAY/KHEP/SAO; thêm một dòng vào `MAN` của `luoi-o.html`. SGK PDF (bản quét, không có chữ) ở thư mục chung của project `/mnt/project-files/` và máy thầy `D:\SGK` (Toán 7 tập 1, tập 2); trang PDF = trang sách + 1 ở tập 1.
     - [x] Biểu diễn số hữu tỉ trên trục số — `hoc-7-1-truc.html` (khuôn K2 'truc', theo SGK Bài 1 trang 6–7: đơn vị mới, −3/2, số bằng nhau cùng một điểm)
     - [x] Tìm số đối của số hữu tỉ — `hoc-7-1-doi.html` (SGK trang 6–7: Chú ý, Nhận xét Hình 1.5; bẫy nhầm số nghịch đảo)
     - [x] So sánh hai số hữu tỉ — `hoc-7-1-ss.html` (SGK trang 8: HĐ3, HĐ4, Ví dụ 2, Luyện tập 3)
     - [x] Nhân, chia số hữu tỉ — `hoc-7-1-nc.html` (SGK trang 12: HĐ3, Ví dụ 3)
     - [x] Tính hợp lí với số hữu tỉ — `hoc-7-1-hl.html` (SGK trang 10–12: Ví dụ 1, Luyện tập 4)
     - [x] Giải bài toán thực tiễn với số hữu tỉ — `hoc-7-1-tt.html` (SGK trang 10–13: Ví dụ 4, Vận dụng 1, bài 1.11)
     - [x] Tính lũy thừa của số hữu tỉ — `hoc-7-1-lt1.html` (SGK trang 16–17: HĐ1–3, Ví dụ 1)
     - [x] Nhân, chia hai lũy thừa cùng cơ số — `hoc-7-1-lt2.html`
    - [x] Tính lũy thừa của lũy thừa — `hoc-7-1-lt3.html`
    - [x] Rút gọn biểu thức có lũy thừa — `hoc-7-1-lt4.html`
    - [x] Tính đúng thứ tự trong ℚ — `hoc-7-1-tt2.html`
    - [x] Bỏ dấu ngoặc với số hữu tỉ — `hoc-7-1-bn.html`
    - [x] Hiểu tính chất của đẳng thức — `hoc-7-1-dt.html`
    - [x] Tìm x bằng quy tắc chuyển vế — `hoc-7-1-tx.html` ("Chuyển vế, đổi dấu" là `hoc-k4.html`)
    - **Phần 1 xong 08/12/2026, chờ thầy duyệt.** Mỗi trang: chạy trọn lượt (đúng và sai), máy sinh 300 lượt, không lỗi trang. Tiếp theo: Phần 2 (Số thực) khi thầy duyệt.
    - Quy tắc thầy chốt 09/12/2026: màn học không nhắc SGK, không ghi nhãn kiểu "Ví dụ 2", "HĐ", "Luyện tập", không dùng nguyên số liệu của sách; đã gỡ hết ở các màn cũ.

### 12. Phần 2 Số thực và Hình học Phần 1 (08–09/12/2026, thầy đi ngủ, dặn làm tiếp)
- [x] Phần 2 Số thực: 11 trạm `hoc-7-2-*.html`. Ô điền có phím dấu phẩy (`phay:1`) để nhập số thập phân.
- [x] Làm đẹp công thức (thầy nhắc 09/12): hàm `cthuc` trong `md()`: số mũ thành `<sup>`, ngoặc cao quanh phân số, căn có gạch ngang, `x mũ [0]` thành ô số mũ nhỏ, `«xOy»` thành kí hiệu góc có mũ. Đã áp cho mọi trang hoc-7-* và hoc-k1, k2, k4, k5, k8, k9, k10, k11.
- [x] Hình học Phần 1: 12 trạm `hoc-7-h1-*.html`. Máy chạy có thêm `m.hinh` (chuỗi SVG hoặc hàm), thư viện vẽ: `dt`, `tia`, `cung`, `vuong`, `veSS` (hai đường thẳng bị cắt, đánh số góc 1 trên phải, 2 trên trái, 3 dưới trái, 4 dưới phải).
- Cách dựng trang mới: khối màn trong /tmp không còn; chép một trang cùng loại rồi thay đoạn từ `/* ---------- các màn ---------- */` đến dòng `const SAO=`.
- [x] Hình học Phần 2 (tam giác), 23 trạm `hoc-7-h2-*.html`: tổng ba góc (`g3`, `gv`, `pl`); c.c.c (`c1`–`c5`); c.g.c, g.c.g (`cg1`–`cg5`); tam giác vuông (`v1`–`v5`); tam giác cân, đường trung trực (`n1`–`n5`). Hình vẽ mới trong `cong-cu/hh.js`: `tgO` (tam giác theo hai góc, vừa khung), `gach` (gạch cạnh bằng nhau), `veTGs` (nhiều tam giác, có `so` ghi độ dài cạnh, `an` ẩn tên đỉnh trùng). Hình chung trong `cong-cu/khoi/chung.js`: hai tam giác bằng nhau, hình cánh diều, hình nơ, tam giác cân có đường cao, đường trung trực.
- Cách dựng lại một trang: `cat khoi/chung.js khoi/<trạm>.js > _x.js` rồi `python3 build2.py <trang> "<tên trạm>" "<mô tả>" "<kịch bản>" _x.js` (build2.py đọc base-hh.html, pre.js, hh.js trong /tmp/p2; chép từ cong-cu/ sang trước).
- [x] Phần còn lại của Toán 7 (09/12/2026), mỗi trạm qua tt (đúng/sai) và gen:
  - Thống kê `tk1`–`tk9` (biểu đồ quạt `quat`, đoạn thẳng `duong` trong hh.js); Tỉ lệ thức, tỉ lệ thuận/nghịch `tl1`–`tl12`; Đa thức `dt1`–`dt16`; Xác suất `xs1`–`xs5`.
  - Hình học Phần 3: góc–cạnh đối diện `h3a1`–`a3`; đường vuông góc, đường xiên `h3b1`–`b3` (hình `veVX`); bất đẳng thức tam giác `h3c1`–`c3`; trung tuyến, trọng tâm, phân giác, điểm cách đều ba cạnh `h3d1`–`d4`; trung trực, điểm cách đều ba đỉnh, đường cao, bốn đường `h3e1`–`e4` (hình `veDB` vẽ trung tuyến/phân giác/đường cao/trung trực; `trongT`, `tamNoi`, `tamNg`, `trucT`).
  - Hình khối: hình hộp `hk1`–`hk3` (thể tích hình hộp dùng trang cũ `hoc-k8`), lăng trụ đứng `lt1`–`lt4`. Hình `veHop`, `veLT`, hình khai triển `baNet` (NETD gấp được, NETS không), `baNetLT`.
  - Hàm dùng chung nằm ở `cong-cu/khoi/chung2.js`. Dựng trang: `python3 mk.py <id> "<tên trạm>" "<mô tả>" "<kịch bản>" [bài]` (cong-cu/mk.py; tên trạm trùng thì truyền tên bài để khóa MAN là `bài|tên`).
  - Lưu ý: khối màn phải có `const QT` (máy chạy dùng ở màn lấy sao); `ls` trước khi đặt tên file mới.
  - Bỏ qua các ô Ôn tập (trộn trạm, máy chạy làm sau).

### 13. Bài mẫu theo chuẩn sư phạm: Tam giác cân và đường trung trực (09/12/2026)
Thầy nhắc: Khám phá không bắt đoán tên chưa học; tình huống thực tế phải có hình vector; mỗi trạm cần kéo thả; học sinh yếu cũng hiểu. Theo `docs/ban-do-tram/chuan-su-pham.md` (mục 5 bổ sung 09/12).
- [x] Máy chạy (`cong-cu/base-hh.html`) có 3 loại màn mới, thêm bằng `cong-cu/keo-tha-patch.py` (dấu `/* keo-tha */`, chạy lại không sao):
  - `khay`: phân loại / ghép, `{loai:'khay',nhom:[ô...],the:[[chữ,số ô],...],meo,ghep?:1}`; kéo thả bằng pointer hoặc chạm thẻ rồi chạm ô.
  - `sx`: sắp xếp bước, `{loai:'sx',the:[các bước theo đúng thứ tự],meo}`.
  - `the`: thẻ kiến thức, `{loai:'the',tieu,noi,hinh2?}`, nút "Đã hiểu"; `\n` xuống dòng.
- [x] Thư viện hình minh họa thực tế `cong-cu/khoi/minh.js` (`MH.nha({gA,hoiB})`, `MH.haiNha({kc,tt,gy,noi})`, hộp bánh, xúc xắc, cốc…), mk.py tự gộp.
- [x] Viết lại n1–n5 theo khung: Nhớ lại → Khám phá (chỉ hỏi điều quan sát/đo được, tên giới thiệu trong lời khen) → Thẻ kiến thức → Đọc hiểu → kéo thả → Xem mẫu bằng `sx` → Tự làm xen kẽ (không quá 2 câu chọn liền nhau) → Khép vòng giải lại tình huống mở bài (n1 đặt câu hỏi mái nhà, n2 khép vòng 110° → 35°; n5 mở bằng hai nhà và giếng, khép vòng ở cuối trạm).
- Dựng: `OUT=hoc-7-h2-n2.html python3 mk.py n2 "Tính góc trong tam giác cân" ...` (dùng đúng tên trạm cũ để không thêm khóa MAN thừa).
- [ ] Chờ thầy duyệt bài mẫu, rồi sửa hàng loạt các trạm khác theo cùng khung.

## 14. Sửa hàng loạt theo khuôn tam giác cân (09/12/2026)
- Đã xong theo khuôn (thẻ kiến thức, 2–3 màn kéo thả, không quá 2 câu chọn liền, khép vòng): tam giác vuông v1–v5 (hình thang dựa tường, giá kệ, con dốc mới trong `minh.js`), tam giác bằng nhau c1–c5, cg1–cg5.
- Cách làm: `ex.py <fid>` tách khối từ HTML vào /tmp/blk; viết spec ở `cong-cu/spec/<fid>.py` (thứ tự dòng DAY cũ + dòng mới, KHEP, SAO); `chay.sh <fid>` dựng lại (in.py dùng base-hh mới nhất) và chạy kiểm tra; `cau.js` đếm câu chọn liền, số màn kéo thả, thẻ.
- `haiTG({...,giu:1})` giữ nguyên thứ tự đỉnh của tam giác thứ hai (khi lời bài nói ΔDEF vuông tại D).
- Bản đồ: ô trạm chỉ có số; bấm hiện popup tên trạm + "Vào học" (thầy chốt 09/12).
- Xong thêm: h2-g3/gv/pl và toàn bộ Hình học Phần 3 (h3a1…h3e4, 16 trạm). Bỏ nhãn "Ví dụ" trong thẻ/lời (đổi thành "Chẳng hạn").
- Lưu ý: vài khối cũ (h3c1, h3c3) có `const MH={…}` cũ, phải xoá khỏi `.goc.js` vì minh.js đã có MH.
- XONG cả 126 trạm Toán 7 (09/12): Hình học h1/h2/h3/hk/lt, Số hữu tỉ 1-*, Số thực 2-*, đa thức dt1–16, thống kê tk1–9, tỉ lệ thức tl1–12, xác suất xs1–5. `cau.js` trên mọi trang: 0 trang quá 2 câu chọn liền, mọi trang có ≥2 màn kéo thả và thẻ kiến thức.
- Trang Đại số/TK/XS dùng `chay2.sh` + `in2.py` (giữ trợ giúp riêng của trang ở `<fid>.mid.js`) và `rb2.py` (đọc được dòng DAY nhiều dòng, trợ giúp khai báo sau DAY).
- Còn lại (nhẹ): đổi xưng hô "cậu" ở một số trang; chờ thầy duyệt rồi mới đưa lên app.

## 15. Thử chế độ LUYỆN (chỉ câu hỏi), 09/12 tối

Thầy chốt: trạm kĩ năng chỉ gồm câu hỏi (trắc nghiệm, nối ý, điền, đúng/sai, sơ đồ đi lên, sắp xếp lời giải), không lý thuyết, không màn game riêng.

- `cong-cu/base-hh.html`: cờ `LUYEN=1` + `locLuyen(DAY)` trong `batDau`: bỏ màn Khám phá, mọi thẻ/mẹo, gộp các pha còn lại thành "Luyện tập"; thanh tiến độ chỉ hiện pha có mặt (Luyện tập, Ôn lại, Lấy sao). `veSx` có kiểu `len:1` (sơ đồ đi lên: kết luận ở trên, "⇧ cần có" giữa các ô).
- Làm thử chương Tam giác bằng nhau: h2-c1..c5, h2-cg1..cg5. Phần thêm ở `cong-cu/spec/luyen/<fid>.py` (EX, ITEMS) + `chung.js` (hvTG, dsKhay Đúng/Sai); dựng bằng `spec/luyen/chay4.sh`.
- Kết quả: 11–12 câu/trạm, không thẻ lý thuyết, tối đa 2 câu chọn liền, 5–6 câu kéo thả; tt/gen sạch.
- Chưa đổi hàng loạt các trạm khác: chờ thầy duyệt. Lưu ý: dựng lại trang nào bằng base-hh mới cũng sẽ ở chế độ LUYỆN.
