# Học thử k8-b1 (Đơn thức) trên điện thoại: báo cáo soát từng màn

- Ngày chạy: 01/12/2026. Bản máy http://localhost:3040/app.html (dữ liệu giả, không Supabase).
- Thiết bị giả lập: Chrome (Playwright), viewport 390×844, deviceScaleFactor 2, isMobile, hasTouch.
- Ảnh: `001…120-t<trạm>-<loại>.png` trong thư mục này (t0 = bản đồ).
- Kịch bản: mỗi câu Thử ngay chụp trước khi chọn → chọn MỘT phương án sai → chọn phương án đúng.
  Câu lấy sao: trạm 1 cả hai câu thử sai trước; trạm 2–3 chỉ câu 1 thử sai; trạm 4 làm đúng hết (để xem màn 3 sao + rương).
  Kéo thả: làm đúng bằng kéo thật (pointer down/move/up).

**Tài khoản:** "Học sinh thử" trong seed là **khối 6**, nên Lớp 8 bị khoá ("Đã khoá"). Đã dùng tài khoản giả khác trong
`tests/seed.json` là **"Nguyễn Văn An" (khối 8, mật khẩu mặc định 0000)**, bấm "Để sau" ở hộp đổi mật khẩu (không đổi mật khẩu).
Tiến độ chỉ ghi vào DB giả trong bộ nhớ của bản máy. Muốn dùng đúng "Học sinh thử" cho bài lớp 8 thì cần đổi khối của tài khoản đó trong seed.

## Kết quả đo tự động (mọi màn)

| Kiểm | Kết quả |
|---|---|
| Phải cuộn (scrollHeight > clientHeight ở vùng nội dung, màn giới thiệu, màn tổng kết; mọi khối overflow auto/scroll) | **0/120 màn**: không màn nào phải cuộn; nút dưới cùng luôn nằm trong màn |
| Tràn ngang / bị cắt ngang | 0 |
| `$…$`, `\lệnh`, `{{…}}` thô còn trên màn | 0 |
| `\ten` chưa thay | 0, mọi chỗ đã thành "An" |
| Công thức MathJax gãy sang dòng mới giữa chừng | **11 màn** (xem V1) |
| Hình TikZ | hiện cả 3 lần (hai thùng ×2, hộp ×1), không lỗi tải |
| Lỗi console (error/warning/pageerror/request failed) | **0** |
| Phản hồi đúng/sai | khớp phương án đã chọn ở mọi câu (20 câu Thử ngay + 8 câu lấy sao) |
| Kéo thả (3 màn) | kéo thật ăn ngay, đủ thẻ thì tự chấm "Chuẩn!"; không phải dùng cách chạm-chạm |
| Thang sao | Trạm 1: 1★ (tự sửa), Trạm 2: 2★, Trạm 3: 2★, Trạm 4: 3★ + mở rương, đúng thang đã chốt |

## Bảng từng màn

