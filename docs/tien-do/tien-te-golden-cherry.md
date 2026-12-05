# Tiền tệ mua sắm: Quả Cherry vàng (Golden Cherry)

> 01/12/2026 · **Thầy đã chốt toàn bộ. Đã làm mã**, đã commit (db7b47e, nhánh `claude/ban-do-tram`), chưa đẩy lên GitHub. Xem mục "Trạng thái mã" ở cuối.

**Thầy chốt:** XP chỉ là đơn vị tính để lên cấp, không còn tác dụng nào khác. Tiền tệ là **Quả Cherry vàng** (gọi tắt Golden Cherry; trong bảng dưới viết "quả"). Nhận quả từ chuỗi ngày học, bài thầy giao (đúng hạn), bản đồ, Thi đấu, nhiệm vụ ngày và thử thách cả khối.

Trong app chỉ hiện **biểu tượng + số** (ví dụ `[quả] 126`), không cần chữ. Tên đầy đủ chỉ xuất hiện 1 lần, trong lời Cherry ngày ra mắt.

**Tóm tắt**
- Giá mọi món **chia 10**, màu Kim ×2 (Mũ len 12 quả; Vương miện pha lê 320; đắt nhất 520).
- Chỉ có quả khi **học được cái mới**: sao mới, rương lần đầu, bài giao xong đúng hạn, trận thi đạt từ 50%, nhiệm vụ ngày. Làm lại bài cũ không có quả.
- Em chăm ≈ **125 quả/tuần** → sau khoảng 5–6 ngày mua được **món tầm trung (~90 quả)**. Em trung bình ≈ 50, em ít học ≈ 7.
- Đồ đã mua giữ nguyên. **Không đổi XP ra quả.** Ngày ra mắt thưởng 1 lần: 3 quả × chuỗi dài nhất, trần 90. Không tặng quà khai trương, rương nhiệm vụ không tặng đồ ngẫu nhiên.

---

## 1. Hiện app tính và lưu thế nào

| | Ở đâu | Ghi chú |
|---|---|---|
| XP | `P.xp`, `addXP()` (`client/app.js:1221`) | Một số vừa để lên cấp vừa để tiêu |
| Cấp | `level(xp) = ⌊√(xp/60)⌋ + 1` (`app.js:248`) | Thanh cấp ở thanh trên |
| Ví | `bal() = xp − spent` (`app.js:1222`) | "Ví XP" trong cửa hàng |
| Đã tiêu | `P.spent` | Máy chủ **tự tính lại** = Σ giá món đang có + gợi ý tự luận (`lib/validate.js:66`) |
| Đồ | `P.own {id: ngày mua}`, `P.eq {slot: id}` | 371 món bán + 9 món thành tích (`client/items.js`) |
| Chuỗi | `P.st = {streak, best_streak, last_day, shields}` (`lib/srs.js`) | Tăng khi qua màn/trạm, đánh trận, làm đề, làm lại câu sai |
| Lưu máy | localStorage `ltt:p:<mã học sinh>` | Cả hồ sơ `P` |
| Lưu máy chủ | Supabase, gói `myDoc()` → `/api/me/save` → `sanitize()` | XP có "xô token": tối đa +800, nạp 60/phút |

**XP đang đến từ đâu** (giữ nguyên trừ thử thách cả khối; XP chỉ còn để lên cấp)

| Việc | XP |
|---|---|
| Mỗi câu đúng (bản đồ, ôn, câu sai) / trong Thi đấu | 10 / 5 |
| Qua màn/trạm lần đầu | 20 × sao |
| Rương bài trạm, rương tự luận | 50 |
| Nhiệm vụ ngày (3 × 30) + rương (80) | 170/ngày |
| Thử thách cả khối | 150/tuần → **bỏ XP, chỉ tặng quả** |

**Hai lỗi có sẵn** (sửa luôn khi làm):
1. Món tặng trong rương nhiệm vụ: máy khách cho miễn phí, nhưng máy chủ vẫn trừ giá món vào `spent` → ví ở máy và ở máy chủ lệch nhau.
2. Câu đúng ở bài cũ vẫn +10 XP mỗi lần → cày bài cũ lấy XP mua đồ được. Đổi sang quả thì hết lợi.

---

## 2. Bảng thưởng quả (đã chỉnh theo thầy)

