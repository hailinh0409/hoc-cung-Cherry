# Tiến độ: Trạm mẫu theo khuôn 4 nhịp (Số hữu tỉ, Trạm 1)

- Nhánh: `claude/tram-mau` · PR: #131
- Người đang làm: Claude · Cập nhật lần cuối: 06/12/2026
- Trạng thái: Trạm 1 hai bản (chat, lai) + Trạm 2 bản có căn cứ khoa học + bài hình Toán 9 Bài 16 Trạm 1 + bản bậc thang Toán 6 Tập hợp Trạm 1 xong, chờ thầy học thử, chọn kiểu và chọn cách học đưa vào app
- Bản xem thử (riêng tư, thầy mở bằng tài khoản Claude): https://claude.ai/artifact/WEKoAMYdsaV9NJakYAF3PW

## Bắt đầu từ đâu
Trang trạm mẫu đứng riêng, chưa đụng mã app: `docs/tram-mau/index.html` là trang chọn, dẫn tới `chat.html` (Trạm 1 kiểu chat cuộn liền), `lai.html` (Trạm 1 kiểu lai) và `tram2.html` (Trạm 2 trục số, kiểu lai, áp dụng các cách học có căn cứ); ảnh trong `docs/tram-mau/anh/`. Nội dung gốc của trạm hiện có: `hoc-cung-cherry/ngan-hang/tram/lop7/k7-b1.tex` (trạm đầu tiên).

## Mục tiêu
Thầy chưa ưng phần học lý thuyết trên bản đồ (trạm học cùng Cherry) ở cả 4 mặt: mạch dạy rời rạc, chữ và công thức khó đọc, giao diện và cảm giác, nội dung soạn. Thầy đồng ý (06/12/2026): làm trọn **một trạm mẫu** (Toán 7 Bài 1 Trạm 1 "Nhận ra số hữu tỉ") thành trang riêng để thầy học thử trên điện thoại, trước khi sửa app và 296 trạm.

## Quyết định đã chốt với thầy
- Làm trạm mẫu trước, chưa sửa mã app, chưa soạn lại trạm nào khác (06/12/2026).
- App đang có hai kiểu học lý thuyết: **kiểu chat** (cuộn liền, bật theo khối ở Ngân hàng câu hỏi → Lý thuyết kiểu chat) và **màn theo bước** (thầy duyệt 01/12/2026, luật mỗi màn vừa 390×844 không cuộn; 43 bài trạm trong `MAN_BUOC`, `client/tram.js`). Bản chat của trạm mẫu đi ngược luật 01/12, Claude đã báo thầy (06/12/2026).
- Thầy yêu cầu dựng **kiểu lai** (06/12/2026) để so với bản chat: màn theo bước nhưng giữ mạch (dải Bản tin, Sổ tay, nút xem lại).
- Thầy hỏi cách học lý thuyết Toán có căn cứ khoa học, rồi giao làm thử trên Bài 1 Toán 7 (06/12/2026): Claude làm Trạm 2 "Biểu diễn số hữu tỉ trên trục số", mỗi màn một cách, có dòng "Căn cứ" bật tắt được.
- Thầy nhận xét (06/12/2026): "Cách học lý thuyết cũ toàn đọc chữ, cách học mới có vẻ ổn" — đồng ý hướng Trạm 2 (lai + các cách học có căn cứ); chưa chốt riêng bỏ kiểu chat.
- Thầy giao (06/12/2026): bài toàn lý thuyết và bài hình học phẳng cần cách tiếp cận khác nhau; làm thử trên artifact màn "Vị trí tương đối của đường thẳng và đường tròn" (Toán 9 Bài 16 Trạm 1).
- Thầy đặt mục tiêu (06/12/2026): tìm cách học lý thuyết mà **cả học sinh trung bình cũng hiểu**. Claude đề xuất "bậc thang có lưới đỡ": làm mẫu → làm cùng → tự làm, bước nhỏ, sai thì xuống bậc (gợi ý → câu dễ hơn → ôn kiến thức nền), hình và lời thường trước kí hiệu, bớt chữ, qua ý khi thành thạo; thử với học sinh trung bình thật.
- Thầy chốt hướng (06/12/2026): làm chuẩn thì **bắt đầu lý thuyết từ lớp 6**.
- Khuôn 4 nhịp cho mỗi trạm (đề xuất, chờ thầy duyệt qua trạm mẫu): **Tình huống** (hỏi một câu) → **Em thử** (đoán, làm có dẫn dắt) → **Hiểu** (Cherry giải thích vì sao, rồi thẻ kiến thức ngắn) → **Tự làm** (rồi quay lại trả lời câu mở bài). Cherry không hỏi điều chưa dạy; câu đã hỏi phải có lời đáp.