| Ảnh | Trạm | Loại màn | Cuộn | Vấn đề / ghi chú |
|---|---|---|---|---|
| 001 | – | Bản đồ | không |  |
| 002 | 1 | Màn giới thiệu | không |  |
| 003 | 1 | Thử ngay – trước khi chọn | không | Hình hai thùng quà hiện nhưng chỉ cao 81 px (rộng 382): nhãn x khoảng 6 px, An/Bình khoảng 11 px — đọc được nhưng nhỏ; dưới còn ~250 px trống [V5] |
| 004 | 1 | Thử ngay – chọn sai | không | Phản hồi khớp phương án "x và x". Gạch ngang chỉ đè lên chữ "và", không đè công thức [V3] |
| 005 | 1 | Thử ngay – chọn đúng | không | Sau khi trả lời, phương án mất khoảng trắng: "xvàx", "3xvà5x", "3+xvà5+x" [V2]. Phản hồi gãy công thức "3 / ·x=3x" [V1] |
| 006 | 1 | Kéo thả – đầu | không | Nhãn ô "Chỉ có phép nhân", "Có cộng hoặc trừ" chữ ~10 px, nhỏ hơn "Chia cho biến" [V8]. Bong bóng: chữ "ô!" rơi một mình xuống dòng [V9] |
| 007 | 1 | Kéo thả – giữa chừng | không | Kéo thật bằng chuột/ngón (pointer) — ăn ngay, không cần chạm-chạm |
| 008 | 1 | Kéo thả – xong (tự chấm) | không | Đặt đủ 6 thẻ thì tự chấm "Chuẩn!" |
| 009 | 1 | Màn đọc (lời Cherry/thẻ) | không |  |
| 010 | 1 | Thử ngay – trước khi chọn | không |  |
| 011 | 1 | Thử ngay – chọn sai | không | Phản hồi khớp "5; x và 5+x". Gạch ngang lệch (chỉ chữ) [V3] |
| 012 | 1 | Thử ngay – chọn đúng | không | Mất khoảng trắng "5;xvà5+x", "5vàx" [V2] |
| 013 | 1 | Màn đọc (lời Cherry/thẻ) | không | Lưu ý đứng riêng một màn (Cherry không nói, ~60% màn trống); câu thử áp dụng nó ở màn sau [V6] |
| 014 | 1 | Thử ngay – trước khi chọn | không |  |
| 015 | 1 | Thử ngay – chọn sai | không |  |
| 016 | 1 | Thử ngay – chọn đúng | không | Phản hồi đúng; gãy dòng đẹp |
| 017 | 1 | Màn đọc (lời Cherry/thẻ) | không | Lưu ý đứng riêng một màn, câu thử ở màn sau [V6] |
| 018 | 1 | Thử ngay – trước khi chọn | không |  |
| 019 | 1 | Thử ngay – chọn sai | không |  |
| 020 | 1 | Thử ngay – chọn đúng | không |  |
| 021 | 1 | Câu lấy sao – trước khi chọn | không | Câu lấy sao 1 (uasuc): đề không có tham số, chỉ phương án có tham số |
| 022 | 1 | Câu lấy sao – chọn sai, chưa Kiểm tra | không |  |
| 023 | 1 | Câu lấy sao – phản hồi sai | không | Sai lần đầu: nhắc "Biến x nằm ở tử hay ở mẫu?" khớp phương án 7/x |
| 024 | 1 | Câu lấy sao – trước khi chọn | không | Làm lại CHÍNH câu cũ (không có "Câu tương tự") dù câu có tham số [V4] |
| 025 | 1 | Câu lấy sao – chọn đúng, chưa Kiểm tra | không |  |
| 026 | 1 | Câu lấy sao – phản hồi đúng | không |  |
| 027 | 1 | Câu lấy sao – trước khi chọn | không | Câu 2 (exfb, đếm đơn thức) |
| 028 | 1 | Câu lấy sao – chọn sai, chưa Kiểm tra | không |  |
| 029 | 1 | Câu lấy sao – phản hồi sai | không | Nhập 2 → nhắc bẫy "Một số đứng riêng có phải đơn thức không?" — khớp |
| 030 | 1 | Câu lấy sao – trước khi chọn | không |  |
| 031 | 1 | Câu lấy sao – chọn đúng, chưa Kiểm tra | không |  |
| 032 | 1 | Câu lấy sao – phản hồi đúng | không | Làm lại đúng: "Đúng rồi! Lần này cậu tự làm được." + Lời giải |
| 033 | 1 | Màn tổng kết trạm | không | 1 sao (tự sửa) đúng thang. Toast "Xong nhiệm vụ!" đè lên đầu màn tổng kết [V10] |
| 034 | 2 | Màn giới thiệu | không |  |
| 035 | 2 | Thử ngay – trước khi chọn | không | Hình hộp 3x, x, y to rõ (382x177). Bong bóng gãy công thức "3x·x / ·y." [V1] |
| 036 | 2 | Thử ngay – chọn sai | không | Phản hồi khớp 3xy; bong bóng vẫn gãy [V1] |
| 037 | 2 | Thử ngay – chọn đúng | không | Gãy công thức trong bong bóng [V1] |
| 038 | 2 | Thử ngay – trước khi chọn | không |  |
| 039 | 2 | Thử ngay – chọn sai | không |  |
| 040 | 2 | Thử ngay – chọn đúng | không |  |
| 041 | 2 | Màn đọc (lời Cherry/thẻ) | không |  |
| 042 | 2 | Kéo thả – đầu | không | Kéo thả trạm 2 – kéo thật ăn ngay |
| 043 | 2 | Kéo thả – giữa chừng | không |  |
| 044 | 2 | Kéo thả – xong (tự chấm) | không |  |
| 045 | 2 | Màn đọc (lời Cherry/thẻ) | không | Ví dụ trong thẻ quy tắc gãy "=(−2·3)(x²·x)(y / ·y³)" [V1] |
| 046 | 2 | Thử ngay – trước khi chọn | không |  |
| 047 | 2 | Thử ngay – chọn sai | không |  |
| 048 | 2 | Thử ngay – chọn đúng | không |  |
| 049 | 2 | Thử ngay – trước khi chọn | không |  |
| 050 | 2 | Thử ngay – chọn sai | không | Phản hồi khớp "−6x²y⁴"; gãy "(−3) / ·2" [V1] |
| 051 | 2 | Thử ngay – chọn đúng | không | Gãy "(−3) / ·(−3)=9" [V1] |
| 052 | 2 | Câu lấy sao – trước khi chọn | không |  |
| 053 | 2 | Câu lấy sao – chọn sai, chưa Kiểm tra | không |  |
| 054 | 2 | Câu lấy sao – phản hồi sai | không | Sai lần đầu (7x⁵y⁴): nhắc "Hai số 2 và 5 nhân hay cộng?" khớp |
| 055 | 2 | Câu lấy sao – câu tương tự | không | Câu tương tự sinh số mới (5x³y)(3xy²) — tốt |
| 056 | 2 | Câu lấy sao – chọn đúng, chưa Kiểm tra | không |  |
| 057 | 2 | Câu lấy sao – phản hồi đúng | không |  |
| 058 | 2 | Câu lấy sao – trước khi chọn | không |  |
| 059 | 2 | Câu lấy sao – chọn đúng, chưa Kiểm tra | không |  |
| 060 | 2 | Câu lấy sao – phản hồi đúng | không | Đ/S đúng 4/4 → +1 sao |
| 061 | 2 | Màn tổng kết trạm | không | 2 sao (câu 1 sửa, câu 2 đúng ngay) đúng thang |
| 062 | 3 | Màn giới thiệu | không |  |
| 063 | 3 | Thử ngay – trước khi chọn | không |  |
| 064 | 3 | Thử ngay – chọn sai | không |  |
| 065 | 3 | Thử ngay – chọn đúng | không |  |
| 066 | 3 | Màn đọc (lời Cherry/thẻ) | không |  |
| 067 | 3 | Kéo thả – đầu | không |  |
| 068 | 3 | Kéo thả – giữa chừng | không | Kéo thả trạm 3 – kéo thật ăn ngay |
| 069 | 3 | Kéo thả – xong (tự chấm) | không |  |
| 070 | 3 | Thử ngay – trước khi chọn | không |  |
| 071 | 3 | Thử ngay – chọn sai | không |  |
| 072 | 3 | Thử ngay – chọn đúng | không |  |
| 073 | 3 | Màn đọc (lời Cherry/thẻ) | không |  |
| 074 | 3 | Thử ngay – trước khi chọn | không | Lưu ý + câu thử chung một màn (khác trạm 1, 4) [V6] |
| 075 | 3 | Thử ngay – chọn sai | không |  |
| 076 | 3 | Thử ngay – chọn đúng | không |  |
| 077 | 3 | Thử ngay – trước khi chọn | không |  |
| 078 | 3 | Thử ngay – chọn sai | không |  |
| 079 | 3 | Thử ngay – chọn đúng | không |  |
| 080 | 3 | Thử ngay – trước khi chọn | không |  |
| 081 | 3 | Thử ngay – chọn sai | không |  |
| 082 | 3 | Thử ngay – chọn đúng | không | Gãy "bậc 3 / +1=4" [V1] |
| 083 | 3 | Câu lấy sao – trước khi chọn | không |  |
| 084 | 3 | Câu lấy sao – chọn sai, chưa Kiểm tra | không |  |
| 085 | 3 | Câu lấy sao – phản hồi sai | không | Nhắc "Biến z có số mũ bao nhiêu?" khớp phương án 6 (=4+2) |
| 086 | 3 | Câu lấy sao – câu tương tự | không |  |
| 087 | 3 | Câu lấy sao – chọn đúng, chưa Kiểm tra | không |  |
| 088 | 3 | Câu lấy sao – phản hồi đúng | không | Lời giải gãy "3+4 / +1=8" [V1] |
| 089 | 3 | Câu lấy sao – trước khi chọn | không |  |
| 090 | 3 | Câu lấy sao – chọn đúng, chưa Kiểm tra | không |  |
| 091 | 3 | Câu lấy sao – phản hồi đúng | không |  |
| 092 | 3 | Màn tổng kết trạm | không | 2 sao, đúng thang |
| 093 | 4 | Màn giới thiệu | không |  |
| 094 | 4 | Thử ngay – trước khi chọn | không |  |
| 095 | 4 | Thử ngay – chọn sai | không |  |
| 096 | 4 | Thử ngay – chọn đúng | không | Hình đẳng thức dòng 2 hiện sau khi trả lời; phản hồi gãy "Cộng 3 / +5=8" [V1] |
| 097 | 4 | Thử ngay – trước khi chọn | không |  |
| 098 | 4 | Thử ngay – chọn sai | không | Gạch ngang lệch "Được, bằng" [V3] |
| 099 | 4 | Thử ngay – chọn đúng | không | Mất khoảng trắng "bằng8x²y" [V2] |
| 100 | 4 | Thử ngay – trước khi chọn | không |  |
| 101 | 4 | Thử ngay – chọn sai | không |  |
| 102 | 4 | Thử ngay – chọn đúng | không |  |
| 103 | 4 | Màn đọc (lời Cherry/thẻ) | không | Lưu ý đứng riêng một màn, câu thử ở màn sau [V6] |
| 104 | 4 | Thử ngay – trước khi chọn | không |  |
| 105 | 4 | Thử ngay – chọn sai | không | Gạch ngang chỉ chữ "và" [V3] |
| 106 | 4 | Thử ngay – chọn đúng | không | Mất khoảng trắng "−3và1/2", "0và5" [V2] |
| 107 | 4 | Màn đọc (lời Cherry/thẻ) | không | Thẻ quy tắc + ví dụ vừa một màn, không cuộn |
| 108 | 4 | Thử ngay – trước khi chọn | không |  |
| 109 | 4 | Thử ngay – chọn sai | không |  |
| 110 | 4 | Thử ngay – chọn đúng | không |  |
| 111 | 4 | Thử ngay – trước khi chọn | không | Hình hai thùng (khép vòng) nhỏ như màn 3 [V5] |
| 112 | 4 | Thử ngay – chọn sai | không |  |
| 113 | 4 | Thử ngay – chọn đúng | không | Gãy "3x / +5x=(3+5)x=8x" [V1] |
| 114 | 4 | Câu lấy sao – trước khi chọn | không |  |
| 115 | 4 | Câu lấy sao – chọn đúng, chưa Kiểm tra | không |  |
| 116 | 4 | Câu lấy sao – phản hồi đúng | không |  |
| 117 | 4 | Câu lấy sao – trước khi chọn | không |  |
| 118 | 4 | Câu lấy sao – chọn đúng, chưa Kiểm tra | không |  |
| 119 | 4 | Câu lấy sao – phản hồi đúng | không |  |
| 120 | 4 | Màn tổng kết trạm | không | 3 sao + mở rương; tiêu đề trạm xuống dòng "đồng / dạng" (chấp nhận được) |

