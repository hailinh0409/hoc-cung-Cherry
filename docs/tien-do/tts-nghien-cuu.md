# Nghiên cứu đọc thành tiếng (TTS) cho "Học cùng Cherry"

Lập ngày 01/12/2026. **Chỉ nghiên cứu**: chưa sửa mã app, chưa đăng ký tài khoản, chưa tạo key, chưa gọi API trả phí. Mọi số đo lấy bằng script chỉ-đọc trên `ngan-hang/tram` (76 bài HK I, 288 trạm). Điều gì chưa kiểm chứng được thì ghi "chưa kiểm chứng". **Chưa ai nghe thử chất lượng giọng** (không có cách nghe trong phiên này), nên mọi nhận xét về độ tự nhiên là suy đoán cho tới khi thầy nghe mẫu.

## 0. Tóm tắt một trang

- Khuyến nghị: **(D) lai, lõi là (B)**. Sinh sẵn âm thanh cho lời Cherry, thẻ kiến thức, câu Thử ngay, bằng **một** dịch vụ đám mây (Google Neural2 hoặc Azure HoaiMy, chọn sau khi thầy nghe mẫu). Lưu file tĩnh theo mã băm của câu, nhờ service worker lưu đệm. **Web Speech** chỉ làm dự phòng (máy không tải được file) và dùng cho từ Tiếng Anh.
- **Tiền thuê giọng gần như không đáng kể** (dưới 20 USD cho cả năm lớp 6–9, có thể 0 USD nhờ hạn mức miễn phí). Chi phí thật nằm ở **bộ đọc công thức** (20–30 giờ) và **soát lời đọc** (vài giờ của thầy).
- Câu có tham số `%@` là **80% số câu lấy sao** (1 150/1 446). Không đọc trước được. Bản đầu **không đọc đề có tham số**.
- Mã thêm vào app: khoảng **2–3 KB gzip** (ước, chưa đo). Còn dư ngân sách khoảng 26 KB (330 − 304).
- Không gửi dữ liệu học sinh: chỉ gửi **nội dung bài** cho dịch vụ đám mây, lúc soạn, trên máy thầy. Học sinh chỉ tải file tĩnh.

## 1. Đọc cái gì (đáng đọc không)

Số kí tự là **kí tự đọc ra**, sau khi bỏ lệnh LaTeX, công thức đã quy ra lời (xem mục 2).

| Loại | Đáng đọc? | Lý do cho học sinh yếu | Rủi ro |
|---|---|---|---|
| Lời Cherry (`\cherry`) | **Có, ưu tiên 1** | Ngắn, hợp bong bóng, giọng bé gái tạo gần gũi; em đọc chậm đỡ phải đọc | 20% câu có `\ten` (tên học sinh) |
| Lệnh, lời khen, gợi ý trong `\lamhinh`, `\nhac` | **Có, chỉ lệnh và gợi ý** | Em hay bỏ qua chữ nhỏ trên hình | Nhiều, ngắn |
| Thẻ kiến thức (`\dinhnghia`, `\quytac`, `\tinhchat`, `\luuy`, `\vidu`) | **Có, ưu tiên 2** | Em yếu hay không đọc nổi phát biểu dài | Nhiều công thức, phải đọc đúng |
| Đề Thử ngay (`thu`) | **Có, đọc đề và phương án** | Đề chữ dài là rào cản với em yếu | Lời giải/`\sai` chỉ đọc sau khi Kiểm tra |
| Đề câu lấy sao cố định | Có, đợt sau | Cùng lý do | Số lượng lớn |
| Đề câu lấy sao có tham số | **Chưa** | Mỗi lần ra số khác | Cần đọc lúc chạy (mục 4D) |
| Lời giải, lời nhắc `\sai` | Thấp | Dài, nhiều công thức; em hiếm nghe lại | Tốn kho nhiều nhất |
| `\muctieu` | Không | Chỉ là nhãn trạm | |
| Từ vựng Tiếng Anh | **Có, giá trị cao nhất cho phát âm** | Em cần nghe phát âm chuẩn | Repo chưa có nội dung Tiếng Anh (màn "đang chuẩn bị"), chưa đo được |