| Nguồn | Được quả khi | Quả | Chống cày, gian lận |
|---|---|---|---|
| **Chuỗi ngày** | Ngày đầu tiên trong ngày giữ/tăng chuỗi | +1 | 1 lần/ngày. Ngày dùng lá chắn: không có quả |
| | Mốc mỗi 7 ngày (7, 14, 21…) | +5 | |
| | Mốc mỗi 30 ngày (cộng thêm) | +20 | |
| **Bài thầy giao** | Xong **đúng hạn** | +6 | 1 lần mỗi bài giao (`P.hwg[mã bài giao]`) |
| | Đúng hạn và mọi trạm/màn được giao đạt 3★ | +3 | |
| | Xong **sau hạn** | 0 (chỉ XP như thường) | Thầy chốt Q8 |
| **Bản đồ** | Mỗi **sao mới** ở trạm/màn (lần đầu, hoặc nâng 1★ → 3★) | +1/sao | Làm lại trạm đã 3★: 0 |
| | Rương bài (qua hết trạm lần đầu) | +2 | 1 lần mỗi bài. Rương tự luận chương: 0 từ 05/12/2026 (thay bằng nhiệm vụ tuần Rèn trình bày) |
| | Đề ôn tập lần đầu nộp / đạt từ 80% | +2 / +1 | Chỉ lần đầu mỗi đề |
| | Gạch 1 câu khỏi Làm lại câu sai | +1 | ✱ |
| **Thi đấu** | Trận tính điểm, đúng từ 50% / từ 80% | +1 / +2 | ✱ Dưới 50%: 0 (đoán bừa ≈ 25%, lại bị trừ ⅓ điểm). Trận luyện: 0 |
| | Lên bậc mới lần đầu trong mùa | +5 × bậc (Bạc 5 … Thách Đấu 35) | 1 lần mỗi bậc mỗi mùa (`P.gct[mùa]`) |
| | **Thưởng cuối mùa** (theo bậc lúc hết mùa) | Đồng 5 · Bạc 10 · Vàng 15 · Bạch Kim 25 · Kim Cương 35 · Cao Thủ 50 · Đại Cao Thủ 70 · Thách Đấu 100 | Phải có từ 10 trận tính điểm trong mùa. Máy chủ tự cộng khi sang mùa (bậc lấy từ dữ liệu máy chủ), máy khách không gửi được |
| **Nhiệm vụ ngày** | Mở rương nhiệm vụ (đủ 3 nhiệm vụ) | 0 (từ 05/12/2026; trước +2) | ✱ 1 lần/ngày. Từng nhiệm vụ lẻ: chỉ XP. **Bỏ món tặng ngẫu nhiên** |
| **Thử thách cả khối** | Cả khối đạt mục tiêu tuần **và** em góp từ 15 câu đúng | +10 (không XP) | 1 lần/tuần. Chỉ đếm câu đúng ở trạm/màn chưa 3★, đề ôn tập, câu sai, trận tính điểm; không đếm làm lại bài đã 3★ hay trận luyện |

**✱ Trần ngày chung: 12 quả/ngày** cho các nguồn lặp lại được mỗi ngày (Thi đấu theo trận, câu sai, rương nhiệm vụ). Ví dụ: 5 trận đạt 80% (10) + rương (2) là chạm trần. Các nguồn chỉ có một lần (sao mới, rương bài, bài giao, mốc chuỗi, lên bậc) không bị trần ngày vì tự hết.

**Cập nhật 05/12/2026 (thầy chốt): trần mềm.** Thầy thấy trần cứng "trói các em chăm chỉ". 12 quả đầu mỗi ngày nhận đủ như cũ; quá 12, mỗi trận tốt (từ 50%) vẫn được **1 quả**, thêm tối đa **12 quả** (cả ngày tối đa 24 quả từ nguồn lặp lại). **Sửa sai bỏ khỏi trần** (số câu sai có hạn, là việc học thật). Cherry báo khi chạm 12 ("Hôm nay em chăm quá! Từ giờ mỗi trận tốt được 1 quả.") và khi chạm 24 ("Mai nhận tiếp nhé!"). Mã: `cvNgay`, `CV_NGAY_THEM` trong `lib/cherry-vang.js`; `addCV` trong `client/app.js`.

**Thử thách cả khối nâng yêu cầu** (thầy duyệt 01/12):