## Danh sách vấn đề (nặng → nhẹ) và đề xuất sửa

### V1. Công thức gãy giữa chừng khi xuống dòng (nặng nhất: 11 màn, ở bong bóng, thẻ ví dụ, phản hồi, lời giải)
Ảnh: 005 ("3 / ·x=3x"), 035–037 (bong bóng "3x·x / ·y."), 045 (ví dụ "(y / ·y³)"), 050 ("(−3) / ·2"), 051, 082 ("3 / +1=4"), 088, 096, 113 ("3x / +5x=…").
MathJax đang để `overflow="linebreak"` nên công thức ngắn cũng bị bẻ ở dấu `·`, `+`, `=`. Học sinh dễ đọc "·y" ở đầu dòng như một biểu thức khác.
- **Sửa ở client (đề xuất chính):** không cho bẻ công thức inline ngắn: tắt ngắt dòng inline của MathJax, hoặc chỉ cho bẻ khi công thức
  rộng hơn cả dòng; hoặc CSS `white-space:nowrap` cho `mjx-container` ngắn. Công thức nhiều bước trong \vidu đã có dòng riêng (`\\`).
- **Sửa tạm ở .tex nếu chưa sửa client:** màn 035 rút lời Cherry, ví dụ `\cherry{Thể tích hộp: $3x\cdot x\cdot y$.}`;
  \vidu trạm 2 tách `=(-2\cdot 3)(x^2\cdot x)(y\cdot y^3)` thành hai dòng ngắn hơn.