Với Tiếng Anh dùng giọng Web Speech `en-US` là đủ cho từ và câu ngắn (chất lượng khá trên Android/iOS, chưa kiểm chứng trên máy cũ). Khi có nội dung thì sinh sẵn thêm cũng rẻ.

## 2. Khối lượng chữ (đo 01/12/2026, 76 bài, 288 trạm, 1 446 câu lấy sao)

Script tạm: `C:\Users\Gigabyte\AppData\Local\Temp\claude\9bfcb7dc0c26c3d1\432816e4-5f8b-445e-b3a4-f40a962347c1\scratchpad\do.mjs` (chỉ đọc). Cột "kí tự đọc ra" tính công thức bằng bộ đọc thô (một bản nháp 20 dòng), nên sai số khoảng ±10%.

| Nhóm | Số khối | Kí tự chữ thường (không công thức) | **Kí tự đọc ra** |
|---|---|---|---|
| Lời Cherry | 398 | 15 141 | **18 367** |
| `\lamhinh` + `\nhac` (lệnh, khen, gợi ý) | 810 | 31 938 | **37 517** |
| Thẻ kiến thức (5 loại) | 551 | 64 066 | **78 214** |
| Thử ngay | 470 | 52 657 | **81 000** |
| Câu sao **cố định**: đề + lời giải + lời nhắc | 296 | 63 076 | **94 777** |
| Câu sao **có `%@`**: đề | 1 150 | 94 544 | **140 456** |
| Câu sao có `%@`: lời giải + lời nhắc | 1 150 | 120 102 | **171 332** (trong đó phần chứa số thay `{{…}}`: 108 536) |
| `\muctieu` (không đọc) | 288 | 15 680 | 17 005 |

Các mốc gộp (HK I, lớp 6–9):

| Phạm vi | Kí tự đọc ra | Ghi chú |
|---|---|---|
| **S1**: Cherry + lamhinh + thẻ + Thử ngay | **≈ 215 000** | Khuyến nghị làm trước |
| **S2**: S1 + câu sao cố định (+ phần cố định trong câu có tham số) | **≈ 373 000** | |
| **S3**: tất cả kể cả khuôn câu có tham số | **≈ 622 000** | Phần có số thay: ≈ 249 000 (40%), không sinh sẵn được |

Theo khối: lớp 6 ≈ 157 000, lớp 7 ≈ 179 000, lớp 8 ≈ 167 000, lớp 9 ≈ 135 000 (S3).

**Ước cả năm** (giả định, chưa kiểm chứng): kế hoạch `ke-hoach-san-xuat.md` có 558 trạm cho lớp 6–9, so với 288 trạm HK I, nên nhân khoảng **1,94**:

| Phạm vi | HK I (đo) | Cả năm lớp 6–9 (ước) | Thêm lớp 10–12 (ước) |
|---|---|---|---|
| S1 | 215 000 | ≈ 417 000 | ≈ +300 000 |
| S2 | 373 000 | ≈ 723 000 | ≈ +510 000 |
| S3 | 622 000 | ≈ 1,2 triệu | ≈ +850 000 |

Lớp 10–12 chưa có bài nào trong repo và không nằm trong kế hoạch 558 trạm; con số "+" chỉ là ngoại suy thô (khoảng 0,7 lần lớp 6–9), đừng dùng để quyết.