| | Cũ | Mới |
|---|---|---|
| Mục tiêu tuần | 25 câu đúng × số bạn (ít nhất 100) | **40 câu đúng × số bạn (ít nhất 200)** |
| Câu được đếm | mọi câu đúng, kể cả làm lại bài cũ | chỉ câu đúng "mới" (như cột chống cày ở trên) |
| Ai được nhận | mọi em trong khối | em góp **từ 15 câu đúng** trong tuần |
| Thưởng | 150 XP | **+10 quả**, không XP |

**Gợi ý tự luận:** 1 quả mỗi gợi ý mở lần đầu (thầy chốt Q7). Hết quả thì nút gợi ý mờ, hiện "Cần 1 [quả]".

**Máy chủ chặn sửa dữ liệu** (giống xô XP, không thêm lần truy cập Supabase):
- "Xô quả": mỗi lần đồng bộ cộng tối đa số quả trong xô; xô chứa tối đa 100, nạp 4 quả/giờ (≈96/ngày). Phần vượt không mất, lần đồng bộ sau máy chủ nhận tiếp.
- Quả thưởng ra mắt do **máy chủ** tính 1 lần từ dữ liệu cũ.
- Món mới phải đủ quả; ngày mua do máy chủ ghi.

---

## 3. Mô phỏng thu nhập

**Giả định một tuần** (bài có ~4 trạm, mỗi trạm tối đa 3★):

| | Chăm | Trung bình | Ít học |
|---|---|---|---|
| Ngày học | 7 | 4 | 2 |
| Bài mới trên bản đồ | 3 bài trọn, ~2,5★ | 1 bài trọn + nửa bài, ~2★ | 2 trạm, ~1,5★ |
| Bài thầy giao (2/tuần) | 2 đúng hạn, 1 bài 3★ | 1 đúng hạn, 1 muộn | 1 muộn |
| Thi đấu | 14 trận, lên 1 bậc/2 tuần, hết mùa ở Bạch Kim | 4 trận, lên 1 bậc/tháng, hết mùa ở Bạc | 1 trận (dưới 10 trận/mùa) |
| Câu sai gạch được | 10 | 3 | 0 |
| Rương nhiệm vụ | 6 ngày | 2 ngày | 0–1 |
| Thử thách cả khối (khối đạt mục tiêu) | góp đủ 15 câu | góp đủ 15 câu | chưa đủ 15 câu |

**Quả Cherry vàng mỗi tuần**

| Nguồn | Chăm | Trung bình | Ít học |
|---|---|---|---|
| Chuỗi ngày | 12 | 4 | 2 |
| Bài thầy giao | 15 | 6 | 0 |
| Bản đồ (sao 30, rương 6, đề 3, câu sai 10) | 49 | 17 | 3 |
| Thi đấu (trận 17, lên bậc ~8, cuối mùa ~6) | 31 | 9 | 1 |
| Nhiệm vụ ngày | 12 | 4 | 1 |
| Thử thách cả khối | 10 | 10 | 0 |
| **Cộng** | **≈ 125** | **≈ 50** | **≈ 7** |

**"Món tầm trung" = khoảng 90 quả**, nằm giữa món rẻ (10–30) và món đắt (250 trở lên). Ví dụ: Mèo con trên vai 90, Nền hoa anh đào 90, Kính bơi 90, Huy chương 95, Vòng hoa 82, Mũ Viking 75.

**Bao lâu mua được**

| Món | Giá | Chăm | Trung bình | Ít học |
|---|---|---|---|---|
| Rẻ: Mũ len | 12 | ngày đầu | 2 ngày | 2 tuần |
| Giá giữa của cửa hàng | 40 | 2–3 ngày | 6 ngày | 6 tuần |
| **Tầm trung: Mèo con trên vai** | **90** | **5–6 ngày** ✓ | 2 tuần | 3 tháng |
| Kính tương lai | 160 | 1,5 tuần | 3,5 tuần | 5 tháng |
| Vương miện pha lê | 320 | 2,5 tuần | 1,5 tháng | gần 1 năm |
| Đắt nhất: Vương miện kim | 520 | 4 tuần | 2,5 tháng | hơn 1 năm |