### V2. Mất khoảng trắng giữa chữ và công thức trong phương án sau khi đã trả lời (5 màn)
Ảnh: 005 ("xvàx", "3xvà5x"), 012 ("5;xvà5+x", "5vàx"), 099 ("bằng8x²y"), 106 ("−3và1/2", "0và5").
Khi câu xong, phương án vẽ lại thành `<div class="chat-choice" data-mark>` (client/chat.js, `quizHTML`, nhánh `else if (attempts.length)`);
khối này dàn flex nên khoảng trắng giữa chữ và công thức bị nuốt. Lúc còn là `<button>` thì đủ khoảng trắng (ảnh 003, 010).
- **Sửa ở client:** bọc nội dung phương án trong một `<span>` (cả nút lẫn div), hoặc cho `.chat-choice[data-mark]` dùng `display:block; text-align:center`. Không cần sửa .tex.

### V3. Gạch ngang phương án đã chọn sai chỉ đè lên chữ, không đè công thức (nhiều màn)
Ảnh: 004, 011, 098, 105 (gạch chỉ ở "và", "Được, bằng" nên trông như gạch nhầm chữ); 015, 019, 071, 075 (phương án toàn công thức: không gạch gì, chỉ mờ đỏ).
`text-decoration:line-through` (client/chat.css `.chat-choice[data-wrong]`) không áp lên SVG của MathJax.
- **Sửa ở client:** bỏ line-through, dùng dấu ✗ nhỏ + nền đỏ nhạt (đang có), hoặc một đường `::after` kẻ ngang qua cả nút.