## Đã xong (đã commit)
- [x] Mở nhánh, file tiến độ
- [x] Trang trạm mẫu Toán 7 Bài 1 Trạm 1 — `docs/tram-mau/index.html`
- [x] Học thử ở 390×844 đến hết trạm (đúng, sai lần 1, sai lần 2 lộ đáp án; nối ý; hai vòng), không lỗi trên bảng điều khiển; sửa: thẻ phép đổi trôi khỏi màn hình, phân số trong dòng nhỏ, thiếu bước ra mẫu 4
- [x] Đăng bản xem thử (artifact)
- [x] Bản lai `docs/tram-mau/lai.html`: 13 màn, mỗi màn một việc; dải **Bản tin** dưới thanh trên luôn hiện tình huống và kết quả vừa làm (−1,5 → −3/2 → −6/4), nháy xanh khi đổi; thẻ kiến thức **bay vào Sổ tay** (nút trên cùng, có số đếm, chạm mở xem); nút **‹ xem lại** màn trước (chỉ xem); làm xong câu thì ẩn đáp án không chọn cho vừa màn. Đã đo ở 390×844: mọi màn, kể cả khi hiện lời nhắc và khi lộ đáp án, không phải cuộn; không lỗi trên bảng điều khiển
- [x] Trang chọn `index.html` để thầy mở hai bản; bản chat đổi tên thành `chat.html`
- [x] Trạm 2 có căn cứ `docs/tram-mau/tram2.html` (15 màn, kiểu lai, nhịp mới "Ôn" ở đầu). Mỗi màn một cách: ôn giãn cách câu Trạm 1 (Cepeda 2006) · thẻ úp tự nhớ lại (Roediger & Karpicke 2006) · đoán trước trên nhiệt kế (Richland, Kornell & Kao 2009; Fyfe 2014) · nhiệt kế nằm ngang thành trục số · ví dụ mẫu từng bước 3/4 (Sweller; Renkl & Atkinson 2003) · rút dần −5/4 (Cherry bước 1, em bước 2) · tự giải thích "vì sao sang trái" (Chi 1989; Aleven & Koedinger 2002) · tự làm cả hai bước 2/3 · thẻ quy tắc sau khi làm, bay vào Sổ tay · so sánh hai cách 6/−4 (Rittle-Johnson & Star 2007) · trộn dạng 0,75 với nút Chắc chắn / Đoán thôi (Rohrer 2015; Butterfield & Metcalfe 2001) · khép vòng: đặt Đỉnh A, B trên một trục · thẻ úp quy tắc cuối trạm · lịch ôn 1–3–7 ngày, câu "chắc mà sai" ôn sớm nhất. Trục số SVG chạm được (chọn vạch rồi Kiểm tra, nhắc theo lỗi: sai bên, sai số vạch). Đo ở 390×844, làm sai mọi câu, có dòng căn cứ: không màn nào cuộn (màn rút dần dư 1 px)
- [x] Bài hình `docs/tram-mau/hinh.html` (Toán 9 Bài 16 Trạm 1, 15 màn, kiểu lai, 5 nhịp Ôn · Tình huống · Khám phá · Hiểu · Tự làm). Cách tiếp cận riêng cho hình học phẳng: **Thấy (kéo hình) → Đổi từng đại lượng → Tự phát biểu → Thẻ → Áp dụng**. Màn: ôn khoảng cách từ điểm đến đường thẳng (Ausubel) · đoán số điểm chung nhiều nhất · kéo mặt trời mọc qua chân trời, đếm điểm chung · kéo đường thẳng a qua (O; 3 cm), số đo d chạy theo, phải tạo đủ 3 vị trí (Chan & Leung 2014; Alfieri 2011) · giữ d = 4, kéo R đến khi vừa chạm (biến thiên, Marton 2015) · em tự chọn dấu <, =, > cho 3 dòng trước khi xem thẻ (Slamecka & Graf 1978) · thẻ SGK có 3 hình nhỏ, tiếp tuyến, tiếp điểm, bay vào Sổ tay · tự giải thích vì sao d < R thì cắt · "đừng tin mắt": hình trông như chạm nhưng d = 2,9 < 3 (van Hiele) · tự làm R = 5, d = √20 (trộn với căn bậc hai) · hỏi ngược: tiếp tuyến của (O; 6) thì d = ? · trường hợp d = 0 · khép vòng mặt trời mọc nửa chừng · thẻ úp cuối · lịch ôn. Dải trên cùng là bảng quy tắc tự lấp dần (? → 2/1/0 điểm → d < R, d = R, d > R). Đo ở 390×844, làm sai mọi câu, có dòng căn cứ: không màn nào cuộn