Nhận xét:
- Đạt yêu cầu Q2: em chăm mua món tầm trung sau khoảng 1 tuần (5–6 ngày). Muốn đúng 7 ngày thì giảm thử thách cả khối xuống +5.
- Em ít học rất chậm (không còn quà khai trương, bài muộn không có quả). Đó là động lực để học đều; nếu thầy thấy quá chậm thì tăng quả chuỗi ngày (+1 → +2) là cách giúp em ít học nhiều nhất mà không cho em chăm vượt quá.
- Muốn em chăm chờ lâu hơn: giảm thưởng Thi đấu trước.

### 3b. Bảng giá thống nhất (quả)

**Quy tắc (thầy chốt Q1, Q3):** giá quả = giá cũ ÷ 10, làm tròn; màu **Kim** ×2 giá kiểu gốc (thay cho ×3).

| Bậc hiếm (ngưỡng ÷10) | Giá | Số món |
|---|---|---|
| Thường | 10–29 | 126 |
| Hiếm | 30–89 | 166 |
| Sử thi | 90–249 | 64 |
| Huyền thoại | từ 250 | 15 |

Món đắt nhất: Vương miện kim 520 · Siêu sao Cherry 500 · Đại sư toán học 400 · Mũ ảo thuật kim 360.

**Món mới (khớp `docs/trang-ca-nhan/avatar-codex.md`, giá phiên đó ÷10):**

| Nhóm | Món | Giá cũ đề xuất | Quả |
|---|---|---|---|
| Đáng giá | Vương miện pha lê | 3200 | **320** |
| | Hào quang thiên thần | 2800 | **280** |
| | Nền thiên hà | 2400 | **240** |
| | Kính tương lai | 1600 | **160** |
| Dễ thương | Mèo con trên vai | 900 | **90** |
| | Nền hoa anh đào | 900 | 90 |
| | Mũ ếch | 450 | 45 |
| | Mũ tai mèo | 350 | 35 |
| | Kẹp tóc dâu tây | 280 | 28 |
| | Huy hiệu ngôi sao | 240 | 24 |
| | Băng dán má | 150 | 15 |
| Thử thách (không bán) | Mũ số π (500 câu đúng), Kính lửa (20 câu đúng liền), Vòng nguyệt quế vàng (chuỗi 30 ngày), Huy hiệu Thợ sửa sai (50 câu sai gạch), Khung đỉnh tháp (5 chủ đề), Nền bảng đen (30 màn không sai) | – | 0 |

---

## 4. Ra mắt: học sinh đang dùng app

| | Làm gì |
|---|---|
| **XP, cấp** | Giữ nguyên. Không ai tụt cấp |
| **Đồ đã có** | Giữ nguyên `P.own`, `P.eq` (id không đổi). Không phải trả lại gì |
| **Ví XP cũ** | **Không đổi ra quả** (Q5). XP còn lại chỉ để lên cấp |
| **Quà khai trương** | Không tặng (Q6) |
| **Thưởng theo chuỗi** (thầy chốt) | Thưởng 1 lần = **3 quả × chuỗi dài nhất** (`best_streak`), **trần 90 quả** |
| **Món mua trước ngày đổi** | Máy chủ ghi 1 lần tổng giá (quả) các món đang có (`gcL`), để không trừ quả cho đồ mua bằng XP |

**Vì sao chọn công thức này**
- Dùng **chuỗi dài nhất** chứ không phải chuỗi đang giữ: em đã học đều nhiều ngày nhưng vừa đứt chuỗi vẫn được ghi nhận.
- 3 quả mỗi ngày chuỗi ≈ mức em chăm kiếm mỗi ngày học bây giờ (~16 quả/ngày gồm cả bài mới). Chuỗi 7 ngày → 21 quả (mua được món rẻ); chuỗi 30 ngày → 90 quả (đúng 1 món tầm trung, chạm trần).
- Trần 90 để em chăm lâu ngày không mua ngay được món đắt; vẫn phải học tiếp.
- Máy chủ tính từ `st.best_streak` trong dữ liệu cũ đã lưu, máy khách không sửa được.

Nếu thầy muốn biết trước tổng quả sẽ phát ra (bao nhiêu em chạm trần), cần đếm `best_streak` trên Supabase bằng 1 truy vấn **chỉ đọc**. Phải hỏi thầy trước, phiên này chưa đếm.

Ví Cherry vàng = `gc0` (thưởng ra mắt) + `gcm` (thưởng cuối mùa, máy chủ cộng) + `gc` (quả kiếm được) − `gs` (quả đã tiêu).
`gs` máy chủ tự tính = Σ giá quả các món đang có − `gcL` + gợi ý tự luận mở sau ngày đổi.