### V4. "Làm lại một lần" ra đúng câu cũ dù câu có tham số (câu lấy sao 1, trạm 1)
Ảnh: 023–026. Câu `\vuasuc` "Biểu thức nào là đơn thức?" có tham số a, m nhưng chỉ nằm ở phương án; client so `twin.stem !== sc.q.stem`
(client/chat.js, `saoAct`) nên coi câu tương tự là trùng, cho làm lại chính câu cũ (gạch phương án đã sai: còn 3 chọn 1, dễ đoán).
- **Sửa ở client:** so cả phương án (hoặc so tham số) thay vì chỉ so đề. Hoặc **ở .tex:** đưa tham số vào đề.
  Câu 2 trạm 1 (đếm đơn thức, exfb, không tham số) làm lại câu cũ là đúng thiết kế.

### V5. Hình hai thùng quà nhỏ so với chỗ trống (003–005, 111–113)
Hình ra 382×81 px: chữ `x` trong hộp cao khoảng 6 px, "An"/"Bình" khoảng 11 px (ghi chú .tex mong khoảng 13 px). Dưới các phương án còn khoảng 250 px trống.
Hình bị bề ngang giới hạn (hai thùng xếp ngang).
- **Sửa ở .tex:** thu bề ngang (ô 1.1 → 0.9, `xshift` 5.2 → 4.4, chiều sâu 0.7 → 0.5) và `font=\Large`; hoặc xếp thùng Bình dưới thùng An
  (hình cao hơn, nhãn to gần gấp đôi). Hình hộp 3x·x·y (035) đã vừa: 382×177, nhãn rõ.

### V6. Lưu ý tách màn không nhất quán (trạm 1 và 4)
Ảnh: 013/014, 017/018, 103/104: thẻ Lưu ý đứng riêng một màn (Cherry không nói, khoảng 60% màn trống), câu thử áp dụng nó sang màn sau
(phải bấm "Xem thẻ" mới xem lại được). Trạm 3 thì Lưu ý + câu thử chung màn (074, 077) và vẫn không cuộn.
Ước lượng `uocMan` (client/chat.js, `chatFits`) dè dặt với phương án có phân số (π/x, 1/2, x²y/3).
- **Sửa ở client:** nới ước lượng chiều cao cho phương án có `\dfrac`, hoặc đo thật sau khi MathJax vẽ rồi mới quyết định gộp.
- **Sửa ở .tex (nếu muốn chắc ngay):** màn 013/014, 017/018 đổi `\dfrac` trong phương án thành `\frac` (thấp hơn).