Về công thức: 22 203 đoạn `$…$` trong các file, **chỉ 7 431 đoạn khác nhau**; 86% là đoạn đơn giản không có `\`, `^`, `_` (kiểu `A`, `AB`, `0`, `2x`). Lệnh LaTeX hay gặp: `\circ` 1 548, `\widehat` 1 466, `\dfrac` 1 313, `\cdot` 1 097, `\sqrt` 834, `\triangle` 361, `\parallel` 213, `\ge` 172, `\pi`, `\in`, `\vdots`, `\perp`, `\tan/\sin/\cos`. Chỉ khoảng **45 lệnh** khác nhau. Đây là tin tốt: bộ chuyển tự viết gọn.

## 3. Đọc công thức toán bằng tiếng Việt

Điểm cần chú ý ngoài các ví dụ thầy nêu:
- **Tên chữ cái**: "AB" phải ra "a bê", "C" ra "xê", "x" ra "ích". Đưa chữ Latin cho giọng tiếng Việt thường bị đọc theo tên tiếng Anh ("ây bi"). Cần bảng chữ cái Việt (a, bê, xê, đê, e, ép, gờ/giê, hát, i, ca, ... ).
- Dấu phẩy thập phân "3,5" = "ba phẩy năm"; khoảng cách nghìn `\,` bỏ đi; "cm", "°" đọc thành "xen-ti-mét", "độ".
- Phạm vi: `^2` "bình phương", `^3` "lập phương", `^n` "mũ n"; biểu thức dài thì phải có "trong ngoặc ... hết ngoặc" hoặc "tất cả" để khỏi mơ hồ: `(x-2)^2` đọc "ích trừ hai, tất cả bình phương".
- Phân số đơn giản "a phần b"; phân số có biểu thức thì "tử số ... mẫu số ...".

| Cách | Làm thế nào | Công sức (ước) | Ưu | Nhược |
|---|---|---|---|---|
| **1. Tự viết bộ chuyển** (khuyến nghị) | Chạy ở bước soạn (Node), xuất chữ để gửi dịch vụ TTS. Quy tắc cho ~45 lệnh + bảng chữ cái Việt + luật ngoặc | **20–30 giờ**: lõi 8–12, xử lý mơ hồ 6–10, bộ thử + soát mẫu 6–8 | Xác định, không tốn tiền, sửa được từng quy tắc, **0 KB trong app** (nếu chỉ chạy lúc soạn) | Phải tự quyết cách đọc từng dạng |
| **2. Speech Rule Engine / MathJax SRE** | Dùng SRE chuyển MathML → lời | Nếu có sẵn locale: 8–12 giờ nối ghép. Nếu không: **40–60 giờ** viết locale | Thư viện trưởng thành | **Chưa kiểm chứng có locale tiếng Việt.** README SRE chỉ nêu en, de, fr làm ví dụ; locale không có thì rơi về tiếng Anh. Phải thêm MathJax để ra MathML (nặng; chỉ chấp nhận được ở bước build). Không sửa được dễ. Vẫn phải tự làm tên chữ cái |
| **3. LLM đọc một lần, lưu lại** | Gửi 7 431 đoạn khác nhau, nhận lời đọc, lưu bảng | 4–6 giờ, cộng soát | Nhanh; đọc tự nhiên hơn với câu phức | Không xác định (lần sau có thể đọc khác); vẫn phải soát; **không dùng được cho câu có tham số** lúc chạy; tốn token, thầy đang muốn tiết kiệm |

**Chọn: cách 1, rồi dùng LLM làm người soát** trên danh sách đoạn khác nhau (cách 3 chỉ làm bước kiểm). Bộ chuyển cho cả đường dự phòng Web Speech (D) cần mang vào app: ước **3–5 KB gzip** nếu viết gọn.

## 4. So sánh phương án

Ngày tra: 01/12/2026. Trang giá một số hãng hiển thị thiếu số (ghi rõ bên dưới).

### Bảng giá tham khảo

| Dịch vụ / giọng | Giá / 1 triệu kí tự | Miễn phí | Nguồn, mức tin cậy |
|---|---|---|---|
| Google Cloud TTS **Standard** | 4 USD | 4 triệu kí tự/tháng | cloud.google.com/text-to-speech/pricing (kết quả tìm kiếm 01/12/2026) |
| Google **Neural2** / WaveNet | 16 USD | khoảng 1 triệu kí tự/tháng (trang ghi "0–1 triệu", chưa rõ) | cùng nguồn; trung bình tin cậy |
| Google **Chirp 3: HD** | 30 USD (trang tiếng Pháp/Đức/Ý); trang tiếng Nhật ghi 4 USD, **mâu thuẫn** | khoảng 1 triệu | **Chưa kiểm chứng**; chưa rõ có vi-VN |
| Google Studio | 160 USD | | cùng nguồn |
| **Azure Speech** Neural (vi-VN-HoaiMyNeural nữ, vi-VN-NamMinhNeural nam) | **Chưa kiểm chứng**: trang chính hiển thị "$-"; theo trí nhớ khoảng 16 USD | 0,5 triệu kí tự neural/tháng (gói F0) | azure.microsoft.com/…/speech-services |
| **OpenAI** `tts-1` / `tts-1-hd` | 15 / 30 USD | không | developers.openai.com/api/docs/pricing (01/12/2026). `gpt-4o-mini-tts` tính theo token: 0,6 USD/triệu token vào, 12 USD/triệu token âm thanh ra |
| **ElevenLabs** | Tính bằng "credit": Flash/Turbo 0,5 credit/kí tự, Multilingual v2 1 credit/kí tự. Gói Free 10 000 credit (không có giấy phép thương mại), Starter 6 USD 30 000, Creator 22 USD 121 000, Pro 99 USD 600 000 | 10 000 credit | elevenlabs.io/pricing (01/12/2026) |
| **FPT.AI** | Trang giá ghi "liên hệ": **chưa kiểm chứng** giá/kí tự | 100 000 kí tự/tháng; gói 500 000 đến 10 triệu kí tự, giá không công khai | docs.fpt.ai (tts-pricing) |
| **Viettel AI** | **Chưa kiểm chứng** | 50 000 kí tự trong 1 tháng đầu sau đăng ký (theo một bài blog) | viettelai.vn |
| **Zalo AI** | **Chưa kiểm chứng** API; bản web miễn phí giới hạn 500 kí tự mỗi lần | | zalo.me/… |

Giọng bé gái: **chưa tìm thấy giọng tiếng Việt trẻ em ở dịch vụ nào**. Bảng giọng Azure có nhãn "(Female, Child)" cho một số ngôn ngữ nhưng chưa xác nhận có vi-VN. Cách thay thế: chọn giọng nữ trẻ rồi nâng cao độ nhẹ (Google/Azure có tham số `pitch`, chưa kiểm chứng riêng cho Neural2 vi-VN), hoặc chỉnh bằng công cụ âm thanh (dễ ra giọng "chuột"). Cách hợp với nguyên tắc "Cherry là con gái": giọng nữ trẻ, không giọng nam.

### Bốn phương án

| | **A. Web Speech** | **B. Sinh sẵn** | **C. Gọi khi chạm + cache** | **D. Lai (khuyến nghị)** |
|---|---|---|---|---|
| Giọng Việt | Tùy máy: Android Chrome dùng Google TTS (thường có vi-VN, có thể cần tải gói giọng); iOS có giọng hệ thống vi-VN (tên "Linh", chưa kiểm chứng); Windows có "An" nếu cài ngôn ngữ; Edge có giọng online. **Tất cả chưa kiểm chứng trên máy thật.** Giọng gói nhỏ thường vang robot | Neural: tự nhiên hơn hẳn, đồng đều mọi máy (chưa nghe thử) | Như B | Như B cho nội dung cố định |
| Giọng Anh | Khá tốt hầu hết máy | Tốt, có giọng trẻ em ở vài hãng (chưa kiểm chứng) | Như B | Web Speech cho từ đơn |
| Chọn giọng nữ | Không chắc: chọn theo tên giọng, không có API giới tính; người dùng đổi trong cài đặt máy | Chọn được | Chọn được | Chọn được |
| Chi phí | 0 | Một lần: 0–20 USD | Theo lượt (xem bảng dưới) | Như B |
| Dung lượng tải | 0 | 30–200 MB tổng kho, mỗi em chỉ tải đoạn đã học | Như B, và tải dần | Như B |
| Offline | Chỉ khi máy có gói giọng | Có, sau khi đã lưu đệm | Chỉ phần đã có | Có |
| Công sức tích hợp | **2–4 giờ**, mã ~1 KB | 25–40 giờ (cả bộ chuyển công thức) | 40–60 giờ: máy chủ giữ key, chống lạm dụng, cache, theo dõi chi phí | 30–45 giờ |
| Câu có tham số | Đọc được (cần bộ chuyển công thức mang vào app) | Không | Đọc được, tốn tiền | Đọc bằng Web Speech |
| Rủi ro | Không đồng đều, giọng khác nhau mỗi máy, máy cũ có thể im lặng | Tốn công soát lời đọc | Key lộ, chi phí không dự đoán được, tốn egress | |

**Chi phí hằng tháng của C** (giả định thô: mỗi em 40 lượt chạm mỗi ngày, 60 kí tự mỗi lượt, 20 ngày, và 30% lượt trượt cache vì có tham số; giá 16 USD/triệu):

| Số học sinh | Kí tự gọi API mỗi tháng | Chi phí mỗi tháng (đã trừ ~1 triệu miễn phí) |
|---|---|---|
| 100 | ≈ 1,4 triệu | ≈ 6 USD |
| 500 | ≈ 7,2 triệu | ≈ 100 USD |
| 2 000 | ≈ 29 triệu | ≈ 450 USD |

So với B (0 USD hằng tháng): **loại C**.

## 5. Lưu và tải file âm thanh

Giả định tốc độ nói 15 kí tự/giây (tiếng Việt, chưa đo). Định dạng đề xuất: **MP3 mono 24–32 kbps** (phát được trên mọi máy cũ). **Opus 16 kbps** nhỏ gấp đôi nhưng Opus trong Safari/iOS cũ **chưa kiểm chứng**, nên chỉ dùng nếu thử trên iPhone cũ chạy được.

| Phạm vi | Thời lượng | MP3 32 kbps (4 KB/giây) | Opus 16 kbps (2 KB/giây) |
|---|---|---|---|
| Một câu 70 kí tự | ≈ 5 giây | ≈ 19 KB | ≈ 9 KB |
| Một trạm (S1, ≈ 750 kí tự) | ≈ 50 giây | ≈ 200 KB | ≈ 100 KB |
| S1 HK I (215 000) | ≈ 4,0 giờ | ≈ 57 MB | ≈ 29 MB |
| S2 HK I (373 000) | ≈ 6,9 giờ | ≈ 100 MB | ≈ 50 MB |
| S2 cả năm 6–9 (723 000) | ≈ 13,4 giờ | ≈ 193 MB | ≈ 96 MB |

Số clip HK I khoảng 3 000–4 000 cho S1 (ước, chưa đếm chính xác).

Nơi đặt:

| Nơi | Đánh giá |
|---|---|
| `public/tts/` trên Vercel | Dùng cho **thử nghiệm** (5 bài ≈ 4 MB). Tăng lên 100 MB+ thì repo và gói triển khai phình; giới hạn kích thước triển khai của Vercel: **chưa kiểm chứng**. Không nên đưa 100 MB âm thanh vào git |
| **Supabase Storage** | **Không**: đang vượt hạn mức egress (7,24/5 GB, xem `claude-giam-egress.md`) |
| Cloudflare R2 (hoặc CDN tĩnh khác) | Hợp khi kho lớn: theo trí nhớ có 10 GB miễn phí, truyền ra miễn phí. **Chưa kiểm chứng điều khoản hiện hành.** Thêm một nhà cung cấp, tên miền phụ; CORS nếu cần |
| Hạn mức băng thông Vercel | Ước tải: mỗi em mỗi tháng ≈ 8 MB (chỉ tải đoạn đã học, rồi lưu đệm) → 100 em 0,8 GB, 500 em 4 GB, 2 000 em 16 GB mỗi tháng. Hạn mức gói Hobby ghi nhớ 100 GB, **chưa kiểm chứng** |

Cách lưu đệm:
- Tên file theo băm nội dung: `/tts/<băm 10 kí tự của câu đã chuẩn hóa>.mp3`. Câu không đổi thì không sinh lại, không tải lại. Có thể dùng `Cache-Control: immutable`.
- **Một clip một file** (không gộp theo bài): cắt phát chính xác, lưu đệm theo từng câu, yêu cầu nhỏ qua HTTP/2. Gộp một file dài khó với Range và service worker.
- `public/sw.js` đã có quy tắc lưu đệm theo tiền tố đường dẫn (`/cherry/`, `/avatar/`, `/tinh-huong/`): thêm `/tts/` là **một dòng**. Tải trước 2–3 clip kế tiếp khi vào màn; không tải trước cả bài trên mạng chậm.
- Bản đồ "câu → băm" nên nhỏ: mỗi trạm một mảng băm, hoặc tính băm ngay trong app từ chữ (cần chắc hàm băm giống hệt hai phía). Chưa đo kích thước.

## 6. Giao diện

Mẫu: `docs/man-hoc-mau/khuon.html` (bong bóng `.bubble` cạnh ảnh Cherry).

| Hạng mục | Đề xuất |
|---|---|
| Nút loa | Nút tròn nhỏ (≥ 44 px vùng chạm) ở góc bong bóng Cherry. Bấm: phát; bấm lần nữa: dừng. Một biểu tượng, **không chữ** (nguyên tắc chat ít chữ) |
| Tự đọc hay chạm mới đọc | **Chạm mới đọc** mặc định. iOS chặn tự phát nếu không có thao tác của người dùng; lớp học ồn; tự đọc làm chồng tiếng khi chuyển màn nhanh. Cho thầy một công tắc "tự đọc" trong cài đặt, tắt sẵn. Học sinh yếu có thể bật |
| Tốc độ | Hai mức: thường và chậm (0,8×). `audio.playbackRate` + `preservesPitch`, không tốn gì. Web Speech: `rate` |
| Câu hỏi | Nút loa ở đề Thử ngay đọc đề + phương án. **Lời nhắc `\sai` chỉ đọc sau khi bấm Kiểm tra** (luật "luôn xác nhận đáp án") |
| Tên học sinh | 20% câu Cherry có `\ten` (80/398). Sinh âm thanh với "cậu" thay `\ten`; chỉ đọc đúng câu khi chưa có tên. Hoặc tách thành hai clip, tên đọc bằng Web Speech (nghe lạc nhịp). Chọn "cậu" |
| Khi lỗi | Không có file, không mạng, không phát được: **ẩn nút loa** (không hiện lỗi). Với D thì chuyển sang Web Speech nếu máy có giọng vi-VN |

**Mã thêm vào app (ước, chưa đo):**

| Phần | gzip |
|---|---|
| Trình phát (tạo `Audio`, phát/dừng, tốc độ, tải trước clip kế) | 1,0–1,5 KB |
| Nút loa (SVG + CSS) | 0,3–0,5 KB |
| Tra băm, nối vào bong bóng và màn Thử ngay | 0,5–1,0 KB |
| **Tổng cho B** | **≈ 2–3 KB** |
| Thêm cho D (bộ chuyển công thức trong app + Web Speech) | + 3–5 KB |

Test ngân sách (`tests/kich-thuoc.test.mjs`, 330 KB) còn dư khoảng 26 KB, nên cả B lẫn D đều vừa. Âm thanh không nhúng trang.

## 7. Bảng khối lượng công việc

Giờ công là của người làm (Claude làm, thầy duyệt). "Một lần" là tiền thuê dịch vụ cho phạm vi **S1 HK I = 215 000 kí tự**; chạy lại 3 lần cho an toàn thì nhân 3 (vẫn dưới 15 USD). Chi phí đám mây dùng Google Neural2 16 USD/triệu, trừ hạn mức miễn phí.

| # | Hạng mục | Giờ công | Một lần | Hằng tháng 100 / 500 / 2 000 em |
|---|---|---|---|---|
| 1 | Bộ chuyển công thức → lời đọc (cách 1), gồm bảng chữ cái Việt | 20–30 | 0 | 0 / 0 / 0 |
| 2 | Trích lời đọc từ `.tex` (bỏ lệnh, thay `\ten`, bỏ tham số), băm, danh sách duy nhất | 4–6 | 0 | 0 |
| 3 | Script sinh âm thanh (gọi API, cache theo băm, MP3 chuẩn hóa âm lượng) | 4–6 | S1 HK I: 0–3 USD (trong hạn mức miễn phí). S2 cả năm 6–9: ≈ 0–12 USD | 0 |
| 4 | Tích hợp giao diện (nút loa, trình phát, tốc độ, cài đặt, `sw.js`) | 6–10 | 0 | Hosting: dưới hạn mức, 0 |
| 5 | Kiểm thử (test đo ngân sách, test băm khớp, thử iPhone/Android cũ, mạng chậm) | 6–8 | 0 | 0 |
| 6 | **Soát lời đọc**: đọc danh sách đoạn công thức khác nhau (7 431), nghe 100–200 mẫu ngẫu nhiên, sửa quy tắc | 6–10 (thầy nghe khoảng 2–3) | cộng thêm vài USD cho sinh lại | 0 |
| 7 | (Tùy chọn, đợt sau) Đường dự phòng Web Speech cho câu có tham số, đưa bộ chuyển vào app | 8–12 | 0 | 0 |
| | **Cộng, không có hạng 7** | **46–70** | **≈ 0–15 USD** | **≈ 0 USD** (dùng R2/Vercel trong hạn mức, chưa kiểm chứng) |
| | **Cộng, có hạng 7** | **54–82** | | |

So sánh nhanh: A một mình ≈ 4–8 giờ, 0 USD; C ≈ 6–450 USD mỗi tháng như bảng mục 4.

## 8. Khuyến nghị và lộ trình thử

**Phương án: (D) lai, bắt đầu bằng (B) cho nội dung cố định, Web Speech cho Tiếng Anh và câu có tham số về sau.**

Lý do: giọng đồng đều trên máy cũ (A không bảo đảm), rẻ (C đắt dần theo số học sinh), nội dung cố định chiếm phần đáng đọc nhất (Cherry, thẻ, Thử ngay), không đưa dữ liệu học sinh ra ngoài.

**Thử nhỏ, 5 bài mẫu** (chỉ S1, ≈ 14 000 kí tự, ≈ 4 MB, **0 USD** trong hạn mức miễn phí):
1. Thầy nghe thử giọng trên trang demo công khai của Google Cloud TTS và Azure Speech (vi-VN, nữ). Chọn một giọng. *Không có giọng trẻ em: chọn nữ trẻ.*
2. Chọn 5 bài trải đủ dạng: `k6-b4` (số học), `k7-b13` (hình, có `\widehat`, `\triangle`), `k8-b5` (đa thức), `k9-b3`, và một bài lớp 6 có hình mẫu (`k6-b1` hoặc `k6-b3`).
3. Làm hạng 1 (giai đoạn lõi), 2, 3 ở trên. Xuất file danh sách "đoạn công thức → lời đọc" cho thầy soát.
4. Gắn nút loa vào bong bóng Cherry và Thử ngay ở bản artifact thử (`build-artifact.mjs`), chưa vào app thật.
5. Đo: dung lượng thật mỗi trạm, KB mã thêm, độ trễ phát đầu tiên trên mạng chậm, điện thoại cũ (có test `may-cu`). Nghe cả trên một iPhone cũ.
6. Thầy chấm: giọng nghe được không, công thức đọc đúng không, có thấy em dùng nút loa không (theo dõi bằng số lần bấm, **không** gửi gì ra ngoài).
7. Chỉ khi 5 bài ổn mới mở rộng ra S1 cả HK I (≈ 57 MB MP3) rồi S2.

## 9. Câu hỏi để thầy quyết

1. **Có làm không?** Chi phí chính là 46–70 giờ công và vài giờ thầy nghe, tiền thuê giọng dưới 20 USD. Đồng ý chạy thử 5 bài?
2. **Giọng**: chấp nhận "nữ trẻ" thay vì "bé gái" (chưa thấy giọng trẻ em tiếng Việt)? Hay thầy muốn tìm riêng giọng trẻ em (có thể phải dùng dịch vụ Việt như FPT.AI, còn phải hỏi giá)?
3. **Nhà cung cấp**: thầy nghe thử Google Neural2 và Azure HoaiMy rồi chọn. Thầy có sẵn tài khoản Google Cloud hay Azure? (Tôi **không** tạo tài khoản hay key; thầy tự tạo hoặc cho phép riêng.) Có thể dùng thẻ thanh toán không (cả hai đều yêu cầu bật thanh toán)?
4. **Phạm vi bản đầu**: chỉ S1 (Cherry, thẻ, Thử ngay), hay thêm đề câu sao cố định (S2)? Lời giải và `\sai` có đọc không?
5. **Câu có tham số (80% câu sao)**: bản đầu không đọc; sau này đọc bằng Web Speech cần mang bộ chuyển công thức (3–5 KB) vào app. Chấp nhận?
6. **Tự đọc**: để mặc định "chạm mới đọc", công tắc "tự đọc" tắt sẵn? Có hai mức tốc độ (thường, chậm) là đủ?
7. **Tên học sinh**: câu có `\ten` đọc "cậu" thay vì tên, chấp nhận?
8. **Nơi đặt file**: thử ở `public/tts/`, khi kho lớn (≥ 50 MB) có đồng ý dùng một CDN riêng (ví dụ Cloudflare R2) không? Không dùng Supabase Storage.
9. **Định dạng**: MP3 cho chắc, hay thử Opus để nhỏ một nửa (cần thử iPhone cũ)?
10. **Tiếng Anh**: khi nội dung Tiếng Anh có, dùng Web Speech `en-US` trước, sinh sẵn sau?
11. **Ngân sách tiền** thầy chấp nhận cho cả dự án (ví dụ trần 20 USD một lần, 0 USD mỗi tháng)?
12. **Lớp 10–12**: có đưa vào dự toán không? (Hiện chưa có bài nào trong repo.)

## Nguồn (tra 01/12/2026)

- Google Cloud TTS giá: https://cloud.google.com/text-to-speech/pricing (nội dung trang không tải trọn vẹn; số lấy từ các bản địa phương hóa trong kết quả tìm kiếm).
- Azure Speech giá: https://azure.microsoft.com/en-us/pricing/details/cognitive-services/speech-services/ (số tiền hiển thị "$-").
- Azure danh sách giọng: https://learn.microsoft.com/azure/ai-services/speech-service/language-support (bảng vi-VN không đọc được trong phiên này).
- OpenAI giá TTS: https://developers.openai.com/api/docs/pricing
- ElevenLabs: https://elevenlabs.io/pricing
- FPT.AI: https://docs.fpt.ai/docs/en/speech/documentation/tts-pricing
- Viettel AI: https://viettelai.vn/en (bài blog nêu 50 000 kí tự miễn phí)
- Zalo AI: https://zalo.me/en/post/ai-ecosystems
- Speech Rule Engine: https://github.com/Speech-Rule-Engine/speech-rule-engine
- Web Speech trên trình duyệt: https://readium.org/speech/docs/WebSpeech.html ; https://caniuse.com/speech-synthesis