Lần mở app đầu tiên sau khi đổi: Cherry đưa quả, 1 dòng: "XP để lên cấp. Cherry vàng để mua đồ." + `+n [quả]` (nếu có chuỗi).

---

## 5. Hiển thị (ít chữ)

![biểu tượng Cherry vàng ở 16, 20, 32, 64 px](anh/cherry-vang.png)

- **Biểu tượng (thầy chọn 01/12):** cặp quả cherry đôi vàng kim, chung cuống, không lá, viền nâu đậm (`anh/cherry-vang.svg`, ~0,8 KB). Nhận ra ở 16 px, trên cả nền tối. Khác hẳn sao XP và kẹp tóc đỏ của Cherry.
- **Số dư:** chip `[quả] 126` ở góc phải thanh trên, cạnh nút avatar. Avatar chỉ còn "Cấp 5" + thanh XP.
- **Cửa hàng:** ô ví `[quả] 126`; giá món `32 [quả]`; nút "Mua · 32 [quả]"; thiếu thì "Thiếu 8 [quả]".
- **Nhận quả:** chữ nhỏ `+3 [quả]` bay từ chỗ nhận (sao, rương, kết quả trận) lên chip; chip nảy một nhịp + tiếng "ting". Không có hộp thoại.
- **Màn kết quả trạm/trận:** thêm 1 dòng `+3 [quả]` cạnh dòng sao/XP. Mốc chuỗi 7/30 ngày: dòng chuỗi hiện thêm `+5 [quả]`.
- **Bài thầy giao:** nhãn hạn ở bản đồ thêm `+6 [quả]` khi còn hạn; quá hạn thì không hiện quả.
- **Nhiệm vụ ngày:** rương ghi `+80 XP · +2 [quả]`.
- Trang thử: `anh/cherry-vang.html`.

---

## 6. Việc mã (giai đoạn sau)

| File | Thay đổi |
|---|---|
| `lib/cherry-vang.js` (mới, ghép vào app như `rank.js`) | Bảng thưởng `CV`; `cvSao(cũ, mới)`, `cvChuoi(streak)`, `cvGiao(trạng thái)`, `cvTran(đúng, n)`, `cvBac(bậc)`, `cvMua(bậc, số trận)`, `cvRaMat(best_streak)`, `giaCV(món)`, trần ngày `CV_TRAN_NGAY = 12`, thử thách khối `CV_KHOI` |
| `client/items.js` (→ `lib/items.js` tự sinh) | Giá ÷10, Kim ×2, ngưỡng hiếm `rarOf` ÷10, thêm món mới của avatar-codex; sửa chú thích "mua bằng XP" |
| `client/app.js` | `addCV(n, nguồn, phần tử)` + trần ngày `P.gcd = {d, n}`; `bal()` → ví quả; `passLevel` (sao mới), `bumpStreak` (chuỗi, mốc), `finish` (trận), `promoFinish` (lên bậc), `recordQ` (câu sai gạch), đề ôn tập lần đầu, `tlChest`; `bindQuest` (rương +2 quả, bỏ món tặng ngẫu nhiên); `classCard` (mục tiêu mới, đếm câu đúng mới trong `wkE().c`, điều kiện góp 15 câu, +10 quả, bỏ 150 XP); mới: `hwReward()` khi `asgStatus().complete && !late` (ghi `P.hwg`; bài xong trước lúc giao tính đúng hạn; bài không hạn: hạn = lúc giao + 7 ngày); `shop()` hiện quả; gợi ý tự luận 1 quả; chip quả ở thanh trên; `myDoc`/`mergeP`: trường `gc, gc0, gcm, gcL, gs, gcd, hwg, gct`; lời chào đổi tiền 1 lần |
| `client/tram.js` | `tramChest`: +2 quả bên cạnh 50 XP |
| `lib/validate.js` | `sanitize`: xô quả; thưởng cuối mùa cộng vào `gcm` khi máy chủ chuyển mùa (bậc và số trận của mùa cũ lấy từ dữ liệu máy chủ, cần đếm trận theo mùa); `gc0` (từ `o.st.best_streak`) và `gcL` tính 1 lần từ dữ liệu cũ máy chủ; `gs` từ `own`; mua món kiểm theo quả; bỏ dùng `xp` làm ví; `HINT_XP` → `HINT_CV = 1` |
| CSS | `.cvc` (chip), `.cvfly` (chữ bay), ~20 dòng |
| Ảnh | `docs/tien-do/anh/cherry-vang.svg` → nhúng vào app dạng SVG trong mã (~0,8 KB, không thêm file) |
| Tài liệu | `docs/thi-dau/luat.md`: thêm quả Thi đấu; lời luật cho học sinh |