### V7. Màn không có lời Cherry (nhẹ, sư phạm)
Ảnh: 013, 017, 074, 077, 103 (Cherry đứng im, không bong bóng); 108 câu "5xy−8xy=…" lên bong bóng mà không có lời dẫn.
- **Sửa ở .tex:** thêm `\cherry{…}` một câu ngắn trước \luuy nếu thầy muốn mỗi màn có Cherry nói; giữ nguyên cũng chấp nhận được (bản ít chữ).

### V8. Nhãn ô kéo thả co chữ không đều (nhẹ)
Ảnh: 006–008: "Chỉ có phép nhân", "Có cộng hoặc trừ" co còn khoảng 10 px, "Chia cho biến" khoảng 13 px.
- **Sửa ở .tex:** rút nhãn (ví dụ "Chỉ nhân", "Có cộng, trừ", "Chia cho biến"); hoặc **client** (client/phanloai.js) dùng chung một cỡ chữ cho mọi nhãn.

### V9. Chữ mồ côi khi xuống dòng (rất nhẹ)
006–008 bong bóng "…vào đúng / ô!"; 093 "cộng, trừ các hệ / số."; 120 "đồng / dạng".
- **Sửa ở client:** `text-wrap: pretty` cho `.mb-sayin p`, `.mb-imeta p`, `.mb-kkick`.

### V10. Toast "Xong nhiệm vụ!" đè lên đầu màn tổng kết trạm 1 (rất nhẹ)
Ảnh: 033. Chỉ che khoảng trống phía trên Cherry, tự tắt.
- **Sửa ở client:** hoãn toast tới khi rời màn tổng kết, hoặc đặt toast ở đáy.

### Không phải lỗi, ghi lại để thầy biết
- "Học sinh thử" là khối 6 nên không vào được Lớp 8 (xem đầu báo cáo).
- Mọi phản hồi đúng/sai khớp phương án; lời nhắc câu lấy sao không lộ đáp án; câu tương tự (trạm 2, 3) sinh số mới đúng điều kiện.
- `\ten` thay đúng ở mọi chỗ (lời chào, "Bình phương… An", "thu gọn trước đã, An", lời khen, màn tổng kết).
- Kịch bản: `C:\Users\Gigabyte\AppData\Local\Temp\claude\9bfcb7dc0c26c3d1\432816e4-5f8b-445e-b3a4-f40a962347c1\scratchpad\hoc-thu-k8b1\hoc.js` (số đo: `log.json` cùng thư mục).

## Sau sửa (01/12/2026): chạy lại trên bản máy mới (cổng 3041)

Ảnh trong `sau-sua/` (119 màn: trạm 4 bớt một màn vì "Lưu ý" đã gộp với câu thử, nên từ ảnh 103 trở đi số ảnh mới = số cũ − 1).
Kịch bản: `hoc2.js` (bản tham số hoá của `hoc.js`: PORT, OUT, thêm số đo chiều cao nội dung từng màn) cùng thư mục với `hoc.js`.

| Kiểm | Trước | Sau |
|---|---|---|
| Màn phải cuộn | 0/120 | **0/119** |
| Tràn ngang | 0 | 0 |
| Công thức gãy giữa chừng | 11 màn | **0** |
| Chữ thô / `\ten` chưa thay | 0 | 0 |
| Lỗi console | 0 | 0 |