- [x] Rà bài Tập hợp lớp 6 hiện tại (`ngan-hang/tram/lop6/k6-b1.tex`, 06/12/2026): câu lấy sao trạm 1 hỏi điều chưa dạy (biến x, tập hợp cho bằng tính chất), định nghĩa SGK đến sau một ví dụ, cách viết { } chỉ là thẻ đọc, thẻ ∈ ∉ dùng chữ a, b, A, nhảy từ quả sang số quá nhanh, ít lượt làm có dẫn dắt, sai thì lộ đáp án, trạm 3 (x, dấu "|") dẫn dắt mỏng, trạm 4 quá dày, chưa có thẻ úp, Chắc/Đoán
- [x] Bản bậc thang `docs/tram-mau/tap-hop.html` (Toán 6 Bài 1 Trạm 1, cho học sinh trung bình, 15 màn + câu dễ hơn tự chèn): nhặt quả đỏ vào giỏ · tìm thứ lạc ở 3 nhóm (quả, chữ cái, số) · tên gọi lời thường rồi lời SGK · ① Cherry làm mẫu viết A = {…} từng bước · ② viết cùng B (chữ cái của HOA) · ③ tự chọn cách viết đĩa D, sai thì chèn câu dễ hơn · ① Cherry soi tìm dâu, nho → ∈, ∉ (dùng hình quả) · thẻ ∈ ∉ · ② ∈/∉ với quả, sai thì Cherry soi từng phần tử · ①→② tập số B = {1; 3; 5; 7} · ③ Ai nói sai (tập C) · ③ tự làm có Chắc/Đoán (M = {2; 5; 9}, chữ cái của HOA), sai thì chèn câu dễ hơn · thẻ úp quay lại giỏ quả · lịch ôn + bảng "chỗ vướng" cho thầy (số lần sai, thời gian từng màn, chỉ lưu trên máy). Không hỏi x, không hỏi tính chất. Dòng căn cứ mặc định ẩn. Đo ở 390×844, làm sai mọi chỗ, có dòng căn cứ: không màn nào cuộn