**Test cần thêm**
- `tests/cherry-vang.test.mjs`: sao mới, nâng sao, 3★ làm lại = 0; mốc 7/30; bài giao đúng hạn +6/+9, muộn 0; trận 49%/50%/80%; trần 12 quả/ngày; lên bậc 1 lần/mùa; thưởng ra mắt (chuỗi 0, 7, 30, 100 → 0, 21, 90, 90); bài giao xong trước lúc giao → đúng hạn; cuối mùa: Bạch Kim 12 trận → 25, Thách Đấu 9 trận → 0; bài không hạn quá 7 ngày → 0; thử thách khối: góp 14 câu → 0, 15 câu → 10, làm lại bài 3★ không được đếm.
- `tests/validate.test.mjs`: thưởng ra mắt 1 lần, gửi lại `gc0` cao hơn → giữ cũ; đồ cũ không bị trừ quả; mua đủ/thiếu quả; xô quả chặn gửi 99.999 quả; ngày mua giả → máy chủ ghi ngày thật; gợi ý khi hết quả → không mở.
- `tests/kich-thuoc.test.mjs`: chạy như cũ. Ước tăng **~2,5 KB gzip** (hiện 298,8 / 330 KB).

---

## Thầy đã chốt (01/12/2026)

| # | Câu | Thầy chốt | Áp dụng |
|---|---|---|---|
| Q1 | Chia giá 10 | ✓ | Mục 3b |
| Q2 | Mức thu nhập | Em chăm ~1 tuần mua được món tầm trung | Tầm trung = ~90 quả; thưởng giảm còn ≈110/tuần (mục 2, 3) |
| Q3 | Kim ×2 | ✓ | Đắt nhất 520 |
| Q4 | Nhiệm vụ ngày | Có cả quả | Rương nhiệm vụ +2, trong trần 12/ngày |
| Q5 | Số dư XP cũ | Không đổi; thưởng theo chuỗi | 3 × chuỗi dài nhất, trần 90 (xác nhận) |
| Q6 | Quà khai trương | Không tặng | Bỏ |
| Q7 | Gợi ý tự luận | Tốn quả | 1 quả/gợi ý |
| Q8 | Bài thầy giao | Đúng hạn có quả, sau hạn chỉ XP | +6 (+3 nếu 3★); muộn 0 |
| Q9 | Thưởng cuối mùa | Có, không phụ thuộc luật | Theo bậc hết mùa, 5–100 quả, cần từ 10 trận |
| Q10 | Biểu tượng | Cặp quả đôi, không lá | Mục 5 |

**Xác nhận thêm (01/12):**

| | Thầy chốt |
|---|---|
| Thưởng ra mắt | 3 quả × chuỗi dài nhất, trần 90 |
| Bài xong trước khi thầy giao | Tính đúng hạn. Bài không hạn: đúng hạn nếu xong trong 7 ngày |
| Rương nhiệm vụ | Không tặng đồ ngẫu nhiên |
| Thử thách cả khối | 40 câu đúng mới × số bạn (ít nhất 200), em góp từ 15 câu, +10 quả, không XP |
| Tên tiền tệ | Quả Cherry vàng / Golden Cherry. XP chỉ để lên cấp |

**Thưởng cuối mùa: vì sao chọn các số này**
- Mùa 30 ngày nên chia ra mỗi tuần ít (em chăm ở Bạch Kim: 25 quả/mùa ≈ 6/tuần), không làm lệch mốc "1 tuần mua món tầm trung".
- Bậc cao tăng nhanh hơn (Thách Đấu 100 ≈ 1 món tầm trung): đáng để cố, nhưng chỉ 1 lần/tháng.
- Cần từ 10 trận: em không thể đánh vài trận đầu mùa rồi nghỉ mà vẫn nhận.

## Còn mở

Không còn. Bước tiếp theo: thầy cho bắt đầu làm mã theo mục 6 (nên làm cùng lúc với việc đưa đồ ảnh mới của avatar-codex vào app, vì cùng sửa `client/items.js`).