| Mục | Sửa ở đâu | Ảnh trước → sau |
|---|---|---|
| V1 công thức gãy | `client/app2.css`: công thức trong dòng không bẻ ở `mjx-break`; `client/app.js` (mathFit): chỉ công thức rộng hơn cả dòng mới được bẻ (`data-mwrap`), nên không tràn ngang | 005, 035, 045, 096→095, 113→112 |
| V2 mất khoảng trắng | `client/chat.js`: nội dung phương án bọc trong `<span>` (nút và ô đã chấm, cả câu lấy sao) | 005, 012, 099, 106→105 |
| V3 gạch ngang lệch | `client/chat.css`: bỏ gạch chữ; phương án sai: nền đỏ nhạt, viền đỏ, dấu ✗ tròn đỏ ở góc phải (cả nút đang làm lẫn ô đã chấm) | 004, 011, 015, 098, 105→104 |
| V4 làm lại ra câu cũ | `client/chat.js` (saoAct): câu tương tự phải khác câu cũ ở cả đề lẫn phương án (`saoKey`), thử sinh tối đa 8 lần | 024 (nay là "Câu tương tự", số mới) |
| V5 hình hai thùng nhỏ | `k8-b1.tex` (2 chỗ, cùng một mã): hai thùng xếp chồng (An trên, Bình dưới), tên bên trái, `font=\Large`; hình mới `ngan-hang/hinh/807c3b2d….svgz` | 003: 382×81 → 382×177; 110–112 |
| V6 Lưu ý tách màn | `lib/vua-man.js`: phân số trong dòng +12 px (đo thật, trước +20 px × 2 dòng), bỏ 20 px nhãn "Thử ngay" (màn theo bước không hiện), bong bóng ẩn thì vùng giữa +10 px | trạm 4: 103/104 cũ → 103 (gộp, còn trống ≥ 64 px). Trạm 1 (013/014, 017/018) vẫn tách: đo thật 017+018 gộp sẽ cuộn (521 px nội dung / 457 px chỗ); 013+014 gộp chỉ dư khoảng 28 px, ước lượng vẫn giữ biên an toàn nên tách |
| V8 nhãn ô kéo thả | `client/phanloai.js`: một cỡ chữ chung cho mọi nhãn ô (cỡ của nhãn chật nhất) | 006, 042 |
| V9 chữ mồ côi | `client/chat.css`: `text-wrap: pretty` cho bong bóng, thẻ, phản hồi, màn giới thiệu | 006 ("vào / đúng ô!") |
| V10 toast đè màn tổng kết | `client/app.js`: "Xong nhiệm vụ!" giữ lại tới khi rời màn học (toastSau), rồi mới hiện | 033 |

V7 (màn Cherry không nói) chưa sửa, chờ thầy.

Ảnh hưởng bài khác: k8-b8 trạm 1 đổi cách gộp ("Quy tắc" thành màn đọc riêng, "Lưu ý" đi cùng câu hỏi). Đã mở thử màn đó ở 390×844:
nội dung 448 px, chỗ sau khi chọn sai 496 px, không cuộn (`sau-sua/k8-b8-t1-luuy-cau-hoi-sai.png`).

## Vòng 3 (01/12/2026): lời Cherry mọi màn, nét mặt, xen kẽ tương tác, bong bóng 3 dòng (cổng 3042)

Ảnh trong `vong3/` (125 màn, kịch bản như trên: Thử ngay chọn sai rồi đúng, mỗi kéo thả trạm 3–4 cố ý kéo sai một thẻ, hình lũy thừa chọn sai rồi đúng)
và `vong3/dung-ngay/` (100 màn, làm đúng ngay mọi câu để xem nét mặt khi đúng liền nhiều câu).
Kịch bản `hoc3.js` (bản mở rộng của `hoc2.js`: hình lũy thừa, kéo thả mới, đo nét mặt, vị trí Cherry, chiều cao bong bóng; `DUNG=1` là làm đúng ngay).

| Kiểm | Kết quả |
|---|---|
| Màn phải cuộn | **0/125**, **0/100** |
| Màn không có lời Cherry | **0** (trừ bản đồ) |
| Vị trí, cỡ Cherry | cùng một chỗ ở mọi màn (14,113, 84×84 px) |
| Bong bóng | 111 px (3 dòng) ở 100/116 màn; thoại dài hơn: 117 px (công thức cao), 146 px (4 dòng) |
| Tràn ngang, chữ thô, `\ten`, công thức gãy, lỗi console | 0 |