## Trạm mẫu làm gì khác trạm cũ
- **Mạch dạy:** câu mở bài là câu trạm này trả lời được ("−1,5 có viết được thành phân số không?"); câu "nơi nào lạnh hơn" chỉ nêu làm đích, cuối trạm đưa hai số về cùng mẫu 4 và hẹn Trạm 4. Em đoán (không chấm) → em làm có dẫn dắt từng bước (tử số, rút gọn) → nối ý mở rộng → mới đến tên gọi và thẻ kiến thức → xếp hai vòng ℤ ⊂ ℚ → 3 câu tự làm → quay lại bản tin → thẻ "Nhớ sau Trạm 1".
- **Chữ, công thức:** công thức phông có chân STIX Two, chữ Nunito 18 px; phân số dựng bằng HTML, trong ô chọn 26 px, trong dòng chữ phóng 1,12 lần; phép đổi số nằm ngay trong thẻ câu hỏi và đổi màu khi làm đúng.
- **Giao diện:** một dòng chat liền, cuộn lại xem được; thanh 4 nhịp trên cùng; dấu chia nhịp trong chat; ba loại khối cố định: lời Cherry (trắng), "Lượt của cậu" (viền vàng), thẻ kiến thức (nền xanh lá); một nút duy nhất ở đáy (Tiếp / Kiểm tra vàng / Tiếp tục đỏ); Cherry nói liền nhau chỉ hiện ảnh một lần.
- **Giữ luật đã chốt:** chọn rồi bấm Kiểm tra; hai lần làm trước khi lộ đáp án; báo lỗi theo đáp án sai.

## Đang làm dở
- Không có. Chờ thầy góp ý.

## Việc tiếp theo
Thầy học thử hai bản trên điện thoại và chọn một kiểu. Kiểu được chọn thành kiểu chung, kiểu kia bỏ dần. Sau đó: (1) sửa khung trạm trong app theo khuôn và kiểu đã chọn (`client/chat.js`, `client/chat.css`, `client/tram.js`); (2) viết lại luật soạn trạm cho Gemini (`docs/ban-do-tram/quy-tac-gemini.md`, `huong-dan-soan-chuong.md`); (3) soạn lại dần từng chương.

## Còn lại
- [ ] Thầy học thử hai bản, chọn một kiểu chung cho mọi bài lý thuyết; sửa trạm mẫu theo góp ý
- [ ] Thầy học thử bản bậc thang Tập hợp và cho 3–4 em trung bình học thử, xem bảng chỗ vướng
- [ ] Thầy học thử bài hình, chốt khuôn riêng cho bài hình học phẳng (hình kéo được cần cú pháp mới trong `begin{tram}`)
- [ ] Thầy học thử Trạm 2, chọn các cách học đưa vào app (luật soạn + mã: thẻ úp, ôn nhanh đầu trạm, rút dần, tự giải thích, Chắc/Đoán nối với `lib/srs.js`)

## File liên quan
- `AGENTS.md`
- `docs/tram-mau/index.html`, `chat.html`, `lai.html`, `tram2.html`, `hinh.html`, `tap-hop.html`
- `hoc-cung-cherry/ngan-hang/tram/lop9/k9-b16.tex`, `docs/ban-do-tram/khung-tram/k9.md` (nội dung gốc bài hình)
- `hoc-cung-cherry/client/tram.js` (`MAN_BUOC`), `hoc-cung-cherry/client/chat.js` (màn theo bước: `chatGroups`, `buoc`)
- `hoc-cung-cherry/ngan-hang/tram/lop7/k7-b1.tex`
- `docs/ban-do-tram/quy-tac-gemini.md`

## Cách kiểm tra
Chạy `python -m http.server 3480 -d docs/tram-mau`, mở http://localhost:3480 (trang chọn), chế độ điện thoại 390×844, đi hết trạm.

## Lưu ý cho người tiếp quản
Không ghi gì lên Supabase. Trạm mẫu viết thẳng bằng JS (mảng `S` trong `index.html`), chưa đi qua bộ đọc `begin{tram}`; khi đưa vào app cần thêm cú pháp cho: câu đoán không chấm, thẻ câu hỏi có dòng phép tính đổi theo bước (`eq`/`eqOk`), dấu chia nhịp.