---

## Trạng thái mã (01/12/2026, commit db7b47e)

**Đã làm**
- `lib/cherry-vang.js` (mới): bảng thưởng, trần ngày, thưởng ra mắt, thưởng cuối mùa. Ghép vào app qua `scripts/build-app.mjs`.
- `client/items.js`: giá chia 10 trong `addI` (bảng giá gốc giữ nguyên số cũ), Kim ×2, ngưỡng độ hiếm chia 10. Món mới của avatar-codex cũng tự chia 10.
- `lib/validate.js` + `app/api/me/save/route.js`: ví quả do máy chủ tính; xô quả (tối đa 100, nạp 4/giờ); lần đồng bộ đầu: đồ máy cũ mua bằng XP vẫn trả bằng XP, ghi `gc0` (3 × chuỗi dài nhất, ≤ 90), `gcL`, `gcH`; thưởng cuối mùa `gcm` máy chủ tự cộng; ngày mua do máy chủ ghi.
- `client/app.js`, `client/tram.js`, `client/real.js`: chip quả ở thanh trên (bấm mở cửa hàng); cửa hàng, gợi ý tự luận tính bằng quả; nhận quả ở sao mới, chuỗi + mốc, bài giao đúng hạn (`hwReward`), rương bài/tự luận, đề ôn tập lần đầu, câu sai gạch, trận ≥ 50%, lên bậc lần đầu trong mùa, rương nhiệm vụ (bỏ đồ ngẫu nhiên), thử thách cả khối mới; chữ `+n [quả]` bay lên; lời giới thiệu 1 lần.
- `client/app2.css`: chip, chữ bay.
- Test: `tests/cherry-vang.test.mjs` (mới), `tests/validate.test.mjs` (viết lại phần mua đồ, thêm 7 test đổi tiền/xô quả/cuối mùa).

**Đã kiểm tra**
- `npm test`: 161/161 đạt. `next build` (dữ liệu giả): đạt. Dung lượng app 304,1 / 330 KB gzip (gồm cả phần avatar ảnh của avatar-codex đang chưa commit).
- Chạy thử 390×844, học sinh mẫu: làm 1 bài 3★ → chip 0 → 4 quả (3 sao + 1 chuỗi); kết quả hiện "Chuỗi 1 ngày! +1 [quả]"; cửa hàng hiện giá quả, "Thiếu 8 [quả]"; tải lại trang vẫn 4 quả (máy chủ đã nhận); lời giới thiệu hiện sau hộp nhắc đổi mật khẩu.
- Ảnh: `anh/cherry-vang-ket-qua.jpg`, `anh/cherry-vang-cua-hang.jpg`, `anh/cherry-vang-gioi-thieu.jpg`.

**Chưa làm / lưu ý**
- Chưa thấy tận mắt chữ `+n` bay lên trong ảnh chụp (đã bay trước lúc chụp); số quả cộng đúng.
- Trận luyện (luật Thi đấu mục 1) chưa có trong mã, nên mọi trận hiện đều là trận tính điểm.
- Chưa sửa `docs/thi-dau/luat.md` (thêm phần quả Thi đấu).
- Cùng sửa `client/items.js`, `lib/validate.js`, `scripts/build-app.mjs` với phần chưa commit của avatar-codex: khi commit cần tách hoặc gộp chung một PR.

## Cập nhật 05/12/2026: nhiệm vụ tuần ở trang Luyện tập (thầy chốt)
Mỗi mục của trang Luyện tập có một nhiệm vụ tuần (đặt lại thứ Hai), thưởng 1 lần/tuần (`CV_LT` trong `lib/cherry-vang.js`):
Sửa sai (sửa 5 câu) +3 · Rèn trình bày (làm trọn 1 bài tự luận) +5 · Luyện lại kỹ năng (nâng 2 bài lên 3★) +3 · Ôn tập (làm 1 đề) +2 · Bài thầy giao: thưởng như cũ (+6, +3) · xong cả 5: rương tuần +5.
Bù để tổng mỗi tuần gần như cũ: rương nhiệm vụ ngày bỏ 2 quả (em chăm ≈ −12/tuần), rương tự luận chương bỏ 2 quả. Em chăm làm đủ: ≈ +18 − 12 − 2 ≈ +4 quả/tuần so với bảng trên. Chi tiết: `docs/tien-do/claude-luyen-tap.md`.