Nét mặt (đếm ở `vong3/`): suy-nghi 48 (đang hỏi), dong-vien 27 (chọn, kéo sai), khen 33, y-tuong 7 (thẻ), ngac-nhien 4 (Lưu ý), chao 4 (giới thiệu), vui 1 (kết trạm 4, 3 sao).
Ở `dung-ngay/`: câu đúng thứ 1–2 liền nhau `khen`, thứ 3, 5… `ngac-nhien`, thứ 4, 6… `vui` (vd 010 ngac-nhien, 014 vui, 087 vui).

Lần đầu chạy vòng 3 (bong bóng tối thiểu 3 dòng, hình chưa thu) có 6 màn câu hỏi kèm hình TikZ cuộn 17 px (004, 005, 036, 037, 117, 118):
đã bớt sân khấu hình khi có câu hỏi 21vh → 19vh (có thẻ: 20vh → 18vh) và sửa ước lượng `lib/vua-man.js`; chạy lại thì 0 màn cuộn.

## Vòng 4 (02/12/2026): Cần nhớ + Ôn nhanh, gợi ý câu lấy sao, bậc thang trạm 2 (cổng 3044)

Ảnh trong `vong4/` (145 màn). Kịch bản `hoc4.js` (thêm vào `hoc3.js`: chạm chip "Cần nhớ" ở màn giới thiệu, làm Ôn nhanh một lần sai hết rồi "Học lại cả trạm",
chạm "Ôn lại" trong phản hồi sai, bấm "Gợi ý" ở câu lấy sao đầu mỗi trạm).

| Kiểm | Kết quả |
|---|---|
| Màn phải cuộn | **0/145** (cả màn thẻ Ôn nhanh: chỉ thẻ, không hình, không ví dụ) |
| Màn không có lời Cherry | 0 (trừ bản đồ và trang thẻ Ôn nhanh 047, là trang Tóm tắt) |
| Vị trí Cherry | cùng một chỗ ở mọi màn |
| Tràn ngang, chữ thô, công thức gãy, lỗi console | 0 |

Ảnh tiêu biểu: 035 (chip Cần nhớ ở màn giới thiệu trạm 2), 036 (thẻ Ôn nhanh), 037–039 (câu Ôn nhanh, chọn sai, "Kĩ năng này cậu cần học lại…"),
040–041 (Học lại cả trạm k6-b6 rồi đóng, về đúng trạm 2), 047–048 (nút "Ôn lại: Nhân hai lũy thừa cùng cơ số" trong phản hồi sai câu $2x\cdot 3xy$),
021, 066, 104, 138 (Gợi ý câu lấy sao: Cherry nói một dòng hướng đi trong bong bóng).

Sau vòng này sửa thêm một chỗ nhìn thấy ở 047–048: nút "Ôn lại" trong dải phản hồi bị ăn kiểu nút to của dock (ảnh đầu) rồi mất gạch chân (ảnh sau); đã đặt riêng kiểu chữ liên kết.

### Vòng 4b: 8 nét mặt mới (thầy duyệt 02/12/2026)

Ảnh trong `vong4/net-mat-moi/` (147 màn, có thêm chọn sai lần 2 và bấm "Về bản đồ") và `vong4/net-mat-moi/dung-ngay/` (119 màn, đúng ngay mọi câu).
0 màn cuộn, 0 lỗi console, Cherry cùng một chỗ ở mọi màn.

| Nét mặt mới | Ảnh tiêu biểu |
|---|---|
| `buon-tiec` (sai lần 2 cùng câu) | net-mat-moi/005 |
| `co-len` (câu sau câu vừa sai, câu lấy sao khó) | net-mat-moi/007, dung-ngay/023 |
| `thi-tham` (mở Gợi ý) | net-mat-moi/022 |
| `hoi-hop` (đã chọn, chờ Kiểm tra) | net-mat-moi/024 |
| `chi-tay` (thẻ quy tắc, ví dụ) | net-mat-moi/055 |
| `doc-sach` (Ôn nhanh) | net-mat-moi/037–038 |
| `an-mung` (đúng liền 3 câu, tổng kết 3 sao) | dung-ngay/010, net-mat-moi/146 |
| `tam-biet` ("Về bản đồ") | net-mat-moi/147 |

Lần chạy đầu có một màn cuộn 6 px (câu lấy sao Đ/S làm lại đúng kèm lời giải); đã bỏ nhãn "Câu tương tự" khi câu đã xong ở màn theo bước.
